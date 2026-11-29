import { AW_PRICE_BAND_LABEL, awPriceBandPicks, summarizeAwPriceBand, type AwPriceBandLedger } from "@/lib/racing/aw-price-band-shadow";
import { CaptureTime, profitMoney, profitPercent } from "./aw-profitability";

export function AwPriceBandMonitor({ ledger }: { ledger: PromiseSettledResult<AwPriceBandLedger> }) {
  const data = ledger.status === "fulfilled" ? ledger.value : null;
  const races = data?.races ?? [];
  const r = summarizeAwPriceBand(races);
  const line = (s: typeof r.fullSp) => <>{s.bets} bets · {s.wins} wins · {profitMoney(s.pl)} ({profitPercent(s.roi)}){s.winningOdds !== null && <> · mean winning odds {s.winningOdds.toFixed(2)}</>}</>;
  return <section className="mt-3 rounded-md border border-slate-200 bg-white p-3 text-sm" aria-label={AW_PRICE_BAND_LABEL}>
    <h3 className="font-semibold">{AW_PRICE_BAND_LABEL} <span className="rounded bg-amber-100 px-1 text-xs text-amber-900">SHADOW</span></h3>
    <p>{ledger.status === "rejected" ? "Unavailable" : data?.armedAt ? "Armed" : "Unarmed"}
      {data?.armedAt && <> · <CaptureTime value={data.armedAt} exact /> London time</>}</p>
    <p>{r.observed} observed · {r.complete} complete boards · {r.switches} T1 switches · {r.retentions} T2 retentions · {r.incomplete} incomplete · {r.noSelection} without a selection</p>
    <p>Full policy, captured price · {line(r.fullCaptured)}</p>
    <p>Full policy, verified SP including provisional T2 · {line(r.fullSp)}</p>
    {([
      ["Captured price vs T2", r.captured, false], ["Verified SP vs T2", r.sp, false],
      ["Captured price vs T2 and recorded V1", r.threeCaptured, true], ["Verified SP vs T2 and recorded V1", r.threeSp, true],
    ] as const).map(([label,s,three]) => <details key={label} open={label==="Captured price vs T2"||undefined}>
      <summary>{label} · {s.races} common races</summary>
      <p>Shadow · {line(s.shadow)}</p><p>T2 · {line(s.t2)}</p>
      {three && <p>Recorded V1 · {line(s.v1)} · {s.v1Abstentions} abstentions</p>}
      <p>Δ T2 {profitMoney(s.delta)} · {s.gained} winners gained / {s.lost} lost{three && <> · Δ V1 {profitMoney(s.deltaV1)}</>}</p>
    </details>)}
    <details><summary>Switches, retentions and sensitivity</summary>
      {(["T1 SWITCH","T2 RETAINED"] as const).map(status => {
        const s=summarizeAwPriceBand(races.filter(row=>row.status===status));
        return <p key={status}>{status} · {s.observed} · Captured {line(s.fullCaptured)} · Verified SP {line(s.fullSp)} · captured Δ T2 {profitMoney(s.captured.delta)}</p>;
      })}
      <p>Captured Δ T2 removing largest shadow winning payout {profitMoney(r.captured.withoutLargestWin)} · without largest positive race swing {profitMoney(r.captured.withoutTopSwing)} · without best day {profitMoney(r.captured.withoutBestDay)}</p>
    </details>
    <details><summary>Frozen race decisions</summary>
      {races.toReversed().map(row=>{
        const {t1,t2,pick}=awPriceBandPicks(row);
        const rank=(price:number|null)=>price===null?null:1+row.source.runners.filter(p=>p.capturedPrice!==null&&p.capturedPrice<price).length;
        const captured=(p:typeof pick)=>{
          const o=p&&row.results[p.runnerId];
          return o ? o.status === "settled" ? o.profitLoss : 0 : null;
        };
        const a=captured(pick),b=captured(t2);
        return <details key={row.source.raceId} className="my-1 border-t border-slate-100">
          <summary>{row.source.course} <CaptureTime value={row.source.scheduledOff} /> · {row.status}{pick&&<> — {pick.horseName}</>}</summary>
          <p>Frozen board <CaptureTime value={row.source.capturedAt} exact /> · Decision <CaptureTime value={row.decidedAt} exact /> · {row.reason}</p>
          {[t1,t2].map((p,i)=>p&&<p key={p.runnerId}>T{i+1} {p.horseName} · Quote {p.capturedPrice??"unavailable"} · Model {(100*p.probability).toFixed(1)}% · Market rank {rank(p.capturedPrice)??"—"} · {row.results[p.runnerId]?.status??"pending"}{row.results[p.runnerId]?.winner===true&&" · Won"} · Captured {profitMoney(captured(p))} · Verified SP {row.finalSp[p.runnerId]?.fractional??"—"} ({profitMoney(row.finalSp[p.runnerId]?.profitLoss??null)})</p>)}
          {t1&&t2&&<p>Model gap {(100*(t1.probability-t2.probability)).toFixed(1)} pp · Market rank gap {t1.capturedPrice!==null&&t2.capturedPrice!==null?rank(t1.capturedPrice)!-rank(t2.capturedPrice)!:"—"} · Captured Δ T2 {profitMoney(a===null||b===null?null:a-b)}</p>}
        </details>;
      })}
    </details>
  </section>;
}
