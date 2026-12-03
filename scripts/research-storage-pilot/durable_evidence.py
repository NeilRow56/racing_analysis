"""Private-cluster-only synchronous sink for the research storage rehearsal."""
from __future__ import annotations

import os
import re
from dataclasses import asdict
from pathlib import Path
from typing import Literal

import psycopg
from psycopg.pq import TransactionStatus
from psycopg.types.json import Jsonb

from sporting_life.client import ResponseEvidence

Database = Literal["research_pilot", "phase6_restore"]


def private_connection(root: Path, database: Database) -> psycopg.Connection:
    root = root.resolve(strict=True)
    if not re.fullmatch(r"/(?:private/)?tmp/racing-pilot\.[A-Za-z0-9_]+", str(root)):
        raise ValueError("Expected a disposable pilot directory")
    if any(os.environ.get(key) for key in ("PGHOSTADDR", "PGSERVICE", "PGSERVICEFILE", "PGOPTIONS")):
        raise ValueError("Unset ambient libpq routing and session options")
    restoring = database == "phase6_restore"
    socket = root / ("restore-socket" if restoring else "socket")
    storage = root / ("restore-pg" if restoring else "pg")
    port = 55494 if restoring else 55493
    for path in (root, socket):
        if path.resolve(strict=True) != path or not path.is_dir() or path.stat().st_mode & 0o077:
            raise ValueError("Pilot connection requires private directories")
    conn = psycopg.connect(host=str(socket), port=port, user="pilot_owner", dbname=database,
                          connect_timeout=2, autocommit=True)
    try:
        identity = conn.execute(
            """
            SELECT current_database(),current_user,current_setting('data_directory'),
                   current_setting('listen_addresses'),current_setting('unix_socket_directories'),
                   current_setting('unix_socket_permissions'),inet_server_addr() IS NULL,
                   current_setting('fsync'),current_setting('full_page_writes')
            """
        ).fetchone()
        expected = (database, "pilot_owner", "", "0700", True, "on", "on")
        if (not identity or (identity[0], identity[1], identity[3], *identity[5:]) != expected
                or Path(identity[2]).resolve() != storage or Path(identity[4]).resolve() != socket):
            raise ValueError("PostgreSQL server does not match the private pilot identity")
        return conn
    except BaseException:
        conn.close()
        raise


def receipt_parameters(receipt: ResponseEvidence) -> tuple[Jsonb, bytes]:
    metadata = asdict(receipt)
    metadata.pop("body")
    metadata["content_sha256"] = metadata.pop("sha256")
    metadata["observed_at"] = metadata.pop("received_at")
    return Jsonb(metadata), receipt.body


class DurableHttpSink:
    """Return only after top-level synchronous PostgreSQL COMMIT has succeeded."""

    def __init__(self, conn: psycopg.Connection) -> None:
        self._conn = conn

    def __call__(self, receipt: ResponseEvidence) -> None:
        self.persist(receipt)

    def persist(self, receipt: ResponseEvidence) -> str:
        if not self._conn.autocommit or self._conn.info.transaction_status != TransactionStatus.IDLE:
            raise RuntimeError("Durable acknowledgement requires an idle, dedicated connection")
        with self._conn.transaction():
            self._conn.execute("SET LOCAL synchronous_commit=on")
            self._conn.execute("SET LOCAL ROLE pilot_durable_sink")
            row = self._conn.execute(
                "SELECT research_source_evidence.persist_http(%s,%s)", receipt_parameters(receipt)
            ).fetchone()
            if not row or row[0] not in {"stored", "replay"}:
                raise RuntimeError("No receipt detail from PostgreSQL")
        return row[0]
