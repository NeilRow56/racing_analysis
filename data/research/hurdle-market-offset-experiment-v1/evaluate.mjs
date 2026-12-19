import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { jsonLines } from "../../../scripts/build-full-history-profitability.ts";
import spec from "./freeze.json";
import { assessFrozenCaptures, selectFrozenCaptures } from "./evaluation.mjs";

async function verify(directory, entries) {
  for (const [file, expected] of Object.entries(entries)) {
    const digest = createHash("sha256").update(await readFile(join(directory, file))).digest("hex");
    if (digest !== expected) throw Error("Frozen source digest mismatch: " + file);
  }
}

async function main() {
  const folder = fileURLToPath(new URL(".", import.meta.url));
  const root = fileURLToPath(new URL("../../..", import.meta.url));
  const [ledgerPath, resultPath] = process.argv.slice(2);
  if (!ledgerPath || !resultPath) throw Error("Usage: bun evaluate.mjs <generation ledger JSON> <canonical result export NDJSON>");
  await verify(root, spec.sourceSha256);
  await verify(folder, spec.preservedSourceSha256);
  const ledger = JSON.parse(await readFile(ledgerPath, "utf8"));
  const captures = selectFrozenCaptures(ledger.races);
  const results = new Map();
  for await (const r of jsonLines(resultPath)) {
    if (!captures.has(r.id)) continue;
    if (results.has(r.id)) throw Error("Duplicate official result " + r.id);
    results.set(r.id, r);
  }
  console.log(JSON.stringify(assessFrozenCaptures(captures, results), null, 2));
}

if (import.meta.main) await main();
