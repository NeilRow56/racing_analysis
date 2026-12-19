import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { createReadStream } from 'node:fs'
import { createInterface } from 'node:readline'
import { resolve } from 'node:path'

assert(process.argv[2], 'Provide a new output directory outside the frozen discovery artifacts')
const out = resolve(process.argv[2])
const source = 'scripts/research/unrestricted-historical-profitability-discovery/'
const data = 'data/research/unrestricted-historical-profitability-discovery-v1/'
const { features, gates, rankings, boardVariants, choose } = await import(resolve(source + 'config.mjs'))
const { reader, writer, pins, makeRanks, shape, stats, observe, finish } = await import(resolve(source + 'engine.mjs'))
const { parseSportingLifeBookmakerQuotes } = await import(resolve('src/lib/racing/todays-racing.ts'))
const { summarizeBookmakerMarket } = await import(resolve('src/lib/racing/forward-value.ts'))
const rawPath = 'release-materials/2026-12-04-backup-registration/preserved/data/research/backtest-cache/full-history-profitability-v1/source.ndjson'
const retainedPath = 'docs/all-racing-t1-t2-historical-pattern-discovery.ndjson.gz'
const writeJson = (name, value) => Bun.write(out + '/' + name + '.json', JSON.stringify(value, null, 2) + '\n')
async function hashFile(path) {
  const hash = createHash('sha256')
  for await (const chunk of createReadStream(path)) hash.update(chunk)
  return hash.digest('hex')
}

const { portfolio } = await Bun.file(data + 'summary.json').json()
const shortlist = await Bun.file(data + 'shortlist.json').json()
const original = await Bun.file(data + 'specification.json').json()
const rules = portfolio.priority.map((id, i) => {
  const { rank, population, gate, selection, terms, minPresent, eligibility, betRule } = shortlist.find(x => x.id === id)
  const model = rankings.find(x => x.id === rank)
  assert.deepEqual(terms, model.terms.map((feature, j) => ({ feature, weight: model.weights[j] })))
  assert.equal(minPresent, model.required)
  return { precedence: i + 1, id, population, gate, eligibility, selection, betRule, terms, minPresent }
})
assert.equal(new Set(rules.map(x => x.id)).size, 16)
const models = rules.map(rule => ({
  ...rule,
  required: rule.minPresent,
  indices: rule.terms.map(term => features.indexOf(term.feature)),
  weights: rule.terms.map(term => term.weight),
  weightSum: rule.terms.reduce((total, term) => total + Math.abs(term.weight), 0),
  eligible: gates.find(([id]) => id === rule.gate)[2],
  bit: 1 << boardVariants.findIndex(x => x.id === rule.selection),
}))
const usedFeatures = [...new Set(rules.flatMap(rule => rule.terms.map(term => term.feature)))]
const select = (population, dimensions, entries) => {
  assert.equal(dimensions.field, entries.length)
  const rows = entries.toSorted((a, b) => a.id.localeCompare(b.id))
  const nominations = []
  const applicable = models.filter(rule => rule.population === population && rule.eligible(dimensions))
  if (applicable.length && rows.length >= 2) {
    const input = {
      field: rows.length,
      ranks: makeRanks(rows.map(row => row.values)),
      starters: rows.map(({ id, quote }) => ({ id, quote })),
    }
    for (const rule of applicable) {
      const pick = choose(rule, input)
      if (pick && (pick.mask & rule.bit)) nominations.push({ id: rule.id, runner: rows[pick.index].id })
    }
  }
  return { nominations, eligible: applicable.map(rule => rule.id) }
}

const historical = new Map()
const featuresStream = reader(data + 'features.ndjson.gz')
for await (const race of reader(data + 'race-dictionary.ndjson.gz')) {
  const { value: record } = await featuresStream.next()
  assert.equal(record.race, race.id)
  assert.equal(record.index, race.index)
  assert.deepEqual(record.featureOrder, features)
  const rows = race.starters.map(({ id, quote }, i) => ({
    id, quote, values: Object.fromEntries(usedFeatures.map(name => [name, record.inputs[i][features.indexOf(name)]])),
  }))
  const { nominations } = select(race.population, race.dimensions, rows)
  historical.set(race.id, { rows, nominations, population: race.population, date: race.date, dimensions: race.dimensions })
}
assert((await featuresStream.next()).done)

const saved = new Map()
for await (const row of reader(data + 'combined-selections.ndjson.gz')) {
  assert(!saved.has(row.race))
  assert.deepEqual(historical.get(row.race).nominations, row.alternatives)
  assert.equal(row.picked.id, row.alternatives[0].runner)
  assert.equal(row.rule, row.alternatives[0].id)
  saved.set(row.race, row)
}

const metric = stats()
const coverage = { overlapRaces: 0, agreements: 0, conflicts: 0, coveredRaces: 0, abstentions: 0, unusedNominations: 0 }
for await (const race of reader(data + 'race-dictionary.ndjson.gz')) {
  const { nominations } = historical.get(race.id)
  assert.equal(nominations.length > 0, saved.has(race.id))
  if (!nominations.length) {
    coverage.abstentions++
    continue
  }
  const inverse = race.starters.reduce((total, row) => total + 1 / row.sp, 0)
  assert(race.starters.every(row => row.sp > 1 && row.y >= 0 && row.y <= 1))
  assert(Math.abs(race.starters.reduce((total, row) => total + row.y, 0) - 1) < 1e-9)
  const row = race.starters.find(x => x.id === nominations[0].runner)
  assert.deepEqual(row, saved.get(race.id).picked)
  const net = row.y * row.sp - 1
  assert.equal(net, row.net)
  assert(Math.abs(1 / row.sp / inverse - row.e) < 1e-12)
  observe(metric, race, { ...row, net, e: 1 / row.sp / inverse })
  coverage.coveredRaces++
  coverage.unusedNominations += nominations.length - 1
  if (nominations.length > 1) {
    coverage.overlapRaces++
    coverage[new Set(nominations.map(key => key.runner)).size === 1 ? 'agreements' : 'conflicts']++
  }
}
assert.deepEqual(coverage, portfolio.coverage)
assert.deepEqual(finish(metric), portfolio.onePerRace)

const archives = new Map()
const matched = new Map()
for await (const record of reader(retainedPath)) {
  if (record.record === 'archived-field-inputs' && historical.has(record.race)) archives.set(record.race, record)
  if (record.record === 'matched' && historical.has(record.id))
    matched.set(record.id, { tier: record.cls, at: record.at })
}
function vectorValue(record, runner, keys) {
  for (const key of keys) {
    const value = runner.inputs?.[record.names?.indexOf(key)]
    if (!runner.inputs?.[record.names?.indexOf(key + '_missing')] && Number.isFinite(value)) return value
  }
  return null
}
const stages = new Set(['DORMANT', 'PRE_RACE', 'GOINGDOWN', 'GOINGBEHIND', 'ATTHEPOST'])
const withdrawals = new Set(['NR', 'NONRUNNER', 'WITHDRAWN'])
const replay = writer(out + '/racecard-comparisons.ndjson.gz')
const counts = {
  matchedCards: 0, archivedRosterMatches: 0, qualifiedTissueBoards: 0, completeQuoteBoards: 0,
  changedRosters: 0, cardsWithHistoricalPick: 0, historicalPickAbsentFromCard: 0,
  historicalPicksWithoutCard: 0, noRawMatch: historical.size,
  cardExclusions: {}, cardDates: {}, discrepanciesByStage: {}, gateMetadataDifferences: 0, replay: {}, native: {}, rosterOnly: {}, discrepancies: {}, sensitivityExamples: {},
}
const ruleCounts = Object.fromEntries(rules.map(rule => [rule.id, {
  historicallyNominatedOnCapturedCards: 0, cardGate: 0, nativeRankableFields: 0,
  nativeNominated: 0, nativeSameRunner: 0, nativeDifferentRunner: 0,
}]))
const fieldCoverage = Object.fromEntries(usedFeatures.map(name => [name, 0]))
const increment = (object, key) => { object[key] = (object[key] ?? 0) + 1 }
const classify = (historical, replayed) => {
  if (!historical && !replayed) return 'bothAbstain'
  if (!historical) return 'newNomination'
  if (!replayed) return 'lostNomination'
  if (historical.runner !== replayed.runner) return 'changedRunner'
  return historical.id === replayed.id ? 'sameRuleAndRunner' : 'sameRunnerDifferentRule'
}
const seen = new Set()
const stream = createReadStream(rawPath)
for await (const line of createInterface({ input: stream, crlfDelay: Infinity })) {
  const card = JSON.parse(line)
  const prior = historical.get(card.id)
  if (!prior) continue
  assert(!seen.has(card.id))
  seen.add(card.id)
  counts.noRawMatch--
  if (!(Date.parse(card.cardAt) < Date.parse(card.off) && stages.has(card.cardStage)
      && card.cardId === card.source && card.cardDate === card.date)) {
    increment(counts.cardExclusions, 'missing or unqualified card time, stage or identity')
    continue
  }
  const rides = (card.cardRides ?? []).filter(ride =>
    !withdrawals.has(String(ride[2] ?? '').toUpperCase().replace(/[\s_-]/g, '')))
  const identities = new Map()
  for (const [id, ride, , horse] of card.runners) {
    const identity = JSON.stringify([ride, horse])
    identities.set(identity, identities.has(identity) ? null : id)
  }
  const declarations = rides.map(([ride, horse, , , payload]) => ({
    id: identities.get(JSON.stringify([ride, horse])),
    quote: summarizeBookmakerMarket(parseSportingLifeBookmakerQuotes(payload)).decimalPrice,
  }))
  if (declarations.length < 2 || declarations.some(row => !row.id)
      || new Set(declarations.map(row => row.id)).size !== declarations.length) {
    increment(counts.cardExclusions, 'incomplete declaration identity or fewer than two active runners')
    continue
  }
  counts.matchedCards++
  increment(counts.cardDates, card.date.slice(0, 7))
  const originalPick = prior.nominations[0]
  if (originalPick) counts.cardsWithHistoricalPick++
  const storedRows = new Map(prior.rows.map(row => [row.id, row]))
  const sameRoster = declarations.length === storedRows.size && declarations.every(row => storedRows.has(row.id))
  const changedRoster = !sameRoster
  if (changedRoster) counts.changedRosters++
  if (originalPick && !declarations.some(row => row.id === originalPick.runner)) counts.historicalPickAbsentFromCard++
  const quoted = declarations.every(row => row.quote > 1)
  if (quoted) counts.completeQuoteBoards++
  const dimensions = shape({
    population: prior.population, distanceYards: card.yards, class: card.class, going: card.going,
    title: card.name, starterCount: declarations.length, quoteSource: quoted,
    inputs: declarations.map(row => ({ quote: row.quote, features: {} })),
  })
  const archive = archives.get(card.id)
  const archiveRows = new Map(archive?.runners.map(row => [row.id, row]))
  const sameArchive = Boolean(archive && Date.parse(archive.at) <= Date.parse(card.cardAt)
    && Date.parse(archive.at) < Date.parse(card.off)
    && archiveRows.size === declarations.length && declarations.every(row => archiveRows.has(row.id)))
  if (sameArchive) counts.archivedRosterMatches++
  const match = matched.get(card.id)
  const qualifiedTissue = sameArchive && match?.tier === 'A' && match.at === archive.at
  const useP = qualifiedTissue && archive.runners.every(row => row.p > 0 && row.p <= 1)
  const useRank = qualifiedTissue && archive.runners.every(row => row.rank >= 1)
  if (useP || useRank) counts.qualifiedTissueBoards++
  const nativeRows = declarations.map(({ id, quote }) => {
    const vector = sameArchive ? archiveRows.get(id) : null
    const values = vector ? {
      latest: vectorValue(archive, vector, ['latest_aw_speed', 'latest_turf_speed', 'latest_jump_speed']),
      best: vectorValue(archive, vector, ['best_l3_aw_speed', 'best_l3_turf_speed', 'best_l3_jump_speed']),
      tissue: useP ? vector.p : useRank ? -vector.rank : null,
    } : {}
    for (const name of usedFeatures) fieldCoverage[name] += Number(Number.isFinite(values[name]))
    return { id, quote: quoted ? quote : null, values }
  })
  const cardReplayRows = declarations.map(({ id, quote }) => ({
    id, quote: quoted ? quote : null, values: storedRows.get(id)?.values ?? {},
  }))
  const rosterOnlyRows = declarations.map(({ id }) => ({
    id, quote: storedRows.get(id)?.quote ?? null, values: storedRows.get(id)?.values ?? {},
  }))
  const rosterDimensions = { ...prior.dimensions, field: declarations.length, quoted: rosterOnlyRows.every(row => row.quote > 1) }
  const cardWithOriginalMetadata = select(prior.population, { ...prior.dimensions, field: declarations.length, quoted }, cardReplayRows)
  if (['trip', 'cls', 'ground'].some(key => dimensions[key] !== prior.dimensions[key]))
    counts.gateMetadataDifferences++
  const reconstructed = select(prior.population, dimensions, cardReplayRows)
  const native = select(prior.population, dimensions, nativeRows)
  const rosterOnly = select(prior.population, rosterDimensions, rosterOnlyRows)
  for (const nomination of prior.nominations) ruleCounts[nomination.id].historicallyNominatedOnCapturedCards++
  for (const id of native.eligible) {
    const rule = models.find(rule => rule.id === id)
    const audit = ruleCounts[id]
    audit.cardGate++
    if (nativeRows.filter(row => rule.terms.filter(term => Number.isFinite(row.values[term.feature])).length >= rule.minPresent).length >= 2)
      audit.nativeRankableFields++
    const pick = native.nominations.find(nomination => nomination.id === id)
    if (!pick) continue
    audit.nativeNominated++
    const benchmark = prior.nominations.find(nomination => nomination.id === id)
    if (benchmark?.runner === pick.runner) audit.nativeSameRunner++
    if (benchmark && benchmark.runner !== pick.runner) audit.nativeDifferentRunner++
  }
  const reason = [classify(originalPick, reconstructed.nominations[0]), classify(originalPick, native.nominations[0]),
    classify(originalPick, rosterOnly.nominations[0])]
  increment(counts.replay, reason[0])
  increment(counts.native, reason[1])
  increment(counts.rosterOnly, reason[2])
  const changes = [
    classify(rosterOnly.nominations[0], cardWithOriginalMetadata.nominations[0]),
    classify(cardWithOriginalMetadata.nominations[0], reconstructed.nominations[0]),
  ]
  for (const [i, change] of changes.entries()) {
    if (!['bothAbstain', 'sameRuleAndRunner'].includes(change))
      increment(counts.discrepanciesByStage, (i === 0 ? 'quote basis: ' : 'metadata: ') + change)
  }
  if (!['bothAbstain', 'sameRuleAndRunner'].includes(reason[0])) {
    const key = changedRoster ? 'changed roster' : 'same roster, card gate or quote basis differs'
    increment(counts.discrepancies, key + ': ' + reason[0])
    counts.sensitivityExamples[key + ': ' + reason[0]] ??= {
      race: card.id, date: card.date, course: card.course, title: card.name, old: originalPick ?? null,
      new: reconstructed.nominations[0] ?? null, originalRunners: storedRows.size, declarations: declarations.length,
    }
  }
  await replay.emit({
    race: card.id, date: card.date, population: prior.population, cardAt: card.cardAt, changedRoster, quoted,
    old: prior.nominations, reconstructed: reconstructed.nominations, capturedOnly: native.nominations,
    retainedQuoteBasis: rosterOnly.nominations, reasons: reason,
  })
}
await replay.close()
counts.historicalPicksWithoutCard = saved.size - counts.cardsWithHistoricalPick
assert(counts.matchedCards > 0)
assert.equal([...Object.values(counts.native)].reduce((a, b) => a + b, 0), counts.matchedCards)
assert.equal(historical.size, counts.noRawMatch + counts.matchedCards + Object.values(counts.cardExclusions).reduce((a,b)=>a+b,0))

for (const path of [source + 'config.mjs', source + 'engine.mjs', source + 'search.mjs', data + 'summary.json',
    data + 'shortlist.json', data + 'specification.json', 'src/lib/racing/todays-racing.ts',
    'src/lib/racing/forward-value.ts', 'scripts/export-full-history-profitability.sql', rawPath]) pins[path] = await hashFile(path)
assert.equal(pins[rawPath], 'f94b8dce3d2d92f2732f802d5e6e0f21ce43d330841c7f630905898e5f835160')
await writeJson('candidate-specification', {
  version: 'historical-16-rule-challenger-feasibility-v1', status: 'frozen historical definitions, research only',
  rules, featuresBasis: original.featuresBasis, historicalPortfolio: original.portfolio,
  settlement: original.settlement,
  fieldSource: 'The original used the verified final starter roster and GB/Irish AW, turf, hurdle or chase with handicap status.',
  requiredRaceInputs: {
    population: 'Race code and handicap classification',
    trip: 'Distance in yards',
    cls: 'Official race class',
    ground: 'Going description',
    field: 'Verified final starter count',
    quoted: 'Complete verified captured pre-off board with each declared price greater than 1',
  },
  runnerIdentity: 'Stable runner UUID for field join and ascending tie-break',
  featureSources: {
    trend: 'Foundation trend, from the prior-dated retained speed cache',
    experience: 'log1p(retained earlier starts) from foundation',
    trainer: 'Foundation trainer90, (fractional wins + 1) / (runs + 10) over earlier retained 90-day starts, null at zero runs',
    jockey: 'Foundation jockey90, same window and shrinkage as trainer',
    latest: 'Foundation latest, named qualifying archived vector then retained speed-cache latest',
    best: 'Foundation best, named qualifying archived best-of-three vector then retained speed-cache best',
    recentWins: 'Mean fractional winner credit in up to three earlier retained verified same-code races',
    form: 'Foundation form, mean normalized finish of up to three earlier same-code results',
    hidden: 'Foundation hidden, within-field best-speed midrank minus recent-finish midrank before challenger ranking',
    going: 'Foundation going, mean form of matching going-group runs among eight most recent earlier same-code starts',
    surfaceForm: 'Controlled-distance same-surface evidence form, as pinned in discovery specification',
    classMove: 'Foundation classDrop, target numerical class minus last same-code numerical class',
    lastFinish: 'Foundation recentFinish, negative most recent same-code placing',
    tissue: 'Exact tier A archived field and time. All valid p preferred, otherwise all valid ranks negated, otherwise missing',
  },
  sourcePins: pins,
})
const checksum = await hashFile(out + '/candidate-specification.json')
await Bun.write(out + '/candidate-specification.sha256', checksum + '  candidate-specification.json\n')
await writeJson('verification', { checksum, historicalRaces: historical.size, portfolio: finish(metric),
  coverage, counts, fieldCoverage, ruleCounts })
