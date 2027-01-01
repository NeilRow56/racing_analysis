import { probeOperationalStatus } from "@/lib/operations/status-probes";
import type { Snapshot } from "@/lib/operations/status-model";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

let latest: Snapshot | undefined;
let verifying: Promise<Snapshot> | undefined;

export async function GET() {
  const headers = { "Cache-Control": "no-store" };
  try {
    if (!latest || Date.now() - Date.parse(latest.verifiedAt) > 20_000) {
      verifying ??= probeOperationalStatus().finally(() => { verifying = undefined; });
      latest = await verifying;
    }
    return Response.json(latest, { headers });
  } catch {
    return Response.json({ error: "Operational verification unavailable." }, { status: 503, headers });
  }
}
