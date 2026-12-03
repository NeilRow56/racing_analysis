"""Bounded recorded-response rehearsal. No production HTTP or database clients are used."""
from __future__ import annotations

import hashlib
import io
import json
import math
import os
import socket
import statistics
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from dataclasses import replace
from datetime import UTC, datetime, timedelta
from email.message import Message
from pathlib import Path
from tempfile import TemporaryDirectory
from time import perf_counter, sleep
from typing import Any, Callable
from unittest.mock import patch
from uuid import uuid4

import psycopg

from durable_evidence import Database, DurableHttpSink, private_connection, receipt_parameters
from sporting_life.client import EvidencePersistenceError, ResponseEvidence, SportingLifeClient
from sporting_life.extract import fetch_page_next_data

SCHEMA = "research_source_evidence"
BASE = "research_pilot"
URL = "https://fixture.invalid/recorded-response"
REVISION = "phase6-fixture-parser-v1"
BASE_HEAD = "1bd2f1f2b1624ccfec2110fedcf287c40b5af888"
ROOT = Path(sys.argv[1]).resolve()


def encode(value: Any) -> bytes:
    return json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":")).encode()


def digest(body: bytes) -> str:
    return hashlib.sha256(body).hexdigest()


def now() -> str:
    return datetime.now(UTC).isoformat()


def render(payload: Any) -> bytes:
    return b'<html><script id="__NEXT_DATA__">' + encode(payload) + b"</script></html>"


class Response(io.BytesIO):
    status = 200

    def __init__(self, body: bytes):
        super().__init__(body)
        self.headers = Message()
        self.headers["Content-Type"] = "text/html; charset=utf-8"

    def geturl(self) -> str:
        return URL


def transport(sink: Callable[[ResponseEvidence], None] | None = None) -> SportingLifeClient:
    return SportingLifeClient(request_delay_seconds=0, evidence_sink=sink,
                              parser_revision=REVISION if sink else None)


def parse(body: bytes, client: SportingLifeClient) -> Any:
    with patch("sporting_life.client.urlopen", return_value=Response(body)):
        return fetch_page_next_data(URL, client)


def row(conn: psycopg.Connection, command: str, params: tuple[Any, ...] = ()) -> Any:
    result = conn.execute(command.encode(), params).fetchone()
    assert result is not None
    return result[0]


def require(condition: bool, message: str) -> None:
    if not condition:
        raise AssertionError(message)


def rejects(action: Callable[[], Any], exception: type[BaseException], text: str = "") -> BaseException:
    try:
        action()
    except exception as exc:
        require(text in str(exc), f"unexpected rejection: {exc}")
        return exc
    raise AssertionError(f"expected {exception.__name__}")


def unsigned_http(body: bytes) -> ResponseEvidence:
    return ResponseEvidence(str(uuid4()), "https://fixture.invalid/path-sha256/" + digest(b"/fixture"),
                            200, now(), "text/html", None, "utf-8", REVISION, True, digest(body), body)


BASELINE = {
    "counts": [166, 1773, 5319, 473, 76, 228],
    "financial": [
        ["AW_PROFIT_V1", 122, 31, "122", "134.5709595959595968", "12.5709595959595969"],
        ["AW_PROFIT_V3", 105, 23, "105", "82.9459595959595968", "-22.0540404040404031"],
        ["AW_TISSUE_V3", 158, 31, "158", "143.8593240093240108", "-14.14067599067598914"],
    ],
}


def baseline(conn: psycopg.Connection) -> Any:
    return row(conn, """
        SELECT jsonb_build_object('counts',jsonb_build_array(
        (SELECT count(*) FROM research_pilot.capture),(SELECT count(*) FROM research_pilot.runner),
        (SELECT count(*) FROM research_pilot.quotation),(SELECT count(*) FROM research_pilot.decision),
        (SELECT count(*) FROM research_pilot.decision WHERE runner_id IS NULL),
        (SELECT count(*) FROM research_pilot.settlement_event)),
        'financial',(SELECT jsonb_agg(jsonb_build_array(version,bets,winners,stakes::text,gross_returns::text,profit::text)
          ORDER BY version) FROM research_pilot.financial_summary))
    """)


def storage(conn: psycopg.Connection) -> int:
    return row(conn, """
        SELECT sum(pg_total_relation_size(c.oid))::bigint FROM pg_class c
          JOIN pg_namespace n ON n.oid=c.relnamespace
         WHERE n.nspname='research_source_evidence' AND c.relname IN ('content','http_receipt')
    """)


def benchmark(conn: psycopg.Connection) -> list[dict[str, Any]]:
    source = (ROOT / "code/sporting-life.ndjson").read_bytes()
    require(digest(source) == "ddac1e33f3bdcbeef85f0aa97eda7d04727cd0a9feaa9e01660be6faa7fef40c",
            "archive projection hash")
    surfaces: dict[str, list[tuple[bytes, Any]]] = {"racecard-next-data": [], "full-result-next-data": []}
    for line in source.splitlines():
        for item in json.loads(line)["imports"]:
            if item["race"] is not None and item["type"] in surfaces:
                payload = {"props": {"pageProps": {"race": item["race"]}}}
                surfaces[item["type"]].append((render(payload), payload))
    samples: list[tuple[bytes, Any]] = []
    for population in surfaces.values():
        population.sort(key=lambda entry: len(entry[0]))
        samples.extend(population[round(i * (len(population) - 1) / 11)] for i in range(12))
    # Warm each mode with the same data class. Keep those receipts out of measured growth.
    probe = render({"warmup": True})
    recorded: list[ResponseEvidence] = []
    sink = DurableHttpSink(conn)
    clients = {"unhooked": transport(), "memory": transport(recorded.append), "durable": transport(sink)}
    for client in clients.values():
        require(parse(probe, client) == {"warmup": True}, "warm-up parser mismatch")
    outcomes: list[dict[str, Any]] = []
    for name, client in clients.items():
        before = storage(conn)
        wal = row(conn, "SELECT pg_current_wal_insert_lsn()::text")
        laps: list[float] = []
        for body, expected in samples * 5:
            begin = perf_counter()
            document = parse(body, client)
            laps.append((perf_counter() - begin) * 1000)
            require(document == expected, f"{name} parser mismatch")
        after = storage(conn)
        written = row(conn, "SELECT pg_wal_lsn_diff(pg_current_wal_insert_lsn(), %s::pg_lsn)::bigint", (wal,))
        distinct = sum(len(body) for body, _ in samples)
        logical = distinct * 5
        outcomes.append({"mode": name, "samples": len(laps), "median_ms": statistics.median(laps),
                         "p95_ms": sorted(laps)[math.ceil(len(laps)*0.95)-1], "max_ms": max(laps),
                         "input_bytes": logical, "new_body_bytes": distinct if name == "durable" else 0,
                         "duplicate_bytes_saved": logical-distinct if name == "durable" else 0,
                         "relation_growth_bytes": after-before, "wal_bytes": written,
                         "min_body": min(len(body) for body, _ in samples),
                         "max_body": max(len(body) for body, _ in samples)})
    return outcomes


def exists(conn: psycopg.Connection, receipt: ResponseEvidence) -> bool:
    return row(conn, f"SELECT EXISTS(SELECT FROM {SCHEMA}.http_receipt WHERE request_id=%s)", (receipt.request_id,))


def fail_closed(callback: Callable[[ResponseEvidence], None], body: bytes) -> BaseException:
    return rejects(lambda: parse(body, transport(callback)), EvidencePersistenceError)


def failures(conn: psycopg.Connection) -> dict[str, Any]:
    sink = DurableHttpSink(conn)
    recovery: dict[str, Any] = {}
    receipt = unsigned_http(render({"fixture": "idempotence"}))
    require(sink.persist(receipt) == "stored" and sink.persist(receipt) == "replay", "retry produced duplicate")
    changed = replace(receipt, body=b"changed", sha256=digest(b"changed"))
    rejects(lambda: sink.persist(changed), psycopg.Error, "conflicting HTTP receipt")
    require(sink.persist(replace(changed, request_id=str(uuid4()))) == "stored", "revised bytes not stored")
    rejects(lambda: sink.persist(replace(receipt, sha256="0"*64)), psycopg.Error, "invalid HTTP evidence hash")

    with conn.transaction(force_rollback=True):
        rejects(lambda: sink.persist(receipt), RuntimeError, "idle")
    with conn.transaction():
        conn.execute("SET LOCAL ROLE pilot_durable_sink")
        conn.execute("SET LOCAL synchronous_commit=off")
        rejects(lambda: conn.execute(f"SELECT {SCHEMA}.persist_http(%s,%s)", receipt_parameters(receipt)),
                psycopg.Error, "durable receipt settings required")
    isolated_invalid = render({"fixture": "rollback"})
    error = fail_closed(lambda seen: sink(replace(seen,status=99)), isolated_invalid)
    require(isinstance(error.__cause__, psycopg.errors.CheckViolation), "expected transaction rollback")
    require(not row(conn, f"SELECT EXISTS(SELECT FROM {SCHEMA}.content WHERE sha256=%s)", (digest(isolated_invalid),)),
            "rollback leaked an orphan byte object")

    # Failure after commit is simulated at the client handoff, not by claiming a WAL failure.
    committed: list[ResponseEvidence] = []
    def lost_ack(seen: ResponseEvidence) -> None:
        sink(seen)
        committed.append(seen)
        raise ConnectionResetError("simulated loss after COMMIT")
    fail_closed(lost_ack, render({"fixture": "lost-ack"}))
    require(exists(conn,committed[0]), "committed evidence missing")
    begin = perf_counter()
    require(sink.persist(committed[0]) == "replay", "commit acknowledgement retry not idempotent")
    recovery["post_commit_retry_ms"] = (perf_counter()-begin)*1000

    # Bound the prototype without touching filesystem capacity or existing rows.
    oversized = render({"fixture":"quota", "padding":"x"*2048})
    conn.execute(f"ALTER TABLE {SCHEMA}.content ADD CONSTRAINT phase6_fixture_capacity CHECK (octet_length(bytes)<=1024) NOT VALID")
    try:
        require(isinstance(fail_closed(sink,oversized).__cause__, psycopg.errors.CheckViolation),
                "capacity barrier did not stop parsing")
    finally:
        conn.execute(f"ALTER TABLE {SCHEMA}.content DROP CONSTRAINT phase6_fixture_capacity")
    require(not row(conn, f"SELECT EXISTS(SELECT FROM {SCHEMA}.content WHERE sha256=%s)",(digest(oversized),)),
            "capacity failure leaked bytes")

    # No listener, then a private Unix listener which deliberately never speaks PostgreSQL.
    with TemporaryDirectory(prefix="racing-pilot.",dir="/tmp") as directory:
        missing = Path(directory)
        (missing/"socket").mkdir(mode=0o700)
        def unavailable(_seen: ResponseEvidence) -> None:
            private_connection(missing,"research_pilot").close()
        missing_error = fail_closed(unavailable,render({})).__cause__
        require(isinstance(missing_error,psycopg.OperationalError),f"expected connection failure: {missing_error!r}")
        listener = socket.socket(socket.AF_UNIX)
        with listener:
            listener.bind(str(missing/"socket/.s.PGSQL.55493"))
            listener.listen()
            begin = perf_counter()
            timeout = fail_closed(unavailable,render({}))
            recovery["connection_timeout_ms"] = (perf_counter()-begin)*1000
            require("timeout" in str(timeout.__cause__).lower(), "expected libpq timeout")

    # Kill the disposable PostgreSQL backend after insertion and before COMMIT.
    interrupted: list[ResponseEvidence] = []
    with private_connection(ROOT,"research_pilot") as doomed:
        backend = row(doomed,"SELECT pg_backend_pid()")
        def kill_before_commit(seen: ResponseEvidence) -> None:
            interrupted.append(seen)
            with doomed.transaction():
                doomed.execute("SET LOCAL synchronous_commit=on")
                doomed.execute(f"SELECT {SCHEMA}.persist_http(%s,%s)",receipt_parameters(seen))
                require(row(conn,"SELECT pg_terminate_backend(%s,1000)",(backend,)),"backend failed to stop")
        error = fail_closed(kill_before_commit,render({"fixture":"interrupted-backend"}))
        require(isinstance(error.__cause__,psycopg.Error), "backend termination must block decode")
    begin = perf_counter()
    require(not exists(conn,interrupted[0]),"interrupted insert was visible")
    require(sink.persist(interrupted[0])=="stored" and sink.persist(interrupted[0])=="replay","restart retry failed")
    recovery["backend_failure_recovery_ms"]=(perf_counter()-begin)*1000

    # Kill the fixture process after its uncommitted receipt, then retry on a new connection.
    child_id = str(uuid4())
    child = subprocess.Popen([sys.executable,"-B",__file__,str(ROOT),"--interrupt",child_id],
                             stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    try:
        assert child.stdout is not None
        require(child.stdout.readline().strip()=="inserted","fixture worker did not reach its uncommitted write")
        child.kill()
    finally:
        if child.poll() is None:
            child.kill()
        child.communicate(timeout=5)
    require(not row(conn, f"SELECT EXISTS(SELECT FROM {SCHEMA}.http_receipt WHERE request_id=%s)",(child_id,)),
            "terminated fixture process promoted an uncommitted receipt")

    invalid=unsigned_http(b"<html>not a racecard</html>")
    require(sink.persist(invalid)=="stored","invalid parser input should retain its evidence")
    rejects(lambda: parse(invalid.body,transport(sink)),RuntimeError,"No __NEXT_DATA__")
    undecodable: list[ResponseEvidence] = []
    def retain_bad_encoding(seen: ResponseEvidence) -> None:
        sink(seen)
        undecodable.append(seen)
    rejects(lambda: parse(b"\xff",transport(retain_bad_encoding)),UnicodeDecodeError)
    require(exists(conn,undecodable[0]),"invalid UTF-8 did not retain a durable receipt")
    def concurrent(_:int) -> None:
        with private_connection(ROOT,"research_pilot") as isolated:
            require(fetch_page_next_data(URL,transport(DurableHttpSink(isolated)))=={"parallel":True},
                    "parallel parse failed")
    with (patch("sporting_life.client.urlopen", side_effect=lambda *args, **kwargs: Response(render({"parallel":True}))),
          ThreadPoolExecutor(max_workers=4) as executor):
        list(executor.map(concurrent,range(12)))
    parallel_sha=digest(render({"parallel":True}))
    require(row(conn, f"SELECT count(*) FROM {SCHEMA}.http_receipt WHERE content_sha256=%s",(parallel_sha,))==12,
            "concurrent receipts collapsed")
    return recovery


def signed_packet(packet: dict[str, Any]) -> tuple[bytes, bytes, str]:
    payload = encode(packet)
    # This isolated fixture uses the same Ed25519 primitive as earlier pilot phases.
    result = subprocess.run(["bun", "-e", """
      import { generateKeyPairSync, sign, verify } from 'node:crypto';
      const body = Buffer.from(await Bun.stdin.text());
      const { privateKey, publicKey } = generateKeyPairSync('ed25519');
      const proof = sign(null, body, privateKey);
      if (!verify(null, body, publicKey, proof)) throw Error('invalid fixture signature');
      console.log(JSON.stringify([proof.toString('hex'),publicKey.export({type:'spki',format:'pem'})]));
      """], input=payload, stdout=subprocess.PIPE, check=True)
    signature, key = json.loads(result.stdout)
    return payload,bytes.fromhex(signature),key


def admissions(conn: psycopg.Connection) -> dict[str, str]:
    sink = DurableHttpSink(conn)
    saved: list[ResponseEvidence] = []
    def durable(receipt: ResponseEvidence) -> None:
        sink(receipt)
        with private_connection(ROOT,"research_pilot") as observer:
            require(row(observer,f"SELECT durable_ack FROM {SCHEMA}.http_receipt WHERE request_id=%s",
                        (receipt.request_id,)),"decoder reached the sink before committed visibility")
        saved.append(receipt)

    model, checksum, epoch, epoch_digest = row(conn, """
      SELECT jsonb_build_array(p.model_version,p.model_checksum,e.id,e.evidence_digest)
      FROM research_pilot.policy p CROSS JOIN research_pilot.epoch e
      WHERE p.version='AW_TISSUE_V3' ORDER BY e.activated_at DESC LIMIT 1
    """)
    programme="aw-profit-shadow-fixture"
    race="phase6-durable-fixture"
    origin="phase6-fixture"
    off=(datetime.now(UTC)+timedelta(seconds=2)).isoformat()
    riders=[
        {"runnerId":"runner-a","horseId":"horse-a","rank":1,"modelInputs":{"fixture":0.25},
         "quotes":[{"bookId":"fixture-book","decimal":"4.00"}]},
        {"runnerId":"runner-b","horseId":"horse-b","rank":2,"modelInputs":{"fixture":0.18},
         "quotes":[{"bookId":"fixture-book","decimal":"7.00"}]},
    ]
    picks={"AW_TISSUE_V3":"runner-a","AW_PROFIT_V1":None,"AW_PROFIT_V3":"runner-b"}
    card={"raceId":race,"scheduledOff":off,"stage":"PRE_RACE","runners":riders,"picks":picks}
    raw=render({"race":card})
    capture_input=parse(raw,transport(durable))["race"]
    require(capture_input==parse(raw,transport())["race"]==card,"capture parser mismatch")
    card_id=saved[-1].request_id

    def project(receipt_id:str,kind:str,doc:dict[str,Any]) -> bytes:
        payload=encode({**doc,"kind":kind,"source":origin})
        require(row(conn,f"SELECT {SCHEMA}.receive_source(%s,%s,%s,%s,%s,%s,%s,%s,%s,'complete_fixture')",
                    (receipt_id,payload,digest(payload),origin,kind,race,REVISION,BASE_HEAD,epoch))=="retained",
                "fixture projection receipt missing")
        return payload

    card_source=project("phase6-card","racecard",{"raceId":race,"scheduledOff":capture_input["scheduledOff"],
        "stage":capture_input["stage"],"runners":[{k:r[k] for k in ("runnerId","horseId","quotes")} for r in capture_input["runners"]]})
    tissue=project("phase6-tissue","tissue",{"raceId":race,"scheduledOff":off,"modelVersion":model,
        "modelChecksum":checksum,"runners":capture_input["runners"],"picks":capture_input["picks"]})
    captured_at=row(conn,f"SELECT recorded_at::text FROM {SCHEMA}.receipt WHERE id='phase6-card'")
    attested_at=row(conn,"SELECT clock_timestamp()::text")
    envelope={**capture_input,"kind":"capture","issuer":"pilot-card-witness","programme":programme,"epoch":epoch,
        "epochDigest":epoch_digest,"modelVersion":model,"modelChecksum":checksum,"sourceId":origin,
        "sourceDigest":digest(card_source),"capturedAt":captured_at,"attestedAt":attested_at,
        "cardReceipt":"phase6-card","cardDigest":digest(card_source),"tissueReceipt":"phase6-tissue",
        "tissueDigest":digest(tissue)}
    payload,proof,card_key=signed_packet(envelope)
    def bind(kind:str, packet:bytes, signature:bytes, issuer:str) -> str:
        with conn.transaction():
            conn.execute("SET LOCAL ROLE pilot_evidence_verifier")
            function = ("bind_durable_capture" if kind == "capture" else "bind_durable_result")
            return row(conn,f"SELECT {SCHEMA}.{function}(%s,%s,%s)",(packet,signature,issuer))
    rejects(lambda: bind("capture",payload,proof,"pilot-card-witness"),psycopg.Error,"required durable HTTP")
    partial=replace(unsigned_http(b"partial fixture body"),body_complete=False)
    sink(partial)
    rejects(lambda: conn.execute(f"INSERT INTO {SCHEMA}.parsed_http_source VALUES ('phase6-card',%s)",
                                 (partial.request_id,)),psycopg.Error,"complete successful response")
    with conn.transaction():
        for receipt_id in ("phase6-card","phase6-tissue"):
            conn.execute(f"INSERT INTO {SCHEMA}.parsed_http_source VALUES (%s,%s)",(receipt_id,card_id))
    require(bind("capture",payload,proof,"pilot-card-witness")=="admitted","durable capture rejected")
    require(bind("capture",payload,proof,"pilot-card-witness")=="replay","durable capture retried incorrectly")
    sleep(max(0,(datetime.fromisoformat(off)-datetime.now(UTC)).total_seconds())+0.01)
    settled={"raceId":race,"runnerId":"runner-a","horseId":"horse-a","resultAt":now(),"importId":"phase6-final",
             "reference":"fixture-results://phase6-durable-fixture/final","status":"settled","won":True,"decimalSP":"5.00",
             "deadHeatDivisor":1,"stage":"WEIGHEDIN","version":"canonical_settlement_v3"}
    body=render({"race":settled})
    result_input=parse(body,transport(durable))["race"]
    require(result_input==parse(body,transport())["race"]==settled,"result parser mismatch")
    result_id=saved[-1].request_id
    raw_result=project("phase6-result","result",{**result_input,"runners":[{"runnerId":r["runnerId"]} for r in riders]})
    event={**{k:v for k,v in result_input.items() if k!="stage"},"kind":"result","issuer":"pilot-canonical-results",
           "programme":programme,"captureDigest":digest(payload),"resultReceipt":"phase6-result",
           "resultDigest":digest(raw_result),"predecessor":None}
    body,signature,result_key=signed_packet(event)
    rejects(lambda: bind("result",body,signature,"pilot-canonical-results"),psycopg.Error,"required durable HTTP")
    conn.execute(f"INSERT INTO {SCHEMA}.parsed_http_source VALUES ('phase6-result',%s)",(result_id,))
    require(bind("result",body,signature,"pilot-canonical-results")=="admitted","durable settlement rejected")
    require(row(conn,"SELECT gross=5 AND stake=1 AND won FROM research_admission.decision_result "
                "WHERE race_id=%s AND policy='AW_TISSUE_V3'",(race,)),"v3 settlement calculation mismatch")
    return {"capture":card_key,"result":result_key}


def inventory(conn: psycopg.Connection) -> Any:
    return row(conn,f"""
      SELECT jsonb_build_object(
        'bodies',(SELECT jsonb_agg(jsonb_build_array(sha256,encode(pg_catalog.sha256(bytes),'hex'),octet_length(bytes))
          ORDER BY sha256) FROM {SCHEMA}.content),
        'receipts',(SELECT jsonb_agg(to_jsonb(r) ORDER BY request_id) FROM {SCHEMA}.http_receipt r),
        'links',(SELECT jsonb_agg(to_jsonb(p) ORDER BY source_receipt) FROM {SCHEMA}.parsed_http_source p),
        'captures',(SELECT jsonb_agg(to_jsonb(c) ORDER BY programme,race_id) FROM {SCHEMA}.capture_source c),
        'settlements',(SELECT jsonb_agg(to_jsonb(s) ORDER BY event_digest) FROM {SCHEMA}.settlement_source s),
        'models',(SELECT jsonb_agg(to_jsonb(p) ORDER BY programme_id,version) FROM research_pilot.policy p),
        'epochs',(SELECT jsonb_agg(to_jsonb(e) ORDER BY id) FROM research_pilot.epoch e),
        'signed',(SELECT jsonb_agg(to_jsonb(s) ORDER BY digest) FROM research_admission.signed_source s),
        'registry',(SELECT jsonb_agg(to_jsonb(r) ORDER BY id) FROM research_admission.registration r))
      """)


def guard_inventory(conn: psycopg.Connection, expected: Any) -> None:
    current=inventory(conn)
    require(all(key==actual for key,actual,_ in current["bodies"]),"corrupt source body")
    require(current==expected,"missing or changed receipt evidence")
    require(baseline(conn)==BASELINE,"December 2 baseline changed")


def command_args(database: Database) -> list[str]:
    destination=database=="phase6_restore"
    return ["-h",str(ROOT/("restore-socket" if destination else "socket")),
            "-p","55494" if destination else "55493","-U","pilot_owner","-d",database]


def restore(conn: psycopg.Connection, replica: psycopg.Connection, trust: dict[str,str]) -> dict[str,Any]:
    expected=inventory(conn)
    guard_inventory(conn,expected)
    package=ROOT/"phase6-recovery"
    package.mkdir(mode=0o700)
    dump=package/"research.dump"
    child_env={"PATH":os.environ["PATH"],"LC_ALL":"C","PGTZ":"UTC"}
    begin=perf_counter()
    subprocess.run(["pg_dump",*command_args("research_pilot"),"-Fc","-n","research_pilot","-n","research_admission",
                    "-n","research_archive_audit","-n",SCHEMA,"-f",str(dump)],env=child_env,check=True)
    dump_ms=(perf_counter()-begin)*1000
    roles=(ROOT/"phase5-recovery/restore-roles.sql").read_bytes()+b"CREATE ROLE pilot_durable_sink NOLOGIN;\n"
    (package/"restore-roles.sql").write_bytes(roles)
    (package/"fixture-trust.json").write_bytes(encode(trust))
    (package/"phase6.sql").write_bytes(Path(__file__).with_name("phase6.sql").read_bytes())
    hashes={p.name:digest(p.read_bytes()) for p in package.iterdir()}
    manifest=encode({"version":6,"baseline":BASELINE,"inventory":expected,"files":hashes})
    (package/"manifest.json").write_bytes(manifest)
    require(all(digest((package/name).read_bytes())==sha for name,sha in hashes.items()),"package payload mismatch")
    require(digest((package/"manifest.json").read_bytes())==digest(manifest),"package manifest mismatch")
    replica.execute("CREATE ROLE pilot_durable_sink NOLOGIN")
    begin=perf_counter()
    subprocess.run(["pg_restore",*command_args("phase6_restore"),"--exit-on-error","--single-transaction",str(dump)],
                   env=child_env,check=True)
    restore_ms=(perf_counter()-begin)*1000
    guard_inventory(replica,expected)
    for source_receipt in ("phase6-card","phase6-tissue","phase6-result"):
        query=f"""SELECT c.bytes FROM {SCHEMA}.parsed_http_source p JOIN {SCHEMA}.http_receipt h USING(request_id)
                   JOIN {SCHEMA}.content c ON c.sha256=h.content_sha256 WHERE p.source_receipt=%s"""
        require(row(conn,query,(source_receipt,))==row(replica,query,(source_receipt,)),"restore body bytes differ")
    with replica.transaction(force_rollback=True):
        replica.execute(f"ALTER TABLE {SCHEMA}.http_receipt DISABLE TRIGGER ALL")
        replica.execute(f"DELETE FROM {SCHEMA}.http_receipt WHERE request_id=(SELECT request_id FROM {SCHEMA}.parsed_http_source WHERE source_receipt='phase6-result')")
        rejects(lambda: guard_inventory(replica,expected),AssertionError,"missing or changed")
    with replica.transaction(force_rollback=True):
        replica.execute(f"ALTER TABLE {SCHEMA}.content DISABLE TRIGGER USER")
        replica.execute(f"ALTER TABLE {SCHEMA}.content DROP CONSTRAINT content_check")
        replica.execute(f"UPDATE {SCHEMA}.content SET bytes='corrupt'::bytea WHERE sha256=(SELECT h.content_sha256 FROM {SCHEMA}.http_receipt h JOIN {SCHEMA}.parsed_http_source p USING(request_id) WHERE p.source_receipt='phase6-result')")
        rejects(lambda: guard_inventory(replica,expected),AssertionError,"corrupt source body")
    guard_inventory(replica,expected)
    return {"manifest":str(package/"manifest.json"),"manifest_sha256":digest(manifest),"dump_sha256":hashes["research.dump"],
            "dump_bytes":dump.stat().st_size,"dump_ms":dump_ms,"restore_ms":restore_ms,
            "durable_receipts":sum(r["durable_ack"] for r in expected["receipts"]),
            "content_objects":len(expected["bodies"])}


def main() -> None:
    with private_connection(ROOT,"research_pilot") as conn, private_connection(ROOT,"phase6_restore") as replica:
        require(baseline(conn)==BASELINE,"input baseline")
        conn.execute(Path(__file__).with_name("phase6.sql").read_bytes())
        metrics=benchmark(conn)
        recovery=failures(conn)
        trust=admissions(conn)
        package=restore(conn,replica,trust)
        print(json.dumps({"benchmark":metrics,"recovery":recovery,"package":package},indent=2))
        print("Durable receipts, fail-closed recovery, links, exact baseline and independent restore PASS")


if __name__=="__main__":
    if len(sys.argv)>3 and sys.argv[2]=="--interrupt":
        with private_connection(ROOT,"research_pilot") as pending, pending.transaction():
            pending.execute("SET LOCAL synchronous_commit=on")
            receipt=replace(unsigned_http(render({"fixture":"killed-client"})),request_id=sys.argv[3])
            pending.execute(f"SELECT {SCHEMA}.persist_http(%s,%s)",receipt_parameters(receipt))
            print("inserted",flush=True)
            sleep(20)
    else:
        main()
