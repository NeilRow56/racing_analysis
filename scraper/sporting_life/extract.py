from __future__ import annotations

import json
from dataclasses import dataclass
from datetime import date, datetime
from zoneinfo import ZoneInfo

from lxml import html

from .client import SportingLifeClient, SportingLifeRequestError, TextClient


BASE_URL = "https://www.sportinglife.com"
RACING_TIME_ZONE = ZoneInfo("Europe/London")
UK_IRELAND_COUNTRY_ALIASES = {
    "ENG",
    "SCO",
    "WAL",
    "IRE",
    "England",
    "Scotland",
    "Wales",
    "Ireland",
    "Eire",
    "Northern Ireland",
    "Nort",
}


@dataclass(frozen=True)
class FullResultPayload:
    page_url: str
    payload: dict

    @property
    def page_props(self) -> dict:
        return self.payload["props"]["pageProps"]

    @property
    def race_payload(self) -> dict | None:
        props = self.payload.get("props")
        if not isinstance(props, dict):
            return None
        page_props = props.get("pageProps")
        if not isinstance(page_props, dict):
            return None
        race = page_props.get("race")
        return race if isinstance(race, dict) else None

    @property
    def race(self) -> dict:
        race = self.race_payload
        if race is None:
            raise KeyError("race")
        return race


@dataclass(frozen=True)
class RacecardPayload:
    page_url: str
    payload: dict

    @property
    def page_props(self) -> dict:
        return self.payload["props"]["pageProps"]

    @property
    def race_payload(self) -> dict | None:
        props = self.payload.get("props")
        if not isinstance(props, dict):
            return None
        page_props = props.get("pageProps")
        if not isinstance(page_props, dict):
            return None
        race = page_props.get("race")
        return race if isinstance(race, dict) else None

    @property
    def race(self) -> dict:
        race = self.race_payload
        if race is None:
            raise KeyError("race")
        return race


@dataclass(frozen=True)
class ResultsIndexPayload:
    page_url: str
    payload: dict

    @property
    def page_props(self) -> dict:
        return self.payload["props"]["pageProps"]

    @property
    def meetings(self) -> list[dict]:
        return self.page_props["meetings"]


@dataclass(frozen=True)
class RacecardsIndexPayload:
    page_url: str
    payload: dict | list

    @property
    def page_props(self) -> dict:
        if isinstance(self.payload, dict) and isinstance(self.payload.get("props"), dict):
            return self.payload["props"]["pageProps"]
        return {"meetings": self.payload}

    @property
    def meetings(self) -> list[dict]:
        return self.page_props["meetings"]


@dataclass(frozen=True)
class ResultLink:
    meeting_id: str
    course_id: str
    course_name: str
    race_id: str
    race_time: str
    race_title: str
    url: str
    abandoned: bool = False


@dataclass(frozen=True)
class RacecardLink:
    meeting_id: str
    course_id: str
    course_name: str
    race_id: str
    race_date: str
    race_time: str
    race_title: str
    url: str
    race_stage: str | None = None


def build_full_result_url(
    *,
    race_date: str,
    course_slug: str,
    race_id: str,
    race_slug: str,
) -> str:
    return f"{BASE_URL}/racing/results/{race_date}/{course_slug}/{race_id}/{race_slug}"


def build_racecard_url(
    *,
    race_date: str,
    course_slug: str,
    race_id: str,
    race_slug: str,
) -> str:
    return f"{BASE_URL}/racing/racecards/{race_date}/{course_slug}/racecard/{race_id}/{race_slug}"


def fetch_results_index(
    race_date: date,
    client: TextClient | None = None,
) -> ResultsIndexPayload:
    client = client or SportingLifeClient()
    page_url = f"{BASE_URL}/racing/results/{race_date.isoformat()}"
    return ResultsIndexPayload(page_url=page_url, payload=fetch_page_next_data(page_url, client))


def fetch_racecards_index(
    race_date: date,
    client: TextClient | None = None,
) -> RacecardsIndexPayload:
    client = client or SportingLifeClient()
    page_url = build_racecards_index_url(race_date)
    if is_racecards_api_url(page_url):
        return RacecardsIndexPayload(page_url=page_url, payload=fetch_json_data(page_url, client))
    return RacecardsIndexPayload(page_url=page_url, payload=fetch_page_next_data(page_url, client))


def build_racecards_index_url(race_date: date, *, now: datetime | None = None) -> str:
    today = local_racing_date(now)
    if race_date == today:
        return f"{BASE_URL}/racing/racecards"
    return build_racecards_api_url(race_date)


def build_racecards_api_url(race_date: date) -> str:
    return f"{BASE_URL}/api/horse-racing/racing/racecards/{race_date.isoformat()}"


def is_racecards_api_url(url: str) -> bool:
    return "/api/horse-racing/racing/racecards/" in url


def local_racing_date(now: datetime | None = None) -> date:
    current = now or datetime.now(tz=RACING_TIME_ZONE)
    if current.tzinfo is None:
        current = current.replace(tzinfo=RACING_TIME_ZONE)
    return current.astimezone(RACING_TIME_ZONE).date()


def fetch_full_result(page_url: str, client: TextClient | None = None) -> FullResultPayload:
    client = client or SportingLifeClient()
    return FullResultPayload(page_url=page_url, payload=fetch_page_next_data(page_url, client))


def fetch_racecard(page_url: str, client: TextClient | None = None) -> RacecardPayload:
    client = client or SportingLifeClient()
    return RacecardPayload(page_url=page_url, payload=fetch_page_next_data(page_url, client))


def discover_uk_ire_result_links(index: ResultsIndexPayload) -> list[ResultLink]:
    links: list[ResultLink] = []

    for meeting in index.meetings:
        meeting_summary = meeting["meeting_summary"]
        course = meeting_summary["course"]
        country = course.get("country", {})
        if not is_uk_or_ireland(country, meeting.get("races", [])):
            continue

        course_name = course["name"]
        course_slug = slugify(course_name)
        meeting_id = str(meeting_summary["meeting_reference"]["id"])
        course_id = str(course["course_reference"]["id"])

        for race in meeting.get("races", []):
            abandoned = race.get("race_stage") in {"ABANDONED", "CANCELLED", "VOID"}
            if race.get("hidden") or (meeting_summary.get("abandoned") and not abandoned):
                continue
            race_reference = race["race_summary_reference"]
            race_id = str(race_reference["id"])
            race_title = race["name"]
            links.append(
                ResultLink(
                    meeting_id=meeting_id,
                    course_id=course_id,
                    course_name=course_name,
                    race_id=race_id,
                    race_time=race["time"],
                    race_title=race_title,
                    abandoned=abandoned,
                    url=build_full_result_url(
                        race_date=race["date"],
                        course_slug=course_slug,
                        race_id=race_id,
                        race_slug=slugify(race_title),
                    ),
                ),
            )

    return links


def discover_uk_ire_racecard_links(index: RacecardsIndexPayload) -> list[RacecardLink]:
    links: list[RacecardLink] = []

    for meeting in index.meetings:
        meeting_summary = meeting["meeting_summary"]
        course = meeting_summary["course"]
        country = course.get("country", {})
        if not is_uk_or_ireland(country, meeting.get("races", [])):
            continue
        if meeting_summary.get("abandoned"):
            continue

        course_name = course["name"]
        course_slug = slugify(course_name)
        meeting_id = str(meeting_summary["meeting_reference"]["id"])
        course_id = str(course["course_reference"]["id"])

        for race in meeting.get("races", []):
            if race.get("hidden") or race.get("race_stage") == "ABANDONED":
                continue
            race_reference = race["race_summary_reference"]
            race_id = str(race_reference["id"])
            race_title = race["name"]
            links.append(
                RacecardLink(
                    meeting_id=meeting_id,
                    course_id=course_id,
                    course_name=course_name,
                    race_id=race_id,
                    race_date=race["date"],
                    race_stage=race.get("race_stage"),
                    race_time=race["time"],
                    race_title=race_title,
                    url=build_racecard_url(
                        race_date=race["date"],
                        course_slug=course_slug,
                        race_id=race_id,
                        race_slug=slugify(race_title),
                    ),
                ),
            )

    return links


def fetch_page_next_data(page_url: str, client: TextClient) -> dict:
    page_text = client.get_text(page_url)
    document = html.fromstring(page_text)
    raw_next_data = document.xpath('string(//script[@id="__NEXT_DATA__"])')

    if not raw_next_data:
        if looks_like_access_control_page(page_text):
            raise SportingLifeRequestError(
                f"Sporting Life access-control page returned without __NEXT_DATA__ at {page_url}",
                status_code=200,
                access_control_signal=True,
            )
        raise RuntimeError(f"No __NEXT_DATA__ script found at {page_url}")

    return json.loads(raw_next_data)


def fetch_json_data(url: str, client: TextClient) -> dict | list:
    page_text = client.get_text(url)
    if looks_like_access_control_page(page_text):
        raise SportingLifeRequestError(
            f"Sporting Life access-control page returned instead of JSON at {url}",
            status_code=200,
            access_control_signal=True,
        )
    try:
        return json.loads(page_text)
    except json.JSONDecodeError as error:
        raise RuntimeError(f"Sporting Life JSON endpoint did not return JSON at {url}") from error


def looks_like_access_control_page(page_text: str) -> bool:
    lowered = page_text.lower()
    access_markers = (
        "captcha",
        "access denied",
        "bot check",
        "verify you are human",
        "challenge",
        "unusual traffic",
        "forbidden",
        "security check",
        "checking your browser",
        "cf-challenge",
        "cloudflare",
        "akamai bot manager",
        "perimeterx",
    )
    return any(marker in lowered for marker in access_markers)


def slugify(value: str) -> str:
    slug = "".join(character.lower() if character.isalnum() else "-" for character in value)
    return "-".join(part for part in slug.split("-") if part)


def is_uk_or_ireland(country: dict, races: list[dict]) -> bool:
    short_name = country.get("short_name")
    long_name = country.get("long_name")
    if is_uk_or_ireland_country_alias(short_name):
        return True
    if is_uk_or_ireland_country_alias(long_name):
        return True
    return any(is_uk_or_ireland_country_alias(race.get("country_short_name")) for race in races)


def is_uk_or_ireland_country_alias(value: object) -> bool:
    return isinstance(value, str) and value in UK_IRELAND_COUNTRY_ALIASES
