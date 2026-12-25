import {assertPortsFree} from './test-ports.mjs';
await assertPortsFree(4338);
import assert from 'node:assert/strict';import {spawn} from 'node:child_process';import {mkdir} from 'node:fs/promises';import {createHash} from 'node:crypto';
await mkdir('data',{recursive:true});const db='data/api-smoke-'+crypto.randomUUID()+'.sqlite';const url='http://127.0.0.1:4338/api/v1';let proc;
async function start(){proc=spawn(process.execPath,['dist-api/apps/api/src/main.js'],{env:{...process.env,API_PORT:'4338',RAAHI_DB:db},stdio:'inherit'});for(let i=0;i<240;i++){try{if((await fetch(url+'/health')).ok)return;}catch{}await new Promise(r=>setTimeout(r,200));}throw Error('API not ready');}
async function stop(){if(proc?.exitCode===null){proc.kill();await new Promise(r=>proc.once('exit',r));}}
async function post(path,b){return fetch(url+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)});}
try{await start();const r=await fetch(url+'/packs/DEMO/versions/v1');const {pack,checksum}=await r.json();assert.equal(checksum,createHash('sha256').update(JSON.stringify(pack)).digest('hex'));assert.equal(pack.routes.length,3);assert.equal((await fetch(url+'/packs/DEMO/versions/v2')).status,404);const report={id:crypto.randomUUID(),route:'R3',direction:'OUT',status:'seats',observedAt:Date.now(),consent:true};assert.equal((await (await post('/sync',report)).json()).duplicate,false);assert.equal((await (await post('/sync',report)).json()).duplicate,true);assert.equal((await post('/sync',{...report,consent:false})).status,400);assert.equal((await post('/sync',{...report,observedAt:Date.now()-3600000})).status,400);await stop();await start();assert.equal((await (await post('/sync',report)).json()).duplicate,true);assert.equal((await (await post('/assistant/intent',{text:'Home se College 60 rupay mein'})).json()).budget,60);console.log('PASS: API checksum, unknown pack, consent, stale report, idempotency + persisted after restart, fallback intent');}finally{await stop();}



