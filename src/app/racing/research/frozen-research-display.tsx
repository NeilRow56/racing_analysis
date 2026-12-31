import type { DailyResearchSnapshot } from "./daily-research-highlight-store";

export type ResearchSnapshotMetadata = Pick<DailyResearchSnapshot, "date" | "through" | "frozenAt">;
export type FrozenResearchSystem = Pick<DailyResearchSnapshot["systems"][number], "id" | "label" | "handicap">;

const freezeClock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/London", hour: "2-digit", minute: "2-digit", second: "2-digit",
  hourCycle: "h23", timeZoneName: "short",
});

export function handicapRestriction(handicap: FrozenResearchSystem["handicap"]) {
  if (handicap === "Both") return "Handicap and non-handicap";
  return handicap === "Handicap" ? "Handicap only" : "Non-handicap only";
}

export function ResearchFreezeDetails({ snapshot }: { snapshot: ResearchSnapshotMetadata }) {
  return <>
    Snapshot for <time dateTime={snapshot.date}>{snapshot.date}</time>
    {" · Frozen at "}<time dateTime={snapshot.frozenAt}>{freezeClock.format(new Date(snapshot.frozenAt))}</time>
    {" · Performance through "}<time dateTime={snapshot.through}>{snapshot.through}</time>
  </>;
}
