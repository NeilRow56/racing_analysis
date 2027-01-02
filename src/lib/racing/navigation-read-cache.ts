import { createDbConnection } from "@/db";
import { stat } from "node:fs/promises";
import { deserialize, serialize } from "node:v8";
import { AW_PROFIT_SHADOW_PATH } from "./aw-profit-shadow";
import { loadTissueGeneration, TISSUE_GENERATION_FORWARD_PATH } from "./tissue-generation-forward";
import type { TodaysRacingData } from "./todays-racing";

type Entry = { version: string; expires: number; data: Buffer };
type Snapshot = () => Promise<string | null>;
const recentRacecards = new Map<string, Entry>();
const recentTissue = new Map<string, Entry>();
const currentResearch = new Map<string, Entry>();
const lifetimeMs = 5 * 60_000;
const maxEntries = 2;
const maxEntryBytes = 4 * 1024 ** 2;

async function reuseVerified<T>(
  cache: Map<string, Entry>,
  key: string,
  snapshot: Snapshot,
  load: () => Promise<T>,
  usable: (data: T) => boolean,
): Promise<T> {
  const before = await snapshot();
  if (before === null) return load();

  const now = Date.now();
  for (const [day, entry] of cache) {
    if (entry.expires <= now) cache.delete(day);
  }
  const hit = cache.get(key);
  if (hit?.version === before) {
    cache.delete(key);
    cache.set(key, hit);
    return deserialize(hit.data) as T;
  }

  const data = await load();
  if (usable(data) && await snapshot() === before) {
    let encoded: Buffer;
    try { encoded = serialize(data); } catch { return data; }
    if (encoded.byteLength <= maxEntryBytes) {
      cache.delete(key);
      cache.set(key, { version: before, expires: Date.now() + lifetimeMs, data: encoded });
      if (cache.size > maxEntries) {
        const oldest = cache.keys().next().value;
        if (oldest !== undefined) cache.delete(oldest);
      }
    }
  }
  return data;
}

export function historicalRacecards<T extends { initialData: TodaysRacingData }>(
  date: string,
  snapshot: Snapshot,
  load: () => Promise<T>,
) {
  // A concurrent import or correction invalidates the result for reuse.
  return reuseVerified(recentRacecards, date, snapshot, load, data => data.initialData.status === "ok");
}

async function fileIdentity(path: string): Promise<string | null> {
  try {
    const s = await stat(path, { bigint: true });
    return [s.dev, s.ino, s.size, s.mtimeNs, s.ctimeNs].join(":");
  } catch {
    return null;
  }
}

export function historicalTissue(date: string, raceIds: readonly string[]) {
  const ids = new Set(raceIds);
  return reuseVerified(recentTissue, JSON.stringify([date, [...ids].sort()]), () => fileIdentity(TISSUE_GENERATION_FORWARD_PATH), async () => {
    const ledger = await loadTissueGeneration();
    // The racecard decorator uses matching race IDs. The daily selection
    // list also includes saved nominations for the date without a card row.
    return { ...ledger, races: ledger.races.filter(race => race.raceDate === date || ids.has(race.raceId)) };
  }, () => true);
}


export async function databaseVisibility(client: ReturnType<typeof createDbConnection>["client"]) {
  try {
    const [row] = await client<{ version: string }[]>`
      select pg_current_snapshot()::text || '/' || pg_postmaster_start_time()::text as version
    `;
    return row?.version ?? null;
  } catch {
    return null;
  }
}

export async function continuingResearch<T extends { unavailable: readonly string[] }>(load: () => Promise<T>) {
  let connection: ReturnType<typeof createDbConnection>;
  try { connection = createDbConnection(); } catch { return load(); }
  try {
    return await reuseVerified(currentResearch, "top-six", async () => {
      const versions = await Promise.all([
        databaseVisibility(connection.client),
        fileIdentity(TISSUE_GENERATION_FORWARD_PATH),
        fileIdentity(AW_PROFIT_SHADOW_PATH),
      ]);
      return versions.includes(null) ? null : JSON.stringify(versions);
    }, load, report => report.unavailable.length === 0);
  } finally {
    await connection.client.end({ timeout: 1 });
  }
}
