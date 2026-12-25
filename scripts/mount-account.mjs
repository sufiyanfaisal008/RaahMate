import fs from 'node:fs';
let p='apps/web/app/page.tsx',s=fs.readFileSync(p,'utf8');
s=s.replace("import CityExplorer from './city-explorer';","import CityExplorer from './city-explorer';\nimport AccountPanel from './account-panel';");
const a=s.indexOf("{tab==='profile'&&"),b=s.indexOf("{tab==='settings'&&",a);if(a<0||b<0)throw Error('Profile markup missing');
s=s.slice(0,a)+"{tab==='profile'&&<AccountPanel onGuest={()=>go('home')} onFamily={()=>go('family')}/>}"+s.slice(b);
s=s.replace('>Continue as guest <ArrowRight/></button>','>Continue as guest <ArrowRight/></button><button className="outline large" onClick={async()=>{await enter();go(\'profile\')}}>Sign in / Create account</button>');
s=s.replace('<button className="icon" aria-label="Toggle theme"','<button className="icon" aria-label="Account profile" onClick={()=>go(\'profile\')}><Users size={20}/></button><button className="icon" aria-label="Toggle theme"');
s=s.replace('if(landing)return <Landing onOpen=',"if(landing)return <Landing onAccount={()=>{landingChoice.current=true;guestChoice.current=true;setLanding(false);setWelcome(false);void db.prefs.put({key:'entered',value:true});go('profile');history.replaceState(null,'',location.pathname);window.scrollTo({top:0,behavior:'auto'});}} onOpen=");
fs.writeFileSync(p,s);
p='apps/web/app/landing.tsx';s=fs.readFileSync(p,'utf8');s=s.replace("export default function Landing({onOpen}:{onOpen:()=>void})","export default function Landing({onOpen,onAccount}:{onOpen:()=>void,onAccount?:()=>void})");s=s.replace('<button className="land-btn nav-cta" onClick={open}>Open Raahi','{onAccount&&<button className="land-auth-link" onClick={()=>{setMenu(false);onAccount()}}>Sign in</button>}<button className="land-btn nav-cta" onClick={open}>Open Raahi');fs.writeFileSync(p,s);console.log('Cloud profile/login mounted in welcome, header and landing navigation');

