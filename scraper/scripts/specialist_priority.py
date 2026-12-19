"""Read installed Tissue schedules and defer specialist HTTP without owning their lock."""
from __future__ import annotations

import plistlib
from datetime import datetime, time, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

LONDON = ZoneInfo("Europe/London")
AGENTS = Path.home() / "Library/LaunchAgents"
LOCK = Path.home() / "Library/Logs/RacingAnalysis/workflow.lock"
LEAD = timedelta(minutes=5)
GRACE = timedelta(minutes=15)


class TissuePriorityDeferred(RuntimeError):
    """The specialist source read did not start."""


def check_priority(now: datetime, agents: Path = AGENTS, lock: Path = LOCK) -> None:
    local = now.astimezone(LONDON)
    try:
        lock.lstat()
    except FileNotFoundError:
        pass
    except OSError as exc:
        raise TissuePriorityDeferred("Cannot verify Tissue lock state.") from exc
    else:
        raise TissuePriorityDeferred("Tissue operational lock exists.")

    # Check both sides of midnight, including a protected slot on another date.
    for role in ("collection", "settlement"):
        try:
            with (agents / f"uk.racing-analysis.{role}.plist").open("rb") as handle:
                config = plistlib.load(handle)
            entries = config["StartCalendarInterval"]
            if not isinstance(entries, list) or not entries:
                raise ValueError("Missing daily schedule")
            for entry in entries:
                if not isinstance(entry, dict) or entry.keys() != {"Hour", "Minute"}:
                    raise ValueError("Unsupported calendar interval")
                trigger = time(entry["Hour"], entry["Minute"])
                for offset in (-1, 0, 1):
                    date = local.date() + timedelta(days=offset)
                    slot = datetime.combine(date, trigger, LONDON)
                    if slot - LEAD <= local < slot + GRACE:
                        raise TissuePriorityDeferred(f"Protected Tissue {role} slot at {slot.isoformat()}.")
        except (OSError, ValueError, TypeError, KeyError, plistlib.InvalidFileException) as exc:
            raise TissuePriorityDeferred(f"Cannot verify installed Tissue {role} schedule.") from exc
