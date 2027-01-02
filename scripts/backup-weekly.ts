import { captureSchema as specialistCaptureSchema } from "../src/lib/racing/market-tpr-specialist-captures";
import { postImportSpecialistApprovalPath } from "../src/lib/racing/market-tpr-specialist-activation";
import {
  awNonHandicapOfficialLedgerPath, handicapChaseOfficialLedgerPath, nonHandicapChaseOfficialLedgerPath,
  nonHandicapHurdleOfficialLedgerPath, readSpecialistLedger, specialistLedgerPath,
} from "../src/lib/racing/market-tpr-specialist-ledger";
import { DAILY_RESEARCH_HIGHLIGHTS_DIRECTORY, readSnapshot } from "../src/app/racing/research/daily-research-highlight-store";
import { execFile, spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { createReadStream, constants } from "node:fs";
import { access, chmod, copyFile, link, mkdir, mkdtemp, readFile, readdir, rm, stat, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { CHASE_SPEED_SNAPSHOT_DIRECTORY } from "../src/lib/racing/chase-speed-reliability-capture";
import { AW_STUDY_REGISTRATION, BACKUP_ARTIFACTS, BACKUP_RECOVERY_SOURCES } from "./backup-artifact-inventory";
import { promisify } from "node:util";
import { HISTORICAL_DEPENDENCIES } from "./backup-historical-dependencies";
import { EPOCH_MANIFEST, EPOCHS } from "../src/lib/racing/prospective-epoch-config";
import { loadPositiveNeutral } from "../src/lib/racing/tissue-positive-neutral";
import { loadHurdleV3Shadow } from "../src/lib/racing/hurdle-v3-shadow";
import { loadHurdleMarketEdge } from "../src/lib/racing/hurdle-v3-market-edge";
import { decodeEpochChain, epochManifestSchema, legacyRetirementBoundary, loadEpochChain, ORIGINAL_EPOCH_REVISION, retiresLegacyProgrammes, SUCCESSOR_ROOT, type EpochRecord } from "../src/lib/racing/prospective-epoch-integrity";
import { loadAwProfitShadow } from "../src/lib/racing/aw-profit-shadow";
import { loadAwSprint } from "../src/lib/racing/aw-profit-sprint-filter";
import { loadChaseClass46 } from "../src/lib/racing/chase-t3-class46-handicap";
import { loadHurdleClass4 } from "../src/lib/racing/hurdle-t2-class4-filter";
import { loadHurdleT2Filter } from "../src/lib/racing/hurdle-t2-nonhandicap-filter";
import { readTrainerCaptures } from "./trainer-targeting";
import { evidenceHash, observationPeriod, type ObservationPeriod } from "../src/lib/racing/trainer-targeting";
import { loadAwSameOrShadow } from "../src/lib/racing/aw-same-or-shadow";
import { AW_PROFIT_BACKUP_TRACKER, AW_PROFIT_RECOVERY_SOURCES, AW_SAME_OR_BACKUP_TRACKER,
  AW_SAME_OR_RECOVERY_SOURCES, BACKUP_TRACKERS, BACKUP_TRACKERS_V4, BACKUP_TRACKERS_V5, BACKUP_TRACKERS_V8, PROSPECTIVE_POLICY_BACKUP_TRACKERS } from "./backup-tracker-inventory";

const PROJECT_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export type Tracker = { filename: string; source: string; bytes: number; sha256: string; identifiers: Record<string, string | number> };
export type Artifact = Tracker & { role: typeof BACKUP_ARTIFACTS[number][1] };
export type RecoverySource = { filename: string; bytes: number; sha256: string };
export type HistoricalSource = RecoverySource & { originalFilename: string; revision: string };
const gitFile = promisify(execFile);
const digest = (bytes: Buffer) => createHash("sha256").update(bytes).digest("hex");
type Command = (command: string, args: string[], env?: NodeJS.ProcessEnv) => Promise<string>;

export function backupName(date: Date) {
  // Explicit UTC naming avoids dependence on the scheduler's timezone.
  return `racing-analysis-weekly-${date.toISOString().slice(0, 19).replace("T", "_").replaceAll(":", "")}`;
}

export function destinations(env: NodeJS.ProcessEnv, root = PROJECT_ROOT) {
  const expand = (path: string) => resolve(root, path.replace(/^~(?=\/|$)/, homedir()));
  return { local: expand(env.RACING_BACKUP_DIR || join(root, "backups")), offsite: env.RACING_BACKUP_OFFSITE_DIR ? expand(env.RACING_BACKUP_OFFSITE_DIR) : null };
}

export function databaseConfig(env: NodeJS.ProcessEnv) {
  if (!env.DATABASE_URL) throw new Error("DATABASE_URL is required; use bun run backup:weekly to load .env.local.");
  let url: URL;
  try { url = new URL(env.DATABASE_URL); } catch { throw new Error("Invalid DATABASE_URL"); }
  const database = decodeURIComponent(url.pathname.slice(1));
  if (!["postgres:", "postgresql:"].includes(url.protocol) || !database) throw new Error("DATABASE_URL must identify a PostgreSQL database.");
  const connectionEnv: NodeJS.ProcessEnv = {
    ...env, DATABASE_URL: undefined,
    PGHOST: url.hostname.replace(/^\[|\]$/g, ""), PGPORT: url.port || "5432",
    PGDATABASE: database, PGUSER: decodeURIComponent(url.username) || env.PGUSER,
    PGPASSWORD: url.password ? decodeURIComponent(url.password) : env.PGPASSWORD,
    PGCONNECT_TIMEOUT: "10",
  };
  const parameters: Record<string, string> = {
    host: "PGHOST", hostaddr: "PGHOSTADDR", port: "PGPORT", dbname: "PGDATABASE",
    user: "PGUSER", password: "PGPASSWORD", passfile: "PGPASSFILE",
    sslmode: "PGSSLMODE", sslcert: "PGSSLCERT", sslkey: "PGSSLKEY",
    sslrootcert: "PGSSLROOTCERT", sslcrl: "PGSSLCRL", sslcrldir: "PGSSLCRLDIR",
    sslpassword: "PGSSLPASSWORD", ssl_min_protocol_version: "PGSSLMINPROTOCOLVERSION",
    ssl_max_protocol_version: "PGSSLMAXPROTOCOLVERSION", sslnegotiation: "PGSSLNEGOTIATION",
    connect_timeout: "PGCONNECT_TIMEOUT", application_name: "PGAPPNAME", options: "PGOPTIONS",
    channel_binding: "PGCHANNELBINDING", target_session_attrs: "PGTARGETSESSIONATTRS",
    gssencmode: "PGGSSENCMODE", krbsrvname: "PGKRBSRVNAME", requirepeer: "PGREQUIREPEER",
  };
  for (const [key, value] of url.searchParams) {
    if (!parameters[key]) throw new Error(`Unsupported DATABASE_URL connection option: ${key}; configure the equivalent PG environment variable.`);
    connectionEnv[parameters[key]] = value;
  }
  if (!connectionEnv.PGDATABASE) throw new Error("DATABASE_URL must identify a database");
  return { database: connectionEnv.PGDATABASE, env: connectionEnv };
}

export async function sha256(path: string) {
  const hash = createHash("sha256");
  for await (const chunk of createReadStream(path)) hash.update(chunk);
  return hash.digest("hex");
}

const trainerDirectory = "trainer-targeting-prospective-v1";
const trainerSource = "scripts/trainer-targeting.ts";

async function trainerTrackerNames(researchRoot: string) {
  try {
    return (await readdir(join(researchRoot, trainerDirectory)))
      .filter(name => name === "period.json" || /^sporting-life-\d+\.json$/.test(name))
      .sort();
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

async function verifyTrainerTrackers(researchRoot: string, filenames: readonly string[]) {
  const names = filenames.filter(name => name.startsWith(trainerDirectory + "/"))
    .map(name => name.slice(trainerDirectory.length + 1)).sort();
  if (JSON.stringify(names) !== JSON.stringify(await trainerTrackerNames(researchRoot))) {
    throw new Error("Trainer targeting inventory changed or does not match its payloads");
  }
  if (!names.length) return;
  if (!names.includes("period.json")) throw new Error("Trainer targeting period is missing");
  const root = join(researchRoot, trainerDirectory);
  const period: ObservationPeriod = JSON.parse(await readFile(join(root, "period.json"), "utf8"));
  if (evidenceHash(period) !== evidenceHash(observationPeriod(new Date(period.activatedAt), period.from))) {
    throw new Error("Trainer targeting period or protocol mismatch");
  }
  for await (const capture of readTrainerCaptures(root, period)) {
    if (!capture.raceId) throw new Error("Missing trainer targeting race identity");
  }
}

const prospectivePolicyValidators = new Map<string, (path: string) => Promise<unknown>>([
  [PROSPECTIVE_POLICY_BACKUP_TRACKERS[0][0], loadAwSprint],
  [PROSPECTIVE_POLICY_BACKUP_TRACKERS[1][0], loadChaseClass46],
  [PROSPECTIVE_POLICY_BACKUP_TRACKERS[2][0], loadHurdleClass4],
  [PROSPECTIVE_POLICY_BACKUP_TRACKERS[3][0], loadHurdleT2Filter],
]);

const dailyHighlightStore = "src/app/racing/research/daily-research-highlight-store.ts";
const dailyHighlightDate = /^\d{4}-\d{2}-\d{2}\.json$/;

async function dailyHighlightTrackers(researchRoot: string) {
  try {
    const entries = await readdir(join(researchRoot, DAILY_RESEARCH_HIGHLIGHTS_DIRECTORY), { withFileTypes: true });
    return entries.filter(entry => entry.isFile() && dailyHighlightDate.test(entry.name)).map(entry => entry.name).sort()
      .map(name => [`${DAILY_RESEARCH_HIGHLIGHTS_DIRECTORY}/${name}`, dailyHighlightStore] as const);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

const specialistLedgerNames = [specialistLedgerPath, awNonHandicapOfficialLedgerPath, handicapChaseOfficialLedgerPath,
  nonHandicapChaseOfficialLedgerPath, nonHandicapHurdleOfficialLedgerPath].map(path => path.replace("data/research/", ""));
const specialistEvidenceDirectory = "market-tpr-post-import-evidence";
const specialistApprovalName = postImportSpecialistApprovalPath.replace("data/research/", "");

async function specialistBackupTrackers(root: string) {
  const researchRoot = join(root, "data/research");
  const approval = await readFile(join(researchRoot, specialistApprovalName), "utf8").catch(error => {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  });
  if (approval === null) return [];
  const dateRoots = await readdir(join(researchRoot, specialistEvidenceDirectory), { withFileTypes: true });
  const receipts = (await Promise.all(dateRoots.filter(entry => entry.isDirectory() && /^\d{4}-\d{2}-\d{2}$/.test(entry.name))
    .map(async ({ name }) => {
      const directory = `${specialistEvidenceDirectory}/${name}`;
      const entries = await readdir(join(researchRoot, directory), { withFileTypes: true });
      return entries.filter(entry => entry.isFile() && /^(?:\d+-[12]\.(?:attempt|capture)|provider-hold)\.json$/.test(entry.name))
        .map(entry => `${directory}/${entry.name}`);
    }))).flat().sort();
  return [
    [specialistApprovalName, "src/lib/racing/market-tpr-specialist-activation.ts"] as const,
    ...specialistLedgerNames.map(name => [name, "src/lib/racing/market-tpr-specialist-ledger.ts"] as const),
    ...receipts.map(name => [name, "scripts/market-tpr-post-import.ts"] as const),
  ];
}

async function validateActiveLedger(path: string, filename: string) {
  if (specialistLedgerNames.includes(filename)) await readSpecialistLedger(path);
  if (filename.startsWith(`${specialistEvidenceDirectory}/`) && filename.endsWith(".capture.json")) {
    specialistCaptureSchema.parse(JSON.parse(await readFile(path, "utf8")));
  }
  if (filename.startsWith(`${DAILY_RESEARCH_HIGHLIGHTS_DIRECTORY}/`)) {
    const snapshot = await readSnapshot(path);
    if (!snapshot || filename !== `${DAILY_RESEARCH_HIGHLIGHTS_DIRECTORY}/${snapshot.date}.json`) {
      throw new Error(`Daily research highlight snapshot date mismatch: ${filename}`);
    }
  }
  const validatePolicy = prospectivePolicyValidators.get(filename);
  if (validatePolicy && !await validatePolicy(path)) throw new Error(`Required tracker missing or unreadable: ${filename}`);
  const successor = filename.startsWith(SUCCESSOR_ROOT.replace("data/research/", "") + "/");
  if (successor && filename.endsWith("/positive-neutral.json") && !await loadPositiveNeutral(path)) throw new Error("Missing successor Positive/Neutral ledger");
  if (successor && filename.endsWith("/hurdle-v3-shadow.json") && !await loadHurdleV3Shadow(path)) throw new Error("Missing successor Shadow ledger");
  if (successor && filename.endsWith("/hurdle-v3-market-edge.json") && !await loadHurdleMarketEdge(path)) throw new Error("Missing successor Market Edge ledger");
  if (`data/research/${filename}` === EPOCHS.positiveNeutral.ledger) await loadPositiveNeutral(path);
  if (`data/research/${filename}` === EPOCHS.shadow.ledger) await loadHurdleV3Shadow(path);
  if (`data/research/${filename}` === EPOCHS.marketEdge.ledger) await loadHurdleMarketEdge(path);
  if (filename === AW_PROFIT_BACKUP_TRACKER[0] && !await loadAwProfitShadow(path)) {
    throw new Error(`Required tracker missing or unreadable: ${filename}`);
  }
  if (filename === AW_SAME_OR_BACKUP_TRACKER[0] && !await loadAwSameOrShadow(path)) {
    throw new Error(`Required tracker missing or unreadable: ${filename}`);
  }
}

export async function inspectTracker(root: string, filename: string, source: string): Promise<Tracker> {
  const path = join(root, "data/research", filename);
  let buffer: Buffer;
  try { buffer = await readFile(path); } catch { throw new Error(`Required tracker missing or unreadable: ${filename}`); }
  let data: unknown;
  try { data = JSON.parse(buffer.toString("utf8")); } catch { throw new Error(`Invalid tracker JSON: ${filename}`); }
  if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error(`Tracker must be a JSON object: ${filename}`);
  await validateActiveLedger(path, filename);
  const identifiers = Object.fromEntries(Object.entries(data).filter(([key, value]) => /version|tracker|schema|generation|checksum|epoch|frozenAt|developmentCutoff/i.test(key) && (typeof value === "string" || typeof value === "number"))) as Tracker["identifiers"];
  return { filename, source, bytes: buffer.length, sha256: createHash("sha256").update(buffer).digest("hex"), identifiers };
}

export async function inspectArtifact(root: string, filename: string, role: Artifact["role"], source: string): Promise<Artifact> {
  try { return { ...await inspectTracker(root, filename, source), role }; }
  catch (error) { throw new Error(`Required research artifact ${filename}: ${(error as Error).message}`); }
}

function safeRelativePath(filename: string) {
  if (!filename || filename.includes("\\") || filename.split("/").some(part => !part || part === "." || part === "..")) {
    throw new Error(`Unsafe backup path: ${filename}`);
  }
  return filename;
}

// Hashes embedded in frozen provenance may describe an older implementation.
// Keep references verbatim. Active pins must match; reviewed historical ledger
// differences additionally require original bytes. Artifact development references
// retain their existing informational status (not collection authorisation).
async function researchDependencies(files: Tracker[], read: (filename: string) => Promise<Buffer>, legacy = false, chain: EpochRecord[] = []) {
  const sources = new Set<string>([...(legacy ? BACKUP_RECOVERY_SOURCES.slice(0, 7) : BACKUP_RECOVERY_SOURCES), ...files.map(file => file.source)]);
  for (const [filename, source, writer] of PROSPECTIVE_POLICY_BACKUP_TRACKERS) {
    const tracker = files.find(file => file.filename === filename);
    if (!tracker) continue;
    if (tracker.source !== source) throw new Error(`Unexpected tracker source: ${filename}`);
    sources.add(writer);
  }
  if (files.some(file => file.filename.startsWith(trainerDirectory + "/"))) {
    sources.add(trainerSource);
    sources.add("src/lib/racing/trainer-targeting.ts");
    sources.add("src/lib/racing/trainer-targeting-report.ts");
  }
  const pins: { owner: string; filename: string; sha256: string; requiredMatch: boolean; historicalRevision?: string }[] = [];
  const epochOwners = new Map<string, { historicalRevision?: string }>();
  const captures = new Map<string, Set<string>>();
  for (const [index, epoch] of chain.entries()) {
    const { manifest } = epoch;
    const filename = epoch.path.replace("data/research/", "");
    const closed = index < chain.length - 1;
    const historicalRevision = closed ? manifest.version === 3 ? manifest.sourceRevision : ORIGINAL_EPOCH_REVISION : undefined;
    epochOwners.set(filename, { historicalRevision });
    for (const [key, binding] of Object.entries(manifest.epochs)) {
      const ledgerFilename = binding.ledger.replace("data/research/", "");
      if (!files.some(file => file.filename === ledgerFilename)) throw new Error(`Missing epoch ledger: ${binding.ledger}`);
      const ledger = JSON.parse((await read(ledgerFilename)).toString("utf8"));
      if (ledger.armedAt !== manifest.activatedAt) throw new Error(`Epoch activation boundary mismatch: ${binding.ledger}`);
      if (manifest.version === 3 && JSON.stringify(ledger.sourceHashes) !== JSON.stringify(manifest.ledgerSourceHashes[key as keyof typeof manifest.epochs])) {
        throw new Error(`Successor ledger pins changed: ${binding.ledger}`);
      }
      if (retiresLegacyProgrammes(manifest) && ledger.observations.length) {
        throw new Error(`Retired epoch contains captures: ${binding.ledger}`);
      }
      const upper = chain[index + 1]?.manifest.activatedAt;
      const known = captures.get(key) ?? new Set<string>();
      captures.set(key, known);
      if (ledger.observations.some((entry: { raceId: string; capturedAt: string }) => {
        if (known.has(entry.raceId) || entry.capturedAt < manifest.activatedAt || upper && entry.capturedAt >= upper) return true;
        known.add(entry.raceId);
        return false;
      })) {
        throw new Error(`Ledger capture is outside its epoch: ${binding.ledger}`);
      }
      epochOwners.set(ledgerFilename, { historicalRevision });
    }
  }
  for (const file of files) {
    if (file.filename === AW_PROFIT_BACKUP_TRACKER[0]) {
      AW_PROFIT_RECOVERY_SOURCES.forEach(source => sources.add(source));
    }
    if (file.filename === AW_SAME_OR_BACKUP_TRACKER[0]) {
      AW_SAME_OR_RECOVERY_SOURCES.forEach(source => sources.add(source));
    }
    const data = JSON.parse((await read(file.filename)).toString("utf8")) as Record<string, unknown>;
    if (file.filename === AW_PROFIT_BACKUP_TRACKER[0] && chain.length) {
      const closedAt = legacyRetirementBoundary(chain);
      const races = data.races as { decidedAt: string }[];
      if ((data.profitV3ClosedAt !== undefined || closedAt && races.some(r => Date.parse(r.decidedAt) >= Date.parse(closedAt))) &&
          data.profitV3ClosedAt !== closedAt) throw new Error("AW Profit V3 closure does not match the archived epoch chain");
    }
    if (!legacy && file.filename === EPOCH_MANIFEST.replace("data/research/", "")) {
      const manifest = epochManifestSchema.parse(data);
      const seen = new Set<string>();
      const visit = (path: string) => {
        if (seen.has(path)) return;
        if (!manifest.sourceHashes[path] || !manifest.dependencyGraph[path]) throw new Error(`Incomplete epoch provenance: ${path}`);
        seen.add(path); manifest.dependencyGraph[path].forEach(visit);
      };
      manifest.roots.forEach(visit);
      const originalLedgers = ["tissue-positive-neutral-prospective-v1.json", "hurdle-v3-prospective-shadow-v1.json", "hurdle-v3-market-edge-prospective-v1.json"];
      for (const [index, epoch] of Object.values(EPOCHS).entries()) {
        const ledger = JSON.parse((await read(epoch.ledger.replace("data/research/", ""))).toString("utf8"));
        const original = JSON.parse((await read(originalLedgers[index])).toString("utf8"));
        if (JSON.stringify(Object.keys(ledger.sourceHashes ?? {}).sort()) !== JSON.stringify(Object.keys(original.sourceHashes ?? {}).sort())) throw new Error(`Epoch ledger pin set mismatch: ${epoch.ledger}`);
        if (ledger.armedAt !== manifest.activatedAt) throw new Error(`Epoch activation boundary mismatch: ${epoch.ledger}`);
        for (const [path, hash] of Object.entries(ledger.sourceHashes ?? {})) {
          const declared = manifest.sourceHashes[path] ?? (chain.length ? original.sourceHashes[path] : undefined);
          if (declared !== undefined && declared !== hash) throw new Error(`Epoch ledger pin mismatch: ${epoch.ledger} -> ${path}`);
        }
      }
      for (const [path, hash] of Object.entries(manifest.originalEvidenceHashes)) {
        if (files.find(f => `data/research/${f.filename}` === path)?.sha256 !== hash) throw new Error(`Original epoch evidence mismatch: ${path}`);
      }
    }
    for (const key of ["sourceHashes", "codeHashes", "scoringCodeHashes"]) {
      const hashes = data[key];
      if (hashes === undefined) continue;
      if (!hashes || typeof hashes !== "object" || Array.isArray(hashes)) throw new Error(`Invalid ${key}: ${file.filename}`);
      for (const [filename, hash] of Object.entries(hashes)) {
        safeRelativePath(filename);
        if (typeof hash !== "string" || !/^[a-f0-9]{64}$/.test(hash)) throw new Error(`Invalid dependency hash: ${file.filename}/${filename}`);
        if (!filename.startsWith("data/research/")) sources.add(filename);
        else if (!files.some(item => `data/research/${item.filename}` === filename)) throw new Error(`Required research dependency not inventoried: ${filename} (${file.filename})`);
        pins.push({ owner: file.filename, filename, sha256: hash, requiredMatch: epochOwners.has(file.filename) || !("role" in file) || (!legacy && file.filename === EPOCH_MANIFEST.replace("data/research/", "")), ...(epochOwners.get(file.filename)?.historicalRevision ? { historicalRevision: epochOwners.get(file.filename)!.historicalRevision } : {}) });
      }
    }
  }
  return { sources: [...sources].sort(), pins };
}

export async function inspectRecoverySources(root: string, files: Tracker[], chain: EpochRecord[] = []) {
  const dependencies = await researchDependencies(files, filename => readFile(join(root, "data/research", filename)), false, chain);
  const recoverySources = await Promise.all(dependencies.sources.map(async filename => {
    let buffer: Buffer;
    try { buffer = await readFile(join(root, safeRelativePath(filename))); }
    catch { throw new Error(`Required recovery source missing or unreadable: ${filename}`); }
    return { filename, bytes: buffer.length, sha256: createHash("sha256").update(buffer).digest("hex") };
  }));
  const historicalSources: HistoricalSource[] = [];
  const historicalBytes = new Map<string, Buffer>();
  const references = await Promise.all(dependencies.pins.map(async pin => {
    const actual = pin.filename.startsWith("data/research/")
      ? files.find(file => `data/research/${file.filename}` === pin.filename)!.sha256
      : recoverySources.find(file => file.filename === pin.filename)!.sha256;
    let historicalPath: string | undefined;
    if (pin.requiredMatch && actual !== pin.sha256) {
      const known = pin.historicalRevision ? { revision: pin.historicalRevision, path: pin.filename } : HISTORICAL_DEPENDENCIES.find(item => item.owner === pin.owner && item.path === pin.filename && item.expected === pin.sha256 && item.current === actual);
      if (!known) throw new Error(`Required ledger dependency checksum mismatch: ${pin.owner} -> ${pin.filename}`);
      let bytes: Buffer;
      try { bytes = (await gitFile("git", ["-C", root, "show", `${known.revision}:${known.path}`], { encoding: "buffer", maxBuffer: 16 * 1024 * 1024 })).stdout; }
      catch { throw new Error(`Historical dependency unavailable: ${pin.owner} -> ${pin.filename} at ${known.revision}`); }
      if (digest(bytes) !== pin.sha256) throw new Error(`Historical dependency checksum mismatch: ${pin.owner} -> ${pin.filename}`);
      historicalPath = `historical/${pin.sha256}/${pin.filename}`;
      historicalSources.push({ filename: historicalPath, originalFilename: pin.filename, revision: known.revision, bytes: bytes.length, sha256: pin.sha256 });
      historicalBytes.set(historicalPath, bytes);
    }
    return { ...pin, actualSha256: actual, matches: actual === pin.sha256, ...(historicalPath ? { historicalPath } : {}) };
  }));
  historicalSources.sort((a, b) => a.filename.localeCompare(b.filename));
  return { recoverySources, references, historicalSources: [...new Map(historicalSources.map(item => [item.filename, item])).values()], historicalBytes };
}

async function inspectStudyRegistration(root: string): Promise<RecoverySource[]> {
  const inventoried = new Set<string>(AW_STUDY_REGISTRATION.map(([filename]) => filename));
  const protocols = new Set((await readdir(join(root, "docs")))
    .filter(name => /-prospective-protocol-.*\.md(?:\.sha256)?$/.test(name))
    .map(name => `docs/${name.replace(/\.sha256$/, "")}`));
  for (const protocol of [...protocols].sort()) {
    for (const filename of [protocol, `${protocol}.sha256`]) {
      if (!inventoried.has(filename)) throw new Error(`Study registration missing from backup inventory: ${filename}`);
    }
  }
  const registration = [];
  for (const [filename, expected] of AW_STUDY_REGISTRATION) {
    const bytes = await readFile(join(root, filename)).catch(() => {
      throw new Error(`Required study registration missing or unreadable: ${filename}`);
    });
    const sha256 = digest(bytes);
    if (sha256 !== expected) throw new Error(`Study registration checksum mismatch: ${filename}`);
    registration.push({ filename, bytes: bytes.length, sha256 });
  }
  return registration;
}

export function buildManifest(input: { createdAt: string; name: string; database: string; dump: { bytes: number; sha256: string }; trackers: Tracker[]; artifacts?: Artifact[]; recoverySources?: RecoverySource[]; historicalSources?: HistoricalSource[]; references?: Awaited<ReturnType<typeof inspectRecoverySources>>["references"]; commit: string; branch: string; pgDumpVersion: string; epochIds?: string[]; sourceBundle?: { bytes: number; sha256: string } }) {
  return {
    backupVersion: 8,
    ...(input.epochIds ? { epochIds: input.epochIds, sourceBundle: input.sourceBundle } : {}), project: "racing-analysis", createdAt: input.createdAt,
    gitCommitSha: input.commit, gitBranch: input.branch,
    database: { name: input.database, filename: "postgres.dump", ...input.dump, format: "postgres-custom", verification: "PASS" },
    trackers: input.trackers.map((tracker) => ({ ...tracker, path: `research/${tracker.filename}` })),
    artifacts: (input.artifacts ?? []).map(artifact => ({ ...artifact, path: `research/${artifact.filename}` })),
    recoverySources: (input.recoverySources ?? []).map(source => ({ ...source, path: `recovery/${source.filename}` })),
    historicalSources: (input.historicalSources ?? []).map(source => ({ ...source, path: source.filename })),
    dependencyReferences: input.references ?? [],
    totalArtifactCount: input.artifacts?.length ?? 0, totalRecoverySourceCount: input.recoverySources?.length ?? 0,
    totalTrackerCount: input.trackers.length, archiveFilename: `${input.name}.tar.gz`,
    runtime: { node: process.version, bun: process.versions.bun ?? null, pgDump: input.pgDumpVersion },
    notes: ["Historical ledger pins are verified against reviewed original Git bytes; active epoch pins must match current bytes. Historical artifact development-input references remain informational.", "Dump verified using pg_restore --list. No restore performed.", "UTC filename timestamp. Research files are byte-for-byte copies; no capture or settlement code invoked.", "Database snapshot and individual tracker copies are not a globally atomic snapshot. Pause research writers for a coordinated backup.", "Archive is published only after tar listing and extracted-file checksum verification. Offsite status is printed separately.", "Turf v1 and all required frozen models/calibration/provenance included. recovery/ preserves current methodology and pinned source bytes; dependencyReferences distinguishes historical provenance hashes from current source hashes. Full repository/raw training history remain separate archival responsibilities."],
  };
}

async function commandOutput(command: string, args: string[], env = process.env) {
  return new Promise<string>((resolveOutput, reject) => {
    const chunks: Buffer[] = [];
    let stderr = "";
    const child = spawn(command, args, { cwd: PROJECT_ROOT, env, stdio: ["ignore", "pipe", "pipe"] });
    child.stderr.on("data", (chunk: Buffer) => { stderr = (stderr + chunk.toString("utf8")).slice(-64000); });
    child.stdout.on("data", (chunk: Buffer) => chunks.push(chunk));
    child.once("error", () => reject(new Error(`Cannot run ${command}; check that it is installed and on PATH.`)));
    child.once("close", (code) => {
      if (code === 0) return resolveOutput(Buffer.concat(chunks).toString("utf8").trim());
      for (const secret of [env.DATABASE_URL, env.PGPASSWORD, env.PGSSLPASSWORD]) {
        if (secret) stderr = stderr.replaceAll(secret, "[REDACTED]");
      }
      reject(new Error(`${command} failed with exit code ${code ?? 1}: ${stderr.trim()}`));
    });
  });
}

async function writableAncestor(path: string) {
  let candidate = path;
  while (true) {
    try {
      const details = await stat(candidate);
      if (!details.isDirectory()) throw new Error(`Backup destination is not a directory: ${candidate}`);
      await access(candidate, constants.W_OK | constants.X_OK);
      return;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT" || dirname(candidate) === candidate) throw error;
      candidate = dirname(candidate);
    }
  }
}

type WeeklyManifest = ReturnType<typeof buildManifest>;
// v2 archives retain their original tracker-only coverage; do not invent v3 payloads.
export type VerifiableManifest = Omit<WeeklyManifest, "artifacts" | "recoverySources" | "dependencyReferences" | "totalArtifactCount" | "totalRecoverySourceCount" | "historicalSources"> & Partial<Pick<WeeklyManifest, "artifacts" | "recoverySources" | "dependencyReferences" | "totalArtifactCount" | "totalRecoverySourceCount" | "historicalSources">>;

export async function verifyExtracted(directory: string, manifest: VerifiableManifest) {
  if (![2, 3, 4, 5, 6, 7, 8].includes(manifest.backupVersion)) throw new Error(`Unsupported backup version: ${manifest.backupVersion}`);
  if (manifest.backupVersion >= 3) {
    if (!Array.isArray(manifest.artifacts) || !Array.isArray(manifest.recoverySources) || !Array.isArray(manifest.dependencyReferences)) throw new Error("Incomplete v3 research manifest");
    if (manifest.totalTrackerCount !== manifest.trackers.length || manifest.totalArtifactCount !== manifest.artifacts.length || manifest.totalRecoverySourceCount !== manifest.recoverySources.length) throw new Error("Manifest payload count mismatch");
    const requiredTrackers = manifest.backupVersion === 3 ? BACKUP_TRACKERS_V4.slice(0, 31)
      : manifest.backupVersion === 4 ? BACKUP_TRACKERS_V4
      : manifest.backupVersion === 5 ? BACKUP_TRACKERS_V5
      : manifest.backupVersion === 8 ? BACKUP_TRACKERS_V8 : BACKUP_TRACKERS;
    for (const [filename] of requiredTrackers) if (!manifest.trackers.some(file => file.filename === filename)) throw new Error(`Manifest missing required tracker: ${filename}`);
    for (const [filename, role, source] of (manifest.backupVersion === 3 ? BACKUP_ARTIFACTS.slice(0, 18) : BACKUP_ARTIFACTS)) if (!manifest.artifacts.some(file => file.filename === filename && file.role === role && file.source === source)) throw new Error(`Manifest missing required artifact: ${filename}`);
  }
  const specialistTrackers = manifest.trackers.map(file => file.filename);
  if (specialistTrackers.includes(specialistApprovalName)) {
    for (const filename of specialistLedgerNames) {
      if (!specialistTrackers.includes(filename)) throw new Error(`Manifest missing official specialist ledger: ${filename}`);
    }
  }
  if (manifest.backupVersion >= 4 && !Array.isArray(manifest.historicalSources)) throw new Error("Incomplete historical manifest");
  if (manifest.backupVersion === 8) {
    for (const [filename, expected] of AW_STUDY_REGISTRATION) {
      const entry = manifest.recoverySources!.find(file => file.filename === filename);
      if (!entry) throw new Error(`Manifest missing required study registration: ${filename}`);
      if (entry.sha256 !== expected) throw new Error(`Study registration checksum mismatch: ${filename}`);
    }
  }
  const hasSuccessors = manifest.backupVersion === 7 || (manifest.backupVersion === 8 &&
    (manifest.epochIds !== undefined || manifest.trackers.some(file => file.filename.startsWith(
      SUCCESSOR_ROOT.replace("data/research/", "") + "/"))));
  if (hasSuccessors && !manifest.sourceBundle) throw new Error("Missing successor source bundle");
  if (!hasSuccessors && manifest.sourceBundle) throw new Error("Source bundle requires successor epoch inventory");
  const payloads = [{ path: "postgres.dump", ...manifest.database }, ...manifest.sourceBundle ? [{ path: "source.bundle", ...manifest.sourceBundle }] : [], ...manifest.trackers, ...(manifest.artifacts ?? []), ...(manifest.recoverySources ?? []), ...(manifest.historicalSources ?? [])];
  const paths = new Set<string>();
  for (const item of payloads) {
    safeRelativePath(item.path);
    if (paths.has(item.path)) throw new Error(`Duplicate manifest path: ${item.path}`);
    paths.add(item.path);
    const path = join(directory, item.path);
    let details;
    try { details = await stat(path); } catch { throw new Error(`Required backup payload missing: ${item.path}`); }
    if (!details.isFile() || details.size !== item.bytes || await sha256(path) !== item.sha256) throw new Error(`Backup checksum mismatch: ${item.path}`);
  }
  if (manifest.database.filename !== "postgres.dump") throw new Error("Invalid database dump path");
  if (manifest.backupVersion >= 3) {
    const research = [...manifest.trackers, ...manifest.artifacts!];
    for (const file of research) if (file.path !== `research/${safeRelativePath(file.filename)}`) throw new Error(`Invalid research payload path: ${file.path}`);
    for (const file of manifest.recoverySources!) if (file.path !== `recovery/${safeRelativePath(file.filename)}`) throw new Error(`Invalid recovery payload path: ${file.path}`);
    if (manifest.backupVersion >= 4) for (const file of research) await validateActiveLedger(join(directory, file.path), file.filename);
    if (manifest.backupVersion === 8) await verifyTrainerTrackers(join(directory, "research"), manifest.trackers.map(file => file.filename));
    const read = (filename: string) => readFile(join(directory, "research", filename));
    const chain = hasSuccessors ? decodeEpochChain(await read(EPOCH_MANIFEST.replace("data/research/", "")),
      await Promise.all(research.filter(f => f.filename.startsWith(SUCCESSOR_ROOT.replace("data/research/", "") + "/") && f.filename.endsWith("/activation.json"))
        .map(async f => ({ path: f.source, bytes: await read(f.filename) })))) : [];
    if (hasSuccessors && (chain.length < 2 || JSON.stringify(chain.map(e => e.id)) !== JSON.stringify(manifest.epochIds))) {
      throw new Error("Archive epoch inventory mismatch");
    }
    if (hasSuccessors) {
      const active = chain.at(-1)!.manifest;
      const heads = await gitFile("git", ["bundle", "list-heads", join(directory, "source.bundle")]);
      if (active.version !== 3 || manifest.gitCommitSha !== active.sourceRevision ||
          !heads.stdout.split("\n").includes(`${active.sourceRevision} HEAD`)) throw new Error("Archived active revision does not match Git bundle");
      for (const name of ["aw-t1-price-band-switch-v1.json", "chase-t2-comment-reduced-v1.json"]) {
        if (!manifest.trackers.some(f => f.filename === name)) throw new Error(`Missing required tracker: ${name}`);
      }
    }
    const dependencies = await researchDependencies(research, read, manifest.backupVersion === 3, chain);
    for (const filename of dependencies.sources) if (!manifest.recoverySources!.some(file => file.filename === filename)) throw new Error(`Manifest missing required recovery source: ${filename}`);
    const references = dependencies.pins.map(pin => {
      const actual = pin.filename.startsWith("data/research/")
        ? research.find(file => `data/research/${file.filename}` === pin.filename)!.sha256
        : manifest.recoverySources!.find(file => file.filename === pin.filename)!.sha256;
      let historicalPath: string | undefined;
      if (pin.requiredMatch && actual !== pin.sha256) {
        const known = pin.historicalRevision ? { revision: pin.historicalRevision } : manifest.backupVersion >= 4 && HISTORICAL_DEPENDENCIES.find(item => item.owner === pin.owner && item.path === pin.filename && item.expected === pin.sha256 && item.current === actual);
        const original = manifest.historicalSources?.find(item => item.originalFilename === pin.filename && item.sha256 === pin.sha256);
        historicalPath = `historical/${pin.sha256}/${pin.filename}`;
        if (!known || !original || original.revision !== known.revision || original.path !== historicalPath || original.filename !== historicalPath) throw new Error(`Required ledger dependency checksum mismatch: ${pin.owner} -> ${pin.filename}`);
      }
      return { ...pin, actualSha256: actual, matches: actual === pin.sha256, ...(historicalPath ? { historicalPath } : {}) };
    });
    if (JSON.stringify(references) !== JSON.stringify(manifest.dependencyReferences)) throw new Error("Manifest dependency references mismatch");
  }
  if (JSON.stringify(JSON.parse(await readFile(join(directory, "manifest.json"), "utf8"))) !== JSON.stringify(manifest)) throw new Error("Archived manifest mismatch");
}

type WeeklyBackupOptions = { dryRun?: boolean; root?: string; env?: NodeJS.ProcessEnv; now?: Date; run?: Command };

async function withWeeklyWriter<T>(root: string, write: () => Promise<T>) {
  // Lock by checkout so alternate archive destinations cannot bypass serialization.
  const lockRoot = join(root, "backups");
  const lock = join(lockRoot, ".weekly-writer.lock");
  await mkdir(lockRoot, { recursive: true, mode: 0o700 });
  try {
    await mkdir(lock, { mode: 0o700 });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
    throw new Error("Weekly backup already active or interrupted; review backups/.weekly-writer.lock.");
  }
  try {
    await writeFile(join(lock, "owner.json"), JSON.stringify({ pid: process.pid, startedAt: new Date().toISOString() }),
      { flag: "wx", mode: 0o600 });
    return await write();
  } finally {
    await rm(lock, { recursive: true });
  }
}

export async function createWeeklyBackup(options: WeeklyBackupOptions = {}) {
  const root = options.root ?? PROJECT_ROOT;
  const env = options.env ?? process.env;
  const run = options.run ?? commandOutput;
  const config = databaseConfig(env);
  const destination = destinations(env, root);
  await writableAncestor(destination.local);
  const pgDumpVersion = await run("pg_dump", ["--version"]);
  await run("pg_restore", ["--version"]);
  await run("tar", ["--version"]);
  const commit = await run("git", ["rev-parse", "HEAD"]);
  const branch = await run("git", ["rev-parse", "--abbrev-ref", "HEAD"]);
  const shadowDirectory = join(root, CHASE_SPEED_SNAPSHOT_DIRECTORY);
  let shadowFiles: string[] = [];
  try { shadowFiles = (await readdir(shadowDirectory)).filter(f => f.endsWith(".json")).sort(); }
  catch { throw new Error(`Required research snapshot directory missing or unreadable: ${CHASE_SPEED_SNAPSHOT_DIRECTORY}`); }
  const shadowTrackers = shadowFiles.map(f => [`chase-speed-reliability-shadow-v1/${f}`, "src/lib/racing/chase-speed-reliability-capture.ts"] as const);
  const chain = await loadEpochChain(root);
  const successors = chain.slice(1);
  const extraTrackers = successors.flatMap(entry => [
    [entry.path.replace("data/research/", ""), entry.path] as const,
    ...Object.values(entry.manifest.epochs).map(b => [b.ledger.replace("data/research/", ""), b.ledger] as const),
  ]);
  if (successors.length) {
    const active = successors.at(-1)!.manifest;
    if (active.version !== 3 || active.sourceRevision !== commit) throw new Error("Backup source revision does not match active epoch");

  }
  const researchRoot = join(root, "data/research");
  const trainerTrackers = (await trainerTrackerNames(researchRoot)).map(name => [`${trainerDirectory}/${name}`, trainerSource] as const);
  await verifyTrainerTrackers(researchRoot, trainerTrackers.map(([filename]) => filename));
  const trackers = await Promise.all([...BACKUP_TRACKERS_V8, ...shadowTrackers, ...extraTrackers, ...trainerTrackers, ...await dailyHighlightTrackers(researchRoot), ...await specialistBackupTrackers(root),
    ...(successors.length ? [
      ["aw-t1-price-band-switch-v1.json", "src/lib/racing/aw-price-band-shadow.ts"],
      ["chase-t2-comment-reduced-v1.json", "src/lib/racing/chase-comment-shadow.ts"],
    ] as const : [])].map(([filename, source]) => inspectTracker(root, filename, source)));
  const artifacts = await Promise.all([...BACKUP_ARTIFACTS, ...(successors.length ? [["chase-t2-comment-reduced-v1-model.json", "model", "src/lib/racing/chase-comment-shadow.ts"]] as const : [])].map(([filename, role, source]) => inspectArtifact(root, filename, role, source)));
  const { recoverySources, references, historicalSources, historicalBytes } = await inspectRecoverySources(root, [...trackers, ...artifacts], successors.length ? chain : []);
  recoverySources.push(...await inspectStudyRegistration(root));
  for (const reference of references.filter(pin => !pin.matches)) console.warn(`Historical provenance reference differs from current bytes: ${reference.owner} -> ${reference.filename}; both hashes retained in manifest; ledger originals additionally preserved under historical/.`);
  console.log(`Required artifacts: ${artifacts.length}\nRecovery sources: ${recoverySources.length}`);
  console.log(`Database: ${config.database}\nLocal destination: ${destination.local}\nOffsite destination: ${destination.offsite ?? "NOT CONFIGURED"}\nTrackers (${trackers.length}):\n${trackers.map((t) => t.filename).join("\n")}`);
  if (destination.offsite) {
    try { await access(destination.offsite, constants.W_OK | constants.X_OK); if (!(await stat(destination.offsite)).isDirectory()) throw new Error(); }
    catch { console.warn("Offsite directory unavailable; local backup will still complete."); }
  }
  if (options.dryRun) { console.log("DRY RUN PASS: prerequisites and JSON/checksums validated; no dump/archive created. Database connectivity is checked by pg_dump on a real run."); return; }

  return withWeeklyWriter(root, async () => {
    const now = options.now ?? new Date();
    const name = backupName(now);
    const archiveFilename = `${name}.tar.gz`;
    await mkdir(destination.local, { recursive: true, mode: 0o700 });
    const staging = await mkdtemp(join(destination.local, ".weekly-incomplete-"));
    const directory = join(staging, name);
    const archivePath = join(destination.local, archiveFilename);
    let manifest: ReturnType<typeof buildManifest>;
    let archiveHash: string;
    let archiveBytes: number;
    try {
      await mkdir(join(directory, "research"), { recursive: true });
      const dumpPath = join(directory, "postgres.dump");
      console.log(`Starting read-only PostgreSQL dump at ${new Date().toISOString()}...`);
      await run("pg_dump", ["-Fc", "--no-password", "--file", dumpPath], config.env);
      if (!(await stat(dumpPath)).size) throw new Error("PostgreSQL dump is empty");
      await run("pg_restore", ["--list", dumpPath]);
      console.log("PostgreSQL dump verification: PASS. Copying required trackers...");
      for (const tracker of [...trackers, ...artifacts]) {
        const target = join(directory, "research", tracker.filename);
        await mkdir(dirname(target), { recursive: true });
        await copyFile(join(root, "data/research", tracker.filename), target, constants.COPYFILE_EXCL);
        if (await sha256(target) !== tracker.sha256) throw new Error(`Tracker changed during backup: ${tracker.filename}; retry while writers are idle.`);
      }
      await verifyTrainerTrackers(researchRoot, trainerTrackers.map(([filename]) => filename));
      for (const source of recoverySources) {
        const target = join(directory, "recovery", source.filename);
        await mkdir(dirname(target), { recursive: true });
        await copyFile(join(root, source.filename), target, constants.COPYFILE_EXCL);
        if (await sha256(target) !== source.sha256) throw new Error(`Recovery source changed during backup: ${source.filename}`);
      }
      for (const [path, bytes] of historicalBytes) {
        await mkdir(dirname(join(directory, path)), { recursive: true });
        await writeFile(join(directory, path), bytes, { flag: "wx" });
      }
      let sourceBundle: { bytes: number; sha256: string } | undefined;
      if (successors.length) {
        const bundle = join(directory, "source.bundle");
        await gitFile("git", ["-C", root, "bundle", "create", bundle, "HEAD"]);
        sourceBundle = { bytes: (await stat(bundle)).size, sha256: await sha256(bundle) };
      }
      manifest = buildManifest({ createdAt: now.toISOString(), name, database: config.database, dump: { bytes: (await stat(dumpPath)).size, sha256: await sha256(dumpPath) }, trackers, artifacts, recoverySources, historicalSources, references, commit, branch, pgDumpVersion, epochIds: successors.length ? chain.map(e => e.id) : undefined, sourceBundle });
      await writeFile(join(directory, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`, { flag: "wx", mode: 0o600 });
      const partial = join(staging, archiveFilename);
      console.log("Creating archive and verifying extracted checksums...");
      await run("tar", ["-czf", partial, "-C", staging, name]);
      const listing = (await run("tar", ["-tzf", partial])).split("\n");
      for (const file of ["postgres.dump", "manifest.json", ...[...trackers, ...artifacts].map((t) => `research/${t.filename}`), ...recoverySources.map(s => `recovery/${s.filename}`), ...historicalBytes.keys()]) {
        if (!listing.includes(`${name}/${file}`)) throw new Error(`Archive missing ${file}`);
      }
      const verification = join(staging, "verify");
      await mkdir(verification);
      await run("tar", ["-xzf", partial, "-C", verification]);
      await verifyExtracted(join(verification, name), manifest);
      await chmod(partial, 0o600);
      archiveHash = await sha256(partial);
      archiveBytes = (await stat(partial)).size;
      // Hard-link on the same filesystem publishes atomically and fails if the
      // name already exists, even with concurrent backups. Never use rename here.
      await link(partial, archivePath);
    } finally {
      await rm(staging, { recursive: true, force: true });
    }

    let offsiteStatus = "NOT CONFIGURED";
    if (destination.offsite) {
      let offsiteStaging: string | undefined;
      try {
        // Require an existing folder: never create a fake local Drive mount.
        offsiteStaging = await mkdtemp(join(destination.offsite, ".weekly-incomplete-"));
        const partial = join(offsiteStaging, archiveFilename);
        await copyFile(archivePath, partial, constants.COPYFILE_EXCL);
        if (await sha256(partial) !== archiveHash) throw new Error("Offsite checksum mismatch");
        await chmod(partial, 0o600);
        await link(partial, join(destination.offsite, archiveFilename));
        offsiteStatus = "COPIED";
      } catch (error) {
        offsiteStatus = "FAILED";
        console.warn(`Offsite copy failed (${(error as NodeJS.ErrnoException).code ?? "verification or filesystem error"}); local archive retained.`);
      } finally {
        if (offsiteStaging) await rm(offsiteStaging, { recursive: true, force: true }).catch(() => console.warn("Could not clean offsite temporary directory."));
      }
    }
    console.log(`BACKUP COMPLETE\n\nDatabase:\n${config.database}\n\nPostgres dump:\n${archiveFilename}/${name}/postgres.dump (inside archive)\n${manifest.database.bytes} bytes\nverification: PASS\n\nResearch trackers:\n${trackers.length}\nvalidation: PASS\n\nResearch artifacts:\n${artifacts.length}\nRecovery sources:\n${recoverySources.length}\nvalidation: PASS\n\nArchive:\n${archivePath}\n${archiveBytes} bytes\nSHA-256: ${archiveHash}\nverification: PASS\n\nOff-device copy:\n${offsiteStatus}\n\nGit commit:\n${commit}`);
    if (offsiteStatus !== "COPIED") console.log("Backup complete locally; copy/upload this archive to Google Drive.");
    return { archivePath, archiveHash, manifest, offsiteStatus };
  });
}

const isMain = process.argv[1] !== undefined && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;
if (isMain) {
  try {
    const args = process.argv.slice(2);
    if (args.length === 1 && args[0] === "--check-registration") {
      await inspectStudyRegistration(PROJECT_ROOT);
      console.log("Registration coverage: PASS");
    } else {
      if (args.length > 1 || (args.length === 1 && args[0] !== "--dry-run")) {
        throw new Error("Usage: bun run backup:weekly [--dry-run | --check-registration]");
      }
      await createWeeklyBackup({ dryRun: args.length === 1 });
    }
  } catch (error) { console.error(`BACKUP FAILED: ${(error as Error).message}`); process.exitCode = 1; }
}
