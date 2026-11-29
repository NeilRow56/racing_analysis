import { CHASE_COMMENT_LABEL, chaseCommentPicks, summarizeChaseComments, type ChaseCommentLedger } from "@/lib/racing/chase-comment-shadow";
import { CaptureTime, profitMoney, profitPercent } from "./aw-profitability";

export function ChaseCommentMonitor({ ledger }: { ledger: PromiseSettledResult<ChaseCommentLedger> }) {
  const data = ledger.status === "fulfilled" ? ledger.value : null;
  const races = data?.races ?? [];
  const report = summarizeChaseComments(races);
  return <section className="mt-3 rounded-md border border-slate-200 bg-white p-3 text-sm" aria-label={CHASE_COMMENT_LABEL}>
    <h3 className="font-semibold">{CHASE_COMMENT_LABEL} <span className="rounded bg-amber-100 px-1 text-xs text-amber-900">SHADOW</span></h3>
    <p>{ledger.status === "rejected" ? "Unavailable" : data?.armedAt ? "Armed" : "Unarmed"}
      {data?.armedAt && <> · <CaptureTime value={data.armedAt} exact /> London time</>}</p>
    <p>{report.captured} captured · {report.pending} pending · {report.settled} settled · {report.changes} changed · {report.quoted} with paired prices ({profitPercent(report.captured ? report.quoted / report.captured : null)})
      {report.voidPairs > 0 && <> · {report.voidPairs} void or withdrawn pairs</>}</p>
    <p>Winners {report.winnersOriginal} original / {report.winnersExperiment} shadow · {report.gained} gained / {report.lost} lost</p>
    {["All races", "Selections agree", "Selections differ"].map((label, i) => {
      const subset = i === 0 ? races : races.filter(r => r.changed === (i === 2));
      const stats = summarizeChaseComments(subset);
      return <details key={label} open={i === 0 || undefined}>
        <summary>{label} · {subset.length}</summary>
        {([["Captured price", stats.capturedPrice], ["Verified final SP", stats.finalSp]] as const).map(([basis, m]) => {
          return <p key={String(basis)}>{String(basis)} · {m.original.bets} matched bets per arm · Wins {m.original.winners}/{m.experiment.winners} · Original {profitMoney(m.original.profit)} ({profitPercent(m.original.roi)}, SR {profitPercent(m.original.strikeRate)}) / Shadow {profitMoney(m.experiment.profit)} ({profitPercent(m.experiment.roi)}, SR {profitPercent(m.experiment.strikeRate)}) · Δ {profitMoney(m.difference)}
            {m.original.largest && <> · Original largest {m.original.largest.horse} {profitMoney(m.original.largest.profit)}</>}
            {m.experiment.largest && <> · Shadow largest {m.experiment.largest.horse} {profitMoney(m.experiment.largest.profit)}</>}
            {m.withoutLargestGain !== null && <> · Δ without largest positive race swing {profitMoney(m.withoutLargestGain)}</>}
          </p>;
        })}
      </details>;
    })}
    <details>
      <summary>Frozen race decisions</summary>
      {races.toReversed().map(row => {
        const { original, experiment } = chaseCommentPicks(row);
        const winners = row.source.runners.filter(r => row.results[r.runnerId]?.winner);
        return <details key={row.source.raceId} className="my-1 border-t border-slate-100 pt-1">
          <summary>{row.source.course} <CaptureTime value={row.source.scheduledOff} /> · {original.horseName} / {experiment.horseName} {row.changed && <strong className="text-amber-800">DIFFERENT T2</strong>}</summary>
          <p>Source and quotes <CaptureTime value={row.source.capturedAt} exact /> · Decision <CaptureTime value={row.decidedAt} exact /></p>
          <p>Original T2 {(100 * original.probability).toFixed(1)}% · Shadow T2 {(100 * row.adjusted[1]!.probability).toFixed(1)}%</p>
          {Object.entries({ Original: original, Shadow: experiment }).map(([label, p]) => <p key={label}>{label} · {p.horseName} · Quote {p.capturedPrice ?? "unavailable"} · {row.results[p.runnerId]?.status ?? "pending"} · Captured {profitMoney(row.results[p.runnerId]?.profitLoss ?? null)} · SP {row.finalSp[p.runnerId]?.fractional ?? "unverified"} {profitMoney(row.finalSp[p.runnerId]?.profitLoss ?? null)}</p>)}
          {winners.map(w => <p key={w.runnerId}>Winner {w.horseName} · T{w.rank} → T{row.adjusted.find(x => x.runnerId === w.runnerId)?.rank}</p>)}
        </details>;
      })}
    </details>
  </section>;
}
