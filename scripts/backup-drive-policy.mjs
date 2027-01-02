// Offline policy preview. The current backup writer and Drive account are never changed.
export function googleStorageState(quota) {
  if (!/^\d+$/.test(quota?.usage ?? "") || !/^\d+$/.test(quota?.limit ?? "")) {
    return { state: "unavailable" };
  }
  const used = BigInt(quota.usage);
  const limit = BigInt(quota.limit);
  if (limit === 0n) return { state: "unavailable" };
  const state = used * 100n >= limit * 90n ? "high"
    : used * 100n >= limit * 75n ? "warning"
    : "normal";
  return { state, usedBytes: used.toString(), limitBytes: limit.toString() };
}

// Caller supplies verified recovery sets and London-calendar week/month labels
// derived from their original scheduled slots. Candidates are for review only.
export function previewRetention({ local, remote, restoredDigests, providerApproved }) {
  const verified = (rows) => rows.filter(row => row.verified && /^[a-f0-9]{64}$/.test(row.digest))
    .toSorted((a, b) => b.slot.localeCompare(a.slot) || a.id.localeCompare(b.id));
  const localVerified = verified(local);
  const remoteVerified = verified(remote);
  const demonstratedPoint = remoteVerified.find(point => restoredDigests.includes(point.digest));
  const recoveryProven = providerApproved && localVerified.length > 0 && Boolean(demonstratedPoint);
  const weekly = new Set();
  const monthly = new Set();
  const retainedRemote = new Set();
  for (const point of remoteVerified) {
    if (point.compactArchive) retainedRemote.add(point.id);
    if (point.compactArchive || !point.week || !point.month) continue;
    if (weekly.size < 12 && !weekly.has(point.week)) {
      weekly.add(point.week);
      retainedRemote.add(point.id);
    }
    if (monthly.size < 12 && !monthly.has(point.month)) {
      monthly.add(point.month);
      retainedRemote.add(point.id);
    }
  }
  if (remoteVerified.length) retainedRemote.add(remoteVerified[0].id);
  if (demonstratedPoint) retainedRemote.add(demonstratedPoint.id);
  const localWeekly = localVerified.filter(point => !point.compactArchive && point.week);
  const localWeeks = new Set();
  const localCandidates = [];
  const remoteDigests = new Set(remoteVerified.filter(point => retainedRemote.has(point.id)).map(point => point.digest));
  for (const point of localWeekly) {
    if (localWeeks.size < 4 && !localWeeks.has(point.week)) {
      localWeeks.add(point.week);
      continue;
    }
    if (localWeeks.size === 4 && !point.uniqueEvidence && remoteDigests.has(point.digest)) {
      localCandidates.push(point.id);
    }
  }
  const remoteCandidates = remoteVerified.filter(point => point.week && point.month &&
    !point.uniqueEvidence && !retainedRemote.has(point.id)).map(point => point.id);
  return {
    recoveryProven: Boolean(recoveryProven),
    remoteRetainedIds: Array.from(retainedRemote),
    localReviewIds: recoveryProven ? localCandidates : [],
    remoteReviewIds: recoveryProven ? remoteCandidates : [],
  };
}
