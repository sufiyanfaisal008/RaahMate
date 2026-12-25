import Dexie,{type Table} from 'dexie';
import {type Pack,type CrowdReport,type Journey,validatePack} from '../../../packages/contracts/core';
export type Trip={id:string,version:string,journey:Journey,index:number,fraction:number,threshold:number,fired:boolean,approaches:number};
class Local extends Dexie{
 packs!:Table<Pack,string>;prefs!:Table<{key:string,value:unknown},string>;saved!:Table<{id:string,journey:Journey},string>;outbox!:Table<CrowdReport&{retry:number;ownerId?:string},string>;
 constructor(){super('raahi-offline-v1');this.version(1).stores({packs:'version',prefs:'key',saved:'id',outbox:'id,observedAt'});}
}
export const db=new Local();
export async function activePack(){const v=await db.prefs.get('active');if(!v)return null;return await db.packs.get(String(v.value))??null;}
export async function downloadPack(){const response=await fetch('/api/v1/packs/DEMO/versions/v1',{cache:'no-store'});if(!response.ok)throw Error('Pack download failed');const envelope=await response.json();const raw=JSON.stringify(envelope.pack);const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(raw)))).map(x=>x.toString(16).padStart(2,'0')).join('');if(hash!==envelope.checksum)throw Error('Pack checksum mismatch; previous pack preserved');const pack=validatePack(envelope.pack);await db.transaction('rw',db.packs,db.prefs,async()=>{await db.packs.put(pack);if(!(await db.packs.get(pack.version)))throw Error('Pack read-back failed');await db.prefs.put({key:'active',value:pack.version});});return pack;}
export async function shellReady():Promise<boolean>{if(!('serviceWorker' in navigator))return false;const controller=navigator.serviceWorker.controller;if(!controller)return false;return new Promise(resolve=>{const channel=new MessageChannel();const id=setTimeout(()=>{channel.port1.close();resolve(false);},12000);channel.port1.onmessage=e=>{clearTimeout(id);channel.port1.close();resolve(e.data?.ready===true);};try{controller.postMessage({type:'CHECK_SHELL',repair:navigator.onLine},[channel.port2]);}catch{clearTimeout(id);channel.port1.close();resolve(false);}});}

