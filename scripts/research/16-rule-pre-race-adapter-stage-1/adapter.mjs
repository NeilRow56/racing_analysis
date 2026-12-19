import assert from 'node:assert/strict'
import { boardVariants, choose, features, gates, rankings } from '../unrestricted-historical-profitability-discovery/config.mjs'
import { makeRanks } from '../unrestricted-historical-profitability-discovery/engine.mjs'

export const ruleIds = [
  'R0462|AW/H|small|strong', 'R0044|AW/N|all|gap', 'R0382|CHASE/H|preoff-board|top',
]
const withdrawals = new Set(['NR', 'NONRUNNER', 'WITHDRAWN'])
const preOff = new Set(['DORMANT', 'PRE_RACE', 'GOINGDOWN', 'GOINGBEHIND', 'ATTHEPOST'])
const timingCodes = new Set(['A', 'B', 'C', 'D'])
const instant = s => typeof s === 'string' && /(?:Z|[+-]\d\d(?::?\d\d)?)$/i.test(s) ? Date.parse(s) : NaN
export const normalizedStatus = s => String(s ?? '').toUpperCase().replace(/[\s_-]/g, '')

export function compileRules(spec) {
  return spec.rules.filter(rule => ruleIds.includes(rule.id)).map(rule => {
    const rank = rankings.find(x => x.id === rule.id.split('|')[0])
    const weights = rule.terms.map(x => x.weight)
    assert.deepEqual(rule.terms.map(x => x.feature), rank.terms)
    assert.deepEqual(weights, rank.weights)
    assert.equal(rule.minPresent, rank.required)
    return {
      ...rule, weights, required: rule.minPresent, indices: rank.terms.map(x => features.indexOf(x)),
      weightSum: weights.reduce((sum, n) => sum + Math.abs(n), 0),
      gateTest: gates.find(([name]) => name === rule.gate)[2],
      bit: 1 << boardVariants.findIndex(x => x.id === rule.selection),
    }
  })
}

export function recordTiming(record, target, cutoff) {
  if (record.race === target.id || record.date >= target.date || instant(record.off) >= cutoff) return 'C'
  if (!record.date || !record.race || !record.horse || !record.source || !['A','B','C','D'].includes(record.evidence))
    return 'D'
  const observed = instant(record.resultAt)
  if (record.evidence === 'D' || record.evidence === 'C') return record.evidence
  if (record.evidence === 'A' && Number.isFinite(observed) && observed <= cutoff && instant(record.off) < observed) return 'A'
  // A retained fetch after cutoff leaves the publication time of the earlier facts unknown.
  return 'B'
}

export function historyFeatures(records, target, cutoff, mode, historyComplete) {
  const observations = records.map(record => ({ record, timing: recordTiming(record, target, cutoff) }))
    .filter(({record}) => record.race !== target.id && record.date < target.date && !(instant(record.off) >= cutoff))
  const allowed = observations.filter(({timing}) => timing === 'A' || mode === 'exploratory' && timing === 'B')
  const visible = (key,limit) => allowed.filter(({record}) => record[key] !== undefined).slice(-limit)
  const average = xs => xs.reduce((s, x) => s+x, 0) / xs.length
  const feature = (key, limit, calculate) => {
    const rows = visible(key,limit)
    const excluded = observations.filter(({timing,record}) =>
      record[key] !== undefined && timing !== 'A' && !(mode === 'exploratory' && timing === 'B'))
    // Excluded newer rows could replace any component of the original window.
    const uncertain = excluded.some(x => rows.length < limit || x.record.date >= rows[0].record.date)
    if (!historyComplete || uncertain)
      return { value: null, status: 'unknown', inputs: rows.map(x => x.record.race),
        blocked: excluded.map(x => [x.record.race,x.timing]) }
    return {
      value: rows.length ? calculate(rows.map(x => x.record[key])) : null,
      status: rows.length ? 'available' : 'known-null',
      inputs: rows.map(x => x.record.race),
    }
  }
  return {
    form: feature('normalizedFinish', 3, average),
    lastFinish: feature('placing', 1, xs => xs.at(-1) === null ? null : -xs.at(-1)),
    recentWins: feature('credit', 3, average),
    observations: observations.map(({ record, timing }) => ({
      race: record.race, date: record.date, resultAt: record.resultAt ?? null, timing, source: record.source, fetchTiming: instant(record.resultAt)>cutoff?'C':null,
    })),
  }
}

export function assessCard({ card, cutoff, histories, rules, mode }) {
  assert(['strict','exploratory'].includes(mode))
  const decision = instant(cutoff)
  const capture = instant(card.capturedAt)
  const off = instant(card.off)
  if (!(capture <= decision && decision < off) || !preOff.has(card.stage) ||
      card.providerRace !== card.expectedProviderRace || card.providerDate !== card.date) {
    return { status: 'invalid card or cutoff', rules: [] }
  }
  const active = card.runners.filter(runner => !withdrawals.has(normalizedStatus(runner.status)))
  if (active.length < 2 || active.some(row => !row.id || !row.horse || !row.providerRide || !row.providerHorse) ||
      ['id','horse','providerRide','providerHorse'].some(key => new Set(active.map(row=>row[key])).size !== active.length))
    return { status: 'unresolved roster', rules: [] }

  active.sort((a,b) => a.id.localeCompare(b.id))
  const acceptable = timing => timingCodes.has(timing) && (timing === 'A' || mode === 'exploratory' && timing === 'B')
  const quoted = active.every(runner => Number.isFinite(runner.quote) && runner.quote > 1)
  const family = card.population?.split('/')[0]
  const scoped = rules.filter(rule => rule.population === card.population)
  const needsHistory = scoped.some(rule => rule.terms.some(term => term.feature !== 'tissue'))
  const tissue = card.tissue
  const tissueAt = instant(tissue?.at)
  const genuineBook = tissue?.identityVerified && tissueAt <= decision && tissueAt < off &&
    tissue.values.size === active.length && active.every(runner => tissue.values.has(runner.id))
  const rows = active.map(runner => {
    const entry = histories.get(runner.horse+'/'+family)
    const history = needsHistory
      ? historyFeatures(entry?.records ?? [], card, decision, mode, Boolean(entry?.complete))
      : {}
    const tissueValue = genuineBook ? tissue.values.get(runner.id) : null
    return { id: runner.id, quote: quoted ? runner.quote : null, ...history,
      tissue: { value: tissueValue, status: Number.isFinite(tissueValue) ? 'available' : 'unknown',
        inputs: genuineBook ? [tissue.at] : [] } }
  })
  const selections = scoped.map(rule => {
    const rankable = rows.filter(row => rule.terms.filter(({feature})=>Number.isFinite(row[feature].value)).length >= rule.minPresent).length
    const complete = rows.every(row => rule.terms.every(({feature})=>row[feature].status !== 'unknown'))
    const gate = rule.gateTest({ field: rows.length, quoted })
    let reason
    let runner = null
    if (!acceptable(card.populationEvidence)) reason = 'unverified population'
    else if (!gate) reason = 'gate failed'
    else if (!complete) reason = 'unresolved features'
    else if (rankable < 2) reason = 'fewer than two rankable runners'
    else {
      const ranks = makeRanks(rows.map(row => Object.fromEntries(rule.terms.map(({feature})=>[feature,row[feature].value]))))
      const pick = choose(rule, { field: rows.length, ranks, starters: rows.map(({id,quote})=>({id,quote})) })
      runner = pick && (pick.mask & rule.bit) ? rows[pick.index].id : null
      reason = runner ? 'nominated' : 'score threshold'
    }
    return { id: rule.id, gate, complete, rankable, reason, runner }
  })
  return { status: 'evaluated', roster: active.map(row=>row.id), quoted, rules: selections, features: rows }
}
