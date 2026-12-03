"""Recorded-only shadow handoff. The authoritative fixture callback never touches PostgreSQL."""
from __future__ import annotations

import io
import json
import multiprocessing as mp
import os
import queue
import re
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from dataclasses import replace
from email.message import Message
from multiprocessing.queues import Queue
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Event, Thread
from time import monotonic, perf_counter, sleep
from typing import Any, Callable
from unittest.mock import patch
from uuid import uuid4

import psycopg

from durable_evidence import DurableHttpSink, private_connection
from phase6 import BASELINE, baseline, digest, inventory, rejects, require, row, unsigned_http
from phase7 import WINDOW_SECONDS, protected_state, shadow_inventory, timings
from sporting_life.client import ResponseEvidence, SportingLifeClient

ROOT=Path(sys.argv[1]).resolve()
SCHEMA="research_source_evidence"
PARSER="phase8-recorded-json-v1"
CAPACITY=8
MAX_BODY=512*1024
DRAIN_SECONDS=5
CTX=mp.get_context("spawn")


class Response(io.BytesIO):
    status=200
    def __init__(self, body: bytes, url: str):
        super().__init__(body)
        self.url=url
        self.headers=Message()
        self.headers["Content-Type"]="application/json; charset=utf-8"

    def geturl(self) -> str:
        return self.url


def inputs() -> list[dict[str,Any]]:
    fixture=ROOT/"fixtures"
    manifest=(fixture/"input.json").read_bytes()
    require(digest(manifest)=="dc5cc063880190e251c21e884e2509bef18d0935838155ad6b8f52f0a5428322","Phase 7 input manifest hash")
    entries=json.loads(manifest)["deliveries"]
    require(len(entries)==120,"expected the Phase 7 corpus")
    for entry in entries:
        require(Path(entry["filename"]).name==entry["filename"],"unexpected fixture name")
        body=(fixture/entry["filename"]).read_bytes()
        require(digest(body)==entry["sha256"],"changed fixture bytes")
        entry["body"]=body
        entry["decoded"]=json.loads(body)
        entry["url"]=f"https://fixture.invalid/{entry['kind']}/{entry['source_id']}"
    return entries


def fixture_parse(entry:dict[str,Any],callback:Callable[[ResponseEvidence],None]|None, mock: bool=True) -> Any:
    client=SportingLifeClient(request_delay_seconds=0,evidence_sink=callback,parser_revision=PARSER if callback else None)
    if mock:
        with patch("sporting_life.client.urlopen",return_value=Response(entry["body"],entry["url"])):
            return json.loads(client.get_text(entry["url"]))
    return json.loads(client.get_text(entry["url"]))


def shadow_connection(root:Path) -> psycopg.Connection:
    root=root.resolve(strict=True)
    socket=root/"socket"
    require(re.fullmatch(r"/(?:private/)?tmp/racing-pilot\.[A-Za-z0-9_]+",str(root)) is not None,
            "private pilot path")
    for path in (root,socket):
        require(path.resolve(strict=True)==path and path.is_dir() and path.stat().st_mode & 0o077==0,"private socket")
    require(not any(os.environ.get(k) for k in ("PGHOSTADDR","PGSERVICE","PGSERVICEFILE","PGOPTIONS")),
            "unexpected libpq routing environment")
    conn=psycopg.connect(host=str(socket),port=55493,user="pilot_shadow_worker",dbname="research_pilot",
                         connect_timeout=2,autocommit=True)
    try:
        user,db,storage,socket_value,listen,local,mode,fsync=row(
            conn,"SELECT research_source_evidence.shadow_server_identity()")
        require([user,db,listen,local,mode,fsync]==["pilot_shadow_worker","research_pilot","",True,"0700","on"]
                and Path(storage).resolve()==root/"pg" and Path(socket_value).resolve()==socket,
                "unexpected shadow server")
        conn.execute("SET statement_timeout='1s'; SET lock_timeout='250ms'; SET transaction_timeout='1500ms'")
        return conn
    except BaseException:
        conn.close()
        raise


def worker(root:Path, incoming:Queue[Any], outgoing:Queue[Any], mode:str) -> None:
    outgoing.put(("ready","",{}))
    if mode=="hold":
        sleep(20)
        return
    conn:psycopg.Connection|None=None
    try:
        while True:
            try:
                job=incoming.get(timeout=DRAIN_SECONDS)
            except queue.Empty:
                break
            if job is None:
                break
            receipt,delivery,offered_at=job
            key=receipt.request_id
            outgoing.put(("processing",key,{"queue_ms":(monotonic()-offered_at)*1000}))
            if mode=="crash":
                os._exit(75)
            if mode=="bad_hash":
                receipt=replace(receipt,sha256="0"*64)
            if mode=="slow":
                receipt=replace(receipt,parser_revision="phase8-slow")
            durable=False
            begin=perf_counter()
            try:
                if conn is None:
                    conn=shadow_connection(root)
                sink=DurableHttpSink(conn)
                # Time the exit from the last response SQL call through COMMIT.
                finished_statement=0.0
                execute=conn.execute
                def measured(*args:Any,**kwargs:Any) -> Any:
                    nonlocal finished_statement
                    result=execute(*args,**kwargs)
                    finished_statement=perf_counter()
                    return result
                with patch.object(conn,"execute",side_effect=measured):
                    result=sink.persist(receipt)
                persisted=perf_counter()
                durable=True
                status=row(conn,"SELECT research_source_evidence.link_shadow_receipt(%s,%s)",(key,delivery))
                outgoing.put((status,key,{"store_ms":(persisted-begin)*1000,
                    "commit_exit_upper_ms":(persisted-finished_statement)*1000,"receipt":result,
                    "shadow_elapsed_ms":(monotonic()-offered_at)*1000}))
            except (psycopg.Error,RuntimeError,ValueError,OSError,AssertionError) as error:
                outgoing.put(("durable_unlinked" if durable else "gap_worker_failure",key,
                              {"error_type":type(error).__name__,"failure_ms":(perf_counter()-begin)*1000}))
                break
    finally:
        if conn is not None:
            conn.close()


class Handoff:
    def __init__(self, root:Path, mode:str, capacity:int=CAPACITY):
        self.input=CTX.Queue(maxsize=capacity)
        self.output=CTX.Queue(maxsize=256)
        self.worker=CTX.Process(target=worker,args=(root,self.input,self.output,mode))
        self.worker.start()
        self.events: list[dict[str,Any]]=[]
        self.offered: dict[str,int]={}
        self.completed: set[str]=set()
        self.peak=0
        require(self.output.get(timeout=5)[0]=="ready","worker readiness")
        self.running=True
        self.monitor_stop=Event()
        self.monitor=Thread(target=self._monitor,name="shadow-fixture-telemetry",daemon=True)
        self.monitor.start()

    def offer(self, receipt:ResponseEvidence, delivery:int, deadline:float=float("inf")) -> None:
        started=perf_counter()
        key=receipt.request_id
        try:
            if not self.running:
                status="gap_closed"
            elif monotonic()>=deadline:
                status="gap_timeout"
            elif len(receipt.body)>MAX_BODY:
                status="gap_body_limit"
            else:
                self.input.put_nowait((receipt,delivery,monotonic()))
                self.offered[key]=delivery
                self.peak=max(self.peak,len(self.offered.keys()-self.completed))
                status="pending"
        except queue.Full:
            status="gap_full"
        except (OSError,ValueError,RuntimeError):
            status="gap_transport"
        self.events.append({"status":status,"id":key,"delivery":delivery,"offer_ms":(perf_counter()-started)*1000})

    def _monitor(self) -> None:
        # Only the supervisor touches the inbound telemetry pipe; a stalled or
        # broken status stream cannot delay the authoritative parsing thread.
        try:
            while not self.monitor_stop.wait(0.005):
                self._drain()
            self._drain()
        except (EOFError,OSError):
            self.running=False

    def _drain(self) -> None:
        while True:
            try:
                status,key,detail=self.output.get_nowait()
            except queue.Empty:
                break
            self.events.append({"status":status,"id":key,"delivery":self.offered.get(key),**detail})
            if status!="processing":
                self.completed.add(key)
            if status in {"gap_worker_failure","durable_unlinked"}:
                self.running=False
        if not self.worker.is_alive():
            self.running=False

    def stop(self, wait:bool=True) -> None:
        self.running=False
        deadline=monotonic()+DRAIN_SECONDS if wait else monotonic()
        sent=False
        while self.worker.is_alive() and monotonic()<deadline:
            if not sent:
                try:
                    self.input.put_nowait(None)
                    sent=True
                except queue.Full:
                    pass
            self.worker.join(timeout=0.02)
        if self.worker.is_alive():
            self.worker.terminate()
            self.worker.join(timeout=1)
        if self.worker.is_alive():
            self.worker.kill()
            self.worker.join(timeout=1)
        require(not self.worker.is_alive(),"worker survived stop")
        self.monitor_stop.set()
        self.monitor.join(timeout=0.5)
        require(not self.monitor.is_alive(),"shadow telemetry remained unconfirmed at shutdown")
        for key in self.offered.keys()-self.completed:
            self.events.append({"status":"gap_unconfirmed","id":key,"delivery":self.offered[key]})
        for channel in (self.input,self.output):
            channel.cancel_join_thread()
            channel.close()


def journal(name: str, data: Any) -> None:
    path=ROOT/f"{name}.json"
    encoded=json.dumps(data,indent=2).encode()
    temporary=path.with_suffix(".partial")
    with temporary.open("xb") as file:
        file.write(encoded)
        file.flush()
        os.fsync(file.fileno())
    temporary.rename(path)
    directory=os.open(ROOT,os.O_RDONLY)
    try:
        os.fsync(directory)
    finally:
        os.close(directory)


def status_count(events:list[dict[str,Any]]) -> dict[str,int]:
    result:dict[str,int]={}
    for record in events:
        key=record["status"]
        result[key]=result.get(key,0)+1
    return result


def exercise(root:Path,mode:str,entries:list[dict[str,Any]],capacity:int=CAPACITY,
             deadline:float=float("inf"),await_worker:bool=True,pace:float=0.0) -> dict[str,Any]:
    handoff=Handoff(root,mode,capacity)
    samples:list[float]=[]
    start=perf_counter()
    try:
        for entry in entries:
            before=perf_counter()
            result=fixture_parse(entry,lambda receipt:handoff.offer(receipt,entry["delivery"],deadline))
            samples.append((perf_counter()-before)*1000)
            require(result==entry["decoded"],f"{mode} changed authoritative output")
            if pace:
                sleep(pace)
        authoritative_ms=(perf_counter()-start)*1000
    finally:
        handoff.stop(await_worker)
    return {"mode":mode,"authoritative_samples_ms":samples,"authoritative_elapsed_ms":authoritative_ms,
            "peak_outstanding":handoff.peak,"events":handoff.events,"counts":status_count(handoff.events)}


def producer_interruption(incoming:Queue[Any],receipt:ResponseEvidence,delivery:int,marker:Any) -> None:
    incoming.put_nowait((receipt,delivery,monotonic()))
    marker.set()
    os._exit(76)


def duplicate_and_concurrent(entries:list[dict[str,Any]]) -> dict[str,Any]:
    handoff=Handoff(ROOT,"normal",8)
    offered: list[ResponseEvidence]=[]
    try:
        first=entries[0]
        require(fixture_parse(first,offered.append)==first["decoded"],"duplicate source parse")
        handoff.offer(offered[0],first["delivery"])
        handoff.offer(offered[0],first["delivery"])
        documents={entry["url"]:entry for entry in entries[1:5]}
        def response(request:Any, **_kwargs:Any) -> Response:
            url=request.full_url
            return Response(documents[url]["body"],url)
        def submit(entry:dict[str,Any]) -> None:
            require(fixture_parse(entry,lambda receipt:handoff.offer(receipt,entry["delivery"]),False)==entry["decoded"],
                    "concurrent authoritative output")
        with (patch("sporting_life.client.urlopen",side_effect=response),ThreadPoolExecutor(max_workers=4) as pool):
            list(pool.map(submit,entries[1:5]))
    finally:
        handoff.stop()
    require(sum(e.get("receipt")=="replay" for e in handoff.events)==1,"lost idempotent replay")
    require(sum(e["status"]=="admitted" for e in handoff.events)==6,"concurrent admission mismatch")
    return {"events":handoff.events,"counts":status_count(handoff.events),"peak_outstanding":handoff.peak}


def fault_cases(conn:psycopg.Connection,entries:list[dict[str,Any]]) -> dict[str,Any]:
    tests:dict[str,Any]={}
    sample=entries[:1]
    def save(name:str,data:dict[str,Any]) -> None:
        tests[name]=data
        journal("fault-"+name,data)
    with TemporaryDirectory(prefix="racing-pilot.",dir="/tmp") as temp:
        unavailable=Path(temp)
        (unavailable/"socket").mkdir(mode=0o700)
        save("unavailable",exercise(unavailable,"normal",sample))
    crash_evidence:list[ResponseEvidence]=[]
    require(fixture_parse(sample[0],crash_evidence.append)==sample[0]["decoded"],"crash fixture parser")
    crash=Handoff(ROOT,"crash")
    try:
        crash.offer(crash_evidence[0],sample[0]["delivery"])
    finally:
        crash.stop()
    save("crash",{"events":crash.events,"counts":status_count(crash.events)})
    save("deadline",exercise(ROOT,"hold",sample,deadline=monotonic()-1,await_worker=False))
    save("queue_full",exercise(ROOT,"hold",entries[:6],capacity=2,await_worker=False))
    save("bad_hash",exercise(ROOT,"bad_hash",sample))
    require(tests["unavailable"]["counts"].get("gap_worker_failure")==1,"outage not reported")
    require(tests["crash"]["counts"].get("gap_unconfirmed")==1,"crash not tracked")
    require(tests["deadline"]["counts"].get("gap_timeout")==1,"expired handoff not rejected")
    require(tests["queue_full"]["counts"].get("gap_full")==4,"queue did not enforce resource limit")
    require(tests["bad_hash"]["counts"].get("gap_worker_failure")==1,"invalid evidence accepted")

    conn.execute("""
      CREATE FUNCTION research_source_evidence.phase8_slow_commit() RETURNS trigger LANGUAGE plpgsql AS $$
      BEGIN
        IF NEW.parser_revision='phase8-slow' THEN PERFORM pg_sleep(3); END IF;
        RETURN NEW;
      END;
      $$;
      CREATE CONSTRAINT TRIGGER phase8_slow_commit AFTER INSERT ON research_source_evidence.http_receipt
        DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION research_source_evidence.phase8_slow_commit();
    """)
    try:
        save("slow_commit",exercise(ROOT,"slow",sample))
    finally:
        conn.execute("DROP TRIGGER phase8_slow_commit ON research_source_evidence.http_receipt; "
                     "DROP FUNCTION research_source_evidence.phase8_slow_commit()")
    require(tests["slow_commit"]["counts"].get("gap_worker_failure")==1,"slow commit not aborted")

    recorded:list[ResponseEvidence]=[]
    require(fixture_parse(sample[0],recorded.append)==sample[0]["decoded"],"interrupted producer source")
    receipt=recorded[0]
    hold=Handoff(ROOT,"hold",2)
    marker=CTX.Event()
    child=CTX.Process(target=producer_interruption,args=(hold.input,receipt,sample[0]["delivery"],marker))
    try:
        child.start()
        require(marker.wait(2),"producer did not reach handoff")
        child.join(timeout=2)
        require(child.exitcode==76,"interrupted application process exit")
        hold.offered[receipt.request_id]=sample[0]["delivery"]
    finally:
        if child.is_alive():
            child.kill()
            child.join(timeout=1)
        hold.stop(False)
    require(not row(conn,"SELECT EXISTS(SELECT FROM research_source_evidence.http_receipt WHERE request_id=%s)",
                    (receipt.request_id,)),"interrupted producer left a promoted receipt")
    save("producer_interruption",{"counts":status_count(hold.events),"events":hold.events})
    require(tests["producer_interruption"]["counts"].get("gap_unconfirmed")==1,"interruption gap missing")

    # Explicit replay of the same delivery after restart retains its identity.
    restart=Handoff(ROOT,"normal")
    try:
        restart.offer(crash_evidence[0],sample[0]["delivery"])
    finally:
        restart.stop()
    save("restart",{"events":restart.events,"counts":status_count(restart.events)})
    require(tests["restart"]["counts"].get("admitted")==1,"restart could not recover the crashed job")
    save("duplicate_concurrent",duplicate_and_concurrent(entries))
    return tests


def stored(conn:psycopg.Connection) -> Any:
    return row(conn,"""
      SELECT jsonb_build_object(
        'links',(SELECT jsonb_agg(to_jsonb(s) ORDER BY request_id) FROM research_source_evidence.shadow_handoff_receipt s),
        'events',(SELECT jsonb_agg(to_jsonb(s) ORDER BY request_id,event_id) FROM research_source_evidence.shadow_archive_settlement s))
    """)


def recovery(conn:psycopg.Connection,replica:psycopg.Connection,entries:list[dict[str,Any]],healthy:dict[str,Any],
             faults:dict[str,Any],frozen:Any) -> dict[str,Any]:
    package=ROOT/"phase8-recovery"
    package.mkdir(mode=0o700)
    dump=package/"research.dump"
    previous=(ROOT/"phase7-recovery/restore-roles.sql").read_bytes()
    roles=previous+b"CREATE ROLE pilot_shadow_worker LOGIN IN ROLE pilot_durable_sink;\n"
    (package/"restore-roles.sql").write_bytes(roles)
    for name in ["healthy.json","authority-baseline.json",*(f"fault-{scenario}.json" for scenario in faults)]:
        (package/name).write_bytes((ROOT/name).read_bytes())
    expected_inventory=inventory(conn)
    links=stored(conn)
    env={"PATH":os.environ["PATH"],"LC_ALL":"C","PGTZ":"UTC"}
    commands=["-U","pilot_owner"]
    start=perf_counter()
    subprocess.run(["pg_dump","-h",str(ROOT/"socket"),"-p","55493",*commands,"-d","research_pilot","-Fc",
                    "-n","research_pilot","-n","research_admission","-n","research_archive_audit","-n",SCHEMA,
                    "-f",str(dump)],env=env,check=True)
    dump_ms=(perf_counter()-start)*1000
    hashes={path.name:digest(path.read_bytes()) for path in package.iterdir()}
    manifest={"schema":8,"files":hashes,"frozen":frozen,"finance":BASELINE,"inventory":expected_inventory,
              "shadow":links,"healthy_counts":healthy["counts"],"fault_counts":{k:v["counts"] for k,v in faults.items()}}
    raw=json.dumps(manifest,sort_keys=True).encode()
    (package/"manifest.json").write_bytes(raw)
    require(all(digest((package/path).read_bytes())==expected for path,expected in hashes.items()),"package payload mismatch")
    replica.execute("CREATE ROLE pilot_shadow_worker LOGIN IN ROLE pilot_durable_sink")
    start=perf_counter()
    subprocess.run(["pg_restore","-h",str(ROOT/"restore-socket"),"-p","55494",*commands,"-d","phase6_restore",
                    "--exit-on-error","--single-transaction",str(dump)],env=env,check=True)
    restore_ms=(perf_counter()-start)*1000

    def reconcile(db:psycopg.Connection) -> None:
        require(inventory(db)==expected_inventory,"missing or corrupted evidence")
        require(stored(db)==links,"shadow capture or settlement links changed")
        require(protected_state(db)==frozen and baseline(db)==BASELINE,"frozen research or programme registry changed")
    reconcile(replica)
    source_map={entry["delivery"]:entry["body"] for entry in entries}
    for event in healthy["events"]:
        if event["status"] not in {"admitted","durable_conflict"}:
            continue
        found=replica.execute("""
            SELECT c.bytes,h.durable_ack FROM research_source_evidence.http_receipt h
             JOIN research_source_evidence.content c ON c.sha256=h.content_sha256
            WHERE h.request_id=%s
        """,(event["id"],)).fetchone()
        require(found==(source_map[event["delivery"]],True),"restored response body mismatch")
    healthy_id=next(e["id"] for e in healthy["events"] if e["status"]=="admitted")
    with replica.transaction(force_rollback=True):
        replica.execute("ALTER TABLE research_source_evidence.http_receipt DISABLE TRIGGER ALL")
        replica.execute("DELETE FROM research_source_evidence.http_receipt WHERE request_id=%s",(healthy_id,))
        rejects(lambda: reconcile(replica),AssertionError,"missing or corrupted")
    with replica.transaction(force_rollback=True):
        replica.execute("ALTER TABLE research_source_evidence.content DISABLE TRIGGER USER")
        replica.execute("ALTER TABLE research_source_evidence.content DROP CONSTRAINT content_check")
        replica.execute("""UPDATE research_source_evidence.content SET bytes='corrupt'::bytea
          WHERE sha256=(SELECT content_sha256 FROM research_source_evidence.http_receipt WHERE request_id=%s)""",(healthy_id,))
        rejects(lambda: reconcile(replica),AssertionError,"missing or corrupted")
    reconcile(replica)
    for name,sha in hashes.items():
        require(digest((package/name).read_bytes())==sha,"restored receipt or gap journal hash changed")
    return {"manifest":str(package/"manifest.json"),"manifest_sha256":digest(raw),"dump_sha256":hashes["research.dump"],
            "dump_bytes":dump.stat().st_size,"dump_ms":dump_ms,"restore_ms":restore_ms}


def main() -> None:
    entries=inputs()
    with private_connection(ROOT,"research_pilot") as conn, private_connection(ROOT,"phase6_restore") as replica:
        phase7=json.loads((ROOT/"phase7-recovery/manifest.json").read_bytes())
        require(shadow_inventory(conn)==phase7["shadow"],"Phase 7 receipts or links changed")
        frozen=protected_state(conn)
        require(frozen==phase7["frozen"] and baseline(conn)==BASELINE,"archived regression")
        require(len(phase7["shadow"]["replay"])==120 and len([e for e in phase7["shadow"]["replay"]
                if not e["link"]["archive_match"]])==2,"Phase 7 coverage")
        if "--finish" in sys.argv[2:]:
            healthy=json.loads((ROOT/"healthy.json").read_bytes())
            comparator=json.loads((ROOT/"authority-baseline.json").read_bytes())
            unhooked=comparator["samples_ms"]
            unhooked_elapsed=comparator["elapsed_ms"]
        else:
            conn.execute(Path(__file__).with_name("phase8.sql").read_bytes())
            require(row(conn,"""SELECT NOT has_table_privilege('pilot_shadow_worker','research_pilot.capture','INSERT')
              AND NOT has_table_privilege('pilot_shadow_worker','research_pilot.settlement_event','INSERT')
              AND NOT has_function_privilege('pilot_shadow_worker',
                'research_source_evidence.bind_durable_capture(bytea,bytea,text)','EXECUTE')
              AND NOT has_function_privilege('pilot_shadow_worker',
                'research_source_evidence.bind_durable_result(bytea,bytea,text)','EXECUTE')"""),
              "shadow worker could write authoritative research events")
            unhooked:list[float]=[]
            unhooked_started=perf_counter()
            for entry in entries:
                begin=perf_counter()
                require(fixture_parse(entry,None)==entry["decoded"],"unhooked authoritative baseline")
                unhooked.append((perf_counter()-begin)*1000)
                sleep(0.05)
            unhooked_elapsed=(perf_counter()-unhooked_started)*1000
            journal("authority-baseline",{"samples_ms":unhooked,"elapsed_ms":unhooked_elapsed})
            healthy=exercise(ROOT,"normal",entries,deadline=monotonic()+WINDOW_SECONDS,pace=0.05)
            journal("healthy",healthy)
            require(healthy["counts"].get("admitted")==118 and healthy["counts"].get("durable_conflict")==2
                    and all(not name.startswith("gap") for name in healthy["counts"]),"healthy receipt coverage")
        faults=fault_cases(conn,entries)
        require(protected_state(conn)==frozen and baseline(conn)==BASELINE,"Phase 8 changed authoritative research")
        package=recovery(conn,replica,entries,healthy,faults,frozen)
        acknowledged=[e for e in healthy["events"] if e["status"] in {"admitted","durable_conflict"}]
        report={"healthy_counts":healthy["counts"],"peak":healthy["peak_outstanding"],
                "authoritative_disabled":timings(unhooked),"authoritative_enabled":timings(healthy["authoritative_samples_ms"]),
                "offer":timings([e["offer_ms"] for e in healthy["events"] if "offer_ms" in e]),
                "commit_exit_upper":timings([e["commit_exit_upper_ms"] for e in acknowledged]),
                "sink":timings([e["store_ms"] for e in acknowledged]),
                "queue":timings([e["queue_ms"] for e in healthy["events"] if "queue_ms" in e]),
                "backlog_elapsed":timings([e["shadow_elapsed_ms"] for e in acknowledged]),
                "authoritative_elapsed_ms_with_fixture_pacing":healthy["authoritative_elapsed_ms"],
                "unhooked_elapsed_ms_with_fixture_pacing":unhooked_elapsed,
                "failure_authoritative_ms":{k:timings(v["authoritative_samples_ms"]) for k,v in faults.items()
                                            if "authoritative_samples_ms" in v},
                "fault_counts":{k:v["counts"] for k,v in faults.items()},
                "package":package}
        journal("phase8-metrics",report)
        print(json.dumps(report,indent=2))
        print("Non-blocking authoritative equivalence, explicit gaps, immutable financial baseline and private restore PASS")


if __name__=="__main__":
    main()
