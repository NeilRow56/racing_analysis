import { readFile } from "node:fs/promises";
import { z } from "zod";

export const specialistActivationPath = "data/research/market-tpr-specialists-approved-from";

export const awNonHandicapActivationPath = "data/research/market-tpr-aw-non-handicap-approved-from";

export const handicapChaseActivationPath = "data/research/market-tpr-handicap-chase-approved-from";

export const nonHandicapChaseActivationPath = "data/research/market-tpr-non-handicap-chase-approved-from";

export const nonHandicapHurdleActivationPath = "data/research/market-tpr-non-handicap-hurdle-approved-from";

export const postImportSpecialistApprovalPath = "data/research/market-tpr-post-import-approval.json";
const postImportApprovalSchema = z.object({
  effectiveAt: z.iso.datetime(),
  readinessVerifiedAt: z.iso.datetime(),
  registeredEpoch: z.string().min(1),
}).strict().refine(value => Date.parse(value.readinessVerifiedAt) <= Date.parse(value.effectiveAt));

export async function readPostImportSpecialistApproval() {
  try {
    return postImportApprovalSchema.parse(JSON.parse(await readFile(postImportSpecialistApprovalPath, "utf8")));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return undefined;
    throw error;
  }
}

export async function readSpecialistActivation(path = specialistActivationPath) {
  const value = await readFile(path, "utf8").catch(error => {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return "";
    throw error;
  });
  const parsed = z.iso.datetime().safeParse(value.trim());
  if (!parsed.success && value.trim()) throw new Error("Invalid specialist activation timestamp");
  const approval = await readPostImportSpecialistApproval();
  if (approval && parsed.success && parsed.data !== approval.effectiveAt) {
    throw new Error("Conflicting specialist activation timestamps");
  }
  return approval?.effectiveAt ?? (parsed.success ? parsed.data : undefined);
}
