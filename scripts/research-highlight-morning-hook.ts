export type { DailyResearchFreezeSource } from "./freeze-daily-research-highlights";
import type { Command, CommandResult } from "./local-automation";

type Run = (command: Command) => Promise<CommandResult>;

/** The protected runner supplies the lock, journal and original workflow command. */
export function withResearchHighlightFreeze(run: Run, warn = console.warn): Run {
  return async command => {
    const [env, verb, task, date, ...extra] = command.args;
    if (env === "--env-file=.env.local" && verb === "run" && task === "research:morning" && date && !extra.length) {
      let interrupted = 0;
      const onTerm = () => { interrupted = 143; };
      const onInt = () => { interrupted = 130; };
      process.once("SIGTERM", onTerm);
      process.once("SIGINT", onInt);
      try {
        const outcome = await run({
          ...command,
          args: [env, verb, "scripts/freeze-daily-research-highlights.ts", date],
          timeoutMs: 25_000,
          graceMs: 1_000,
          streamBytes: 64 * 1024,
        });
        if (outcome.code !== 0 || outcome.timedOut || outcome.hookWarning) warn("Daily research highlight freeze failed or reported incomplete evidence.");
      } catch {
        warn("Daily research highlight freeze could not start or finish.");
      } finally {
        process.removeListener("SIGTERM", onTerm);
        process.removeListener("SIGINT", onInt);
      }
      if (interrupted) return { code: interrupted, timedOut: false, hookWarning: false };
    }
    return run(command);
  };
}
