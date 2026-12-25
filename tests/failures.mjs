import {assertPortsFree} from './test-ports.mjs';
await assertPortsFree(5320,4320);
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
const base='http://127.0.0.1:5320';
const server=spawn(process.execPath,['scripts/start.mjs'],{env:{...process.env,PORT:'5320',API_PORT:'4320',RAAHI_DB:'data/failures-'+crypto.randomUUID()+'.sqlite'},stdio:'ignore'});
let browser;
try{
  for(let i=0;i<40;i++){try{if((await fetch(base+'/api/v1/health')).ok)break;}catch{}await new Promise(r=>setTimeout(r,250));}
  browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox']});
  const context=await browser.newContext({viewport:{width:1366,height:900}});
  const page=await context.newPage();
  await page.goto(base);
  await page.getByRole('button',{name:'Start using Raahi'}).click();await page.getByRole('button',{name:'Continue as guest'}).click();
  await page.getByText('Needs download',{exact:true}).waitFor();
  await page.getByRole('button',{name:'Find route'}).click();
  await page.getByRole('heading',{name:'Take the network with you.'}).waitFor();
  await page.getByRole('button',{name:'Download offline pack'}).click();
  await page.getByText('Route pack verified and saved.').waitFor();
  await page.getByText('Offline ready',{exact:true}).waitFor();
  await page.route('**/api/v1/packs/DEMO/versions/v1',route=>route.fulfill({json:{pack:{id:'DEMO',version:'v2'},checksum:'invalid'}}));
  await page.getByRole('button',{name:'Re-download verified pack'}).click();
  await page.getByText('Pack checksum mismatch; previous pack preserved').waitFor();
  await page.getByText('Offline ready',{exact:true}).waitFor();
  await page.unroute('**/api/v1/packs/DEMO/versions/v1');
  await page.getByRole('button',{name:'Scan',exact:true}).click();
  await page.getByPlaceholder('RAAHI|1|DEMO|v1|R3|OUT').fill('RAAHI|1|DEMO|v1|R9|OUT');
  await page.getByRole('button',{name:'Validate code'}).click();
  await page.getByText('Unknown bus service',{exact:true}).waitFor();
  await page.evaluate(()=>{Object.defineProperty(navigator.mediaDevices,'getUserMedia',{configurable:true,value:()=>Promise.reject(new DOMException('Denied','NotAllowedError'))})});
  await page.getByRole('button',{name:'Open camera'}).click();
  await page.getByText('Camera unavailable or denied. Use image or manual code.').waitFor();
  await page.getByRole('button',{name:'Home',exact:true}).click();
  await page.locator('input[type=number]').fill('40');
  await page.getByRole('button',{name:'Find route'}).click();
  await page.getByText('No matching route within your budget or transfer limit.').waitFor();
  await page.getByRole('button',{name:'Settings',exact:true}).click();
  await page.getByLabel('Language').selectOption('ur');
  assert.equal(await page.locator('html').getAttribute('dir'),'rtl');
  await page.reload();
  await page.waitForFunction(()=>document.documentElement.dir==='rtl');
  await page.getByText('آف لائن تیار',{exact:true}).waitFor();
  console.log('PASS: missing pack, corrupt update preserves previous pack, invalid QR, camera denial fallback, 40 PKR budget failure, Urdu RTL/persistence.');
}finally{await browser?.close();server.kill();}


