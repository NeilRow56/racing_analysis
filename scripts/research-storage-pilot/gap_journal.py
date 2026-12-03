"""Bounded offline/supervisor receipt journal. Never call it on the authoritative path."""
from __future__ import annotations

import fcntl
import hashlib
import json
import os
import re
import stat
from pathlib import Path
from typing import BinaryIO, Literal
from uuid import UUID

Status = Literal["offered","handoff","dropped","durable","reconciled"]
STATES: dict[str, set[str]] = {
    "unknown": {"offered", "reconciled"},
    "offered": {"handoff", "dropped", "reconciled"},
    "handoff": {"dropped", "durable", "reconciled"},
    "dropped": {"reconciled"},
    "durable": {"reconciled"},
    "reconciled": set(),
}
MAX_PLANNED = 128
MAX_LOG_BYTES = 256 * 1024


def canonical(value: object) -> bytes:
    return json.dumps(value,sort_keys=True,separators=(",",":")).encode()


def digest(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


class JournalError(RuntimeError):
    """The independent ledger can no longer account for deliveries reliably."""


class GapJournal:
    def __init__(self,path:Path,plan:dict[str,str],*,capacity:int=MAX_LOG_BYTES,
                 seal:tuple[int,str]|None=None) -> None:
        if not 0 < len(plan) <= MAX_PLANNED or not 0 < capacity <= MAX_LOG_BYTES:
            raise JournalError("journal bounds")
        for key,value in plan.items():
            if str(UUID(key)) != key or not re.fullmatch("[0-9a-f]{64}",value):
                raise JournalError("invalid delivery plan")
        self.plan=plan.copy()
        self.capacity=capacity
        self.degraded=False
        self.states={key:"unknown" for key in plan}
        self.genesis=digest(canonical(plan))
        self.last=self.genesis
        self.sequence=0
        # One supervisor owns each journal. A second writer fails immediately.
        flags=os.O_RDWR|os.O_APPEND|os.O_NOFOLLOW
        created=False
        try:
            fd=os.open(path,flags|os.O_CREAT|os.O_EXCL,0o600)
            created=True
        except FileExistsError:
            fd=os.open(path,flags)
        self.stream:BinaryIO=os.fdopen(fd,"r+b",buffering=0)
        try:
            fcntl.flock(fd,fcntl.LOCK_EX|fcntl.LOCK_NB)
            info=os.fstat(fd)
            if not stat.S_ISREG(info.st_mode) or info.st_mode & 0o077:
                raise JournalError("journal must be a private regular file")
            if created:
                parent=os.open(path.parent,os.O_RDONLY)
                try:
                    os.fsync(parent)
                finally:
                    os.close(parent)
            size=info.st_size
            if size>capacity:
                raise JournalError("journal exceeded byte budget")
            raw=self.stream.read(capacity+1)
            if len(raw)!=size or (raw and not raw.endswith(b"\n")):
                raise JournalError("journal has an incomplete record")
            verified=seal==(0,self.genesis)
            for line in raw.splitlines():
                try:
                    record=json.loads(line)
                    fields={"sequence","previous","id","state","digest"}
                    if not isinstance(record,dict) or set(record)!=fields:
                        raise JournalError("invalid record fields")
                    if record["sequence"]!=self.sequence+1 or record["previous"]!=self.last:
                        raise JournalError("broken journal chain")
                    unsigned={k:v for k,v in record.items() if k!="digest"}
                    if record["digest"]!=digest(canonical(unsigned)):
                        raise JournalError("journal hash mismatch")
                    self._transition(record["id"],record["state"])
                    self.sequence=record["sequence"]
                    self.last=record["digest"]
                    verified=verified or seal==(self.sequence,self.last)
                except (TypeError,ValueError,KeyError) as exc:
                    raise JournalError("invalid journal record") from exc
            if seal is not None and not verified:
                raise JournalError("trusted checkpoint missing")
            self.size=size
        except BaseException:
            self.close()
            raise

    def _transition(self,key:str,status:str) -> None:
        current=self.states.get(key)
        if current is None or status not in STATES[current]:
            raise JournalError("unregistered delivery or invalid transition")
        self.states[key]=status

    def record(self,key:str,status:Literal["offered","handoff","dropped"]) -> None:
        self._append(key,status)

    def _append(self,key:str,status:Status) -> None:
        if self.degraded:
            raise JournalError("journal is degraded; reconcile before continuing")
        current=self.states.get(key)
        if current==status:
            return
        if current is None or status not in STATES[current]:
            raise JournalError("unregistered delivery or invalid transition")
        record={"sequence":self.sequence+1,"previous":self.last,"id":key,"state":status}
        checksum=digest(canonical(record))
        line=canonical({**record,"digest":checksum})+b"\n"
        if self.size+len(line)>self.capacity:
            self.degraded=True
            raise JournalError("journal overflow")
        try:
            if self.stream.write(line)!=len(line):
                raise OSError("short journal write")
            os.fsync(self.stream.fileno())
        except OSError as exc:
            self.degraded=True
            raise JournalError("journal persistence failed") from exc
        self._transition(key,status)
        self.sequence+=1
        self.last=checksum
        self.size+=len(line)

    def confirm(self,key:str,sha256:str,*,recovered:bool=False) -> None:
        """Record corroborated evidence receipt, separate from research admission."""
        if self.plan.get(key)!=sha256:
            raise JournalError("receipt is absent from the plan or has a different digest")
        self._append(key,"reconciled" if recovered else "durable")

    @property
    def seal(self) -> tuple[int,str]:
        return self.sequence,self.last

    def close(self) -> None:
        self.stream.close()

    def __enter__(self) -> GapJournal:
        return self

    def __exit__(self,*_error:object) -> None:
        self.close()
