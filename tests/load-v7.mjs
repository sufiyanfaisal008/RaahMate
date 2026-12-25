import {assertPortsFree} from './test-ports.mjs';
await assertPortsFree(4339);
import {spawn} from 'node:child_process';import {performance} from 'node:perf_hooks';import assert from 'node:assert/strict';
const port=4339,base='http://127.0.0.1:'+port+'/api/v1';const proc=spawn(process.execPath,['dist-api/apps/api/src/main.js'],{env:{...process.env,API_PORT:String(port),RAAHI_DB:'data/load-'+crypto.randomUUID()+'.sqlite'},stdio:'ignore'});
try{for(let n=0;n<240;n++){try{if((await fetch(base+'/health')).ok)break;}catch{}await new Promise(r=>setTimeout(r,250));}const times=[];let failed=0;const started=performance.now();for(let batch=0;batch<10;batch++){await Promise.all(Array.from({length:10},async(_,i)=>{const t=performance.now();try{const r=await fetch(base+(i%2?'/packs/DEMO/versions/v1':'/health'));await r.json();if(!r.ok)failed++;}catch{failed++;}finally{times.push(performance.now()-t);}}));}times.sort((a,b)=>a-b);const result={requests:100,concurrency:10,failures:failed,p50_ms:Math.round(times[49]),p95_ms:Math.round(times[94]),max_ms:Math.round(times.at(-1)),elapsed_ms:Math.round(performance.now()-started)};console.log(JSON.stringify(result));assert.equal(failed,0);console.log('PASS: bounded local read-only smoke load; not hosted production capacity proof');}finally{proc.kill();}



