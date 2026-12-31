import { AW_PROFIT_V1 } from "@/lib/racing/aw-profit-policy";
import { families } from "./research-system-rankings";

export const awProfitV1DisplayName = "AW Profit V1";

export function originalTissueDisplayName(family: string, model?: string, rank?: number) {
  const discipline = families[family as keyof typeof families] ?? family;
  const modelParts = /^(AW|HURDLE|CHASE|TURF)_TISSUE_(V\d+)$/.exec(model ?? "");
  const version = modelParts?.[1] === family ? modelParts[2] : undefined;
  return ["Original", discipline, "Tissue", version, rank === undefined ? undefined : `T${rank}`]
    .filter(Boolean).join(" ");
}

export function researchSystemDisplayName(id: string, fallback: string) {
  if (id === AW_PROFIT_V1) return awProfitV1DisplayName;
  const tissue = /^(AW|HURDLE|CHASE|TURF)_TISSUE_(V\d+)-([123])-(Both|Handicap|Non-handicap)$/.exec(id);
  return tissue ? originalTissueDisplayName(tissue[1], `${tissue[1]}_TISSUE_${tissue[2]}`, Number(tissue[3])) : fallback;
}

const experimentalTissueDisplayNames = new Map([
  ["Original Chase Tissue T1 – non-handicaps", `${originalTissueDisplayName("CHASE", "CHASE_TISSUE_V2", 1)} · Non-handicap`],
  ["Original Hurdle Tissue T3 – handicaps", `${originalTissueDisplayName("HURDLE", "HURDLE_TISSUE_V2", 3)} · Handicap`],
  ["Original AW Tissue T1", originalTissueDisplayName("AW", "AW_TISSUE_V3", 1)],
]);

export function experimentalResearchDisplayName(label: string) {
  return experimentalTissueDisplayNames.get(label) ?? label;
}
