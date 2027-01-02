import assert from "node:assert/strict";
import { test } from "node:test";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { runCommand, runScheduled, type Command, type CommandResult } from "./local-automation";
import { withResearchHighlightFreeze } from "./research-highlight-morning-hook";
import { publishDailySnapshot } from "../src/app/racing/research/daily-research-highlight-store";

const ok: CommandResult = { code: 0, timedOut: false, hookWarning: false };

for (const failure of ["exit", "spawn", "timeout"] as const) {
  test(`protected collection and settlement continue after snapshot ${failure}`, async () => {
    const root = await mkdtemp(join(tmpdir(), "highlight-command-"));
    try {
      const commands: Command[] = [];
      const warnings: string[] = [];
      const run = withResearchHighlightFreeze(async command => {
        commands.push(command);
        if (command.args[2] !== "scripts/freeze-daily-research-highlights.ts") return ok;
        assert.equal(command.timeoutMs, 25_000);
        assert.equal(command.graceMs, 1000);
        if (failure === "spawn") throw new Error("ENOENT");
        if (failure === "exit") return { ...ok, code: 1 };
        return runCommand({ ...command, executable: process.execPath, args: ["-e", "setInterval(() => {}, 1000)"], timeoutMs: 80, graceMs: 50 });
      }, message => warnings.push(message));
      let now = new Date("2026-12-28T08:00:00Z");
      const deps = { now: () => now, ready: async () => {}, command: run, pause: async () => {}, awProfitArmed: async () => true, logRoot: root };
      assert.equal(await runScheduled("collection", deps), 0);
      assert.equal(await runScheduled("collection", deps), 0);
      assert.equal(warnings.length, 1);
      assert.ok(commands[0].env.RACING_OPERATIONAL_OWNER);
      assert.equal(commands[0].env.RACING_OPERATIONAL_OWNER, commands[1].env.RACING_OPERATIONAL_OWNER);
      now = new Date("2026-12-28T10:30:00Z");
      assert.equal(await runScheduled("settlement", deps), 0);
      assert.deepEqual(commands.map(command => command.args[2]), [
        "scripts/freeze-daily-research-highlights.ts", "research:morning", "scripts/track-aw-profit-shadow.ts",
        "research:after", "scripts/track-aw-profit-shadow.ts",
      ]);
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });
}

test("concurrent and later attempts retain the originally published ranking bytes", async () => {
  const root = await mkdtemp(join(tmpdir(), "highlight-store-"));
  try {
    const path = join(root, "2026-12-28.json");
    const snapshot = { date: "2026-12-28", through: "2026-12-27", frozenAt: "2026-12-28T08:00:01Z",
      unavailable: [], picks: [],
      systems: [{ id: "original-aw-t1", label: "Original AW T1", family: "AW" as const, handicap: "Both" as const,
        rank: 1, bets: 48, profit: 4.8, roi: 0.1 }] };
    const alternate = { ...snapshot, frozenAt: "2026-12-28T08:01:01Z",
      systems: [{ ...snapshot.systems[0], id: "other-aw", bets: 51, profit: 10.2, roi: 0.2 }] };
    const [first, second] = await Promise.all([publishDailySnapshot(path, snapshot), publishDailySnapshot(path, alternate)]);
    const persisted = await readFile(path, "utf8");
    assert.deepEqual(first, second);
    await publishDailySnapshot(path, { ...snapshot, frozenAt: "2026-12-28T08:10:01Z" });
    assert.equal(await readFile(path, "utf8"), persisted);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("enabled morning job freezes before capture and publishes after retained AW capture", async () => {
  const root = await mkdtemp(join(tmpdir(), "highlight-publish-"));
  try {
    const commands: Command[] = [];
    const command = withResearchHighlightFreeze(async requested => {
      commands.push(requested);
      return ok;
    });
    const now = () => new Date("2027-01-03T08:00:00Z");
    const deps = { now, ready: async () => {}, command, pause: async () => {},
      awProfitArmed: async () => true, publishDailyHighlights: true, logRoot: root };
    assert.equal(await runScheduled("collection", deps), 0);
    assert.deepEqual(commands.map(item => item.args.slice(2)), [
      ["scripts/freeze-daily-research-highlights.ts", "2027-01-03"],
      ["research:morning", "2027-01-03"],
      ["scripts/track-aw-profit-shadow.ts", "capture", "2027-01-03T08:00:00.000Z"],
      ["scripts/freeze-daily-research-highlights.ts", "2027-01-03", "--publish-picks"],
    ]);
    assert.equal(commands[0].env.RACING_OPERATIONAL_OWNER, commands[3].env.RACING_OPERATIONAL_OWNER);
    assert.equal(await runScheduled("collection", deps), 0);
    assert.equal(commands.length, 4);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
