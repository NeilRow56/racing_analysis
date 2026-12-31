import { readFileSync, writeFileSync } from "node:fs";

const [directory, output] = process.argv.slice(2);
if (!directory || !output) throw new Error("Provide the evidence directory and output Markdown path");
function load(name) {
  // These generated files contain only scalar values and headings with no embedded newlines.
  const [header,...lines] = readFileSync(`${directory}/${name}.csv`, "utf8").trim().split("\n");
  const keys = header.split(",");
  return lines.map(line => {
    const parts = line.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/);
    return Object.fromEntries(keys.map((key,i) => [key,parts[i].replace(/^"|"$/g,"").replaceAll('""','"')]));
  });
}
const financial = load("going-financial");
const coverage = load("going-coverage");
const all = financial.filter(row => row.period === "All" && row.depth === "Common rank 1–5");
const captured = "Captured T-30";
const closing = "Closing final SP";
const populations = ["TURF","AW","HURDLE","CHASE"].flatMap(family =>
  ["handicap","non-handicap"].map(status => `${family} ${status}`));
const cash = value => `${Number(value) < 0 ? "−" : ""}£${Math.abs(Number(value)).toFixed(2)}`;
const pct = value => value === "" ? "—" : `${Number(value).toFixed(2)}%`;
const leaders = [];
const widerLeaders = [];
const tables = [];
const coverageTable = [];
const count = (basis,population,reason) => coverage.find(row =>
  row.basis === basis && row.population === population && row.reason === reason)?.count ?? 0;
function describe(row) {
  return `${row.portfolio} at ${Number(row.strength).toFixed(2)} · ${row.stakes} stakes · ${cash(row.profit)} (${pct(row.roi)}) · market ${cash(row.marketProfit)} (${pct(row.marketRoi)}) · Δ ${cash(row.incremental)}`;
}

for (const basis of [closing,captured]) {
  tables.push(`### ${basis}`, "");
  for (const population of populations) {
    const rows = all.filter(row => row.basis === basis && row.population === population);
    const alternatives = rows.filter(row => row.strength !== "1");
    function leaderLine(arms) {
      const best = field => {
        const high = Math.max(...arms.map(row => Number(row[field])));
        return arms.filter(row => Math.abs(Number(row[field])-high) < 1e-8);
      };
      return `| ${basis} | ${population} | ${best("profit").map(describe).join("<br>") || "—"} | ${best("incremental").map(describe).join("<br>") || "—"} |`;
    }
    const wider = financial.filter(row => row.period === "All" && row.depth === "Depth-specific" &&
      row.strength !== "1" && row.basis === basis && row.population === population);
    const cell = row => row ? `${cash(row.profit)} / ${pct(row.roi)}${row.strength === "1" ? "" : " / " + cash(row.incremental)} / ${cash(row.drawdown)}` : "—";
    leaders.push(leaderLine(alternatives));
    widerLeaders.push(leaderLine(wider));
    const first = rows[0];
    coverageTable.push(`| ${basis} | ${population} | ${count(basis,population,"eligible books")} | ${first?.races ?? 0} | ${first ? first.first+" to "+first.last : "—"} | ${["suitable","poor","equal","insufficient"].map(state => count(basis,population,"runner "+state)).join(" / ")} |`);
    tables.push(`#### ${population}`, "");
    if (!first) {tables.push("No common five-slot comparison.", ""); continue;}
    tables.push(`${first.races} common races, ${first.first} to ${first.last}.`, "",
      "| Portfolio | Settled £1 stakes per arm | Market P/L / ROI / drawdown | 1.10 P/L / ROI / Δ / drawdown | 1.25 P/L / ROI / Δ / drawdown | Specialist diagnostics at 1.10 / 1.25 |",
      "|---|---:|---:|---:|---:|---|");
    for (const [portfolio, candidates] of Map.groupBy(rows,row => row.portfolio)) {
      const [market,modest,larger] = candidates;
      const diagnostics = arm => arm?.settledSelections === undefined ? "—" :
        `${arm.winners}/${arm.settledSelections} · ${pct(arm.strikeRate === "" ? "" : Number(arm.strikeRate)*100)} · odds ${arm.averageWinningOdds ? Number(arm.averageWinningOdds).toFixed(2) : "—"} · losses ${arm.longestLosingRun || "—"}/${arm.currentLosingRun || "—"} · drawdown ${arm.maxDrawdown ? cash(arm.maxDrawdown) : "—"}/${arm.currentDrawdown ? cash(arm.currentDrawdown) : "—"}`;
      tables.push(`| ${portfolio} | ${market.stakes} | ${cell(market)} | ${cell(modest)} | ${cell(larger)} | ${diagnostics(modest)}<br>${diagnostics(larger)} |`);
    }
    tables.push("");
  }
}

const markers = {
  "COVERAGE": ["| Market basis | Population | Eligible books | Common five | Common dates | Positive / poor / equal / insufficient runner records |",
    "|---|---|---:|---:|---|---:|", ...coverageTable],
  "LEADERS": ["| Market basis | Population | Best adjusted absolute P/L | Greatest improvement over matched market |",
    "|---|---|---|---|", ...leaders],
  "WIDER LEADERS": ["| Market basis | Population | Best adjusted absolute P/L | Greatest improvement over matched market |",
    "|---|---|---|---|", ...widerLeaders],
  "TABLES": tables,
};
let report = readFileSync(output,"utf8");
for (const [key, lines] of Object.entries(markers)) {
  const start = `<!-- BEGIN ${key} -->`, end = `<!-- END ${key} -->`;
  const before = report.indexOf(start), after = report.indexOf(end);
  if (before < 0 || after <= before) throw new Error(`Missing ${key} table markers`);
  report = report.slice(0,before) + start + "\n\n" + lines.join("\n") + "\n\n" + report.slice(after);
}
writeFileSync(output,report);
