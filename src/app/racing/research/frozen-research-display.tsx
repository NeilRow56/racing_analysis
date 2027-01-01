import type { DailyResearchSnapshot } from "./daily-research-highlight-store";

export type ResearchSnapshotMetadata = Pick<DailyResearchSnapshot, "date" | "through" | "frozenAt">;
export type FrozenResearchSystem = Pick<DailyResearchSnapshot["systems"][number], "id" | "label" | "handicap">;

const freezeClock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/London", hour: "2-digit", minute: "2-digit", second: "2-digit",
  hourCycle: "h23", timeZoneName: "shortOffset",
});

export function handicapRestriction(handicap: FrozenResearchSystem["handicap"]) {
  if (handicap === "Both") return "Handicap and non-handicap";
  return handicap === "Handicap" ? "Handicap only" : "Non-handicap only";
}

function formatFreezeTime(value: string) {
  return freezeClock.formatToParts(new Date(value)).map(part => {
    if (part.type !== "timeZoneName") return part.value;
    return /^(?:GMT|UTC)\+0?1(?::00)?$/.test(part.value) ? "BST" : "GMT";
  }).join("");
}

export function ResearchFreezeDetails({ snapshot }: { snapshot: ResearchSnapshotMetadata }) {
  return <>
    Snapshot for <time dateTime={snapshot.date}>{snapshot.date}</time>
    {" · Frozen at "}<time dateTime={snapshot.frozenAt}>{formatFreezeTime(snapshot.frozenAt)}</time>
    {" · Performance through "}<time dateTime={snapshot.through}>{snapshot.through}</time>
  </>;
}
