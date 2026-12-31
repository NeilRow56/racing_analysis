import { expect,test } from "bun:test";
import { specialistPerformance,losingRunRange } from "./specialist-performance.mjs";

test("records settled ticket and race-level risk in chronological order",()=>{
  const at="2026-11-01T15:00:00Z";
  const ticket=(runnerId,slot,stake,gross,odds)=>({runnerId,slot,stake,gross,odds});
  const races=[
    {raceId:"b",day:"2026-11-01",actualOff:at,tickets:[ticket("x",0,1,0,6)]},
    {raceId:"a",day:"2026-11-01",actualOff:at,tickets:[
      ticket("winner",2,1,3,6),ticket("loss",1,1,0,3),
      ticket("refund",0,0,0,4),ticket("pending",3,1,null,10),
    ]},
    {raceId:"c",day:"2026-11-01",scheduledOff:"2026-11-01T15:15:00Z",tickets:[ticket("x",0,1,0,6)]},
  ];
  expect(specialistPerformance(races).result).toEqual({
    settledSelections:4,winners:1,strikeRate:0.25,averageWinningOdds:6,winningOddsCount:1,
    settledRaces:3,fallbackRaces:1,missingTimes:0,longestLosingRun:2,currentLosingRun:2,
    maxDrawdown:2,currentDrawdown:2,
  });
});

test("withholds sequence estimates when off time is unresolved or coverage is too thin",()=>{
  const missing=specialistPerformance([{
    raceId:"a",day:"2026-11-01",tickets:[{runnerId:"x",slot:0,stake:1,gross:0,odds:6}],
  }]);
  expect(missing.result.strikeRate).toBe(0);
  expect(missing.result.longestLosingRun).toBeNull();
  expect(missing.result.currentDrawdown).toBeNull();
  expect(losingRunRange(missing)).toBeNull();
});

test("estimates a reproducible losing-run range at the observed settled horizon",()=>{
  const races=Array.from({length:35},(_,day)=>{
    const at=new Date(Date.UTC(2026,9,day+1,14));
    return {raceId:String(day),day:at.toISOString().slice(0,10),actualOff:at.toISOString(),
      tickets:[0,1,2,3].map(slot=>({runnerId:String(slot),slot,stake:1,gross:slot===3?5:0,odds:5}))};
  });
  const diagnostic=specialistPerformance(races);
  expect(losingRunRange(diagnostic)).toEqual({
    horizon:140,days:35,blockDays:5,replicates:2000,p05:3,median:3,p95:3,
  });
});
