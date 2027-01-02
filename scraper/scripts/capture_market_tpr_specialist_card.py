#!/usr/bin/env python3
"""Fetch one provider racecard into an isolated prospective capture handoff."""
from __future__ import annotations

import argparse
import json
import os
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path
from zoneinfo import ZoneInfo

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from sporting_life.client import SportingLifeClient, SportingLifeRequestError  # noqa: E402
from sporting_life.extract import build_racecard_url, fetch_racecard, slugify  # noqa: E402


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("race_id")
    parser.add_argument("course")
    parser.add_argument("race_name")
    parser.add_argument("scheduled_off")
    parser.add_argument("--rehearsal-date", type=str)
    parser.add_argument("--morning-attempt", type=datetime.fromisoformat)
    parser.add_argument("--winter-supplementary", choices=("handicap-chase", "non-handicap-chase", "non-handicap-hurdle"))
    parser.add_argument("--post-import", type=datetime.fromisoformat)
    args = parser.parse_args()
    if not args.race_id.isdecimal():
        raise ValueError("Expected a Sporting Life race ID")
    london = ZoneInfo("Europe/London")
    scheduled = datetime.fromisoformat(args.scheduled_off).astimezone(london)
    cutoff = scheduled - timedelta(minutes=30)
    approved = os.environ.get("MARKET_TPR_SPECIALISTS_APPROVED_FROM")
    now = datetime.now(timezone.utc)
    if args.rehearsal_date:
        if scheduled.date().isoformat() != args.rehearsal_date or now.astimezone(london).date().isoformat() != args.rehearsal_date:
            raise RuntimeError("Rehearsal is outside the requested race date")
    elif not approved or datetime.fromisoformat(approved) > now or datetime.fromisoformat(approved) > cutoff:
        raise RuntimeError("Specialist collection is inactive")
    morning = args.morning_attempt
    if morning:
        local = morning.astimezone(london)
        supplementary = {
            "handicap-chase": {"06:36", "06:51", "07:06"},
            "non-handicap-chase": {"06:41", "06:56", "07:11"},
            "non-handicap-hurdle": {"06:46", "07:01", "07:16"},
        }
        allowed = (supplementary[args.winter_supplementary]
                   if args.winter_supplementary and args.rehearsal_date == "2027-01-01"
                   else {"06:00", "06:15", "06:30"} if not args.winter_supplementary else set())
        if (not args.rehearsal_date or local.date() != scheduled.date()
                or local.strftime("%H:%M") not in allowed
                or local.second or local.microsecond or morning + timedelta(minutes=5) > cutoff
                or not morning <= now < morning + timedelta(minutes=5)):
            raise RuntimeError("Outside approved morning rehearsal pass")
        cutoff = morning + timedelta(minutes=5)
    if args.post_import:
        local_now = now.astimezone(london)
        if (args.rehearsal_date or morning or args.winter_supplementary
                or not approved or args.post_import < datetime.fromisoformat(approved)
                or args.post_import > now or args.post_import.astimezone(london).date() != scheduled.date()
                or local_now.date() != scheduled.date() or not 8 <= local_now.hour < 12):
            raise RuntimeError("Outside the verified post-import paper collection window")
    if not (args.post_import or cutoff - timedelta(minutes=5) <= now) or now >= cutoff:
        raise RuntimeError("Specialist quote fetch is outside T-35 to T-30")
    url = build_racecard_url(
        race_date=scheduled.date().isoformat(), course_slug=slugify(args.course),
        race_id=args.race_id, race_slug=slugify(args.race_name),
    )
    try:
        captured = fetch_racecard(url, SportingLifeClient(timeout=10))
    except SportingLifeRequestError as error:
        if error.access_control_signal:
            raise SystemExit(77) from error
        raise
    received = datetime.now(timezone.utc)
    race = captured.race_payload
    if not race or received > cutoff:
        raise RuntimeError("Racecard missing or received after T-30")
    summary = race["race_summary"]
    actual_time = str(summary.get("time", ""))[:5]
    if (str(summary["race_summary_reference"]["id"]) != args.race_id
            or summary["date"] != scheduled.date().isoformat()
            or actual_time != scheduled.strftime("%H:%M")):
        raise RuntimeError("Provider race identity or scheduled time differs from the collection target")
    print(json.dumps({"sourceId": args.race_id, "capturedAt": received.isoformat().replace("+00:00", "Z"),
                      "payload": captured.payload}, separators=(",", ":")))


if __name__ == "__main__":
    main()
