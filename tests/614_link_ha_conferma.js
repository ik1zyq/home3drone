// v.1.5.3 sicurezza: il link #ha=…&token=… chiede conferma se l'indirizzo è nuovo. Solo dati inventati.
const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let ko=0;const ck=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
const HTML=process.env.CASAMIA_HTML?'/mnt/user-data/outputs/'+process.env.CASAMIA_HTML:'/mnt/user-data/outputs/index.html';const SRC=fs.readFileSync(HTML,'utf8');
async function nuova(pre){const pg=await b.newPage({viewport:{width:1200,height:800}});pg.errs=[];pg.on('pageerror',e=>pg.errs.push(e.message));
 await pg.route('**/*',r=>{const u=r.request().url();if(/^http:\/\/casa\.test:8123\/home3drone_app\/index\.html/.test(u))return r.fulfill({status:200,contentType:'text/html',body:SRC});u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
 await pg.addInitScript(p=>{window.__h={};if(!sessionStorage.getItem('__m')){try{localStorage.clear()}catch(e){}if(p)localStorage.setItem('home3drone.ha',p);sessionStorage.setItem('__m','1')}},pre||null);return pg}
const st=pg=>pg.evaluate(()=>({cfg:localStorage.getItem('home3drone.ha'),dlg:!!document.getElementById('hxl'),txt:(document.getElementById('hxl')||{}).innerText||'',hash:location.hash,x:Object.keys(window.__h).length}));
const L=u=>'#ha='+encodeURIComponent(u)+'&token=SEGRETO123';
// A) indirizzo nuovo, niente di salvato: chiede, non salva
{const pg=await nuova();await pg.goto('file://'+HTML+L('http://altro.test:8123'));await pg.waitForTimeout(1500);const a=await st(pg);
 ck(a.dlg,'indirizzo nuovo: compare la finestra');ck(a.cfg===null,'indirizzo nuovo: nulla salvato prima della risposta');ck(/altro\.test:8123/.test(a.txt),'la finestra mostra l\'indirizzo');ck(a.hash==='','il token sparisce subito dalla barra degli indirizzi');
 await pg.click('#hxl button:first-of-type');await pg.waitForTimeout(200);const c=await st(pg);ck(!c.dlg&&c.cfg===null,'Annulla: finestra chiusa e nulla salvato');await pg.close()}
// B) Collega
{const pg=await nuova();await pg.goto('file://'+HTML+L('http://altro.test:8123'));await pg.waitForTimeout(1200);await pg.click('#hxl button:last-of-type');await pg.waitForTimeout(400);const a=await st(pg);
 ck(!a.dlg&&/altro\.test/.test(a.cfg||'')&&/SEGRETO123/.test(a.cfg||''),'Collega: salvato indirizzo e token');ck(pg.errs.length===0,'nessun errore '+pg.errs);await pg.close()}
// C) stesso indirizzo già salvato: nessuna domanda, token aggiornato
{const pg=await nuova(JSON.stringify({url:'http://altro.test:8123',token:'VECCHIO'}));await pg.goto('file://'+HTML+L('http://altro.test:8123/'));await pg.waitForTimeout(1200);const a=await st(pg);ck(!a.dlg&&/SEGRETO123/.test(a.cfg||''),'stesso indirizzo già salvato: nessuna domanda, token aggiornato');await pg.close()}
// D) indirizzo diverso da quello salvato: chiede e il vecchio resta
{const pg=await nuova(JSON.stringify({url:'http://altro.test:8123',token:'VECCHIO'}));await pg.goto('file://'+HTML+L('http://truffa.test'));await pg.waitForTimeout(1200);const a=await st(pg);ck(a.dlg&&/VECCHIO/.test(a.cfg||'')&&!/SEGRETO123/.test(a.cfg||''),'indirizzo diverso: chiede e il collegamento vecchio resta');await pg.close()}
// E) stesso indirizzo della pagina: nessuna domanda
{const pg=await nuova();await pg.goto('http://casa.test:8123/home3drone_app/index.html'+L('http://casa.test:8123'));await pg.waitForTimeout(1500);const a=await st(pg);ck(!a.dlg&&/SEGRETO123/.test(a.cfg||''),'link verso il server della pagina stessa: nessuna domanda');await pg.close()}
// F) indirizzo con codice dentro e indirizzo non valido
{const pg=await nuova();await pg.goto('file://'+HTML+L(`http://x"><img src=x onerror="window.__h.a=1">`));await pg.waitForTimeout(1200);const a=await st(pg);ck(a.x===0,'indirizzo con codice dentro: non esegue nulla');
 const dis=await pg.evaluate(()=>{const d=document.getElementById('hxl');return d?d.querySelector('button:last-of-type').disabled:null});ck(dis===true||a.dlg===false,'indirizzo non valido: «Collega» non utilizzabile');await pg.close()}
await b.close();process.exit(ko)})();
