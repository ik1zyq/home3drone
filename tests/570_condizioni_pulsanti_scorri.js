// v.1.1.1028 - finestra Condizioni d'uso: pulsanti ▲ ▼ per scorrere; in fondo si abilita la casella
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage({viewport:{width:420,height:700}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{localStorage.clear();window.__EULA_FORCE=1});await pg.goto('file://'+(process.env.H||'/mnt/user-data/outputs/index.html'));await pg.waitForTimeout(900);let ko=0;const t=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
const T='#eulaT';const y=()=>pg.evaluate(s=>document.querySelector(s).scrollTop,T);
const r={};r.y0=await y();await pg.click('#eulaD');await pg.waitForTimeout(700);r.y1=await y();await pg.click('#eulaD');await pg.waitForTimeout(700);r.y2=await y();await pg.click('#eulaU');await pg.waitForTimeout(700);r.y3=await y();
r.dis0=await pg.evaluate(()=>document.getElementById('eulaC').disabled);
for(let i=0;i<40;i++){await pg.click('#eulaD');await pg.waitForTimeout(250)}
r.dis1=await pg.evaluate(()=>document.getElementById('eulaC').disabled);r.ok=await pg.evaluate(()=>{const e=document.getElementById('eulaT');return e.scrollHeight-e.scrollTop-e.clientHeight<24});
t(r.y1>r.y0&&r.y2>r.y1,'▼ scorre in giù '+[r.y0,r.y1,r.y2]);t(r.y3<r.y2,'▲ scorre in su '+r.y3);t(r.dis0===true,'casella ancora disattivata all\'inizio');t(r.ok&&r.dis1===false,'in fondo con i pulsanti la casella si abilita');t(errs.length===0,'nessun errore JS '+errs.join('|'));
await pg.screenshot({path:'/tmp/eula570.png'});await b.close();process.exit(ko)})();
