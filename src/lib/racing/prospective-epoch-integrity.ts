import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import type { Dirent } from "node:fs";
import { mkdir, readdir, readFile, rmdir } from "node:fs/promises";
import { resolve } from "node:path";
import { z } from "zod";
import { COLLECTION_SEMANTICS, EPOCH_MANIFEST, EPOCHS } from "./prospective-epoch-config";
import { CANONICAL_SETTLEMENT_VERSION } from "./research-settlement-version";

const hash = z.string().regex(/^[a-f0-9]{64}$/);
export const epochManifestSchema = z.object({
  version: z.literal(2), activatedAt: z.iso.datetime(), collectionSemantics: z.literal(COLLECTION_SEMANTICS),
  settlementVersion: z.literal(CANONICAL_SETTLEMENT_VERSION), epochs: z.object({
    positiveNeutral: z.object({ id: z.literal(EPOCHS.positiveNeutral.id), ledger: z.literal(EPOCHS.positiveNeutral.ledger) }).strict(),
    shadow: z.object({ id: z.literal(EPOCHS.shadow.id), ledger: z.literal(EPOCHS.shadow.ledger) }).strict(),
    marketEdge: z.object({ id: z.literal(EPOCHS.marketEdge.id), ledger: z.literal(EPOCHS.marketEdge.ledger) }).strict(),
  }).strict(),
  shadowEpoch: z.literal(EPOCHS.shadow.id), historicalBackfill: z.literal(false),
  models: z.record(z.string(), z.object({ version: z.string(), checksum: hash }).strict()),
  rules: z.record(z.string(), z.unknown()), sourceHashes: z.record(z.string(), hash),
  dependencyGraph: z.record(z.string(), z.array(z.string())), roots: z.array(z.string()).min(1),
  originalEvidenceHashes: z.record(z.string(), hash),
}).strict();
export type EpochManifest = z.infer<typeof epochManifestSchema>;
export const sha256 = (bytes: string | Buffer) => createHash("sha256").update(bytes).digest("hex");
export async function loadEpochManifest(path = EPOCH_MANIFEST) {
  try { return epochManifestSchema.parse(JSON.parse(await readFile(path, "utf8"))); }
  catch (error) { if ((error as NodeJS.ErrnoException).code === "ENOENT") return null; throw error; }
}
function assertCompleteProvenance(manifest: CollectionManifest) {
  const seen = new Set<string>();
  function visit(path: string) {
    if (seen.has(path)) return;
    if (!manifest.sourceHashes[path] || !manifest.dependencyGraph[path]) throw new Error(`Incomplete epoch provenance: ${path}`);
    seen.add(path); manifest.dependencyGraph[path].forEach(visit);
  }
  for (const path of [...Object.keys(manifest.sourceHashes), ...Object.keys(manifest.dependencyGraph)]) {
    if (path.includes("\\") || path.split("/").some(part => !part || part === "." || part === "..")) throw new Error("Invalid epoch dependency path");
    visit(path);
  }
  manifest.roots.forEach(visit);
}
export async function assertEpochSources(manifest: CollectionManifest) {
  assertCompleteProvenance(manifest);
  for (const [path, expected] of Object.entries(manifest.sourceHashes)) {
    if (sha256(await readFile(path)) !== expected) throw new Error(`Epoch source-pin mismatch: ${path}`);
  }
}
export async function requireCollectionEpoch(armedAt: string) {
  const manifest = await loadEpochManifest();
  if (!manifest || manifest.activatedAt !== armedAt || Date.parse(armedAt) > Date.now()) throw new Error("New collection epoch is not active");
  await assertEpochSources(manifest);
  return manifest;
}

/** Recheck after acquiring the existing ledger lock, immediately before append. */
export function requireCollectionEpochSync(armedAt: string) {
  const manifest = epochManifestSchema.parse(JSON.parse(readFileSync(EPOCH_MANIFEST, "utf8")));
  assertCompleteProvenance(manifest);
  if (manifest.activatedAt !== armedAt || Date.parse(armedAt) > Date.now()) throw new Error("New collection epoch is not active");
  for (const [path, expected] of Object.entries(manifest.sourceHashes)) {
    if (sha256(readFileSync(path)) !== expected) throw new Error(`Epoch source-pin mismatch: ${path}`);
  }
  return manifest;
}

const revision = z.string().regex(/^[a-f0-9]{40}$/);
const successorId = z.string().regex(/^epoch-[a-z0-9][a-z0-9-]{0,62}$/);
const successorEpoch = z.object({ id: z.string(), ledger: z.string() }).strict();
export const ORIGINAL_EPOCH_ID = "original-2026-11-11";
export const ORIGINAL_EPOCH_REVISION = "e1b142d7a0a476bf39570bcdae00ad1d4e68a521";
export const SUCCESSOR_ROOT = "data/research/prospective-epoch-successors";
export const LEGACY_RETIREMENT = "legacy_programmes_stage2";
export const RETIREMENT_ROOTS = ["scripts/local-automation.ts", "scripts/track-aw-profit-shadow.ts"] as const;
const originalManifestSha256 = "67ff6f99c5a90975a82bbe149c17dc2649d4df1a260fb209be80dc9114d7ec59";
export const successorManifestSchema = epochManifestSchema.extend({
  version: z.literal(3),
  id: successorId,
  predecessor: z.object({ id: z.union([z.literal(ORIGINAL_EPOCH_ID), successorId]), sha256: hash }).strict(),
  sourceRevision: revision,
  reason: z.string().trim().min(1),
  retirement: z.literal(LEGACY_RETIREMENT).optional(),
  epochs: z.object({ positiveNeutral: successorEpoch, shadow: successorEpoch, marketEdge: successorEpoch }).strict(),
  shadowEpoch: z.string(),
  ledgerSourceHashes: z.object({ positiveNeutral: z.record(z.string(), hash), shadow: z.record(z.string(), hash),
    marketEdge: z.record(z.string(), hash) }).strict(),
}).strict().superRefine((manifest, ctx) => {
  const layouts = { positiveNeutral: "positive-neutral", shadow: "hurdle-v3-shadow", marketEdge: "hurdle-v3-market-edge" } as const;
  for (const key of Object.keys(layouts) as (keyof typeof layouts)[]) {
    const name = layouts[key];
    if (manifest.epochs[key].ledger !== `${SUCCESSOR_ROOT}/${manifest.id}/${name}.json` ||
        manifest.epochs[key].id !== `${manifest.id}/${name}`) {
      ctx.addIssue({ code: "custom", path: ["epochs", key], message: "Invalid successor ledger binding" });
    }
  }
  if (manifest.shadowEpoch !== manifest.epochs.shadow.id) ctx.addIssue({ code: "custom", path: ["shadowEpoch"], message: "Invalid shadow provenance" });
});
export type SuccessorManifest = z.infer<typeof successorManifestSchema>;
export type CollectionManifest = EpochManifest | SuccessorManifest;
export type EpochRecord = { id: string; path: string; sha256: string; manifest: CollectionManifest };
export const retiresLegacyProgrammes = (manifest: CollectionManifest) => manifest.version === 3 && manifest.retirement === LEGACY_RETIREMENT;
export const legacyRetirementBoundary = (chain: readonly EpochRecord[]) =>
  chain.find(({ manifest }) => retiresLegacyProgrammes(manifest))?.manifest.activatedAt;
export const successorManifestPath = (id: string) => `${SUCCESSOR_ROOT}/${id}/activation.json`;

export function decodeEpochChain(original: Buffer, successors: { path: string; bytes: Buffer }[]): EpochRecord[] {
  const parent = epochManifestSchema.parse(JSON.parse(original.toString()));
  const originalHash = sha256(original);
  const first = { id: ORIGINAL_EPOCH_ID, path: EPOCH_MANIFEST, sha256: originalHash, manifest: parent };
  if (!successors.length) return [first];
  if (originalHash !== originalManifestSha256) throw new Error("Original activation checksum mismatch");
  const entries = successors.map(({ path, bytes }) => {
    const manifest = successorManifestSchema.parse(JSON.parse(bytes.toString()));
    if (path !== successorManifestPath(manifest.id)) throw new Error("Wrong successor manifest path");
    return { id: manifest.id, path, sha256: sha256(bytes), manifest };
  }).sort((a, b) => Date.parse(a.manifest.activatedAt) - Date.parse(b.manifest.activatedAt));
  const chain: EpochRecord[] = [first];
  for (const entry of entries) {
    const previous = chain.at(-1)!;
    const m = entry.manifest;
    if (chain.some(e => e.id === entry.id) || m.predecessor.id !== previous.id || m.predecessor.sha256 !== previous.sha256 ||
        Date.parse(m.activatedAt) <= Date.parse(previous.manifest.activatedAt)) throw new Error("Invalid successor chain");
    if (retiresLegacyProgrammes(previous.manifest) && !retiresLegacyProgrammes(m)) throw new Error("Successor cannot reopen retired programmes");
    const roots = retiresLegacyProgrammes(m) ? [...parent.roots, ...RETIREMENT_ROOTS] : parent.roots;
    if (JSON.stringify(m.models) !== JSON.stringify(parent.models) || JSON.stringify(m.rules) !== JSON.stringify(parent.rules) ||
        JSON.stringify(m.originalEvidenceHashes) !== JSON.stringify(parent.originalEvidenceHashes) ||
        JSON.stringify(m.roots) !== JSON.stringify(roots)) throw new Error("Successor changed original research model, rules, or roots");
    assertCompleteProvenance(m);
    chain.push(entry);
  }
  return chain;
}

export async function loadEpochChain(root = "."): Promise<EpochRecord[]> {
  let original: Buffer;
  try { original = await readFile(resolve(root, EPOCH_MANIFEST)); }
  catch (error) { if ((error as NodeJS.ErrnoException).code === "ENOENT") return []; throw error; }
  const directory = resolve(root, SUCCESSOR_ROOT);
  let entries: Dirent[];
  try { entries = await readdir(directory, { withFileTypes: true }); }
  catch (error) { if ((error as NodeJS.ErrnoException).code === "ENOENT") return decodeEpochChain(original, []); throw error; }
  const published = [];
  for (const entry of entries) {
    if (entry.name === ".routing.lock") continue;
    if (!entry.isDirectory() || !successorId.safeParse(entry.name).success) throw new Error("Invalid successor directory");
    const path = successorManifestPath(entry.name);
    try { published.push({ path, bytes: await readFile(resolve(root, path)) }); }
    catch (error) { if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error; }
  }
  return decodeEpochChain(original, published);
}

export async function withEpochRoutingLock<T>(run: () => Promise<T>) {
  await mkdir(SUCCESSOR_ROOT, { recursive: true });
  const lock = `${SUCCESSOR_ROOT}/.routing.lock`;
  const deadline = Date.now() + 30_000;
  while (true) {
    try { await mkdir(lock); break; }
    catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "EEXIST" || Date.now() >= deadline) throw error;
      await new Promise(resolve => setTimeout(resolve, 20));
    }
  }
  try { return await run(); }
  finally { await rmdir(lock); }
}

export function assertPinnedCollectionEntry(entry: EpochRecord, armedAt: string) {
  const manifest = entry.manifest;
  if (manifest.activatedAt !== armedAt || Date.parse(armedAt) > Date.now()) throw new Error("Wrong active epoch ledger");
  const pins = [manifest.sourceHashes, ...(manifest.version === 3 ? Object.values(manifest.ledgerSourceHashes) : [])];
  for (const group of pins) for (const [path, expected] of Object.entries(group)) {
    if (path.includes("\\") || path.split("/").some(part => !part || part === "." || part === "..")) throw new Error("Invalid epoch dependency path");
    if (sha256(readFileSync(path)) !== expected) throw new Error(`Epoch source-pin mismatch: ${path}`);
  }
}

export async function requireActiveEpoch() {
  const chain = await loadEpochChain();
  const entry = chain.at(-1);
  if (!entry || Date.parse(entry.manifest.activatedAt) > Date.now()) throw new Error("No active collection epoch");
  await assertEpochSources(entry.manifest);
  if (entry.manifest.version === 3) {
    for (const pins of Object.values(entry.manifest.ledgerSourceHashes)) {
      for (const [path, expected] of Object.entries(pins)) {
        if (path.includes("\\") || path.split("/").some(part => !part || part === "." || part === "..")) throw new Error("Invalid ledger dependency path");
        if (sha256(await readFile(path)) !== expected) throw new Error(`Epoch ledger source-pin mismatch: ${path}`);
      }
    }
  }
  return { chain, entry };
}
