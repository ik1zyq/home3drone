// v.1.1.944 - dati grezzi: un solo formato {ts, s}, uguale al file in /config/home3drone
const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
const FILE=process.argv[2]||'/mnt/user-data/outputs/index.html';
const VILLA=fs.readFileSync('/mnt/user-data/outputs/home3drone-repo/esempi/villa_esempio.json','utf8');
const EXTRA=[];
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let ko=0;const errs=[];
const ck=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
const open=async()=>{const pg=await (await b.newContext({viewport:{width:1100,height:750}})).newPage();pg.on('pageerror',e=>errs.push(String(e)));
 await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
 await pg.goto('file://'+FILE+'?edit');await pg.waitForTimeout(1200);return pg};
const load=async(pg,t)=>{await pg.evaluate(t=>{document.getElementById('ta').value=t;document.getElementById('ld').click()},t);await pg.waitForTimeout(1000);
 return pg.evaluate(()=>({n:S.floors.length,w:(S.walls||[]).length,ev:(()=>{const e=new Set();for(let i=0;i<S.floors.length;i++){const q=FD(i);for(const g of q.devs.concat(q.openings))if(g.eid)e.add(g.eid)}return e.size})(),msg:(document.getElementById('dlg').querySelector('p')||{}).textContent||'',hid:document.getElementById('dlg').hidden}))};
let pg=await open();
// 1) Esporta produce {ts, s}
await pg.evaluate(t=>{document.getElementById('ta').value=t;document.getElementById('ld').click()},VILLA);await pg.waitForTimeout(1000);
const ex=await pg.evaluate(()=>{document.getElementById('dt').click();const j=JSON.parse(document.getElementById('ta').value);return{k:Object.keys(j).join(','),ts:typeof j.ts,w:Array.isArray(j.s&&j.s.walls),nf:(j.s.floors||[]).length}});
ck(ex.k==='ts,s'&&ex.ts==='number'&&ex.w,'Esporta produce {ts, s} con la pianta dentro s '+JSON.stringify(ex));
// 2) giro chiuso: ricarico l'export e non perdo niente
const a=await pg.evaluate(()=>({n:S.floors.length,w:S.walls.length,d:S.devs.length,j:JSON.stringify(S)}));
const txt=await pg.evaluate(()=>document.getElementById('ta').value);
const r2=await load(pg,txt);const a2=await pg.evaluate(()=>({n:S.floors.length,w:S.walls.length,d:S.devs.length,j:JSON.stringify(S)}));
ck(a2.n===a.n&&a2.w===a.w&&a2.d===a.d&&a2.j===a.j,'Esporta poi Carica: la pianta resta identica ('+a.w+' muri, '+a.d+' dispositivi)');
// 3) il file di esempio {ts, s} si carica
const p2=await open();const r3=await load(p2,VILLA);ck(r3.n>=2&&r3.w>0&&r3.hid,'il file di esempio nel formato {ts, s} si carica ('+r3.n+' piani)');
// 4) il formato vecchio (senza ts/s) non è più accettato e la pianta aperta non cambia
const p3=await open();await load(p3,VILLA);const before=await p3.evaluate(()=>JSON.stringify(S));
const old=JSON.stringify(JSON.parse(VILLA).s);await p3.evaluate(t=>{document.getElementById('dt').click();document.getElementById('ta').value=t;document.getElementById('ld').click()},old);await p3.waitForTimeout(500);
const m=await p3.evaluate(()=>({msg:document.getElementById('dlg').querySelector('p').textContent,hid:document.getElementById('dlg').hidden,j:JSON.stringify(S)}));
ck(/non è una pianta di Home3Drone/.test(m.msg)&&!m.hid&&m.j===before,'formato vecchio: messaggio chiaro, finestra aperta, pianta non cambiata');
// 5) testo non valido
await p3.evaluate(()=>{document.getElementById('ta').value='{"ts":1,"s":{"walls":[]}}';document.getElementById('ld').click()});await p3.waitForTimeout(400);
ck(/mancano muri o aperture/.test(await p3.evaluate(()=>document.getElementById('dlg').querySelector('p').textContent)),'«s» senza aperture: errore chiaro');
// 6) i file reali dell'utente (solo se presenti): si caricano e le entità collegate restano
for(const f of EXTRA){const j=JSON.parse(fs.readFileSync(f,'utf8'));const cnt=(o,acc)=>{if(Array.isArray(o))o.forEach(x=>cnt(x,acc));else if(o&&typeof o==='object'){for(const k in o){if(k==='eid'&&typeof o[k]==='string'&&o[k])acc.add(o[k]);cnt(o[k],acc)}}return acc};
 const want=cnt(j.s.floors.map(f=>f.d).filter(Boolean).concat([{devs:j.s.devs,openings:j.s.openings}]),new Set()).size;
 const p=await open();const r=await load(p,fs.readFileSync(f,'utf8'));
 ck(r.hid&&r.n===j.s.floors.length&&r.ev===want,'file '+f.split('/').pop().replace(/^[0-9a-f]+-/,'')+': caricato, '+r.n+' piani, '+r.ev+' entità collegate nei piani/aperture (nel file: '+want+')');}
ck(errs.length===0,'nessun errore di pagina '+JSON.stringify(errs.slice(0,2)));
console.log(ko?'ESITO: KO':'ESITO: tutto OK');await b.close();process.exit(ko)})();
