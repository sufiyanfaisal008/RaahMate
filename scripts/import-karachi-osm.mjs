import {writeFile} from 'node:fs/promises';
const bbox='24.76,66.82,25.18,67.36';
const q='[out:json][timeout:45];(nwr["place"~"^(city|town|suburb|quarter|neighbourhood|locality|village)$"]["name"]('+bbox+');nwr["railway"~"^(station|halt)$"]["name"]('+bbox+');nwr["amenity"~"^(hospital|university|college|bus_station)$"]["name"]('+bbox+');way["highway"~"^(trunk|primary|secondary|motorway)$"]["name"]('+bbox+'););out center;way["highway"~"^(trunk|primary|motorway)$"]('+bbox+');out geom;';
const endpoint='https://overpass-api.de/api/interpreter';
const response=await fetch(endpoint+'?data='+encodeURIComponent(q),{headers:{'User-Agent':'RaahiOffline-development geographic data snapshot (non-interactive, single bounded query)'},signal:AbortSignal.timeout(65000)});
if(!response.ok)throw Error('OSM extract request failed: HTTP '+response.status);
const raw=await response.text();if(raw.length>30000000)throw Error('Extract exceeds demo size limit');const data=JSON.parse(raw);if(data.remark||!Array.isArray(data.elements)||data.elements.length<50)throw Error('Incomplete or invalid OSM extract');
await writeFile('fixtures/osm-karachi-raw.json',raw);await writeFile('fixtures/osm-query.txt',q);console.log('OSM source elements',data.elements.length,'timestamp',data.osm3s?.timestamp_osm_base,'bytes',raw.length);

