// Research diagnostics on already settled tickets. This module has no selection or monitoring logic.
const settled = ticket => ticket.stake > 0 && Number.isFinite(ticket.gross);
const won = ticket => ticket.gross > 0;
const time = value => typeof value === "number" ? value : Date.parse(value ?? "");

export function specialistPerformance(races) {
  const valid = races.map(race => ({
    ...race,
    tickets: race.tickets.filter(settled).toSorted((a,b)=>
      a.slot-b.slot || a.runnerId.localeCompare(b.runnerId)),
    actual:time(race.actualOff), scheduled:time(race.scheduledOff),
  })).filter(race=>race.tickets.length);
  const tickets = valid.flatMap(race=>race.tickets);
  const winners = tickets.filter(won);
  const missingTimes = valid.filter(race=>!Number.isFinite(race.actual) && !Number.isFinite(race.scheduled)).length;
  const fallbackRaces = valid.filter(race=>!Number.isFinite(race.actual) && Number.isFinite(race.scheduled)).length;
  const odds = winners.map(ticket=>ticket.odds).filter(value=>Number.isFinite(value) && value>1);
  const result = {
    settledSelections:tickets.length, winners:winners.length, strikeRate:tickets.length?winners.length/tickets.length:null,
    averageWinningOdds:winners.length && odds.length===winners.length?odds.reduce((a,b)=>a+b,0)/odds.length:null,
    winningOddsCount:odds.length, settledRaces:valid.length, fallbackRaces, missingTimes,
    longestLosingRun:null, currentLosingRun:null, maxDrawdown:null, currentDrawdown:null,
  };
  const days = new Map();
  if (!tickets.length || missingTimes) return {result,days};

  let balance=0, peak=0, drawdown=0, current=0, longest=0;
  const at = race => Number.isFinite(race.actual)?race.actual:race.scheduled;
  for (const race of valid.toSorted((a,b)=>at(a)-at(b) || a.raceId.localeCompare(b.raceId))) {
    const day = days.get(race.day) ?? [];
    for(const ticket of race.tickets) {
      balance+=ticket.gross-ticket.stake;
      current=won(ticket)?0:current+1;
      longest=Math.max(longest,current);
      day.push(won(ticket));
    }
    days.set(race.day,day);
    peak=Math.max(peak,balance);
    drawdown=Math.max(drawdown,peak-balance);
  }
  return {result:{...result,longestLosingRun:longest,currentLosingRun:current,
    maxDrawdown:drawdown,currentDrawdown:peak-balance},days};
}

// The supplied thresholds and resampling window are the method for this estimate, not
// universal eligibility conditions for reporting observed history.
export function losingRunRange({result,days}, replicates=2000) {
  const horizon=result.settledSelections;
  const blocks=[...days.values()];
  if(horizon<100 || blocks.length<30 || result.winners<10 || horizon-result.winners<10) return null;
  const blockDays=5;
  const samples=[];
  let seed=0x4f1a129b;
  function start() {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return Math.floor((seed/2**32)*(blocks.length-blockDays+1));
  }
  for(let i=0;i<replicates;i++) {
    let count=0, longest=0, current=0;
    while(count<horizon) {
      const first=start();
      for(let day=first;day<first+blockDays && count<horizon;day++) {
        for(const win of blocks[day]) {
          if(count===horizon)break;
          current=win?0:current+1;
          longest=Math.max(longest,current);
          count++;
        }
      }
    }
    samples.push(longest);
  }
  samples.sort((a,b)=>a-b);
  const q=p=>samples[Math.ceil(p*replicates)-1];
  return {horizon,days:blocks.length,blockDays,replicates,p05:q(.05),median:q(.5),p95:q(.95)};
}
