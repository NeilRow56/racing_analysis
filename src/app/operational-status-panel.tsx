"use client";

import { useEffect, useState } from "react";
import {
  londonTimestamp, overall, refreshMs, snapshotIsStale, type Check, type Snapshot, type Tone,
} from "@/lib/operations/status-model";

const dots: Record<Tone, string> = {
  green: "bg-emerald-600", amber: "bg-amber-500", red: "bg-red-600", grey: "bg-slate-400",
};
const accents: Record<Tone, string> = {
  green: "border-emerald-200 bg-emerald-50 text-emerald-900",
  amber: "border-amber-200 bg-amber-50 text-amber-950",
  red: "border-red-200 bg-red-50 text-red-950",
  grey: "border-slate-200 bg-slate-50 text-slate-800",
};
const meanings: Record<Tone, string> = {
  green: "Verified", amber: "Attention", red: "Issue", grey: "Inactive or unverified",
};
const formatTime = (value: string) => londonTimestamp.format(new Date(value));

function StatusRow({ item, stale }: { item: Check; stale: boolean }) {
  const tone = stale ? "grey" : item.tone;
  return (
    <details className={`min-w-0 border ${tone === "red" ? "border-red-200 bg-red-50/40" : "border-slate-200"}`}>
      <summary className="cursor-pointer px-3 py-3 text-sm marker:text-slate-500 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-emerald-700">
        <span className="inline-flex max-w-[calc(100%-1rem)] flex-wrap items-center gap-x-2 gap-y-1 align-middle">
          <span aria-label={meanings[tone]} role="img" className={`size-2.5 shrink-0 rounded-full ${dots[tone]}`} />
          <span className="font-semibold">{item.name}</span>
          <span className={tone === "red" ? "font-medium text-red-800" : "text-slate-600"}
            >{stale ? `Last seen: ${item.state}` : item.state}</span>
        </span>
      </summary>
      <div className="space-y-2 border-t border-slate-200 px-4 py-3 text-sm leading-5 text-slate-700">
        {item.detail.map(line => <p key={line} className="break-words">{line}</p>)}
        {(item.lastSuccess || item.lastAttempt || item.lastManualSuccess || item.lastScheduledFailure || item.next || item.unresolved !== undefined) && (
          <dl className="grid gap-x-3 gap-y-1 sm:grid-cols-[max-content_1fr]">
            {item.lastSuccess && <><dt>Last verified success</dt><dd>{formatTime(item.lastSuccess)}</dd></>}
            {item.lastAttempt && <><dt>Last recorded attempt</dt><dd>{formatTime(item.lastAttempt)}</dd></>}
            {item.lastManualSuccess && <><dt>Last guarded manual success</dt><dd>{formatTime(item.lastManualSuccess)}</dd></>}
            {item.lastScheduledFailure && <><dt>Last scheduled failure</dt>
              <dd>{formatTime(item.lastScheduledFailure.at)}. {item.lastScheduledFailure.reason}</dd></>}
            {item.next && <><dt>Next scheduled</dt><dd>{item.next}</dd></>}
            {item.unresolved !== undefined && <><dt>Unresolved records</dt><dd>{item.unresolved}</dd></>}
          </dl>
        )}
      </div>
    </details>
  );
}

export default function OperationalStatusPanel() {
  const [snapshot, setSnapshot] = useState<Snapshot>();
  const [unavailable, setUnavailable] = useState(false);
  const [now, setNow] = useState(0);

  useEffect(() => {
    let disposed = false;
    let request: AbortController | undefined;
    async function refresh() {
      if (request) return;
      request = new AbortController();
      const timeout = window.setTimeout(() => request?.abort(), 12_000);
      try {
        const response = await fetch("/api/operational-status", { cache: "no-store", signal: request.signal });
        if (!response.ok) throw new Error("Status request failed");
        const data: Snapshot = await response.json();
        if (!Array.isArray(data.checks) || !Number.isFinite(Date.parse(data.verifiedAt))) throw new Error("Invalid status response");
        if (!disposed) {
          setSnapshot(data);
          setUnavailable(false);
        }
      } catch {
        if (!disposed) setUnavailable(true);
      } finally {
        window.clearTimeout(timeout);
        request = undefined;
        if (!disposed) setNow(Date.now());
      }
    }
    function onVisibility() {
      setNow(Date.now());
      if (document.visibilityState === "visible") void refresh();
    }
    void refresh();
    const poll = window.setInterval(() => {
      if (document.visibilityState === "visible") void refresh();
    }, refreshMs);
    const tick = window.setInterval(() => setNow(Date.now()), 15_000);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      disposed = true;
      request?.abort();
      window.clearInterval(poll);
      window.clearInterval(tick);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const stale = snapshotIsStale(snapshot, now, unavailable);
  const summary = overall(snapshot?.checks ?? [], stale);
  const critical = stale ? [] : snapshot?.checks.filter(row => row.tone === "red") ?? [];

  return (
    <section aria-labelledby="operational-status-title" className="mt-6 border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id="operational-status-title" className="text-xl font-semibold text-emerald-800">Operational Status</h2>
        {snapshot && <p className="text-sm tabular-nums text-slate-600">
          {stale ? "Last verified" : "Verified"}{" "}
          <time dateTime={snapshot.verifiedAt}>{formatTime(snapshot.verifiedAt)}</time>
        </p>}
      </div>
      <div role="status" aria-live="polite" className={`mt-3 border px-3 py-2 text-sm ${accents[summary.tone]}`}>
        <p className="font-semibold">{summary.label}</p>
        {critical.length > 0 && <p className="mt-1">{critical.map(row => `${row.name}: ${row.state}`).join(" · ")}</p>}
        {stale && <p className="mt-1">{snapshot ? "The latest verification is unavailable. Results below show the last recorded check." : "The status service did not return verified data."}</p>}
      </div>
      {snapshot && <div className="mt-4 grid items-start gap-2 sm:grid-cols-2">
        {snapshot.checks.map(item => <StatusRow key={item.id} item={item} stale={stale} />)}
      </div>}
    </section>
  );
}
