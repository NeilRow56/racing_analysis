import { lstatSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const tissueLock=join(homedir(),'Library/Logs/RacingAnalysis/workflow.lock')

export function localSql(name,parameters={}, {timeoutMs=8000,database='racing_analysis'}={}){
  if(typeof database!=='string'||!/^[a-z_][a-z0-9_]*$/.test(database)){
    throw new Error('Expected a local PostgreSQL database name')
  }
  try{
    lstatSync(tissueLock)
    throw new Error('Read deferred because a production workflow owns the operational lock')
  }catch(error){
    if(error.code!=='ENOENT')throw error
  }
  const env=Object.fromEntries(Object.entries(process.env).filter(([key])=>!key.startsWith('PG')))
  const args=Object.entries(parameters).flatMap(([k,v])=>['-v',k+'='+v])
  const sql=fileURLToPath(new URL(name,import.meta.url))
  const p=Bun.spawnSync(['psql','-X','-qAtw','-h','/tmp','-p','5432','-d',database,...args,'-f',sql],{env:{...env,PGOPTIONS:'-c default_transaction_read_only=on -c lock_timeout=150ms',PGCONNECT_TIMEOUT:'2'},timeout:timeoutMs,killSignal:'SIGKILL'})
  if(p.exitCode!==0||p.signalCode){
    throw new Error(p.stderr.toString().trim()||
      (p.signalCode?`psql terminated with ${p.signalCode} (process budget ${timeoutMs} ms)`:`psql exited with code ${p.exitCode}`))
  }
  return p.stdout.toString().trim().split('\n').filter(Boolean).map(JSON.parse)
}
