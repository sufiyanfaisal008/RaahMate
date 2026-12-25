import {z} from 'zod';
export const Stop=z.object({id:z.string(),name:z.string(),x:z.number().finite(),y:z.number().finite(),aliases:z.array(z.string())});
export const Route=z.object({id:z.string(),name:z.string(),direction:z.literal('OUT'),stops:z.array(z.string()).min(2),minutes:z.array(z.number().positive()),fare:z.number().int().nonnegative(),color:z.string().regex(/^#[0-9a-fA-F]{6}$/)});
export const Pack=z.object({id:z.literal('DEMO'),version:z.string(),source:z.string(),license:z.string(),publishedAt:z.string(),stops:z.array(Stop),routes:z.array(Route)});
export type Pack=z.infer<typeof Pack>; export type Route=z.infer<typeof Route>; export type Stop=z.infer<typeof Stop>;
export const fixture:Pack={id:'DEMO',version:'v1',source:'Original fictional teaching network; not real Karachi transit',license:'CC0 demo data',publishedAt:'2026-12-24',stops:[
{id:'A',name:'Home',x:0,y:0,aliases:['home','ghar','گھر','گهر']},{id:'B',name:'Market',x:600,y:0,aliases:['market','bazaar','بازار']},{id:'C',name:'Library',x:1200,y:0,aliases:['library','کتب خانہ','لائبریری','لائبريري']},{id:'D',name:'College',x:1800,y:0,aliases:['college','کالج','ڪاليج']},{id:'E',name:'Park',x:900,y:500,aliases:['park','پارک','پارڪ']},{id:'F',name:'Depot',x:2500,y:900,aliases:['depot','ڈپو','ڊيپو']}],routes:[
{id:'R1',name:'Market line',direction:'OUT',stops:['A','B','C'],minutes:[8,7],fare:40,color:'#087E69'},
{id:'R2',name:'College connector',direction:'OUT',stops:['C','D'],minutes:[10],fare:30,color:'#5273E7'},
{id:'R3',name:'Park express',direction:'OUT',stops:['A','E','D'],minutes:[18,17],fare:50,color:'#B77925'}]};
export function validatePack(input:unknown):Pack {const p=Pack.parse(input); const ids=new Set(p.stops.map(s=>s.id));if(ids.size!==p.stops.length||new Set(p.routes.map(r=>r.id)).size!==p.routes.length||p.routes.some(r=>r.minutes.length!==r.stops.length-1||r.stops.some(s=>!ids.has(s))||new Set(r.stops).size!==r.stops.length))throw Error('Invalid route pack');return p;}
export type Leg={route:string,from:string,to:string,minutes:number,fare:number,meters:number};
export type Journey={legs:Leg[],stops:string[],fare:number,minutes:number,transfers:number,meters:number};
export function plan(p:Pack,from:string,to:string,budget=Infinity,maxTransfers=3):Journey[] {
 if(!p.stops.some(s=>s.id===from)||!p.stops.some(s=>s.id===to)||Number.isNaN(budget)||budget<0)return [];
 const start:Journey={legs:[],stops:[from],fare:0,minutes:0,transfers:0,meters:0};if(from===to)return [start];
 const results:Journey[]=[];const queue=[start];
 while(queue.length){const j=queue.shift()!,at=j.stops.at(-1)!;if(at===to){results.push(j);continue;}for(const r of p.routes){const i=r.stops.indexOf(at);if(i<0||i===r.stops.length-1)continue;const next=r.stops[i+1];if(j.stops.includes(next))continue;const prev=j.legs.at(-1),boarding=prev?.route!==r.id,transfer=Boolean(prev&&boarding);const fare=boarding?r.fare:0;const a=p.stops.find(s=>s.id===at)!,b=p.stops.find(s=>s.id===next)!;const meters=Math.hypot(b.x-a.x,b.y-a.y);const n={legs:[...j.legs,{route:r.id,from:at,to:next,minutes:r.minutes[i],fare,meters}],stops:[...j.stops,next],fare:j.fare+fare,minutes:j.minutes+r.minutes[i]+(transfer?5:0),transfers:j.transfers+Number(transfer),meters:j.meters+meters};if(n.fare<=budget&&n.transfers<=maxTransfers)queue.push(n);}}
 return results.sort((a,b)=>a.minutes-b.minutes||a.fare-b.fare);
}
export function decodeBus(p:Pack,value:string):Route {const v=value.trim().split('|');if(v.length!==6||v[0]!=='RAAHI'||v[1]!=='1'||v[2]!==p.id||v[3]!==p.version||v[5]!=='OUT')throw Error('Invalid code or incompatible route pack');const route=p.routes.find(r=>r.id===v[4]&&r.direction===v[5]);if(!route)throw Error('Unknown bus service');return route;}
export function intent(p:Pack,input:string){const normalized=input.toLowerCase().replace(/[۰-۹٠-٩]/g,c=>String(c.charCodeAt(0)-(c.charCodeAt(0)>=1776?1776:1632)));const found=p.stops.flatMap(s=>s.aliases.map(a=>({id:s.id,index:normalized.indexOf(a.toLowerCase())}))).filter(x=>x.index>=0).sort((a,b)=>a.index-b.index);const ids=[...new Set(found.map(x=>x.id))];const number=normalized.match(/\b\d{1,5}\b/);return {from:ids[0]??null,to:ids[1]??null,budget:number?Number(number[0]):null,ambiguous:ids.length>2};}
export function remaining(j:Journey,index:number,fraction=0){return j.legs.slice(index).reduce((sum,l,i)=>sum+l.meters*(i===0?1-fraction:1),0);}
export const reportSchema=z.object({id:z.string().uuid(),route:z.enum(['R1','R2','R3']),direction:z.literal('OUT'),status:z.enum(['seats','moderate','crowded','full','delayed','arrived','disrupted']),observedAt:z.number().int(),consent:z.literal(true)});
export type CrowdReport=z.infer<typeof reportSchema>;
