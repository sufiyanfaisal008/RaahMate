import {assertPortsFree} from './test-ports.mjs';
await assertPortsFree(5323,4323);
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {DatabaseSync} from 'node:sqlite';
const base='http://127.0.0.1:5323';
const dbPath='data/family-test-'+crypto.randomUUID()+'.sqlite'; const server=spawn(process.execPath,['scripts/start.mjs'],{env:{...process.env,PORT:'5323',API_PORT:'4323',RAAHI_DB:dbPath},stdio:'ignore'});
let browser;
const api=async(path,key,body)=>fetch(base+'/api/v1/family/'+path,{method:body===undefined?'GET':'POST',headers:{...(key?{Authorization:'Bearer '+key}:{}),...(body===undefined?{}:{'Content-Type':'application/json'})},...(body===undefined?{}:{body:JSON.stringify(body)})});
try{
 for(let i=0;i<60;i++){try{if((await fetch(base+'/api/v1/health')).ok)break;}catch{}await new Promise(r=>setTimeout(r,250));}
 const create=async(family,display)=>{const r=await api('create','',{family,display});assert.ok(r.ok);return await r.json()};
 const a=await create('Synthetic household','Organizer'),other=await create('Other household','Other');
 assert.equal((await api('members','')).status,401);
 const invite=await (await api('invite',a.token,{display:'Test member',relationship:'Sibling'})).json();
 const join=await (await api('join','',{code:invite.code,accept:true})).json();
 assert.equal((await api('join','',{code:invite.code,accept:true})).status,404);
 assert.equal((await api('invite',join.token,{display:'Other',relationship:'Other'})).status,403);
 assert.equal((await api('share/check-in',join.token,{kind:'demo',stop:'Park'})).status,403);
 assert.equal((await api('share/start',join.token,{destination:'College',minutes:15,consent:false})).status,400);
 assert.ok((await api('share/start',join.token,{destination:'College',minutes:15,consent:true})).ok);
 assert.equal((await api('share/check-in',join.token,{kind:'approximate',lat:1.2345,lon:2.3456,accuracy:50,observedAt:Date.now()-100000})).status,400);
 assert.ok((await api('share/check-in',join.token,{kind:'approximate',lat:1.2345,lon:2.3456,accuracy:50,observedAt:Date.now()})).ok);
 const view=await (await api('members',a.token)).json();assert.equal(view.members.find(m=>m.id===join.memberId).share.position,JSON.stringify({lat:1.23,lon:2.35}));
 const strangers=await (await api('members',other.token)).json();assert.equal(strangers.members.some(m=>m.id===join.memberId),false);
 assert.equal((await api('remove/'+join.memberId,other.token,{})).status,404);
 const testDb=new DatabaseSync(dbPath); testDb.prepare('UPDATE family_shares SET updated=? WHERE member_id=?').run(Date.now()-180000,join.memberId); const stale=(await (await api('members',a.token)).json()).members.find(m=>m.id===join.memberId).share; assert.equal(stale.state,'stale');assert.equal(stale.position,null);testDb.prepare('UPDATE family_shares SET expires=? WHERE member_id=?').run(Date.now()-1000,join.memberId);testDb.close();assert.equal((await (await api('members',a.token)).json()).members.find(m=>m.id===join.memberId).share,null); assert.ok((await api('share/end',join.token,{})).ok);
 assert.equal((await (await api('members',a.token)).json()).members.find(m=>m.id===join.memberId).share,null);
 assert.ok((await api('remove/'+join.memberId,a.token,{})).ok);
 assert.equal((await api('members',join.token)).status,401);
 console.log('PASS: family identity token, consent, invite one-use, cross-family isolation, approximate rounding, stale GPS rejected, stop and membership revocation');
 browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']});
 const owner=await browser.newContext({viewport:{width:1366,height:900}}),child=await browser.newContext({viewport:{width:390,height:844}});
 const p=await owner.newPage(),q=await child.newPage();
 for(const page of [p,q]){await page.goto(base);await page.getByRole('button',{name:'Start using Raahi'}).click();await page.getByRole('button',{name:'Continue as guest'}).click();await page.getByRole('button',{name:'Family',exact:true}).click();}
 await p.getByLabel('Family name').fill('Demo household');await p.getByLabel('Your display name').fill('Organizer');await p.getByRole('button',{name:'Create private circle'}).click();
 await p.getByText('Demo household',{exact:true}).waitFor();await p.getByLabel('Member name').fill('Demo sibling');await p.getByRole('button',{name:'Create invitation'}).click();
 const code=await p.getByLabel('Private invite code').inputValue();assert.equal(code.length,43);
 await q.getByRole('button',{name:'Join family',exact:true}).click();await q.getByLabel('Invite code').fill(code);await q.getByRole('checkbox').check();await q.getByRole('button',{name:'Accept invite'}).click();
 await q.getByText('Demo sibling (you)',{exact:true}).waitFor();await p.getByText('Demo sibling',{exact:true}).waitFor();
 await q.getByRole('checkbox').check();await q.getByRole('button',{name:'Start sharing'}).click();await q.getByRole('button',{name:'Share demo stop'}).click();await p.getByText('Market',{exact:true}).waitFor();
 await p.screenshot({path:'data/family-desktop.png',fullPage:true});await q.screenshot({path:'data/family-mobile.png',fullPage:true});
 assert.ok(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await owner.setOffline(true);await p.getByRole('heading',{name:'Cannot check the family circle'}).waitFor();assert.equal(await p.getByText('Market',{exact:true}).count(),0);
 await q.getByRole('button',{name:'Stop sharing now'}).click();await owner.setOffline(false);await p.getByText('Demo sibling',{exact:true}).waitFor();assert.equal(await p.getByText('Market',{exact:true}).count(),0);
 console.log('PASS: two independent browser identities, member invitation, demo location shown only when shared, offline hides location, revoke clears after reconnect, mobile layout');
}finally{await browser?.close();server.kill();}




