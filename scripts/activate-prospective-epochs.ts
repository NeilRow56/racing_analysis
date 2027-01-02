import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { link, readFile, rm, writeFile, mkdir } from "node:fs/promises";
import { relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import ts from "typescript";
import { COLLECTION_SEMANTICS, EPOCH_MANIFEST, EPOCH_ROOT, EPOCHS } from "@/lib/racing/prospective-epoch-config";
import { assertEpochSources, decodeEpochChain, epochManifestSchema, loadEpochChain, loadEpochManifest, LEGACY_RETIREMENT, ORIGINAL_EPOCH_REVISION, RETIREMENT_ROOTS, retiresLegacyProgrammes, sha256, successorManifestPath, successorManifestSchema, withEpochRoutingLock } from "@/lib/racing/prospective-epoch-integrity";
import { initializePositiveNeutral, loadPositiveNeutral, POSITIVE_NEUTRAL_PATH } from "@/lib/racing/tissue-positive-neutral";
import { HURDLE_V3_SHADOW_PATH, initializeHurdleV3Shadow, loadHurdleV3Shadow } from "@/lib/racing/hurdle-v3-shadow";
import { initializeHurdleMarketEdge, loadHurdleMarketEdge, MARKET_EDGE_PATH } from "@/lib/racing/hurdle-v3-market-edge";
import { loadTissueGenerationModels, generationModelPath } from "@/lib/racing/tissue-generation-model";
import { loadHurdleV3Challenger, HURDLE_V3_CHALLENGER_PATH } from "@/lib/racing/hurdle-v3-challenger-model";
import { loadAwV2Model, AW_TISSUE_V2_MODEL_PATH } from "@/lib/racing/aw-tissue-v2";
import { loadJumpTissueModel, JUMP_TISSUE_MODEL_PATH } from "@/lib/racing/jump-tissue-model";
import { loadFrozenTissueModel, TISSUE_V3_CONFIG } from "@/lib/racing/tissue-forward";
import { TISSUE_VALUE_FAMILIES } from "@/lib/racing/tissue-value-metrics";
import { CANONICAL_SETTLEMENT_VERSION } from "@/lib/racing/research-settlement-version";

export const ROOTS = ["scripts/track-tissue-generation.ts", "scripts/run-research-workflow.ts", "src/lib/racing/tissue-generation-sync.ts", "src/lib/racing/prospective-epoch-collection.ts",
  "src/lib/racing/hurdle-v3-shadow-sync.ts", "scripts/settle-research-results.ts", "scripts/activate-prospective-epochs.ts",
  "src/app/racing/today/tissue-market-badge.ts", "src/app/racing/research/forward-value/prospective-epoch-monitor.tsx"];
export async function buildDependencyProvenance(roots = ROOTS, extraArtifacts: string[] = []) {
  const config = ts.readConfigFile("tsconfig.json", ts.sys.readFile);
  const options = ts.parseJsonConfigFileContent(config.config, ts.sys, process.cwd()).options;
  const sourceHashes: Record<string, string> = {}, dependencyGraph: Record<string, string[]> = {};
  async function visit(path: string): Promise<void> {
    if (sourceHashes[path]) return;
    const bytes = await readFile(path); sourceHashes[path] = sha256(bytes);
    const dependencies = ts.preProcessFile(bytes.toString(), true, true).importedFiles.map(i => i.fileName);
    const resolved = dependencies.flatMap(name => {
      const target = ts.resolveModuleName(name, resolve(path), options, ts.sys).resolvedModule;
      if (target && !target.isExternalLibraryImport && !target.resolvedFileName.includes("node_modules/")) return [relative(process.cwd(), resolve(target.resolvedFileName))];
      if (name.startsWith(".") || name.startsWith("@/")) throw new Error(`Unresolved local dependency: ${path}: ${name}`);
      return [];
    });
    dependencyGraph[path] = [...new Set(resolved)].sort();
    for (const dependency of dependencyGraph[path]) await visit(dependency);
  }
  for (const root of roots) await visit(root);
  for (const path of ["package.json", "bun.lock", "tsconfig.json", ...TISSUE_VALUE_FAMILIES.map(generationModelPath),
    HURDLE_V3_CHALLENGER_PATH, AW_TISSUE_V2_MODEL_PATH, JUMP_TISSUE_MODEL_PATH, TISSUE_V3_CONFIG.modelPath, ...extraArtifacts]) {
    sourceHashes[path] = sha256(await readFile(path)); dependencyGraph[path] ??= [];
  }
  return { sourceHashes: Object.fromEntries(Object.entries(sourceHashes).sort()), dependencyGraph: Object.fromEntries(Object.entries(dependencyGraph).sort()) };
}
export async function verifyFrozenEpochModels() {
  const [production, challenger] = await Promise.all([loadTissueGenerationModels(), loadHurdleV3Challenger()]);
  const [aw, jump, turf] = await Promise.all([loadAwV2Model(), loadJumpTissueModel(), loadFrozenTissueModel(TISSUE_V3_CONFIG.modelPath, TISSUE_V3_CONFIG.modelVersion)]);
  return { ...Object.fromEntries(TISSUE_VALUE_FAMILIES.map(f => [f, { version: production[f].version, checksum: production[f].checksum }])),
    challenger: { version: challenger.version, checksum: challenger.checksum },
    awBase: { version: aw.version, checksum: aw.checksum }, jumpBase: { version: jump.version, checksum: jump.checksum }, turfBase: { version: turf.version, checksum: turf.checksum } };
}
export async function activateProspectiveEpochs() {
  if (await loadEpochManifest()) throw new Error("Epochs already activated; cannot reseal or restart");
  const models = await verifyFrozenEpochModels(), provenance = await buildDependencyProvenance();
  const originals = [POSITIVE_NEUTRAL_PATH, HURDLE_V3_SHADOW_PATH, MARKET_EDGE_PATH, "data/research/hurdle-low-form-prospective-v1.json", "data/research/tissue-generation-2026-11-manifest.json"];
  const originalEvidenceHashes = Object.fromEntries(await Promise.all(originals.map(async p => [p, sha256(await readFile(p))])));
  // Parse original routes before creating anything. No DB, capture, settlement or replay is run here.
  await Promise.all([loadPositiveNeutral(), loadHurdleV3Shadow(), loadHurdleMarketEdge()]);
  const now = new Date();
  await mkdir(EPOCH_ROOT, { recursive: true });
  // Exclusive writes. A partial failed preparation leaves no activation manifest and cannot collect.
  const positive = await initializePositiveNeutral(EPOCHS.positiveNeutral.ledger, now);
  const shadow = await initializeHurdleV3Shadow(EPOCHS.shadow.ledger, now);
  const edge = await initializeHurdleMarketEdge(EPOCHS.marketEdge.ledger, now);
  const manifest = epochManifestSchema.parse({ version: 2, activatedAt: now.toISOString(), collectionSemantics: COLLECTION_SEMANTICS,
    settlementVersion: CANONICAL_SETTLEMENT_VERSION, epochs: EPOCHS, shadowEpoch: EPOCHS.shadow.id, historicalBackfill: false,
    models, rules: { positiveNeutral: positive.rules, marketEdge: edge.rules, shadow: { v2Version: shadow.v2Version, v3Version: shadow.v3Version, tagVersion: shadow.tagVersion, ledCoefficient: shadow.ledCoefficient, comparison: "Frozen T1/T2; unchanged official/LED comparisons; first eligible production capture only" } },
    ...provenance, roots: ROOTS, originalEvidenceHashes });
  await assertEpochSources(manifest);
  for (const [path, digest] of Object.entries(originalEvidenceHashes)) if (sha256(await readFile(path)) !== digest) throw new Error(`Original evidence changed during activation: ${path}`);
  if ([positive, shadow, edge].some(d => d.observations.length || d.epoch !== null)) throw new Error("Nonempty new epoch");
  await writeFile(EPOCH_MANIFEST, JSON.stringify(manifest, null, 2) + "\n", { flag: "wx" });
  return manifest;
}
const git = promisify(execFile);
async function readGit(revision: string, path: string) {
  return (await git("git", ["show", `${revision}:${path}`], { encoding: "buffer", maxBuffer: 32 * 1024 * 1024 })).stdout;
}

export async function activateSuccessor(id: string, reason: string, approvedRevision: string, retireLegacy = false) {
  if (!/^epoch-[a-z0-9][a-z0-9-]{0,62}$/.test(id) || !reason.trim() || !/^[a-f0-9]{40}$/.test(approvedRevision)) {
    throw new Error("Successor requires an epoch ID, reason and full reviewed Git revision");
  }
  return withEpochRoutingLock(async () => {
    const { stdout: revision } = await git("git", ["rev-parse", "HEAD"]);
    const { stdout: status } = await git("git", ["status", "--porcelain"]);
    if (revision.trim() !== approvedRevision || status.trim()) throw new Error("Successor requires the clean reviewed checkout");
    const chain = await loadEpochChain(), previous = chain.at(-1), original = chain[0];
    if (!previous || !original || chain.some(entry => entry.id === id)) throw new Error("Invalid successor predecessor or ID");
    const base = original.manifest;
    const seen = { positiveNeutral: new Set<string>(), shadow: new Set<string>(), marketEdge: new Set<string>() };
    for (const entry of chain) {
      const m = entry.manifest;
      const sourceRevision = m.version === 3 ? m.sourceRevision : ORIGINAL_EPOCH_REVISION;
      for (const [path, hash] of Object.entries(m.sourceHashes)) {
        if (sha256(await readGit(sourceRevision, path)) !== hash) throw new Error(`Missing original dependency: ${entry.id} -> ${path}`);
      }
      const positive = await loadPositiveNeutral(m.epochs.positiveNeutral.ledger);
      const shadow = await loadHurdleV3Shadow(m.epochs.shadow.ledger);
      const edge = await loadHurdleMarketEdge(m.epochs.marketEdge.ledger);
      for (const [key, data] of [["positiveNeutral", positive], ["shadow", shadow], ["marketEdge", edge]] as const) {
        if (!data || data.armedAt !== m.activatedAt) throw new Error("Historical ledger binding mismatch");
        if (m.version === 3 && JSON.stringify(m.ledgerSourceHashes[key]) !== JSON.stringify(data.sourceHashes)) {
          throw new Error("Historical ledger pins changed");
        }
        for (const [path, hash] of Object.entries(data.sourceHashes)) {
          if (sha256(await readGit(sourceRevision, path)) !== hash) throw new Error(`Historical ledger dependency mismatch: ${path}`);
        }
        const upper = chain[chain.indexOf(entry) + 1]?.manifest.activatedAt;
        for (const row of data.observations) {
          if (seen[key].has(row.raceId) || upper && row.capturedAt >= upper) throw new Error("Historical capture crosses epoch boundary");
          seen[key].add(row.raceId);
        }
      }
    }
    for (const [path, hash] of Object.entries(base.originalEvidenceHashes)) {
      if (sha256(await readFile(path)) !== hash) throw new Error(`Original evidence changed: ${path}`);
    }
    const models = await verifyFrozenEpochModels();
    const retirement = retireLegacy || retiresLegacyProgrammes(previous.manifest);
    const roots = retirement ? [...base.roots, ...RETIREMENT_ROOTS] : base.roots;
    // The registered research roots remain immutable. The separate paper worker
    // and its dependencies are additional source pins for this release.
    const provenance = await buildDependencyProvenance([...roots, "scripts/market-tpr-post-import.ts"], [
      "data/research/chase-t2-comment-reduced-v1-model.json",
      "scraper/scripts/capture_market_tpr_specialist_card.py",
      "ops/launchd/uk.racing-analysis.market-tpr-post-import-collect.plist",
      "ops/launchd/uk.racing-analysis.market-tpr-post-import-settle.plist",
    ]);
    const path = successorManifestPath(id);
    const directory = path.slice(0, path.lastIndexOf("/"));
    const binding = (name: string) => ({ id: `${id}/${name}`, ledger: `${directory}/${name}.json` });
    const epochs = { positiveNeutral: binding("positive-neutral"), shadow: binding("hurdle-v3-shadow"), marketEdge: binding("hurdle-v3-market-edge") };
    // The directory is unregistered until the complete manifest is linked into place.
    await mkdir(directory);
    const staging = `${directory}/.activation.staged`;
    try {
      const now = new Date();
      const positive = await initializePositiveNeutral(epochs.positiveNeutral.ledger, now);
      const shadow = await initializeHurdleV3Shadow(epochs.shadow.ledger, now);
      const edge = await initializeHurdleMarketEdge(epochs.marketEdge.ledger, now);
      const manifest = successorManifestSchema.parse({ ...base, ...provenance, roots, version: 3, id,
        ...(retirement ? { retirement: LEGACY_RETIREMENT } : {}),
        predecessor: { id: previous.id, sha256: previous.sha256 }, sourceRevision: approvedRevision, reason,
        activatedAt: now.toISOString(), epochs, shadowEpoch: epochs.shadow.id, models,
        ledgerSourceHashes: { positiveNeutral: positive.sourceHashes, shadow: shadow.sourceHashes, marketEdge: edge.sourceHashes } });
      await assertEpochSources(manifest);
      for (const pins of [manifest.sourceHashes, ...Object.values(manifest.ledgerSourceHashes)]) {
        for (const [source, hash] of Object.entries(pins)) {
          if (sha256(await readGit(approvedRevision, source)) !== hash || sha256(await readFile(source)) !== hash) {
            throw new Error(`Approved revision does not match current source: ${source}`);
          }
        }
      }
      const bytes = Buffer.from(JSON.stringify(manifest, null, 2) + "\n");
      decodeEpochChain(await readFile(original.path), [
        ...await Promise.all(chain.slice(1).map(async entry => ({ path: entry.path, bytes: await readFile(entry.path) }))),
        { path, bytes },
      ]);
      await writeFile(staging, bytes, { flag: "wx" });
      await link(staging, path);
      return manifest;
    } finally { await rm(staging, { force: true }); }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  if (process.argv[2] === "successor" && (process.argv.length === 6 || process.argv.length === 7 && process.argv[6] === "--retire-legacy")) {
    const manifest = await activateSuccessor(process.argv[3], process.argv[5], process.argv[4], process.argv[6] === "--retire-legacy");
    console.log(JSON.stringify(manifest, null, 2));
  } else {
    if (process.argv[2] !== "activate" || process.argv.length !== 3) {
      throw new Error("Usage: bun scripts/activate-prospective-epochs.ts activate | successor ID REVISION REASON [--retire-legacy]");
    }
    const manifest = await activateProspectiveEpochs();
    console.log(JSON.stringify({ activatedAt: manifest.activatedAt, epochs: EPOCHS, sources: Object.keys(manifest.sourceHashes).length, historicalBackfill: false }, null, 2));
  }
}
