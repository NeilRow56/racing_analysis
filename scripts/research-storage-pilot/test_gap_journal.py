"""Fixture-only regression of independently accounted shadow delivery gaps."""
from __future__ import annotations

import io
import json
import os
import queue
import subprocess
import sys
from collections import Counter
from email.message import Message
from pathlib import Path
from typing import Any
from unittest.mock import patch
from uuid import NAMESPACE_URL, uuid5

import psycopg

from durable_evidence import private_connection
from gap_journal import GapJournal, JournalError, canonical, digest
from sporting_life.client import ResponseEvidence, SportingLifeClient

ROOT=Path(sys.argv[1]).resolve()
SCHEMA="research_source_evidence"


def require(condition:bool,message:str) -> None:
    if not condition:
        raise AssertionError(message)


def reject(action:Any,kind:type[BaseException],text:str="") -> None:
    try:
        action()
    except kind as error:
        require(text in str(error),f"wrong rejection: {error}")
    else:
        raise AssertionError("expected failure was not reported")


def private_file(path:Path,data:bytes) -> None:
    with path.open("xb") as stream:
        stream.write(data)
        stream.flush()
        os.fsync(stream.fileno())


def phase8_plan() -> tuple[dict[str,str],dict[str,str]]:
    package=ROOT/"phase8-recovery"
    raw=(package/"manifest.json").read_bytes()
    require(digest(raw)=="3202a0b1565625a2566fee4e1f1595713ad0cd44ee1699122f6e9986c5a44ad2","Phase 8 manifest changed")
    manifest=json.loads(raw)
    for name,checksum in manifest["files"].items():
        require(Path(name).name==name and digest((package/name).read_bytes())==checksum,"Phase 8 package changed")
    healthy=json.loads((package/"healthy.json").read_bytes())
    receipts={row["request_id"]:row["content_sha256"] for row in manifest["inventory"]["receipts"]}
    classification={event["id"]:event["status"] for event in healthy["events"]
                    if event["status"] in {"admitted","durable_conflict"}}
    require(Counter(classification.values())=={"admitted":118,"durable_conflict":2},"Phase 8 healthy acceptance")
    return {key:receipts[key] for key in classification},classification


def reconcile_from_database(plan:dict[str,str],classification:dict[str,str]) -> dict[str,Any]:
    path=ROOT/"phase9-healthy.jsonl"
    private_file(ROOT/"phase9-plan.json",canonical(plan))
    keys=list(plan)
    with GapJournal(path,plan) as journal:
        for key in keys[:-1]:
            journal.record(key,"offered")
            journal.record(key,"handoff")
        # Drop the last offer from the journal deliberately; the independent
        # plan still identifies it and the database can corroborate it later.
        require(Counter(journal.states.values())=={"handoff":119,"unknown":1},"pending/unknown coverage")
        earlier=journal.seal
    # Source of truth for this fixture is read-only and independent of the plan.
    with private_connection(ROOT,"research_pilot") as conn, conn.transaction():
        conn.execute("SET TRANSACTION READ ONLY")
        receipts=conn.execute(f"""
          SELECT h.request_id::text,h.content_sha256,encode(pg_catalog.sha256(c.bytes),'hex'),
                 h.durable_ack,a.archive_match
            FROM {SCHEMA}.http_receipt h JOIN {SCHEMA}.content c ON c.sha256=h.content_sha256
            JOIN {SCHEMA}.shadow_handoff_receipt s USING(request_id)
            JOIN {SCHEMA}.archive_http_replay a ON a.delivery=s.archive_delivery
            WHERE h.request_id::text=ANY(%s)
        """.encode(),(keys,)).fetchall()
        require(len(receipts)==120,"missing independent receipt coverage")
    with GapJournal(path,plan,seal=earlier) as journal:
        for key,expected,actual,acknowledged,archive_match in receipts:
            require(expected==actual and acknowledged and archive_match==(classification[key]=="admitted"),
                    "durable source proof changed")
            if key==keys[0]:
                journal.confirm(key,actual)
            journal.confirm(key,actual,recovered=True)
        seal=journal.seal
        for key in keys:
            journal.confirm(key,plan[key],recovered=True)
        require(journal.seal==seal and set(journal.states.values())=={"reconciled"},"restart reconciliation is not idempotent")
    with GapJournal(path,plan,seal=seal) as journal:
        reject(lambda: journal.confirm(keys[0],"0"*64,recovered=True),JournalError,"different digest")
        require(journal.seal==seal,"reopened seal changed")
    private_file(ROOT/"phase9-checkpoint.json",canonical({"plan_sha256":digest(canonical(plan)),"seal":seal}))
    data=path.read_bytes()
    for name,mutation,message in (
        ("rewritten",data.replace(b'"offered"',b'"dropped"',1),"hash mismatch"),
        ("truncated",b"\n".join(data.splitlines()[:-1])+b"\n","trusted checkpoint missing"),
        ("torn",data[:-1],"incomplete record"),
    ):
        target=ROOT/f"phase9-{name}.jsonl"
        private_file(target,mutation)
        reject(lambda: GapJournal(target,plan,seal=seal),JournalError,message)
    return {"planned":len(plan),"reconciled":len(receipts),"archive_admitted":118,"durable_conflicts":2,
            "synthesized_original_receipts":0,"plan_sha256":digest(canonical(plan)),
            "journal_sha256":digest(data),"journal_bytes":len(data),"sealed_records":seal[0],"terminal_digest":seal[1]}


def fixture_id(name:str) -> str:
    return str(uuid5(NAMESPACE_URL,"racing-phase9-fixture:"+name))


class Response(io.BytesIO):
    status=200
    headers=Message()
    def geturl(self) -> str:
        return "https://fixture.invalid/phase9"


def failure_cases() -> dict[str,Any]:
    body=b'{"fixture":"authoritative output"}'
    keys={name:fixture_id(name) for name in ("outage","overflow","unseen","crash")}
    plan={key:digest(body) for key in keys.values()}
    path=ROOT/"phase9-failures.jsonl"
    bounded:queue.Queue[str]=queue.Queue(maxsize=1)
    at_front:dict[str,str]={}

    def author(name:str) -> None:
        def offer(_receipt:ResponseEvidence) -> None:
            try:
                bounded.put_nowait(keys[name])
                at_front[name]="handoff"
            except queue.Full:
                at_front[name]="dropped"
        with patch("sporting_life.client.urlopen",return_value=Response(body)):
            client=SportingLifeClient(request_delay_seconds=0,evidence_sink=offer,parser_revision="phase9-fixture")
            require(json.loads(client.get_text("https://fixture.invalid/phase9"))==json.loads(body),"authoritative output changed")

    # Begin with only in-memory offers. No journal operation is invoked by the
    # client or blocks it, even with a full queue.
    author("outage")
    author("overflow")
    with GapJournal(path,plan) as journal:
        for name,status in at_front.items():
            journal.record(keys[name],"offered")
            journal.record(keys[name],"handoff" if status=="handoff" else "dropped")
        seal=journal.seal
    with GapJournal(path,plan,seal=seal) as journal:
        require(journal.states[keys["outage"]]=="handoff","outage falsely admitted")
        require(journal.states[keys["overflow"]]=="dropped","full queue gap missing")
        require(journal.states[keys["unseen"]]=="unknown","unseen delivery was marked accounted")

    crash=subprocess.run([sys.executable,"-B",__file__,str(ROOT),"--interrupt"],check=False)
    require(crash.returncode==79,"fixture supervisor did not interrupt")
    crash_plan={fixture_id("crash"):digest(body)}
    with GapJournal(ROOT/"phase9-crash.jsonl",crash_plan) as journal:
        require(journal.states=={fixture_id("crash"):"handoff"},"accepted handoff lost across restart")

    unavailable_dir=ROOT/"does-not-exist"
    reject(lambda: GapJournal(unavailable_dir/"journal.jsonl",plan),OSError)
    author("unseen")
    require(at_front["unseen"]=="dropped","journal outage blocked authoritative processing")
    with GapJournal(ROOT/"phase9-overflow.jsonl",plan,capacity=1) as journal:
        reject(lambda: journal.record(keys["unseen"],"offered"),JournalError,"overflow")
        require(journal.degraded and journal.states[keys["unseen"]]=="unknown","overflow misreported")
        reject(lambda: journal.record(keys["unseen"],"offered"),JournalError,"degraded")

    with GapJournal(ROOT/"phase9-io-failure.jsonl",plan) as journal:
        seal=journal.seal
        with patch("gap_journal.os.fsync",side_effect=OSError("fixture disk I/O failure")):
            reject(lambda: journal.record(keys["unseen"],"offered"),JournalError,"persistence failed")
        require(journal.degraded and journal.seal==seal and journal.states[keys["unseen"]]=="unknown",
                "indeterminate write was acknowledged")
        reject(lambda: journal.confirm(keys["unseen"],plan[keys["unseen"]],recovered=True),JournalError,"degraded")

    # Run the failure-recorded availability probe without production credentials.
    missing=ROOT/"missing-pg"
    missing.mkdir(mode=0o700)
    (missing/"socket").mkdir(mode=0o700)
    reject(lambda: psycopg.connect(host=str(missing/"socket"),port=55493,user="pilot_owner",
                                  dbname="research_pilot",connect_timeout=2),psycopg.OperationalError)
    return {"outage":"pending handoff","queue_full":"explicit dropped","unknown":"incomplete accounting",
            "restart":"durably journalled handoff retained; no database acknowledgement",
            "journal_missing":"degraded; authoritative output matched","journal_overflow":"degraded",
            "journal_write_failed":"degraded; no acknowledgement","authoritative_fixture_parses":3}


if __name__=="__main__":
    if "--interrupt" in sys.argv[2:]:
        key=fixture_id("crash")
        with GapJournal(ROOT/"phase9-crash.jsonl",{key:digest(b'{"fixture":"authoritative output"}')}) as pending:
            pending.record(key,"offered")
            pending.record(key,"handoff")
            os._exit(79)
    plan,classification=phase8_plan()
    result={"healthy":reconcile_from_database(plan,classification),"failures":failure_cases()}
    private_file(ROOT/"phase9-results.json",canonical(result))
    print(json.dumps(result,indent=2))
    print("Independent journal, outage, overflow, crash restart, tampering and durable receipt reconciliation PASS")
