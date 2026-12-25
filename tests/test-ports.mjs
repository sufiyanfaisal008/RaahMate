import net from 'node:net';
export async function assertPortsFree(...ports){for(const port of ports){await new Promise((resolve,reject)=>{const s=net.createServer();s.once('error',()=>reject(new Error('Test port '+port+' is occupied. Stop; no requests sent to existing server.')));s.listen(port,'127.0.0.1',()=>s.close(resolve));});}}

