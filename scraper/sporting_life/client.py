from __future__ import annotations

import os
import time
from dataclasses import dataclass, field
from datetime import UTC, datetime
from hashlib import sha256
from typing import Callable, Protocol
from urllib.parse import urlsplit
from uuid import uuid4
from urllib.error import HTTPError
from urllib.request import Request, urlopen


class SportingLifeRequestError(RuntimeError):
    def __init__(
        self,
        message: str,
        *,
        status_code: int | None = None,
        access_control_signal: bool = False,
    ) -> None:
        super().__init__(message)
        self.status_code = status_code
        self.access_control_signal = access_control_signal


@dataclass(frozen=True)
class ResponseEvidence:
    request_id: str
    endpoint: str
    status: int
    received_at: str
    media_type: str | None
    content_encoding: str | None
    charset: str | None
    parser_revision: str
    body_complete: bool
    sha256: str
    body: bytes = field(repr=False)


class EvidencePersistenceError(RuntimeError):
    """A required response could not be durably recorded."""


def _endpoint_identity(url: str) -> str:
    parsed = urlsplit(url)
    # Drop userinfo, query and fragment. Hash the path since it can contain tokens.
    path_digest = sha256(parsed.path.encode("utf-8")).hexdigest()
    return f"{parsed.scheme}://{parsed.hostname or ''}/path-sha256/{path_digest}"


def _header_token(value: str | None) -> str | None:
    if value and value.isascii() and all(c.isalnum() or c in "/._-," for c in value):
        return value
    return None


class TextClient(Protocol):
    def get_text(self, url: str, /) -> str: ...


class SportingLifeClient:
    def __init__(
        self, timeout: int = 14, request_delay_seconds: float | None = None, *,
        evidence_sink: Callable[[ResponseEvidence], None] | None = None,
        parser_revision: str | None = None,
    ) -> None:
        if (evidence_sink is None) != (not parser_revision):
            raise ValueError("Response evidence requires both a sink and a parser revision")
        self._evidence_sink = evidence_sink
        self._parser_revision = parser_revision
        self._timeout = timeout
        self._request_delay_seconds = (
            request_delay_seconds
            if request_delay_seconds is not None
            else float(os.getenv("SL_REQUEST_DELAY_SECONDS", "1.0"))
        )
        self._last_request_at: float | None = None

    @property
    def request_delay_seconds(self) -> float:
        return self._request_delay_seconds

    def get_text(self, url: str) -> str:
        self._wait_between_requests()
        request = Request(
            url,
            headers={"User-Agent": "racing-analysis-personal-research/0.1"},
        )
        try:
            with urlopen(request, timeout=self._timeout) as response:
                self._last_request_at = time.monotonic()
                body = response.read()
                charset = response.headers.get_content_charset()
                if self._evidence_sink is not None:
                    self._retain(response.geturl(), response.status, response.headers.get_content_type(),
                                 response.headers.get("Content-Encoding"), charset, body, complete=True)
                return body.decode(charset or "utf-8")
        except HTTPError as error:
            self._last_request_at = time.monotonic()
            prefix = error.read(180)
            if self._evidence_sink is not None:
                self._retain(error.geturl(), error.code, error.headers.get_content_type(),
                             error.headers.get("Content-Encoding"), error.headers.get_content_charset(),
                             prefix, complete=len(prefix) < 180)
            body = prefix.decode("utf-8", errors="replace")
            body_prefix = " ".join(body.split())
            raise SportingLifeRequestError(
                f"Sporting Life returned HTTP {error.code} for {url}; body_prefix={body_prefix!r}",
                status_code=error.code,
                access_control_signal=error.code in {403, 406, 429},
            ) from error

    def _retain(
        self, url: str, status: int, media_type: str | None, encoding: str | None,
        charset: str | None, body: bytes, *, complete: bool,
    ) -> None:
        sink, parser = self._evidence_sink, self._parser_revision
        if sink is None or parser is None:
            return
        observed = datetime.now(UTC).isoformat()
        receipt = ResponseEvidence(
            request_id=str(uuid4()), endpoint=_endpoint_identity(url), status=status, received_at=observed,
            media_type=_header_token(media_type), content_encoding=_header_token(encoding),
            charset=_header_token(charset), parser_revision=parser, body_complete=complete,
            sha256=sha256(body).hexdigest(), body=body,
        )
        try:
            sink(receipt)
        except Exception as error:
            raise EvidencePersistenceError("Required Sporting Life response evidence could not be persisted") from error

    def _wait_between_requests(self) -> None:
        if self._last_request_at is None or self._request_delay_seconds <= 0:
            return
        elapsed = time.monotonic() - self._last_request_at
        remaining = self._request_delay_seconds - elapsed
        if remaining > 0:
            time.sleep(remaining)
