import {readFile,writeFile} from 'node:fs/promises';
const raw=JSON.parse(await readFile('fixtures/osm-karachi-raw.json','utf8'));
const bbox=[24.76,66.82,25.18,67.36];const inBounds=(lat,lon)=>Number.isFinite(lat)&&Number.isFinite(lon)&&lat>=bbox[0]&&lat<=bbox[2]&&lon>=bbox[1]&&lon<=bbox[3];
const key=s=>s.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu,'').trim();
const groups=new Map(),roads=[];
for(const e of raw.elements){const t=e.tags??{};if(e.type==='way'&&Array.isArray(e.geometry)&&e.geometry.length>=2){const step=Math.max(1,Math.ceil(e.geometry.length/45));const pts=e.geometry.filter((_,i)=>i%step===0||i===e.geometry.length-1).filter(p=>inBounds(p.lat,p.lon)).map(p=>[Number(p.lat.toFixed(5)),Number(p.lon.toFixed(5))]);if(pts.length>1)roads.push({kind:t.highway??'primary',points:pts});}
 const name=t['name:en']||t.name;if(typeof name!=='string'||!name.trim())continue;const lat=e.lat??e.center?.lat,lon=e.lon??e.center?.lon;if(!inBounds(lat,lon))continue;
 const kind=t.highway?'Road':t.place?'Locality':t.railway?'Station':t.amenity==='hospital'?'Hospital':t.amenity==='bus_station'?'Bus station':'Education';
 const aliases=[t.name,t['name:en'],t['name:ur'],t['name:roman'],t.alt_name,t['alt_name:en']].flatMap(v=>typeof v==='string'?v.split(';'):[]).map(v=>v.trim()).filter(Boolean);
 const unique=key(name);if(!unique)continue;const id=kind==='Road'?'road-'+unique:kind+'-'+unique+'-'+Math.round(lat*100)+'-'+Math.round(lon*100);const prev=groups.get(id);
 if(prev){prev.aliases=[...new Set([...prev.aliases,...aliases])];prev.latSum+=lat;prev.lonSum+=lon;prev.n++;}else groups.set(id,{id,name:name.trim(),kind,aliases:[...new Set(aliases)],latSum:lat,lonSum:lon,n:1});
}
const places=[...groups.values()].map(p=>({id:p.id,name:p.name,kind:p.kind,aliases:p.aliases,lat:Number((p.latSum/p.n).toFixed(5)),lon:Number((p.lonSum/p.n).toFixed(5))})).sort((a,b)=>a.name.localeCompare(b.name));
for(const p of places){if(/shahrah.?e.?faisal|shara.?e.?faisal|shahra.?e.?faisal/i.test(p.name+' '+p.aliases.join(' ')))p.aliases=[...new Set([...p.aliases,'Shah re Faisal','Shahrah Faisal','Shahra e Faisal','Shara e Faisal'])];}
if(places.length<50)throw Error('Not enough verified names for a Karachi pack');const timestamp=raw.osm3s?.timestamp_osm_base??null;
const pack={source:'OpenStreetMap contributors',license:'ODbL 1.0',sourceUrl:'https://www.openstreetmap.org/copyright',timestamp,bbox,places,roads:roads.slice(0,3500)};
await writeFile('apps/web/public/karachi-places.json',JSON.stringify(pack));console.log('Places',places.length,'major road segments',pack.roads.length,'source timestamp',timestamp);const hits=places.filter(p=>p.aliases.some(a=>a==='Shah re Faisal')||/faisal/i.test(p.name)).slice(0,10);console.log(JSON.stringify(hits.map(({name,kind})=>({name,kind}))));

