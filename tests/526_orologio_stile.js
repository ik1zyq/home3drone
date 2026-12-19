// v.1.1.953: stile dell'orologio 3D (classico, neon, ambra, scuro, automatico), ricordato sul dispositivo, aspetto della pianta, indirizzo
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const H=process.env.CASAMIA_HTML||'/mnt/user-data/outputs/index.html';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});let ko=0;const ck=(c,m)=>{console.log((c?'OK   ':'KO   ')+m);if(!c)ko=1};
const S0={v:1,walls:[{id:'a',x1:0,y1:0,x2:800,y2:0,t:30},{id:'b',x1:800,y1:0,x2:800,y2:600,t:30},{id:'c',x1:800,y1:600,x2:0,y2:600,t:30},{id:'d',x1:0,y1:600,x2:0,y2:0,t:30}],openings:[],rooms:[],devs:[]};
async function open(q){const pg=await b.newPage({viewport:{width:1100,height:800}});pg.errs=[];pg.on('pageerror',e=>pg.errs.push(e.message));await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
 await pg.addInitScript(s=>{if(!localStorage.getItem('pianta-v1'))localStorage.setItem('pianta-v1',JSON.stringify(s))},S0);
 await pg.goto('file://'+H+(q||''));await pg.waitForTimeout(1200);await pg.addScriptTag({path:'/mnt/user-data/outputs/three.min.js'});await pg.click('#b3 button[data-m="3d"]');await pg.waitForTimeout(1500);if(!await pg.isVisible('#cksw')){await pg.evaluate(()=>document.getElementById('vg').click());await pg.waitForTimeout(300)}return pg}
const st=pg=>pg.evaluate(()=>{const e=document.getElementById('ck3'),c=getComputedStyle(e),T=getComputedStyle(e.children[0]);return{col:c.color,sh:c.textShadow,ff:T.fontFamily,fv:T.fontVariantNumeric,btn:'Stile: '+['classico','neon','ambra','scuro','automatico'][v3.cs|0],disp:getComputedStyle(document.getElementById('cssw')).display,cs:v3.cs,on:[...document.getElementById('cssw').children].findIndex(x=>x.classList.contains('on'))}});
let CI=0;let pg=await open('');
let s=await st(pg);ck(s.disp==='none'&&s.btn==='Stile: classico','con l\'orologio spento il pulsante Stile non si vede ('+s.btn+')');
await pg.click('#cksw');await pg.waitForTimeout(200);s=await st(pg);ck(s.disp!=='none'&&s.col==='rgb(255, 255, 255)','orologio acceso: pulsante visibile, stile classico bianco');
await pg.click('#cssw .csd'+(++CI%5));s=await st(pg);ck(s.btn==='Stile: neon'&&/rgb\(200, 251, 255\)/.test(s.col)&&/25, 230, 255/.test(s.sh),'neon: azzurro con alone ('+s.col+')');
await pg.click('#cssw .csd'+(++CI%5));s=await st(pg);ck(s.btn==='Stile: ambra'&&s.col==='rgb(255, 179, 64)'&&/mono|Mono|Consolas|Menlo/.test(s.ff)&&/tabular/.test(s.fv),'ambra: giallo-arancio, caratteri regolari ('+s.col+')');
await pg.click('#cssw .csd'+(++CI%5));s=await st(pg);ck(s.btn==='Stile: scuro'&&s.col==='rgb(13, 27, 46)','scuro: cifre scure con bordo chiaro');
await pg.click('#cssw .csd'+(++CI%5));s=await st(pg);ck(s.on===4&&s.btn==='Stile: automatico','quinto tocco: automatico');
/* automatico: cielo acceso di giorno = scuro; notte o cielo spento = chiaro */
await pg.evaluate(()=>{if(!v3.sky)document.getElementById('skbtn').click();v3.night=false;applyL3()});await pg.waitForTimeout(200);s=await st(pg);ck(s.col==='rgb(13, 27, 46)','automatico, cielo di giorno: scuro ('+s.col+')');
await pg.evaluate(()=>{v3.night=true;applyL3()});await pg.waitForTimeout(200);s=await st(pg);ck(s.col==='rgb(255, 255, 255)','automatico, di notte: chiaro');
await pg.evaluate(()=>{v3.night=false;document.getElementById('skbtn').click()});await pg.waitForTimeout(200);s=await st(pg);ck(s.col==='rgb(255, 255, 255)','automatico, cielo spento: chiaro');
/* con la posizione del sito il giorno/notte segue il sole */
await pg.evaluate(()=>{S.site.lat='45.07';S.site.lon='7.68';if(!v3.sky)document.getElementById('skbtn').click();v3.tb=true;v3.date='2026-12-17';v3.hr=12;applyL3()});await pg.waitForTimeout(200);s=await st(pg);ck(s.col==='rgb(13, 27, 46)','sito con posizione, mezzogiorno: scuro');
await pg.evaluate(()=>{v3.hr=23;applyL3()});await pg.waitForTimeout(200);s=await st(pg);ck(s.col==='rgb(255, 255, 255)','sito con posizione, 23:00: chiaro');
/* spegnendo l'orologio il pulsante sparisce; si ricorda */
await pg.waitForTimeout(2200);const mem=await pg.evaluate(()=>[...Object.keys(localStorage)].filter(k=>/home3drone\.vw[le]@/.test(k)).map(k=>localStorage.getItem(k)));ck(mem.some(m=>/"cs":4/.test(m)),'si ricorda sul dispositivo ('+mem.join('|')+')');
await pg.click('#cksw');await pg.click('#cksw');s=await st(pg);ck(s.disp==='none','orologio spento: il pulsante Stile sparisce');
ck(!pg.errs.length,'nessun errore JS '+pg.errs.join('|'));await pg.close();
for(const [q,exp] of [['?orologio=ora&orologiostile=neon',1],['?orologio=ora&orologiostile=ambra',2],['?orologio=ora&orologiostile=scuro',3],['?orologio=ora&orologiostile=automatico',4]]){const p2=await open(q);const x=await st(p2);ck(x.cs===exp&&x.btn==='Stile: '+['classico','neon','ambra','scuro','automatico'][exp],q+' → stile '+exp);await p2.close()}
pg=await open('?edit=1&orologio=ora');await pg.click('#cssw .csd1');await pg.evaluate(()=>{vdefSet();vdefSet()});await pg.waitForTimeout(300);const sv=await pg.evaluate(()=>S.vista&&S.vista.cs);ck(sv===1,'Edit: «Imposta come aspetto della pianta» salva lo stile (S.vista.cs='+sv+')');await pg.close();
await b.close();console.log(ko?'KO':'TUTTO OK');process.exit(ko)})();
