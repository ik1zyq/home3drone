// v.1.1.991 - Pannello Sottofondo: X e Y su due righe, campi e unita (cm, gradi) incolonnati
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const HT=process.argv[2]||'file:///mnt/user-data/outputs/index.html';const SH=process.argv[3]||'';const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let ko=0;const t=(c,m)=>{console.log((c?'OK ':'FAIL ')+m);if(!c)ko++};
for(const W of[1100,420]){
const pg=await b.newPage({viewport:{width:W,height:900}});const er=[];pg.on('pageerror',e=>er.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{try{localStorage.clear()}catch(e){}});
await pg.goto(HT+(HT.includes('?')?'&':'?')+'edit');await pg.waitForTimeout(900);
await pg.evaluate(()=>{S.floors[S.cur].bg={file:'pianta.png',w:2026,x:-203,y:-468,rot:0,op:40};setTool('bg');panel()});await pg.waitForTimeout(300);
const r=await pg.evaluate(()=>{const o={};for(const l of document.querySelectorAll('#pn>label')){const x=(l.firstChild.textContent||'').trim();if(/^(Larghezza|Posizione X|Posizione Y|Rotazione)/.test(x)){const i=l.querySelector('input').getBoundingClientRect(),q=l.getBoundingClientRect();o[x]={r:Math.round(i.right),h:Math.round(q.height),n:l.querySelectorAll('input').length}}}return o});
const k=Object.keys(r);
t(k.length===4,W+': ci sono Larghezza, Posizione X, Posizione Y, Rotazione ('+k.join(', ')+')');
const rs=k.map(x=>r[x].r);t(rs.length&&Math.max(...rs)-Math.min(...rs)<=1,W+': i campi finiscono tutti alla stessa distanza '+JSON.stringify(rs));
const hs=k.map(x=>r[x].h);t(hs.length&&Math.max(...hs)-Math.min(...hs)<=2,W+': righe della stessa altezza (nessun a capo) '+JSON.stringify(hs));
t(k.every(x=>r[x].n===1),W+': un solo campo per riga');
t(!er.length,W+': nessun errore'+(er.length?': '+er[0]:''));
if(SH&&W===(+process.argv[4]||1100))await pg.locator('#pn').screenshot({path:SH});
await pg.close()}
await b.close();console.log(ko?'ERRORI '+ko:'TUTTO OK');process.exit(ko?1:0)})();
