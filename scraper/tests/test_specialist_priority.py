"""Fixture tests for the specialist reader's Tissue admission boundary."""
from __future__ import annotations

import plistlib
import signal
import sys
import tempfile
import time
import unittest
from datetime import datetime
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
from inspect_specialist_racecards import source_deadline
from specialist_card_source import SpecialistCardSource
from specialist_priority import LONDON, TissuePriorityDeferred, check_priority

URL = "https://www.sportinglife.com/racing/racecards"


class SpecialistPriorityTests(unittest.TestCase):
    def setUp(self) -> None:
        scratch = tempfile.TemporaryDirectory()
        self.addCleanup(scratch.cleanup)
        self.agents = Path(scratch.name)
        self.lock = self.agents / "workflow.lock"
        for role, slots in {
            "collection": [(8, 0), (8, 10), (8, 20), (8, 30)],
            "settlement": [(10, 30), (13, 0), (16, 0), (19, 0), (23, 0)],
        }.items():
            contents = {"StartCalendarInterval": [{"Hour": hour, "Minute": minute} for hour, minute in slots]}
            (self.agents / f"uk.racing-analysis.{role}.plist").write_bytes(plistlib.dumps(contents))

    def admit(self, clock: str) -> None:
        check_priority(datetime.fromisoformat("2026-12-07T" + clock).replace(tzinfo=LONDON),
                       self.agents, self.lock)

    def test_protected_collection_and_settlement(self) -> None:
        for clock in ("07:59:59", "08:02:00", "08:09:59", "08:44:59", "10:29:59", "13:05:00"):
            with self.subTest(clock=clock), self.assertRaises(TissuePriorityDeferred):
                self.admit(clock)
        self.admit("08:45:00")

    def test_overrun_or_manual_owner_takes_priority_outside_schedule(self) -> None:
        self.lock.write_text("existing owner", encoding="utf-8")
        with self.assertRaisesRegex(TissuePriorityDeferred, "lock exists"):
            self.admit("09:10:00")
        self.assertEqual(self.lock.read_text(encoding="utf-8"), "existing owner")
        self.lock.unlink()
        self.admit("09:10:00")
        self.assertFalse(self.lock.exists())

    def test_tissue_can_take_lock_while_specialist_is_in_http(self) -> None:
        source = SpecialistCardSource(admit=lambda: self.admit("12:00:00"))

        def simulated_tissue_claim(*_args: object, **_kwargs: object) -> None:
            # Exclusive create uses the same filesystem primitive as the Tissue guard.
            with self.lock.open("x", encoding="utf-8") as handle:
                handle.write("Tissue")
            raise TimeoutError("fixture network timeout")

        with patch.object(source._opener, "open", side_effect=simulated_tissue_claim) as request:
            with self.assertRaisesRegex(RuntimeError, "TimeoutError"):
                source.get_text(URL)
            with self.assertRaises(TissuePriorityDeferred):
                source.get_text(URL)
        request.assert_called_once()
        self.assertEqual(source.receipts, [])
        self.assertEqual(self.lock.read_text(encoding="utf-8"), "Tissue")

    def test_missing_calendar_and_midnight_boundary(self) -> None:
        calendar = self.agents / "uk.racing-analysis.settlement.plist"
        calendar.write_bytes(plistlib.dumps({"StartCalendarInterval": [{"Hour": 0, "Minute": 0}]}))
        with self.assertRaises(TissuePriorityDeferred):
            self.admit("23:59:59")
        with self.assertRaises(TissuePriorityDeferred):
            self.admit("00:14:59")
        self.admit("00:15:00")
        calendar.unlink()
        with self.assertRaisesRegex(TissuePriorityDeferred, "Cannot verify"):
            self.admit("12:00:00")

    def test_wall_clock_alarm_interrupts_wait(self) -> None:
        previous = signal.signal(signal.SIGALRM, source_deadline)
        try:
            signal.setitimer(signal.ITIMER_REAL, 0.02)
            with self.assertRaises(TimeoutError):
                time.sleep(1)
        finally:
            signal.setitimer(signal.ITIMER_REAL, 0)
            signal.signal(signal.SIGALRM, previous)
        self.assertFalse(self.lock.exists())
