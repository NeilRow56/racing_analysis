"""Create and verify a private, no-overwrite companion to the Racing Analysis backup."""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import shutil
import sqlite3
import stat
import tarfile
import tempfile
import time
from contextlib import closing
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

LEDGER = "specialist-paper-stored-v1.sqlite"
TABLES = ("decisions", "official_results", "settlements")
MANDATORY = (LEDGER, "worker.plist", "backup.plist", "specialist-runtime.tar.gz", "FILES.txt",
             "SHA256SUMS", "RELEASE.sha256", "RECOVERY.md", "backup.py")
ANCILLARY = ("latest-report.html", "latest-settle.json")


def sha256(path: Path) -> str:
    with path.open("rb") as handle:
        return hashlib.file_digest(handle, "sha256").hexdigest()


def inventory(db: sqlite3.Connection) -> dict[str, Any]:
    meta = db.execute("SELECT version, kind FROM metadata WHERE id=1").fetchone()
    if meta != ("specialist-paper-sl-stored-730d-v1", "DEVELOPMENT"):
        raise ValueError("Unexpected specialist ledger version or kind")
    tables: dict[str, list[tuple[str, str]]] = {}
    for table in TABLES:
        rows: list[tuple[str, str]] = []
        for race, digest, payload in db.execute(f"SELECT race, digest, payload FROM {table} ORDER BY race"):
            if hashlib.sha256(payload.encode()).hexdigest() != digest:
                raise ValueError(f"Invalid payload digest: {table}/{race}")
            rows.append((race, digest))
        tables[table] = rows
    return {"version": meta[0], "kind": meta[1], "records": tables,
            "counts": {table: len(rows) for table, rows in tables.items()}}


def open_readonly(path: Path) -> sqlite3.Connection:
    info = path.lstat()
    if not stat.S_ISREG(info.st_mode):
        raise ValueError(f"Expected a regular file: {path}")
    return sqlite3.connect(path.absolute().as_uri() + "?mode=ro", uri=True, timeout=2)


def snapshot(source: Path, target: Path) -> dict[str, Any]:
    deadline = time.monotonic() + 15

    def progress(_status: int, _remaining: int, _total: int) -> None:
        if time.monotonic() >= deadline:
            raise TimeoutError("SQLite online backup deadline exceeded")

    with closing(open_readonly(source)) as origin, closing(sqlite3.connect(target)) as copy:
        origin.execute("PRAGMA query_only=ON")
        origin.execute("BEGIN")
        records = inventory(origin)
        origin.backup(copy, pages=64, sleep=0.05, progress=progress)
        copy.execute("PRAGMA journal_mode=DELETE")
    return records


def verify_ledger(path: Path) -> dict[str, Any]:
    with closing(open_readonly(path)) as db:
        if db.execute("PRAGMA integrity_check").fetchall() != [("ok",)]:
            raise ValueError("SQLite integrity check failed")
        if db.execute("PRAGMA foreign_key_check").fetchall():
            raise ValueError("SQLite foreign key check failed")
        return inventory(db)


def restore(archive: Path, destination: Path) -> dict[str, Any]:
    with tarfile.open(archive, "r:gz") as package:
        entries = package.getmembers()
        if len({entry.name for entry in entries}) != len(entries):
            raise ValueError("Duplicate archive paths")
        for entry in entries:
            if not entry.isfile() or entry.name not in {*MANDATORY, *ANCILLARY, "manifest.json"}:
                raise ValueError("Unexpected archive entry")
        stream = package.extractfile("manifest.json")
        if stream is None:
            raise ValueError("Missing manifest")
        with stream:
            manifest = json.load(stream)
        files = manifest["files"]
        if set(files) != {entry.name for entry in entries} - {"manifest.json"} or set(MANDATORY) - set(files):
            raise ValueError("Incomplete or unexpected manifest")
        for entry in entries:
            stream = package.extractfile(entry)
            if stream is None:
                raise ValueError("Missing archive payload")
            with stream, (destination / entry.name).open("xb") as output:
                shutil.copyfileobj(stream, output)
            if entry.name != "manifest.json" and sha256(destination / entry.name) != files[entry.name]:
                raise ValueError(f"Checksum mismatch: {entry.name}")
    # Normalize tuple/list representation before comparing row identifiers and hashes.
    if json.loads(json.dumps(verify_ledger(destination / LEDGER))) != manifest["ledger"]:
        raise ValueError("Restored ledger inventory differs")
    return manifest


def copy_regular(source: Path, target: Path) -> None:
    if not stat.S_ISREG(source.lstat().st_mode):
        raise ValueError(f"Expected a regular file: {source}")
    shutil.copyfile(source, target)


def backup(paper: Path, destination: Path, kit: Path, worker: Path, agent: Path) -> None:
    destination.mkdir(mode=0o700, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix=".specialist-incomplete-", dir=destination) as temporary:
        root = Path(temporary)
        staging = root / "snapshot"
        staging.mkdir(mode=0o700)
        ledger = snapshot(paper / LEDGER, staging / LEDGER)
        copy_regular(worker, staging / "worker.plist")
        copy_regular(agent, staging / "backup.plist")
        for name in MANDATORY[3:]:
            copy_regular(kit / name, staging / name)
        for name in ANCILLARY:
            source = paper / "output" / name
            if source.exists():
                copy_regular(source, staging / name)
        files = {path.name: sha256(path) for path in sorted(staging.iterdir())}
        state = hashlib.sha256(json.dumps(
            {"ledger": ledger, "configuration": {name: files[name] for name in MANDATORY[1:]}},
            sort_keys=True,
        ).encode()).hexdigest()
        latest = sorted(destination.glob("racing-specialist-*.tar.gz"))
        if latest:
            try:
                with tarfile.open(latest[-1], "r:gz") as package:
                    stream = package.extractfile("manifest.json")
                    if stream is not None:
                        with stream:
                            unchanged = json.load(stream)["state"] == state
                        if unchanged:
                            checked = root / "previous"
                            checked.mkdir()
                            restore(latest[-1], checked)
                            print(f"Already protected: {latest[-1]}")
                            return
            except (OSError, ValueError, KeyError, tarfile.TarError) as exc:
                print(f"Previous archive failed verification: {type(exc).__name__}")
        now = datetime.now(timezone.utc)
        manifest = {"format": 1, "createdAt": now.isoformat(), "state": state,
                    "files": files, "ledger": ledger}
        (staging / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
        name = f"racing-specialist-{now:%Y-%m-%d_%H%M%S_%f}.tar.gz"
        partial = root / name
        with tarfile.open(partial, "x:gz") as package:
            for path in sorted(staging.iterdir()):
                package.add(path, arcname=path.name, recursive=False)
        checked = root / "restored"
        checked.mkdir()
        restore(partial, checked)
        digest = sha256(partial)
        os.link(partial, destination / name)
        with (destination / (name + ".sha256")).open("x", encoding="utf-8") as checksum:
            checksum.write(f"{digest}  {name}\n")
        print(f"Verified backup: {destination / name}\nSHA-256: {digest}\nCounts: {ledger['counts']}")


def main() -> None:
    os.umask(0o077)
    parser = argparse.ArgumentParser()
    parser.add_argument("--restore", nargs=2, type=Path, metavar=("ARCHIVE", "NEW_DIRECTORY"))
    parser.add_argument("--paper", type=Path)
    parser.add_argument("--destination", type=Path)
    parser.add_argument("--kit", type=Path)
    parser.add_argument("--worker", type=Path)
    parser.add_argument("--agent", type=Path)
    args = parser.parse_args()
    if args.restore:
        archive, destination = args.restore
        destination.mkdir(mode=0o700, exist_ok=False)
        print(json.dumps(restore(archive, destination)["ledger"]["counts"]))
    elif all((args.paper, args.destination, args.kit, args.worker, args.agent)):
        backup(args.paper, args.destination, args.kit, args.worker, args.agent)
    else:
        parser.error("Provide all five backup paths or --restore.")


if __name__ == "__main__":
    main()
