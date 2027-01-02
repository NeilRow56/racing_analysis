import Link from "next/link";

export default function LoadingToday() {
  return (
    <main className="min-h-screen bg-stone-50 px-5 py-6 text-slate-950">
      <div className="mx-auto max-w-7xl">
        <Link href="/" className="text-sm font-medium text-emerald-800 hover:underline">Racing Analysis</Link>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Today&apos;s Racing</h1>
        <p className="mt-3 text-sm text-slate-600" role="status">Loading the race schedule and runner evidence…</p>
      </div>
    </main>
  );
}
