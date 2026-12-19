import assert from 'node:assert/strict'
import { mkdir, rename, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { operatingVersion } from './inputs.mjs'

const [ledger,tissue,out]=process.argv.slice(2)
assert(ledger&&tissue&&out,'Usage: bun worker.mjs ledger.sqlite existing-tissue.json output-directory')
assert(process.env.SPECIALIST_PAPER_RELEASE===operatingVersion,'Independent paper worker has not been approved')
const directory=resolve(out)
await mkdir(directory,{recursive:true})
const cli=fileURLToPath(new URL('./cli.mjs',import.meta.url))
let stopping=false
process.on('SIGTERM',()=>{stopping=true})
process.on('SIGINT',()=>{stopping=true})

async function run(command){
  const stamp=new Date().toISOString().replaceAll(':','-')
  const path=join(directory,stamp+'-'+command+(command==='report'?'.html':'.json'))
  try{
    const child=Bun.spawn(['/usr/bin/sandbox-exec','-f',fileURLToPath(new URL('./local-only.sb',import.meta.url)),
      process.execPath,cli,command,resolve(ledger),resolve(tissue),path],{
      timeout:command==='tick'?110000:45000,killSignal:'SIGKILL',stdout:'ignore',stderr:'pipe',
    })
    const error=await new Response(child.stderr).text()
    if(await child.exited)await writeFile(join(directory,'latest-'+command+'.failed'),error||
      (child.signalCode?'Specialist command stopped before completion\n':'Operational command failed\n'))
    else if(command!=='tick')await rename(path,join(directory,'latest-'+command+(command==='report'?'.html':'.json')))
  }catch(error){console.error(command,error.message)}
}
let lastSettlement=0
let maintenance=null
while(!stopping){
  if(Date.now()-lastSettlement>=15*60000&&!maintenance){
    lastSettlement=Date.now()
    maintenance=(async()=>{await run('settle');if(!stopping)await run('report')})()
      .finally(()=>{maintenance=null})
  }
  await run('tick')
  if(!stopping)await Bun.sleep(15000)
}
if(maintenance)await maintenance
