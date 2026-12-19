"""Specialist-only HTTP evidence for the approved Sporting Life racecard source."""
from __future__ import annotations

import time
from collections.abc import Callable
from datetime import datetime, timezone
from hashlib import sha256
from http.client import HTTPException
from typing import Any
from urllib.error import HTTPError
from urllib.parse import urlsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener

from sporting_life.client import SportingLifeRequestError


def approved_url(url: str) -> bool:
    parsed = urlsplit(url)
    return (parsed.scheme == "https" and parsed.netloc == "www.sportinglife.com"
            and (parsed.path == "/racing/racecards"
                 or parsed.path.startswith(("/racing/racecards/", "/api/horse-racing/racing/racecards/"))))


class RacecardRedirects(HTTPRedirectHandler):
    def __init__(self, admit: Callable[[], None]) -> None:
        self._admit = admit

    def redirect_request(self, req: Request, fp: Any, code: int, msg: str, headers: Any, newurl: str) -> Request | None:
        if not approved_url(newurl):
            raise SportingLifeRequestError("Sporting Life redirected outside the approved racecard source.")
        self._admit()
        return super().redirect_request(req, fp, code, msg, headers, newurl)


class SpecialistCardSource:
    """Implement the live extractors' get_text protocol with locally observed receipts."""

    def __init__(self, *, admit: Callable[[], None]) -> None:
        self._admit = admit
        self.receipts: list[dict[str, object]] = []
        self._opener = build_opener(RacecardRedirects(admit))
        self._last_request_at: float | None = None

    def get_text(self, url: str, /) -> str:
        if not approved_url(url):
            raise SportingLifeRequestError("URL is outside the approved Sporting Life racecard source.")
        if self._last_request_at is not None:
            time.sleep(max(0, 2 - (time.monotonic() - self._last_request_at)))
        self._admit()
        request = Request(url, headers={"User-Agent": "racing-analysis-personal-research/0.1"})
        try:
            try:
                response = self._opener.open(request, timeout=8)
            except HTTPError as error:
                response = error
            with response:
                status = response.getcode()
                if not isinstance(status, int):
                    raise SportingLifeRequestError("Sporting Life response has no HTTP status.")
                final_url: str = response.geturl()
                if not approved_url(final_url):
                    raise SportingLifeRequestError("Response is outside the approved Sporting Life racecard source.")
                headers = response.headers
                charset = headers.get_content_charset()
                endpoint = sha256(urlsplit(final_url).path.encode("utf-8")).hexdigest()
                receipt: dict[str, object] = {
                    "endpoint": f"https://www.sportinglife.com/path-sha256/{endpoint}",
                    "headersAt": datetime.now(timezone.utc).isoformat(),
                    "receivedAt": None, "status": status, "sha256": None, "complete": False,
                    "mediaType": headers.get("Content-Type"),
                    "contentEncoding": headers.get("Content-Encoding"), "charset": charset,
                    "parserRevision": "specialist-receipt-v1",
                }
                self.receipts.append(receipt)
                if status != 200:
                    raise SportingLifeRequestError(f"Sporting Life returned HTTP {status}.", status_code=status,
                                                   access_control_signal=status in {403, 406, 429})
                body: bytes = response.read()
                received_at = datetime.now(timezone.utc).isoformat()
                length = headers.get("Content-Length")
                if length is not None and len(body) != int(length):
                    raise SportingLifeRequestError("Sporting Life response body was incomplete.")
                receipt.update(receivedAt=received_at, sha256=sha256(body).hexdigest(), complete=True)
                return body.decode(charset or "utf-8")
        except (OSError, HTTPException, LookupError, ValueError) as error:
            raise SportingLifeRequestError(f"Sporting Life response unavailable ({type(error).__name__}).") from error
        finally:
            self._last_request_at = time.monotonic()
