import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { check } from "./status-model";

const run = promisify(execFile);
const GB = 1_000_000_000;
const weeklyBackupFloor = 20 * 1024 ** 3;
const formatGB = (bytes: number) => (bytes / GB).toFixed(2);

export function storageStatus(available: number | null) {
  const name = "Internal storage";
  if (available === null || !Number.isSafeInteger(available) || available < 0) {
    return check("storage", name, "grey", "Free space unavailable");
  }
  const level = available < 25 * GB ? "Critical" : available < 40 * GB ? "Low"
    : available < 75 * GB ? "Watch" : "Available";
  const margin = available - weeklyBackupFloor;
  return check("storage", name, level === "Critical" || level === "Low" ? "red"
    : level === "Watch" ? "amber" : "green",
  `${level} · ${formatGB(available)} GB free`,
  margin < 0 ? `${formatGB(-margin)} GB below the 20 GiB weekly backup floor.`
    : `${formatGB(margin)} GB above the 20 GiB weekly backup floor.`);
}

export async function probeStorage() {
  if (process.platform !== "darwin") return storageStatus(null);
  try {
    const { stdout } = await run("/bin/df", ["-Pk", "/System/Volumes/Data"], { timeout: 1000, maxBuffer: 4096 });
    const available = stdout.trim().split("\n").at(-1)?.trim().split(/\s+/)[3];
    return storageStatus(available && /^\d+$/.test(available) ? Number(available) * 1024 : null);
  } catch {
    return storageStatus(null);
  }
}
