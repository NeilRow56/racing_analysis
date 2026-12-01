import type { createDbConnection } from "@/db";
import { assertPinnedCollectionEntry, loadEpochChain, requireActiveEpoch, retiresLegacyProgrammes, withEpochRoutingLock } from "./prospective-epoch-integrity";
import { appendPositiveNeutral, loadPositiveNeutral, mutatePositiveNeutral } from "./tissue-positive-neutral";
import { appendHurdleV3Shadows, assertHurdleV3ShadowPins, buildHurdleV3Shadow, loadHurdleV3Shadow, mutateHurdleV3Shadow, settleHurdleV3Shadows, type HurdleV3ShadowObservation } from "./hurdle-v3-shadow";
import { appendHurdleMarketEdges, loadHurdleMarketEdge, mutateHurdleMarketEdge } from "./hurdle-v3-market-edge";
import { loadHurdleV3Challenger } from "./hurdle-v3-challenger-model";
import { loadHurdleV3ShadowInputs, type HurdleV3ShadowInput } from "./hurdle-v3-shadow-inputs";
import type { GenerationRace } from "./tissue-generation-forward";
import type { TodayMeeting, TodayRace } from "./todays-racing";

export async function prepareEpochShadow(connection: ReturnType<typeof createDbConnection>, meetings: TodayMeeting[], cutoff: Date): Promise<Map<string, HurdleV3ShadowInput>> {
  try {
    const { chain, entry } = await requireActiveEpoch();
    if (retiresLegacyProgrammes(entry.manifest)) return new Map();
    const data = await loadHurdleV3Shadow(entry.manifest.epochs.shadow.ledger);
    if (!data || data.armedAt !== entry.manifest.activatedAt || cutoff.toISOString() < data.armedAt) return new Map();
    await assertHurdleV3ShadowPins(data);
    const known = await knownRaces(chain, "shadow");
    return await loadHurdleV3ShadowInputs(connection, meetings.map(m => ({ ...m, races: m.races.filter(r => !known.has(r.raceId)) })), cutoff);
  } catch (error) { console.error("New Shadow epoch inputs blocked; production unchanged", error); return new Map(); }
}
async function knownRaces(chain: Awaited<ReturnType<typeof loadEpochChain>>, key: "positiveNeutral" | "shadow" | "marketEdge") {
  const load = { positiveNeutral: loadPositiveNeutral, shadow: loadHurdleV3Shadow, marketEdge: loadHurdleMarketEdge }[key];
  const known = new Set<string>();
  for (const [index, { manifest }] of chain.entries()) {
    const data = await load(manifest.epochs[key].ledger);
    if (!data || data.armedAt !== manifest.activatedAt) throw new Error("Unknown or misaligned epoch ledger");
    if (manifest.version === 3 && JSON.stringify(data.sourceHashes) !== JSON.stringify(manifest.ledgerSourceHashes[key])) {
      throw new Error("Successor ledger dependency pins changed");
    }
    const until = chain[index + 1]?.manifest.activatedAt;
    for (const observation of data.observations) {
      if (known.has(observation.raceId) || observation.capturedAt < data.armedAt || until && observation.capturedAt >= until) {
        throw new Error("Duplicate or incorrectly routed epoch observation");
      }
      known.add(observation.raceId);
    }
  }
  return known;
}

/** Called only with books accepted by this production invocation. No ledger replay. */
export async function collectEpochPositiveNeutral(fresh: readonly GenerationRace[]) {
  if (!fresh.length || !(await loadEpochChain()).length) return;
  return withEpochRoutingLock(async () => {
    const { chain, entry } = await requireActiveEpoch();
    if (retiresLegacyProgrammes(entry.manifest)) return;
    const known = await knownRaces(chain, "positiveNeutral");
    return mutatePositiveNeutral(data => {
      assertPinnedCollectionEntry(entry, data.armedAt);
      return appendPositiveNeutral(data, fresh.filter(book => !known.has(book.raceId)));
    }, entry.manifest.epochs.positiveNeutral.ledger);
  });
}

/** Pair only observations appended while holding this invocation's Shadow lock. */
export async function collectEpochShadow(accepted: GenerationRace[], inputs: ReadonlyMap<string, HurdleV3ShadowInput>) {
  if (!accepted.length || !(await loadEpochChain()).length) return;
  return withEpochRoutingLock(async () => {
    const { chain, entry } = await requireActiveEpoch();
    if (retiresLegacyProgrammes(entry.manifest)) return;
    const known = await knownRaces(chain, "shadow");
    const knownEdges = await knownRaces(chain, "marketEdge");
    const model = await loadHurdleV3Challenger();
    const fresh: HurdleV3ShadowObservation[] = [];
    await mutateHurdleV3Shadow(async data => {
      await requireActiveEpoch();
      await assertHurdleV3ShadowPins(data);
      const candidates = [];
      for (const book of accepted.filter(b => !known.has(b.raceId) && !knownEdges.has(b.raceId) && b.capturedAt >= data.armedAt)) {
        const observation = await buildHurdleV3Shadow(book, inputs);
        if (observation) candidates.push(observation);
      }
      const after = appendHurdleV3Shadows(data, candidates);
      fresh.push(...after.observations.slice(data.observations.length));
      return after;
    }, entry.manifest.epochs.shadow.ledger);
    if (!fresh.length) return;
    await requireActiveEpoch();
    return mutateHurdleMarketEdge(data => {
      assertPinnedCollectionEntry(entry, data.armedAt);
      return appendHurdleMarketEdges(data, fresh, model);
    }, entry.manifest.epochs.marketEdge.ledger);
  });
}

/** Settlement never appends captures or moves observations between epochs. */
export async function settleEpochShadow(results: ReadonlyMap<string, TodayRace>, now = new Date()) {
  if (!(await loadEpochChain()).length) return;
  return withEpochRoutingLock(async () => {
    const chain = await loadEpochChain();
    await knownRaces(chain, "shadow");
    for (const { manifest } of chain) {
      await mutateHurdleV3Shadow(data => settleHurdleV3Shadows(data, results, now), manifest.epochs.shadow.ledger);
    }
  });
}

export async function pendingEpochShadowRaceIds() {
  const chain = await loadEpochChain();
  const ledgers = await Promise.all(chain.map(({ manifest }) => loadHurdleV3Shadow(manifest.epochs.shadow.ledger)));
  return [...new Set(ledgers.flatMap(data => data?.observations.filter(o =>
    o.production.runners.some(r => r.outcome === null)).map(o => o.raceId) ?? []))];
}
