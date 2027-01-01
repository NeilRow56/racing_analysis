export type SpecialistPageMode = "official" | "late-morning" | "morning" | "rehearsal";

export async function specialistDailyMode(requested: unknown, officialActiveForDate: boolean, stored: {
  lateMorning: () => Promise<boolean>;
  morning: () => Promise<boolean>;
  timed: () => Promise<boolean>;
}): Promise<SpecialistPageMode> {
  if (requested === "official" || requested === "late-morning" || requested === "morning" || requested === "rehearsal") return requested;
  if (officialActiveForDate) return "official";
  if (await stored.lateMorning()) return "late-morning";
  if (await stored.morning()) return "morning";
  return await stored.timed() ? "rehearsal" : "official";
}
