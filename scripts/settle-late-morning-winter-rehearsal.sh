#!/bin/sh
set -eu

cd "$HOME/racing-analysis-dev"
root=data/research/market-tpr-late-morning/2027-01-01
bun="$HOME/.bun/bin/bun"
live="$HOME/racing-analysis"

settle() {
  shasum -c "$root/settlement-source.sha256" &&
  (cd "$live" && "$bun" -e 'import {requireActiveEpoch} from "./src/lib/racing/prospective-epoch-integrity"; await requireActiveEpoch();') &&
  "$bun" --env-file="$live/.env.local" scripts/run-late-morning-winter-rehearsal.ts settle
}

if [ "${1:-}" = "--verify-now" ]; then
  settle
  exit
fi

# Check after established result imports, away from the fixed T−30 windows when possible.
for slot in 15:37 17:47 19:27 23:27; do
  target=$(TZ=Europe/London date -j -f '%Y-%m-%d %H:%M:%S' "2027-01-01 $slot:00" '+%s')
  now=$(date '+%s')
  [ "$target" -gt "$now" ] || continue
  sleep "$((target - now))"
  for retry in 1 2 3; do
    date -u '+%Y-%m-%dT%H:%M:%SZ'
    if settle; then break; fi
    [ "$retry" -eq 3 ] || sleep 120
  done
done
