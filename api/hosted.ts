import {createHash} from 'node:crypto';
import {fixture,reportSchema,intent,type CrowdReport} from '../packages/contracts/core';

const checksum=createHash('sha256').update(JSON.stringify(fixture)).digest('hex');
const maxBodyBytes=4096;
type Result={status:number;body:unknown};
type Store=(token:string,report:CrowdReport)=>Promise<Result>;
const reply=(status:number,body:unknown)=>Response.json(body,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
const fail=(status:number,error:string)=>reply(status,{error});
class InvalidBody extends Error{constructor(readonly status:number){super('Invalid body');}}
async function json(request:Request):Promise<unknown>{
 if(!/^application\/json(?:\s*;|$)/i.test(request.headers.get('content-type')??''))throw new InvalidBody(415);
 if(Number(request.headers.get('content-length')??'0')>maxBodyBytes)throw new InvalidBody(413);
 const reader=request.body?.getReader();if(!reader)throw new InvalidBody(400);let len=0;const chunks:Uint8Array[]=[];
 try{while(true){const {value,done}=await reader.read();if(done)break;len+=value.byteLength;if(len>maxBodyBytes){await reader.cancel();throw new InvalidBody(413);}chunks.push(value);}}
 finally{reader.releaseLock();}
 try{return JSON.parse(Buffer.concat(chunks).toString('utf8'));}catch{throw new InvalidBody(400);}
}

// The caller's session token is used for BOTH Auth and the row-level-secured
// write. No privileged API key is read, accepted, or shipped to a client.
export function makeReportStore(config:{url:string;key:string},fetcher:typeof fetch=fetch):Store{
 return async(token,report)=>{
  if(!/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(config.url)||!config.key.startsWith('sb_publishable_'))return {status:503,body:{error:'Report storage is not configured.'}};
  const url=config.url.replace(/\/$/,'');const headers={apikey:config.key,Authorization:`Bearer ${token}`};
  try{
   const auth=await fetcher(url+'/auth/v1/user',{headers,signal:AbortSignal.timeout(5000),redirect:'error'});
   if(!auth.ok)return {status:(auth.status===401||auth.status===403)?401:503,body:{error:'Verified account required or authentication unavailable.'}};
   const user=await auth.json() as {id?:string;email_confirmed_at?:string;is_anonymous?:boolean};
   if(!user.id||!user.email_confirmed_at||user.is_anonymous)return {status:403,body:{error:'Email-verified account required.'}};
   const row={user_id:user.id,id:report.id,route:report.route,direction:report.direction,status:report.status,observed_at_ms:report.observedAt,consent:true};
   const result=await fetcher(url+'/rest/v1/raahmate_hosted_reports?on_conflict=user_id,id&select=id',{method:'POST',headers:{...headers,'Content-Type':'application/json',Prefer:'resolution=ignore-duplicates,return=representation'},body:JSON.stringify(row),signal:AbortSignal.timeout(8000),redirect:'error'});
   if(!result.ok)return {status:result.status===409?429:result.status===401||result.status===403?403:503,body:{error:'Report was not saved. Keep it on this device and retry later.'}};
   const rows:unknown=await result.json();
   if(!Array.isArray(rows)||rows.length>1||(rows.length===1&&rows[0]?.id!==report.id))return {status:503,body:{error:'Report storage confirmation unavailable.'}};
   // [] is ON CONFLICT DO NOTHING on the caller's user_id/id, not an anonymous acknowledgement.
   return {status:rows.length===0?200:201,body:{id:report.id,duplicate:rows.length===0,persisted:true}};
  }catch{return {status:503,body:{error:'Report storage unavailable. Keep the report on this device.'}};}
 };
}

export function makeHandler(store:Store=makeReportStore({url:process.env.NEXT_PUBLIC_SUPABASE_URL??'',key:process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY??''})){
 return async(request:Request):Promise<Response>=>{
  const url=new URL(request.url);let path:string;
  // Vercel may expose either the original URL or the rewritten destination URL.
  if(url.pathname.startsWith('/api/v1/'))path=url.pathname.slice('/api/v1/'.length);
  else if(url.pathname==='/api/hosted')path=url.searchParams.get('endpoint')??'';
  else return fail(404,'Unknown endpoint');
  path=path.replace(/\/$/,'');
  const method=request.method;
  try{
   if(method==='GET'){
    if(path==='health')return reply(200,{ok:true,api:'vercel-serverless',fixture:'DEMO v1',database:'not probed; authenticated report writes require Supabase'});
    if(path==='packs')return reply(200,[{id:'DEMO',version:'v1',source:fixture.source,license:fixture.license,checksum,size:Buffer.byteLength(JSON.stringify(fixture))}]);
    if(path==='packs/DEMO/versions/v1')return reply(200,{pack:fixture,checksum});
    if(path==='routes')return reply(200,fixture.routes);
    if(path==='stops')return reply(200,fixture.stops);
    const crowd=/^routes\/(R[123])\/crowding$/.exec(path);
    if(crowd)return reply(200,{route:crowd[1],status:'Unknown',note:'Fictional demo; no independent verified passenger samples',timestamp:new Date().toISOString()});
   }
   if(method==='POST'&&path==='assistant/intent'){
    const input=await json(request);if(!input||typeof input!=='object'||!('text' in input)||typeof input.text!=='string'||input.text.length>500)return fail(400,'Enter a short question');
    return reply(200,{mode:'local',...intent(fixture,input.text)});
   }
   if(method==='POST'&&(path==='reports'||path==='sync')){
    const bearer=/^Bearer ([A-Za-z0-9._-]{20,4096})$/i.exec(request.headers.get('Authorization')??'');if(!bearer)return fail(401,'Sign in with a verified account to save reports in the cloud.');
    const parsed=reportSchema.safeParse(await json(request));if(!parsed.success)return fail(400,'Invalid consent or report');
    const age=Date.now()-parsed.data.observedAt;if(age< -60000||age>30*60*1000)return fail(400,'Report expired or future dated');
    const result=await store(bearer[1],parsed.data);return reply(result.status,result.body);
   }
   if(path.startsWith('family'))return fail(404,'Local family demo API is not hosted. Use the verified Supabase family account flow.');
   return fail(404,'Unknown endpoint');
  }catch(error){return error instanceof InvalidBody?fail(error.status,'Invalid JSON request'):fail(503,'API temporarily unavailable');}
 };
}
export default {fetch:makeHandler()};
