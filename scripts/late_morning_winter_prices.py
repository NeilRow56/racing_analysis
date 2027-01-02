import json
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

sys.path.insert(0, str(Path.home() / "racing-analysis-dev" / "scraper"))
from sporting_life.client import SportingLifeClient, SportingLifeRequestError
from sporting_life.extract import build_racecard_url, fetch_racecard, slugify

client = SportingLifeClient(timeout=10)
for line in sys.stdin:
    race = json.loads(line)
    source_id = race["sourceId"]
    try:
        off = datetime.fromisoformat(race["off"])
        cutoff = off - timedelta(minutes=30)
        now = datetime.now(timezone.utc)
        if not (off.date().isoformat() == "2027-01-01" and now.hour < 12 and now < cutoff):
            raise RuntimeError("Late-morning cutoff passed")
        url = build_racecard_url(race_date=off.date().isoformat(), course_slug=slugify(race["course"]), race_id=source_id, race_slug=slugify(race["name"]))
        captured = fetch_racecard(url, client)
        received = datetime.now(timezone.utc)
        if received >= cutoff or captured.race_payload is None:
            raise RuntimeError("Racecard missing or received after cutoff")
        summary = captured.race_payload["race_summary"]
        if str(summary["race_summary_reference"]["id"]) != source_id or summary["date"] != off.date().isoformat() or str(summary["time"])[:5] != off.strftime("%H:%M"):
            raise RuntimeError("Provider race identity or scheduled off time mismatch")
        print(json.dumps({"sourceId": source_id, "capturedAt": received.isoformat().replace("+00:00", "Z"), "payload": captured.payload}), flush=True)
    except SportingLifeRequestError as error:
        print(json.dumps({"sourceId": source_id, "error": f"Provider HTTP {error.status_code}", "halt": error.access_control_signal}), flush=True)
        if error.access_control_signal:
            break
    except Exception as error:
        print(json.dumps({"sourceId": source_id, "error": str(error)}), flush=True)
