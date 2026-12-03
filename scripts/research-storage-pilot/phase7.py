"""Exactly 120 fixture deliveries against the isolated durable receipt path."""
from __future__ import annotations

import io
from datetime import UTC, datetime
import json
import math
import os
import re
import statistics
import subprocess
import sys
from dataclasses import replace
from concurrent.futures import ThreadPoolExecutor
from tempfile import TemporaryDirectory
from email.message import Message
from pathlib import Path
from time import monotonic, perf_counter
from typing import Any
from unittest.mock import patch

import psycopg

from durable_evidence import DurableHttpSink, private_connection, receipt_parameters
from phase6 import BASELINE, baseline, digest, inventory, rejects, require, row, storage, unsigned_http
from sporting_life.client import EvidencePersistenceError, ResponseEvidence, SportingLifeClient
from sporting_life.extract import fetch_json_data, fetch_page_next_data

ROOT = Path(sys.argv[1]).resolve()
SCHEMA = "research_source_evidence"
REVISION = "phase7-recorded-json-v1"
EXPECTED_MANIFEST = "dc5cc063880190e251c21e884e2509bef18d0935838155ad6b8f52f0a5428322"
EXPECTED_ARCHIVE = "ddac1e33f3bdcbeef85f0aa97eda7d04727cd0a9feaa9e01660be6faa7fef40c"
# 08:00 start to 08:10 first retry, less the slowest measured successful morning run.
WINDOW_SECONDS = 600 - 366.417
REQUEST_SPACING = 1
TRANSACTION_SECONDS = 1.5

LINK_SCHEMA = """
CREATE TABLE research_source_evidence.archive_http_replay (
  request_id uuid PRIMARY KEY REFERENCES research_source_evidence.http_receipt,
  delivery integer UNIQUE NOT NULL CHECK(delivery BETWEEN 1 AND 120),
  capture_id bigint NOT NULL REFERENCES research_archive_audit.capture_review,
  source_id text NOT NULL,
  archive_import_id uuid NOT NULL,
  source_type text NOT NULL CHECK(source_type IN ('racecard-next-data','full-result-next-data')),
  archive_match boolean NOT NULL
);
CREATE VIEW research_source_evidence.replayed_archive_settlement AS
SELECT replay.request_id, review.event_id
FROM research_source_evidence.archive_http_replay replay
JOIN research_pilot.settlement_event event ON event.capture_id=replay.capture_id
JOIN research_archive_audit.result_review review ON review.event_id=event.id
WHERE replay.source_type='full-result-next-data' AND replay.archive_match
  AND review.classification='archive_corroborated'
  AND review.details#>>'{reference,id}'=replay.archive_import_id::text;
CREATE TRIGGER immutable_replay BEFORE UPDATE OR DELETE ON research_source_evidence.archive_http_replay
FOR EACH ROW EXECUTE FUNCTION research_pilot.reject_mutation();
CREATE TRIGGER immutable_replay_table BEFORE TRUNCATE ON research_source_evidence.archive_http_replay
FOR EACH STATEMENT EXECUTE FUNCTION research_pilot.reject_mutation();
"""


def recorded_sources() -> tuple[bytes, list[dict[str, Any]]]:
    raw = (ROOT/"fixtures/input.json").read_bytes()
    require(digest(raw)==EXPECTED_MANIFEST,"input manifest digest")
    manifest=json.loads(raw)
    archive=(ROOT/"code/sporting-life.ndjson").read_bytes()
    require(digest(archive)==manifest["archive_export_sha256"]==EXPECTED_ARCHIVE,"archive projection digest")
    archived={r["raceId"]:r for r in map(json.loads,archive.splitlines())}
    deliveries=manifest["deliveries"]
    require(len(deliveries)==120,"expected 120 recorded deliveries")
    for seq,entry in enumerate(deliveries,1):
        require(entry["delivery"]==seq,"unexpected delivery ordering")
        name=entry["filename"]
        require(Path(name).name==name,"unsafe recorded fixture name")
        body=(ROOT/"fixtures"/name).read_bytes()
        require(digest(body)==entry["sha256"] and len(body)==entry["bytes"],"recorded fixture bytes mismatch")
        document=json.loads(body)
        race=document["props"]["pageProps"]["race"]
        source=archived[entry["race_id"]]
        original=[item for item in source["imports"] if item["type"]==entry["kind"]]
        require(len(original)==1,"ambiguous source import identity")
        item=original[0]
        require(
            item["id"]==entry["import_id"] and item["sourceId"]==entry["source_id"]
            and str(race["race_summary"]["race_summary_reference"]["id"])==entry["source_id"]
            and (race==item["race"])==entry["archive_match"],
            "recorded fixture disagrees with its source identity or match classification",
        )
        entry["body"]=body
        entry["document"]=document
    return raw,deliveries


class FixtureResponse(io.BytesIO):
    status=200
    def __init__(self, body: bytes, url: str):
        super().__init__(body)
        self.url=url
        self.headers=Message()
        self.headers["Content-Type"]="application/json; charset=utf-8"

    def geturl(self) -> str:
        return self.url


def timings(values: list[float]) -> dict[str,float]:
    return {"median_ms":statistics.median(values),
            "p95_ms":sorted(values)[math.ceil(len(values)*0.95)-1],"max_ms":max(values)}


def bound(deadline: float, remaining: int) -> None:
    # Reserve a full transaction window and the remaining scheduled inter-request gaps.
    if monotonic()+max(0,remaining-1)*REQUEST_SPACING+TRANSACTION_SECONDS>=deadline:
        raise TimeoutError("Fewer seconds remain than the reserved collection and durability window")


def bounded_session(conn: psycopg.Connection) -> None:
    conn.execute("SET statement_timeout='1s'; SET lock_timeout='250ms'; SET transaction_timeout='1500ms'")
    require(row(conn,"SELECT current_setting('transaction_timeout')")=="1500ms","unbounded transaction")


def protected_state(conn: psycopg.Connection) -> Any:
    return row(conn,"""
        SELECT jsonb_build_object('capture',(SELECT encode(sha256(convert_to(coalesce(string_agg(to_jsonb(c)::text,'' ORDER BY id),''),'UTF8')),'hex') FROM research_pilot.capture c),
          'runner',(SELECT encode(sha256(convert_to(coalesce(string_agg(to_jsonb(r)::text,'' ORDER BY capture_id,runner_id),''),'UTF8')),'hex') FROM research_pilot.runner r),
          'quote',(SELECT encode(sha256(convert_to(coalesce(string_agg(to_jsonb(q)::text,'' ORDER BY capture_id,runner_id,sequence),''),'UTF8')),'hex') FROM research_pilot.quotation q),
          'decision',(SELECT encode(sha256(convert_to(coalesce(string_agg(to_jsonb(d)::text,'' ORDER BY capture_id,version),''),'UTF8')),'hex') FROM research_pilot.decision d),
          'settlement',(SELECT encode(sha256(convert_to(coalesce(string_agg(to_jsonb(s)::text,'' ORDER BY id),''),'UTF8')),'hex') FROM research_pilot.settlement_event s),
          'registry',(SELECT jsonb_agg(to_jsonb(r) ORDER BY id) FROM research_admission.registration r))
    """)


def replay(conn: psycopg.Connection, deliveries: list[dict[str, Any]]) -> dict[str, Any]:
    sink=DurableHttpSink(conn)
    plain=SportingLifeClient(request_delay_seconds=0)
    baseline_latency: list[float]=[]
    actual_latency: list[float]=[]
    persistence: list[float]=[]
    commit_exit: list[float]=[]
    received: list[ResponseEvidence]=[]
    last_returned=0.0
    original_execute=conn.execute

    def trace_statement(*args: Any, **kwargs: Any) -> Any:
        nonlocal last_returned
        result=original_execute(*args,**kwargs)
        last_returned=perf_counter()
        return result

    def persist(evidence: ResponseEvidence) -> None:
        bound(deadline,1)
        begin=perf_counter()
        with patch.object(conn,"execute",side_effect=trace_statement):
            require(sink.persist(evidence)=="stored","new delivery returned replay unexpectedly")
        ended=perf_counter()
        persistence.append((ended-begin)*1000)
        commit_exit.append((ended-last_returned)*1000)
        received.append(evidence)

    hooked=SportingLifeClient(request_delay_seconds=REQUEST_SPACING,evidence_sink=persist,parser_revision=REVISION)
    # Establish the comparator on the exact same bytes outside the paced run.
    for entry in deliveries:
        url=f"https://fixture.invalid/{entry['kind']}/{entry['source_id']}"
        # These are saved __NEXT_DATA__ documents. The HTML shell is only a
        # parser-equivalence fixture; it is never recorded or admitted.
        html=b'<html><script id="__NEXT_DATA__">'+entry["body"]+b'</script></html>'
        with patch("sporting_life.client.urlopen",return_value=FixtureResponse(html,url)):
            expected=fetch_page_next_data(url,plain)
        with patch("sporting_life.client.urlopen",return_value=FixtureResponse(entry["body"],url)):
            start=perf_counter()
            snapshot=json.loads(plain.get_text(url))
            baseline_latency.append((perf_counter()-start)*1000)
        require(snapshot==expected==entry["document"],"unhooked fixture parse mismatch")
        entry["baseline_parsed"]=snapshot

    before=storage(conn)
    wal_before=row(conn,"SELECT pg_current_wal_insert_lsn()::text")
    present=set(row(conn,f"SELECT array_agg(sha256) FROM {SCHEMA}.content"))
    initial=perf_counter()
    deadline=monotonic()+WINDOW_SECONDS
    with private_connection(ROOT,"research_pilot") as observer:
        bounded_session(observer)
        for entry in deliveries:
            remaining=121-entry["delivery"]
            bound(deadline,remaining)
            url=f"https://fixture.invalid/{entry['kind']}/{entry['source_id']}"
            dispatch=0.0
            def deliver(*_args: Any,**_kwargs: Any) -> FixtureResponse:
                nonlocal dispatch
                dispatch=perf_counter()
                return FixtureResponse(entry["body"],url)
            try:
                with patch("sporting_life.client.urlopen",side_effect=deliver):
                    payload=json.loads(hooked.get_text(url))
                actual_latency.append((perf_counter()-dispatch)*1000)
                require(payload==entry["baseline_parsed"],"parser, identity or quote mismatch")
                receipt=received[-1]
                require(receipt.sha256==entry["sha256"] and receipt.body==entry["body"],"callback bytes mismatch")
                saved=observer.execute(
                    f"""SELECT h.content_sha256,h.durable_ack,c.bytes FROM {SCHEMA}.http_receipt h
                        JOIN {SCHEMA}.content c ON c.sha256=h.content_sha256 WHERE request_id=%s""".encode(),
                    (receipt.request_id,),
                ).fetchone()
                require(saved==(entry["sha256"],True,entry["body"]),"independent reader could not verify committed bytes")
                result=conn.execute(f"""
                    INSERT INTO {SCHEMA}.archive_http_replay
                    SELECT %s,%s,c.id,%s,%s,%s,%s FROM research_pilot.capture c
                    JOIN research_archive_audit.capture_review a ON a.capture_id=c.id
                    WHERE c.race_id=%s AND c.header->>'sourceId'=%s RETURNING request_id
                    """.encode(),(receipt.request_id,entry["delivery"],entry["source_id"],entry["import_id"],
                                  entry["kind"],entry["archive_match"],entry["race_id"],entry["source_id"])).fetchone()
                require(result is not None,"no exact archived capture association")
                bound(deadline,1)
            except Exception as error:
                raise RuntimeError(f"Rehearsal aborted at delivery {entry['delivery']} of 120: {error}") from error
            if entry["delivery"]%30==0:
                print(f"{entry['delivery']}/120 verified",flush=True)
    elapsed=perf_counter()-initial
    hashes={entry["sha256"]:entry["bytes"] for entry in deliveries}
    logical=sum(entry["bytes"] for entry in deliveries)
    new=sum(size for key,size in hashes.items() if key not in present)
    require(len({r.request_id for r in received})==len(received)==120,"duplicate or missing delivery receipts")
    return {"receipts":len(received),"failed":0,"retried":0,"unhooked":timings(baseline_latency),
            "end_to_end_after_pacing":timings(actual_latency),"sink_including_commit":timings(persistence),
            "commit_exit_upper_bound":timings(commit_exit),"elapsed_seconds":elapsed,"deadline_seconds":WINDOW_SECONDS,
            "deadline_remaining_seconds":deadline-monotonic(),"logical_bytes":logical,"unique_body_bytes":sum(hashes.values()),
            "new_body_bytes":new,"dedup_saved_bytes":logical-new,"content_receipt_growth_bytes":storage(conn)-before,
            "wal_bytes":row(conn,"SELECT pg_wal_lsn_diff(pg_current_wal_insert_lsn(),%s::pg_lsn)::bigint",(wal_before,)),
            "link_table_bytes":row(conn,f"SELECT pg_total_relation_size('{SCHEMA}.archive_http_replay'::regclass)")}


def slow_commit_probe(conn: psycopg.Connection) -> float:
    fixture=unsigned_http(b"phase7 synthetic slow commit")
    with private_connection(ROOT,"research_pilot") as worker:
        bounded_session(worker)
        conn.execute("""
          CREATE FUNCTION research_source_evidence.fixture_pause_commit() RETURNS trigger LANGUAGE plpgsql AS $$
          BEGIN
            IF NEW.parser_revision='phase7-block-commit' THEN PERFORM pg_sleep(3); END IF;
            RETURN NEW;
          END;
          $$;
          CREATE CONSTRAINT TRIGGER fixture_pause_commit AFTER INSERT ON research_source_evidence.http_receipt
            DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION research_source_evidence.fixture_pause_commit();
        """)
        try:
            started=perf_counter()
            failure=rejects(lambda: DurableHttpSink(worker)(replace(fixture,parser_revision="phase7-block-commit")),
                            psycopg.Error)
            elapsed=(perf_counter()-started)*1000
            require(getattr(failure,"sqlstate",None) in {"25P04","57014"}
                    or isinstance(failure,psycopg.OperationalError),
                    f"unexpected slow-commit failure: {failure}")
            require(900 <= elapsed <= 2500,"slow-commit failure escaped its bounded test window")
            require(not row(conn,f"SELECT EXISTS(SELECT FROM {SCHEMA}.http_receipt WHERE request_id=%s)",(fixture.request_id,)),
                    "timed-out commit left a receipt")
        finally:
            conn.execute("DROP TRIGGER fixture_pause_commit ON research_source_evidence.http_receipt; "
                         "DROP FUNCTION research_source_evidence.fixture_pause_commit()")
    return elapsed


def fault_probes(conn: psycopg.Connection) -> dict[str,float]:
    sink=DurableHttpSink(conn)
    results: dict[str,float]={}
    rejects(lambda: bound(monotonic(),1),TimeoutError,"remain")
    body=b'{"probe":"phase7 fault only"}'
    url="https://fixture.invalid/phase7-fault"

    def attempt(callback: Any) -> None:
        response=SportingLifeClient(request_delay_seconds=0,evidence_sink=callback,parser_revision=REVISION)
        with patch("sporting_life.client.urlopen",return_value=FixtureResponse(body,url)), patch(
            "sporting_life.extract.json.loads",side_effect=AssertionError("decoder invoked before durability")
        ):
            fetch_json_data(url,response)

    with TemporaryDirectory(prefix="racing-pilot.",dir="/tmp") as closed:
        directory=Path(closed)
        (directory/"socket").mkdir(mode=0o700)
        def missing(_receipt: ResponseEvidence) -> None:
            private_connection(directory,"research_pilot").close()
        start=perf_counter()
        out=rejects(lambda: attempt(missing),EvidencePersistenceError,"could not be persisted")
        require(isinstance(out.__cause__,psycopg.OperationalError),"unavailable database did not fail at connection")
        results["unavailable_ms"]=(perf_counter()-start)*1000

    lost: list[ResponseEvidence]=[]
    def lose_ack(receipt: ResponseEvidence) -> None:
        sink(receipt)
        lost.append(receipt)
        raise ConnectionResetError("fixture lost acknowledgement after commit")
    rejects(lambda: attempt(lose_ack),EvidencePersistenceError)
    start=perf_counter()
    require(sink.persist(lost[0])=="replay" and sink.persist(lost[0])=="replay","duplicate retry created receipts")
    results["lost_ack_two_retries_ms"]=(perf_counter()-start)*1000
    results["slow_commit_aborted_ms"]=slow_commit_probe(conn)
    corrupt=replace(unsigned_http(body),sha256="0"*64)
    rejects(lambda: sink.persist(corrupt),psycopg.Error,"invalid HTTP evidence hash")
    rolled_back=unsigned_http(b'{"probe":"phase7 interrupted transaction"}')
    with private_connection(ROOT,"research_pilot") as interrupted:
        bounded_session(interrupted)
        backend=row(interrupted,"SELECT pg_backend_pid()")
        def break_transaction() -> None:
            with interrupted.transaction():
                interrupted.execute("SET LOCAL synchronous_commit=on")
                interrupted.execute("SELECT research_source_evidence.persist_http(%s,%s)",receipt_parameters(rolled_back))
                require(row(conn,"SELECT pg_terminate_backend(%s,1000)",(backend,)),"fixture backend not terminated")
        rejects(break_transaction,psycopg.Error)
    require(not row(conn,"SELECT EXISTS(SELECT FROM research_source_evidence.http_receipt WHERE request_id=%s)",
                    (rolled_back.request_id,)),"interrupted receipt committed")
    start=perf_counter()
    require(sink.persist(rolled_back)=="stored","explicit retry after interruption failed")
    results["interruption_retry_ms"]=(perf_counter()-start)*1000

    shared=b'{"probe":"phase7 concurrent body"}'
    def write(receipt: ResponseEvidence) -> str:
        with private_connection(ROOT,"research_pilot") as parallel:
            bounded_session(parallel)
            return DurableHttpSink(parallel).persist(receipt)
    parallel_receipts=[unsigned_http(shared) for _ in range(8)]
    with ThreadPoolExecutor(max_workers=4) as workers:
        require(list(workers.map(write,parallel_receipts))==["stored"]*8,"concurrent writes did not all store")
    require(row(conn,"SELECT count(*) FROM research_source_evidence.http_receipt WHERE content_sha256=%s",
                (digest(shared),))==8,"concurrent distinct receipt IDs lost")
    return results


def shadow_inventory(conn: psycopg.Connection) -> Any:
    return row(conn,"""
      SELECT jsonb_build_object(
        'replay',(SELECT jsonb_agg(jsonb_build_object('link',to_jsonb(r),'receipt',to_jsonb(h))
                                  ORDER BY r.delivery)
          FROM research_source_evidence.archive_http_replay r
          LEFT JOIN research_source_evidence.http_receipt h USING(request_id)),
        'events',(SELECT jsonb_agg(to_jsonb(e) ORDER BY request_id,event_id)
          FROM research_source_evidence.replayed_archive_settlement e))
    """)


def verify_restored(conn: psycopg.Connection, all_evidence: Any, replay_state: Any, frozen: Any,
                    deliveries: list[dict[str, Any]]) -> None:
    require(inventory(conn)==all_evidence,"missing or corrupted receipt evidence")
    require(protected_state(conn)==frozen and baseline(conn)==BASELINE,"frozen evidence or finance changed")
    require(shadow_inventory(conn)==replay_state,"archive replay linkage changed")
    for entry in deliveries:
        saved=conn.execute("""
            SELECT h.content_sha256,h.durable_ack,c.bytes FROM research_source_evidence.archive_http_replay r
            JOIN research_source_evidence.http_receipt h USING(request_id)
            JOIN research_source_evidence.content c ON c.sha256=h.content_sha256 WHERE r.delivery=%s
        """,(entry["delivery"],)).fetchone()
        require(saved==(entry["sha256"],True,entry["body"]),f"restore body {entry['delivery']} differs")


def recovery(conn: psycopg.Connection, replica: psycopg.Connection, input_bytes: bytes,
             deliveries: list[dict[str, Any]], frozen: Any) -> dict[str,Any]:
    destination=ROOT/"phase7-recovery"
    destination.mkdir(mode=0o700)
    dump=destination/"research.dump"
    all_evidence=inventory(conn)
    replay_state=shadow_inventory(conn)
    rows=replay_state["replay"]
    events=replay_state["events"]
    require(len(rows)==120 and all(row["receipt"]["durable_ack"] for row in rows),"durable coverage")
    rejected={item["link"]["request_id"] for item in rows if not item["link"]["archive_match"]}
    require(len(rejected)==2 and not any(ev["request_id"] in rejected for ev in events),"mismatched source admitted")
    env={"PATH":os.environ["PATH"],"LC_ALL":"C","PGTZ":"UTC"}
    start=perf_counter()
    subprocess.run(["pg_dump","-h",str(ROOT/"socket"),"-p","55493","-U","pilot_owner","-d","research_pilot","-Fc",
                    "-n","research_pilot","-n","research_admission","-n","research_archive_audit","-n",SCHEMA,
                    "-f",str(dump)],env=env,check=True)
    dump_ms=(perf_counter()-start)*1000
    package_files={
        "recorded-input.json":input_bytes,
        "restore-roles.sql":(ROOT/"phase6-recovery/restore-roles.sql").read_bytes(),
    }
    for name in ("trial-timing.json","trial-metrics.json"):
        artifact=ROOT/name
        if artifact.is_file():
            package_files[name]=artifact.read_bytes()
    for name,content in package_files.items():
        (destination/name).write_bytes(content)
    hashes={file.name:digest(file.read_bytes()) for file in destination.iterdir()}
    manifest=json.dumps({"version":7,"baseline":BASELINE,"frozen":frozen,"evidence":all_evidence,
                         "shadow":replay_state,"files":hashes},sort_keys=True).encode()
    (destination/"manifest.json").write_bytes(manifest)
    require(all(digest((destination/name).read_bytes())==expected for name,expected in hashes.items()),
            "package checksum")
    start=perf_counter()
    subprocess.run(["pg_restore","-h",str(ROOT/"restore-socket"),"-p","55494","-U","pilot_owner","-d","phase6_restore",
                    "--exit-on-error","--single-transaction",str(dump)],env=env,check=True)
    restore_ms=(perf_counter()-start)*1000
    verify_restored(replica,all_evidence,replay_state,frozen,deliveries)
    with replica.transaction(force_rollback=True):
        replica.execute("ALTER TABLE research_source_evidence.http_receipt DISABLE TRIGGER ALL")
        replica.execute("""DELETE FROM research_source_evidence.http_receipt
          WHERE request_id=(SELECT request_id FROM research_source_evidence.archive_http_replay WHERE delivery=1)""")
        rejects(lambda: verify_restored(replica,all_evidence,replay_state,frozen,deliveries),AssertionError,"missing or corrupted")
    with replica.transaction(force_rollback=True):
        replica.execute("ALTER TABLE research_source_evidence.content DISABLE TRIGGER USER")
        replica.execute("ALTER TABLE research_source_evidence.content DROP CONSTRAINT content_check")
        replica.execute("""UPDATE research_source_evidence.content SET bytes='corrupt'::bytea
          WHERE sha256=(SELECT h.content_sha256 FROM research_source_evidence.http_receipt h
          JOIN research_source_evidence.archive_http_replay r USING(request_id) WHERE r.delivery=1)""")
        rejects(lambda: verify_restored(replica,all_evidence,replay_state,frozen,deliveries),AssertionError,"missing or corrupted")
    verify_restored(replica,all_evidence,replay_state,frozen,deliveries)
    return {"manifest":str(destination/"manifest.json"),"manifest_sha256":digest(manifest),
            "dump_sha256":hashes["research.dump"],"dump_bytes":dump.stat().st_size,
            "dump_ms":dump_ms,"restore_ms":restore_ms,"settlement_event_links":len(events),
            "result_deliveries_with_links":len({e["request_id"] for e in events}),
            "distinct_result_events":len({e["event_id"] for e in events})}


def wal_timing(conn: psycopg.Connection, deliveries: list[dict[str,Any]], baseline_conn: psycopg.Connection) -> dict[str,Any]:
    """Recover observed receipt-to-WAL intervals without delivering the batch again."""
    rows=conn.execute("""
        SELECT r.delivery,h.observed_at,h.xmin::text,r.xmin::text,h.content_sha256
          FROM research_source_evidence.archive_http_replay r
          JOIN research_source_evidence.http_receipt h USING(request_id)
         ORDER BY r.delivery
    """).fetchall()
    require(len(rows)==120,"cannot finish an incomplete receipt batch")
    wal=(ROOT/"trial-wal.log").read_bytes()
    xid_set={xid for record in rows for xid in (record[2],record[3])}
    commits: dict[str,tuple[datetime,int]]={}
    first_lsn: int | None=None
    for line in wal.decode().splitlines():
        match=re.search(r"tx:\s+(\d+), lsn: ([A-F0-9]+)/([A-F0-9]+),",line)
        if match is None or match[1] not in xid_set:
            continue
        position=int(match[2],16)*(1<<32)+int(match[3],16)
        first_lsn=position if first_lsn is None else min(first_lsn,position)
        timestamp=re.search(r"desc: COMMIT (\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d+) GMT",line)
        if timestamp:
            commits[match[1]]=(datetime.fromisoformat(timestamp[1]).replace(tzinfo=UTC),position)
    require(set(commits)==xid_set and first_lsn is not None,"WAL does not contain every trial commit")
    assert first_lsn is not None
    receipt_lag: list[float]=[]
    bounds: list[float]=[]
    samples: list[dict[str,Any]]=[]
    for entry,(seq,observed,receipt_xid,link_xid,key) in zip(deliveries,rows,strict=True):
        require(seq==entry["delivery"] and entry["sha256"]==key,"WAL receipt does not match the recorded body")
        receipt_at,receipt_lsn=commits[receipt_xid]
        link_at,link_lsn=commits[link_xid]
        require(observed<=receipt_at<=link_at,"WAL timing order")
        receipt_lag.append((receipt_at-observed).total_seconds()*1000)
        bounds.append((link_at-observed).total_seconds()*1000)
        samples.append({"delivery":seq,"receipt_commit_xid":receipt_xid,"link_commit_xid":link_xid,
                        "observed_at":observed.isoformat(),"receipt_wal_at":receipt_at.isoformat(),
                        "link_wal_at":link_at.isoformat(),"receipt_lsn":receipt_lsn,"link_lsn":link_lsn})
    elapsed=(commits[rows[-1][3]][0]-rows[0][1]).total_seconds()
    comparator: list[float]=[]
    plain=SportingLifeClient(request_delay_seconds=0)
    for entry in deliveries:
        url=f"https://fixture.invalid/{entry['kind']}/{entry['source_id']}"
        with patch("sporting_life.client.urlopen",return_value=FixtureResponse(entry["body"],url)):
            start=perf_counter()
            data=json.loads(plain.get_text(url))
            comparator.append((perf_counter()-start)*1000)
        require(data==entry["document"],"unhooked benchmark document mismatch")
    hashes={entry["sha256"]:entry["bytes"] for entry in deliveries}
    logical=sum(entry["bytes"] for entry in deliveries)
    initial=set(row(baseline_conn,f"SELECT array_agg(sha256) FROM {SCHEMA}.content"))
    new=sum(size for key,size in hashes.items() if key not in initial)
    require(elapsed<WINDOW_SECONDS,"observed replay exceeded deadline")
    (ROOT/"trial-timing.json").write_text(json.dumps({"source_wal_sha256":digest(wal),"samples":samples},indent=2))
    return {"receipts":120,"failed":0,"retried":0,"unhooked_repeat":timings(comparator),
            "receipt_to_commit_record":timings(receipt_lag),"receipt_to_verified_link_commit":timings(bounds),
            "observed_elapsed_seconds":elapsed,"deadline_seconds":WINDOW_SECONDS,"observed_remaining_seconds":WINDOW_SECONDS-elapsed,
            "logical_bytes":logical,"unique_body_bytes":sum(hashes.values()),"new_body_bytes":new,
            "dedup_saved_bytes":logical-new,"content_receipt_growth_bytes":storage(conn)-storage(baseline_conn),
            "wal_span_bytes":max(lsn for _,lsn in commits.values())-first_lsn,
            "link_table_bytes":row(conn,f"SELECT pg_total_relation_size('{SCHEMA}.archive_http_replay'::regclass)")}


def finish_existing(conn: psycopg.Connection, replica: psycopg.Connection, deliveries: list[dict[str,Any]]) -> tuple[Any,Any]:
    # The restore instance is already guarded. This additional database is a
    # Phase 6 baseline clone in that same disposable instance.
    with psycopg.connect(host=replica.info.host,port=replica.info.port,user="pilot_owner",dbname="phase7_baseline",
                         connect_timeout=2,autocommit=True) as base:
        require(row(base,"SELECT current_setting('data_directory')")==row(replica,"SELECT current_setting('data_directory')"),
                "baseline clone outside private restore cluster")
        require(baseline(base)==BASELINE,"baseline clone changed")
        frozen=protected_state(base)
        require(frozen==protected_state(conn),"current frozen records differ from the baseline clone")
        return frozen,wal_timing(conn,deliveries,base)


def main() -> None:
    raw,deliveries=recorded_sources()
    with private_connection(ROOT,"research_pilot") as conn, private_connection(ROOT,"phase6_restore") as replica:
        frozen=protected_state(conn)
        require(baseline(conn)==BASELINE,"Phase 6 finance did not reproduce")
        if "--finish" in sys.argv[2:]:
            frozen,result=finish_existing(conn,replica,deliveries)
        else:
            conn.execute(LINK_SCHEMA)
            bounded_session(conn)
            result=replay(conn,deliveries)
        (ROOT/"trial-metrics.json").write_text(json.dumps(result,indent=2))
        print("120/120 completed before fault probes",flush=True)
        bounded_session(conn)
        failures=fault_probes(conn)
        conn.execute("RESET statement_timeout; RESET lock_timeout; RESET transaction_timeout")
        package=recovery(conn,replica,raw,deliveries,frozen)
        print(json.dumps({"trial":result,"failure_probes":failures,"package":package},indent=2))
        print("120 recorded deliveries, frozen baseline and independent recovery PASS")


if __name__=="__main__":
    main()
