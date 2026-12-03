from __future__ import annotations

import base64
import gzip
import io
import json
import sys
import unittest
from concurrent.futures import ThreadPoolExecutor
from dataclasses import asdict
from datetime import UTC, datetime, timedelta
from hashlib import sha256
from http.client import IncompleteRead
from email.message import Message
from pathlib import Path
from tempfile import TemporaryDirectory
from time import perf_counter, sleep
from urllib.error import HTTPError
from unittest.mock import patch

from scripts.import_sporting_life_racecards import fetch_with_conservative_retries
from sporting_life.client import EvidencePersistenceError, ResponseEvidence, SportingLifeClient, SportingLifeRequestError
from sporting_life.extract import fetch_json_data, fetch_page_next_data

URL = "https://fixture.invalid/card?token=private"
REVISION = "phase5-fixture-parser-v1"


class Response(io.BytesIO):
    status = 200

    def __init__(self, body: bytes, *, encoding: str | None = None, content_type: str = "text/html; charset=utf-8"):
        super().__init__(body)
        self.headers = Message()
        self.headers["Content-Type"] = content_type
        self.headers["Set-Cookie"] = "secret-cookie"
        if encoding:
            self.headers["Content-Encoding"] = encoding

    def geturl(self) -> str:
        return URL


def client(sink: list[ResponseEvidence] | None = None) -> SportingLifeClient:
    return SportingLifeClient(request_delay_seconds=0, evidence_sink=sink.append if sink is not None else None,
                              parser_revision=REVISION if sink is not None else None)


def html(payload: dict[str, object]) -> bytes:
    return ('<!doctype html>\r\n<script id="__NEXT_DATA__" type="application/json">\n'
            + json.dumps(payload, ensure_ascii=False, indent=2) + '\n</script>\r\n').encode("utf-8")


class EvidenceTests(unittest.TestCase):
    def test_http_parser_equivalence_for_recorded_card_and_result_fixtures(self) -> None:
        fixture_path = Path(__file__).resolve().parents[2] / "scripts/fixtures/trainer-targeting-cards.json"
        fixtures = json.loads(fixture_path.read_text())
        sink: list[ResponseEvidence] = []
        plain, hooked = client(), client(sink)
        payloads = [fixtures["newmarketCard"], fixtures["punchestownCard"], fixtures["newmarketResult"],
                    {"props": {"pageProps": {"race": {"race_summary": {}, "rides": []}}}}]
        for payload in payloads:
            raw = html(payload)
            with patch("sporting_life.client.urlopen", side_effect=[Response(raw), Response(raw)]):
                self.assertEqual(fetch_page_next_data(URL, plain), fetch_page_next_data(URL, hooked))
            self.assertEqual(sink[-1].body, raw)
            self.assertEqual(sink[-1].sha256, sha256(raw).hexdigest())
        self.assertTrue(all("private" not in record.endpoint and "token" not in record.endpoint for record in sink))
        self.assertNotIn("secret-cookie", repr(sink))
        self.assertTrue(all(record.status == 200 and record.body_complete for record in sink))

    def test_legacy_charset_and_json_semantics(self) -> None:
        raw = '{"name":"Café"}'.encode("iso-8859-1")
        sink: list[ResponseEvidence] = []
        with patch("sporting_life.client.urlopen", side_effect=[
            Response(raw, content_type="application/json; charset=iso-8859-1") for _ in range(2)
        ]):
            self.assertEqual(fetch_json_data(URL, client()), fetch_json_data(URL, client(sink)))
        self.assertEqual(sink[0].body, raw)
        self.assertEqual(sink[0].charset, "iso-8859-1")

    def test_http_failure_prefix_and_application_retry(self) -> None:
        headers = Message()
        headers["Content-Type"] = "text/plain"
        failure = HTTPError(URL, 503, "fixture unavailable", headers, io.BytesIO(b"x" * 200))
        sink: list[ResponseEvidence] = []
        hooked = client(sink)
        with (
            patch("sporting_life.client.urlopen", side_effect=[failure, Response(b"ok")]),
            patch("scripts.import_sporting_life_racecards.time.sleep"),
            patch("builtins.print"),
        ):
            self.assertEqual(fetch_with_conservative_retries(lambda: hooked.get_text(URL), url=URL), "ok")
        self.assertEqual([row.status for row in sink], [503, 200])
        self.assertEqual(sink[0].body, b"x" * 180)
        self.assertFalse(sink[0].body_complete)
        self.assertNotEqual(sink[0].request_id, sink[1].request_id)

    def test_timeout_and_partial_read_emit_no_receipt(self) -> None:
        sink: list[ResponseEvidence] = []
        for error in (TimeoutError("fixture timeout"), IncompleteRead(b"partial", 7)):
            with patch("sporting_life.client.urlopen", side_effect=error):
                with self.assertRaises(type(error)):
                    client(sink).get_text(URL)
        with patch("sporting_life.client.urlopen", return_value=Response(b"first")) as opener:
            response = opener.return_value
            with patch.object(response, "read", side_effect=IncompleteRead(b"partial", 7)):
                with self.assertRaises(IncompleteRead):
                    client(sink).get_text(URL)
        self.assertEqual(sink, [])

    def test_repeat_revision_and_concurrent_requests(self) -> None:
        sink: list[ResponseEvidence] = []
        hooked = client(sink)
        with (
            patch("sporting_life.client.urlopen", side_effect=lambda *_args, **_kwargs: Response(b"same")),
            ThreadPoolExecutor(max_workers=4) as workers,
        ):
            self.assertEqual(list(workers.map(hooked.get_text, [URL] * 8)), ["same"] * 8)
        with patch("sporting_life.client.urlopen", return_value=Response(b"new")):
            self.assertEqual(hooked.get_text(URL), "new")
        self.assertEqual(len({r.request_id for r in sink}), 9)
        self.assertEqual(len({r.sha256 for r in sink}), 2)
        self.assertEqual(len({r.endpoint for r in sink}), 1)

    def test_invalid_and_compressed_bodies_are_saved_before_the_existing_parser_fails(self) -> None:
        for raw, encoding, parser, error in (
            (b"{ broken", None, fetch_json_data, RuntimeError),
            (b"<html>missing script</html>", None, fetch_page_next_data, RuntimeError),
            (gzip.compress(b'{"fixture":true}', mtime=0), "gzip", fetch_json_data, UnicodeDecodeError),
        ):
            sink: list[ResponseEvidence] = []
            failures: list[str] = []
            for transport in (client(), client(sink)):
                with patch("sporting_life.client.urlopen", return_value=Response(raw, encoding=encoding)):
                    with self.assertRaises(error) as raised:
                        parser(URL, transport)
                    failures.append(str(raised.exception))
            self.assertEqual(failures[0], failures[1])
            self.assertEqual(sink[0].body, raw)
            self.assertEqual(sink[0].content_encoding, encoding)

    def test_configured_evidence_requires_a_sink_and_parser_revision(self) -> None:
        with self.assertRaises(ValueError):
            SportingLifeClient(parser_revision=REVISION)
        with self.assertRaises(ValueError):
            SportingLifeClient(evidence_sink=lambda _: None)

    def test_endpoint_discards_user_info_query_fragment_and_untrusted_path_text(self) -> None:
        response = Response(b"ok")
        source = "https://username:password@fixture.invalid/path-credential?key=query-credential#fragment"
        sink: list[ResponseEvidence] = []
        with (
            patch.object(response, "geturl", return_value=source),
            patch("sporting_life.client.urlopen", return_value=response),
        ):
            self.assertEqual(client(sink).get_text(URL), "ok")
        self.assertEqual(sink[0].endpoint,
                         f"https://fixture.invalid/path-sha256/{sha256(b'/path-credential').hexdigest()}")

    def test_store_errors_fail_closed_before_decode(self) -> None:
        with TemporaryDirectory() as scratch:
            missing = Path(scratch) / "missing" / "receipt"
            def missing_store(record: ResponseEvidence) -> None:
                missing.write_bytes(record.body)

            def interrupted(_record: ResponseEvidence) -> None:
                raise InterruptedError("local write interrupted")

            def mismatched(record: ResponseEvidence) -> None:
                if sha256(record.body + b"x").hexdigest() != record.sha256:
                    raise ValueError("hash mismatch")

            for sink, reason in ((missing_store, FileNotFoundError), (interrupted, InterruptedError),
                                 (mismatched, ValueError)):
                hooked = SportingLifeClient(request_delay_seconds=0, evidence_sink=sink, parser_revision=REVISION)
                with patch("sporting_life.client.urlopen", return_value=Response(b"\xff")):
                    with self.assertRaises(EvidencePersistenceError) as error:
                        hooked.get_text(URL)
                self.assertIsInstance(error.exception.__cause__, reason)


def export_database_fixture(target: Path) -> None:
    now = datetime.now(UTC)
    off = now + timedelta(seconds=6)
    scheduled = off.isoformat()
    runners = [
        {"runnerId": "runner-a", "horseId": "horse-a", "rank": 1, "modelInputs": {"fixture": 0.25},
         "quotes": [{"bookId": "book-a", "decimal": "4.00"}]},
        {"runnerId": "runner-b", "horseId": "horse-b", "rank": 2, "modelInputs": {"fixture": 0.18},
         "quotes": [{"bookId": "book-a", "decimal": "7.00"}]},
    ]
    card: dict[str, object] = {"scheduledOff": scheduled, "raceId": "phase5-http-fixture", "stage": "PRE_RACE",
            "runners": runners, "picks": {"AW_TISSUE_V3": "runner-a", "AW_PROFIT_V1": None, "AW_PROFIT_V3": "runner-b"}}
    result: dict[str, object] = {"raceId": card["raceId"], "runnerId": "runner-a", "horseId": "horse-a",
              "resultAt": (off + timedelta(milliseconds=5)).isoformat(), "importId": "fixture-result-import",
              "reference": "fixture-results://phase5-http-fixture/final", "status": "settled",
              "won": True, "decimalSP": "5.00", "deadHeatDivisor": 1, "stage": "WEIGHEDIN"}
    def publish(name: str, captures: list[tuple[str, dict[str, object]]], metrics: list[float]) -> None:
        evidence: list[ResponseEvidence] = []
        parsed: dict[str, object] = {}
        hooked = client(evidence)
        for label, payload in captures:
            raw = html({"props": {"pageProps": {"race": payload}}})
            with patch("sporting_life.client.urlopen", return_value=Response(raw)):
                parsed[label] = fetch_page_next_data(URL, hooked)["props"]["pageProps"]["race"]
        receipts = [{**asdict(row), "body": base64.b64encode(row.body).decode("ascii")} for row in evidence]
        partial = target / (name + ".partial")
        with partial.open("x") as output:
            json.dump({"receipts": receipts, "parsed": parsed, "meanMs": metrics}, output)
        partial.rename(target / (name + ".json"))

    elapsed: list[float] = []
    for enabled in (False, True):
        samples: list[ResponseEvidence] = []
        transport = client(samples if enabled else None)
        body = ("café" * 8192).encode("utf-8")
        with patch("sporting_life.client.urlopen", side_effect=lambda *_args, **_kwargs: Response(body)):
            start = perf_counter()
            for _ in range(300):
                transport.get_text(URL)
            elapsed.append((perf_counter() - start) * 1000 / 300)
    publish("capture", [("card", card), ("repeat", card)], elapsed)
    sleep(max(0, (off - datetime.now(UTC)).total_seconds() + 0.05))
    publish("result", [("result", result)], [])


if __name__ == "__main__":
    if len(sys.argv) == 3 and sys.argv[1] == "--export":
        export_database_fixture(Path(sys.argv[2]))
    else:
        unittest.main()
