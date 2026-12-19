"""Schedule the existing verified weekly archive and publish local upload references."""
from __future__ import annotations

import argparse
import fcntl
import hashlib
import importlib.util
import json
import os
import re
import signal
import subprocess
import sys
import tarfile
import tempfile
from datetime import datetime, time, timedelta, timezone
from pathlib import Path
from typing import Any
from zoneinfo import ZoneInfo

LONDON = ZoneInfo("Europe/London")
BUN = Path.home() / ".bun/bin/bun"
WEEKLY = re.compile(r"racing-analysis-weekly-(\d{4}-\d{2}-\d{2}_\d{6})\.tar\.gz")
VERIFY = '''
import {verifyExtracted} from "./scripts/backup-weekly.ts";
const root=process.env.RACING_VERIFY_ROOT;
await verifyExtracted(root,await Bun.file(root+"/manifest.json").json());
'''


def due_slot(now: datetime) -> datetime:
    local = now.astimezone(LONDON)
    sunday = local.date() - timedelta(days=(local.weekday() + 1) % 7)
    slot = datetime.combine(sunday, time(3, 45), LONDON)
    return slot if local >= slot else slot - timedelta(days=7)


def safe_start(now: datetime, lock: Path) -> bool:
    return time(0, 30) <= now.astimezone(LONDON).time() < time(6, 30) and not os.path.lexists(lock)


def sha256(path: Path) -> str:
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def write_json(path: Path, data: Any) -> None:
    with tempfile.NamedTemporaryFile(mode="w", encoding="utf-8", dir=path.parent, delete=False) as handle:
        temp = Path(handle.name)
        try:
            json.dump(data, handle, indent=2)
            handle.write("\n")
            handle.close()
            temp.replace(path)
        finally:
            temp.unlink(missing_ok=True)


def command(args: list[str], root: Path, env: dict[str, str], timeout: int) -> None:
    child = subprocess.Popen(["/usr/bin/nice", "-n", "10", *args], cwd=root, env=env, start_new_session=True)
    try:
        code = child.wait(timeout=timeout)
    except (subprocess.TimeoutExpired, KeyboardInterrupt):
        os.killpg(child.pid, signal.SIGKILL)
        child.wait()
        raise
    if code:
        raise RuntimeError(f"{Path(args[0]).name} failed with exit code {code}")


def checksum(path: Path, digest: str) -> Path:
    receipt = path.with_name(path.name + ".sha256")
    expected = f"{digest}  {path.name}\n"
    if receipt.exists():
        if receipt.read_text(encoding="utf-8") != expected:
            raise ValueError(f"Checksum receipt mismatch for {path.name}")
    else:
        with receipt.open("x", encoding="utf-8") as handle:
            handle.write(expected)
    return receipt


def identity(path: Path) -> list[int]:
    info = path.stat()
    return [info.st_dev, info.st_ino, info.st_size, info.st_mtime_ns, info.st_ctime_ns]


def verify_weekly(path: Path, root: Path) -> dict[str, Any]:
    archive_identity = identity(path)
    folder = path.name.removesuffix(".tar.gz")
    with tempfile.TemporaryDirectory(prefix="racing-weekly-verify-") as scratch:
        target = Path(scratch) / folder
        with tarfile.open(path, "r:gz") as archive:
            seen: set[str] = set()
            for entry in archive:
                # macOS tar emits AppleDouble entries alongside the real payload.
                if entry.isfile() and (entry.name == f"._{folder}" or
                        (Path(entry.name).parts[:1] == (folder,) and Path(entry.name).name.startswith("._"))):
                    continue
                if (entry.name in seen or not (entry.isfile() or entry.isdir())
                    or Path(entry.name).parts[:1] != (folder,) or ".." in Path(entry.name).parts):
                    raise ValueError("Unexpected weekly archive member")
                seen.add(entry.name)
                archive.extract(entry, scratch, filter="data")
        manifest = json.loads((target / "manifest.json").read_text(encoding="utf-8"))
        database = manifest["database"]
        dump = target / "postgres.dump"
        if (manifest["archiveFilename"] != path.name or database["name"] != "racing_analysis"
            or database["format"] != "postgres-custom" or database["verification"] != "PASS"
            or dump.stat().st_size != database["bytes"] or database["bytes"] <= 0):
            raise ValueError("Invalid weekly database manifest")
        toc = subprocess.check_output(["pg_restore", "--list", str(dump)], cwd=root, timeout=60, text=True)
        required = {"races", "race_runners", "source_imports"}
        present = set(re.findall(r"\bTABLE DATA public (\S+)", toc))
        if required - present:
            raise ValueError(f"Weekly dump is missing table data for {sorted(required - present)}")
        command([str(BUN), "-e", VERIFY], root, {**os.environ, "RACING_VERIFY_ROOT": str(target)}, 180)
    digest = sha256(path)
    if archive_identity != identity(path):
        raise ValueError("Weekly archive changed during verification")
    receipt = checksum(path, digest)
    return {"archive": str(path), "checksum": str(receipt), "sha256": digest, "bytes": archive_identity[2],
            "createdAt": manifest["createdAt"], "identity": archive_identity}


def verified_specialist(path: Path, verifier: Path) -> dict[str, Any]:
    spec = importlib.util.spec_from_file_location("specialist_backup_verifier", verifier)
    if spec is None or spec.loader is None:
        raise RuntimeError("Missing specialist restore verifier")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    fingerprint = identity(path)
    digest = sha256(path)
    receipt = path.with_name(path.name + ".sha256")
    if receipt.read_text(encoding="utf-8") != f"{digest}  {path.name}\n":
        raise ValueError("Specialist checksum mismatch")
    with tempfile.TemporaryDirectory(prefix="racing-specialist-verify-") as scratch:
        manifest = module.restore(path, Path(scratch))
    if fingerprint != identity(path):
        raise ValueError("Specialist archive changed during verification")
    return {"archive": str(path), "checksum": str(receipt), "sha256": digest, "bytes": fingerprint[2],
            "createdAt": manifest["createdAt"], "identity": fingerprint}


def current_files(directory: Path, state: dict[str, Any], root: Path, verifier: Path, kind: str) -> None:
    if kind == "weekly":
        paths = sorted(path for path in directory.glob("racing-analysis-weekly-*.tar.gz") if WEEKLY.fullmatch(path.name))
    else:
        paths = sorted((directory / "specialist").glob("racing-specialist-*.tar.gz"))
    if not paths:
        state.pop(kind, None)
        if kind == "specialist":
            raise ValueError("No specialist archive to include in upload manifest")
        return
    path = paths[-1]
    cached = state.get(kind, {})
    if cached.get("archive") == str(path) and cached.get("identity") == identity(path):
        receipt = Path(cached["checksum"])
        if receipt.read_text(encoding="utf-8") != f"{cached['sha256']}  {path.name}\n":
            raise ValueError(f"Cached {kind} checksum changed")
        return
    state[kind] = verify_weekly(path, root) if kind == "weekly" else verified_specialist(path, verifier)


def current_v5(directory: Path, state: dict[str, Any], root: Path) -> None:
    candidates = list((directory / "tissue-v5").glob("tissue-v5-*.sqlite"))
    if not candidates:
        state.pop("tissueV5", None)
        return
    path = max(candidates, key=lambda p: p.stat().st_mtime_ns)
    fingerprint = identity(path)
    digest = sha256(path)
    receipt = path.with_name(path.name + ".sha256")
    if receipt.read_text(encoding="utf-8") != f"{digest}  {path.name}\n":
        raise ValueError("Tissue Probability V5 checksum mismatch")
    cached = state.get("tissueV5", {})
    if cached.get("archive") != str(path) or cached.get("identity") != fingerprint:
        with tempfile.TemporaryDirectory(prefix="tissue-v5-weekly-restore-") as scratch:
            command([str(BUN), "scripts/research/tissue-probability-v5-worker.mjs", "restore",
                     str(path), str(Path(scratch) / "restored.sqlite")], root, dict(os.environ), 60)
        if identity(path) != fingerprint:
            raise ValueError("V5 backup changed during verification")
    runtime = directory / "tissue-v5" / "v5-runtime.tar.gz"
    runtime_receipt = runtime.with_name(runtime.name + ".sha256")
    runtime_hash = sha256(runtime)
    if runtime_receipt.read_text(encoding="utf-8") != f"{runtime_hash}  {runtime.name}\n":
        raise ValueError("Tissue Probability V5 runtime checksum mismatch")
    state["tissueV5"] = {"archive": str(path), "checksum": str(receipt), "sha256": digest,
                         "bytes": fingerprint[2], "identity": fingerprint, "runtime": str(runtime),
                         "runtimeChecksum": str(runtime_receipt), "runtimeSHA256": runtime_hash}


def current_specialist_four(directory: Path, state: dict[str, Any], root: Path) -> None:
    companion = directory / "specialist-four"
    candidates = [p.parent for p in companion.glob("specialist-four-*/manifest.json")]
    if not candidates:
        state.pop("specialistFour", None)
        return
    path = max(candidates, key=lambda p: (p / "manifest.json").stat().st_mtime_ns)
    manifest = path / "manifest.json"
    fingerprint = identity(manifest)
    digest = sha256(manifest)
    runtime = companion / "runtime.tar.gz"
    receipt = runtime.with_name(runtime.name + ".sha256")
    runtime_digest = sha256(runtime)
    if receipt.read_text(encoding="utf-8") != f"{runtime_digest}  {runtime.name}\n":
        raise ValueError("Four Specialist Systems runtime checksum mismatch")
    cached = state.get("specialistFour", {})
    if cached.get("archive") != str(path) or cached.get("identity") != fingerprint:
        with tempfile.TemporaryDirectory(prefix="specialist-four-weekly-restore-") as scratch:
            command([str(BUN), "scripts/research/specialist-four/worker.mjs", "restore",
                     str(path), str(Path(scratch) / "restored")], root, dict(os.environ), 60)
    if identity(manifest) != fingerprint:
        raise ValueError("Four Specialist Systems manifest changed during verification")
    state["specialistFour"] = {"archive": str(path), "checksum": str(manifest), "sha256": digest,
                               "identity": fingerprint, "runtime": str(runtime), "runtimeChecksum": str(receipt)}


def run(root: Path, verifier: Path, now: datetime) -> None:
    directory = root / "backups"
    status = directory / "upload-to-google-drive"
    status.mkdir(mode=0o700, exist_ok=True)
    state_file = status / ".verified.json"
    upload = status / "UPLOAD.json"
    lock = Path.home() / "Library/Logs/RacingAnalysis/workflow.lock"
    with (status / ".scheduler.lock").open("a") as guard:
        try:
            fcntl.flock(guard, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except BlockingIOError:
            print("Weekly scheduler already running.")
            return
        try:
            state = json.loads(state_file.read_text()) if state_file.exists() else {}
            current_files(directory, state, root, verifier, "weekly")
            slot = due_slot(now)
            weekly = state.get("weekly")
            outcome = "ok"
            if not weekly or datetime.fromisoformat(weekly["createdAt"]) < slot:
                if safe_start(datetime.now(timezone.utc), lock):
                    command([str(BUN), "run", "backup:weekly"], root,
                            {**os.environ, "RACING_BACKUP_DIR": str(directory), "RACING_BACKUP_OFFSITE_DIR": ""}, 2400)
                    current_files(directory, state, root, verifier, "weekly")
                    if not state.get("weekly") or datetime.fromisoformat(state["weekly"]["createdAt"]) < slot:
                        raise RuntimeError("Weekly command did not publish a verified archive for the due week")
                else:
                    outcome = "deferred"
                    print(f"Backup due for {slot.isoformat()}; deferred until the overnight window and an idle workflow lock.")
            write_json(state_file, state)
            current_files(directory, state, root, verifier, "specialist")
            current_v5(directory, state, root)
            current_specialist_four(directory, state, root)
            if "weekly" in state:
                package = {"action": "Upload the listed archives and their checksum files manually.",
                           **{kind: {k: v for k, v in value.items() if k != "identity"} for kind, value in state.items()}}
                if not upload.exists() or json.loads(upload.read_text()) != package:
                    write_json(upload, package)
            write_json(state_file, state)
            write_json(status / "STATUS.json", {"checkedAt": now.isoformat(), "status": outcome,
                       "dueSlot": slot.isoformat(), "weekly": state.get("weekly"), "specialist": state.get("specialist"), "tissueV5": state.get("tissueV5"), "specialistFour": state.get("specialistFour")})
            print(f"Verified weekly: {state.get('weekly', {}).get('archive', 'pending')}")
        except Exception as exc:
            write_json(status / "STATUS.json", {"checkedAt": now.isoformat(), "status": "failed", "reason": str(exc)})
            raise


def main() -> None:
    os.umask(0o077)
    parser = argparse.ArgumentParser()
    parser.add_argument("root", type=Path)
    parser.add_argument("specialist_verifier", type=Path)
    args = parser.parse_args()
    run(args.root.resolve(), args.specialist_verifier.resolve(), datetime.now(timezone.utc))


if __name__ == "__main__":
    main()
