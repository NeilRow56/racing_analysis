import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { readPostImportSpecialistApproval, readSpecialistActivation } from "../src/lib/racing/market-tpr-specialist-activation";

const effective = await readPostImportSpecialistApproval() ? undefined : await readSpecialistActivation();
if (effective && Date.parse(effective) <= Date.now()) {
  const run = promisify(execFile);
  const commands = ["capture", "collect"];
  if (Date.now() % (5 * 60_000) < 30_000) commands.push("settle");
  for (const command of commands) {
    try {
      const { stdout, stderr } = await run(process.execPath, ["scripts/market-tpr-specialists-forward.ts", command], {
        timeout: 90_000,
        env: { ...process.env, MARKET_TPR_SPECIALISTS_APPROVED_FROM: effective },
      });
      if (stdout.trim()) console.log(stdout.trim());
      if (stderr.trim()) console.error(stderr.trim());
    } catch (error) {
      const failure = error as { code?: number; message?: string };
      if (failure.code !== 75) {
        console.error(JSON.stringify({ at: new Date().toISOString(), command, error: failure.message?.replace(
          /postgres(?:ql)?:\/\/[^\s"'<>]+/gi, "[redacted database URL]",
        ) }));
        process.exitCode = 1;
      }
    }
  }
}
