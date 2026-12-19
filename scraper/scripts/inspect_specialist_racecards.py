"""Read a Sporting Life index or a single authenticated-by-index card without importing it."""
from __future__ import annotations

import argparse
import json
import signal
import sys
from dataclasses import asdict
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from zoneinfo import ZoneInfo

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from specialist_card_source import SpecialistCardSource
from specialist_priority import TissuePriorityDeferred, check_priority
from sporting_life.client import SportingLifeRequestError
from sporting_life.extract import discover_uk_ire_racecard_links, fetch_racecard, fetch_racecards_index
from sporting_life.importing import parse_race_datetime


def source_deadline(_signum: int, _frame: object) -> None:
    raise TimeoutError("Specialist source deadline exceeded.")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("date", type=date.fromisoformat)
    selector = parser.add_mutually_exclusive_group()
    selector.add_argument("--race-id")
    selector.add_argument("--preview-race-id")
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()
    now = datetime.now(timezone.utc)
    today = now.astimezone(ZoneInfo("Europe/London")).date()
    if args.date < today or args.date > today + timedelta(days=2):
        raise SystemExit("Only today and the next two racing dates are supported.")
    if args.race_id and args.date != today:
        raise SystemExit("A fresh selection card must be for today's racing date.")
    if args.output.exists():
        raise SystemExit("Choose a new receipt path.")

    client = SpecialistCardSource(admit=lambda: check_priority(datetime.now(timezone.utc)))
    outcome: dict[str, object] = {"date": args.date.isoformat(), "status": "unknown"}
    signal.signal(signal.SIGALRM, source_deadline)
    signal.setitimer(signal.ITIMER_REAL, 20)
    try:
        index = fetch_racecards_index(args.date, client)
        links = discover_uk_ire_racecard_links(index)
        if any(link.race_date != args.date.isoformat() for link in links):
            raise ValueError("Provider date differs from request.")
        outcome.update(status="available" if links else "empty", links=[asdict(link) for link in links])
        selected_id = args.race_id or args.preview_race_id
        if selected_id:
            link = next((entry for entry in links if entry.race_id == selected_id), None)
            if link is None:
                raise ValueError("Race is absent from the approved date index.")
            off = parse_race_datetime(link.race_date, link.race_time)
            current = datetime.now(timezone.utc)
            if off is None or (args.race_id and not timedelta(minutes=10) < off - current <= timedelta(minutes=15)):
                raise ValueError("Card is outside the specialist pre-cutoff fetch window.")
            card = fetch_racecard(link.url, client)
            if not card.race_payload:
                raise ValueError("Provider card has no race payload.")
            outcome.update(card=card.race_payload, cardUrl=link.url, previewOnly=bool(args.preview_race_id))
    except TissuePriorityDeferred as exc:
        outcome.update(status="deferred", reason=str(exc))
    except (SportingLifeRequestError, TimeoutError, ValueError) as exc:
        outcome.update(status="unavailable", reason=str(exc))
    finally:
        signal.setitimer(signal.ITIMER_REAL, 0)
    outcome["completedAt"] = datetime.now(timezone.utc).isoformat()
    outcome["receipts"] = client.receipts
    with args.output.open("x", encoding="utf-8") as handle:
        json.dump(outcome, handle, sort_keys=True)
        handle.write("\n")


if __name__ == "__main__":
    main()
