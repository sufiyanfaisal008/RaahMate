import {writeFile} from 'node:fs/promises';import {createHash} from 'node:crypto';
const url='https://pakbus.app/gtfs/releases/pakbus/10677193a36cc65d80f45a0da3ee99d5e515f5babd3fd3a184041f8458803143.zip';const expected='10677193a36cc65d80f45a0da3ee99d5e515f5babd3fd3a184041f8458803143';
const res=await fetch(url,{signal:AbortSignal.timeout(90000)});if(!res.ok)throw Error('Download failed HTTP '+res.status);const bytes=Buffer.from(await res.arrayBuffer());if(bytes.length>30000000)throw Error('Feed too large');const hash=createHash('sha256').update(bytes).digest('hex');if(hash!==expected)throw Error('Feed checksum mismatch');await writeFile('fixtures/pakbus-gtfs-2026-12-16.zip',bytes);console.log('Verified feed',bytes.length,'bytes',hash);

