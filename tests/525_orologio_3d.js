// v.1.1.952: orologio sul cielo della vista 3D (spento / ora / ora e data), ricordato sul dispositivo, aspetto della pianta, parametro indirizzo
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const H=process.env.CASAMIA_HTML||'/mnt/user-data/outputs/index.html';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});let ko=0;const ck=(c,m)=>{console.log((c?'OK   ':'KO   ')+m);if(!c)ko=1};
const S0={v:1,walls:[{id:'a',x1:0,y1:0,x2:800,y2:0,t:30},{id:'b',x1:800,y1:0,x2:800,y2:600,t:30},{id:'c',x1:800,y1:600,x2:0,y2:600,t:30},{id:'d',x1:0,y1:600,x2:0,y2:0,t:30}],openings:[],rooms:[],devs:[]};
async function open(q,pre){const pg=await b.newPage({viewport:{width:1100,height:800}});pg.errs=[];pg.on('pageerror',e=>pg.errs.push(e.message));await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
 await pg.addInitScript(([s,pre])=>{if(!localStorage.getItem('pianta-v1'))localStorage.setItem('pianta-v1',JSON.stringify(s));if(pre)for(const k in pre)localStorage.setItem(k,pre[k])},[S0,pre||null]);
 await pg.goto('file://'+H+(q||''));await pg.waitForTimeout(1200);await pg.addScriptTag({path:'/mnt/user-data/outputs/three.min.js'});await pg.click('#b3 button[data-m="3d"]');await pg.waitForTimeout(1500);return pg}
const st=pg=>pg.evaluate(()=>{const e=document.getElementById('ck3');return e?{disp:getComputedStyle(e).display,h:e.children[0].textContent,d:e.children[1].textContent,dd:getComputedStyle(e.children[1]).display,fs:parseFloat(getComputedStyle(e.children[0]).fontSize),btn:document.getElementById('cksw').textContent,ck:v3.ck}:null});
const hhmm=()=>{const n=new Date();return String(n.getHours()).padStart(2,'0')+':'+String(n.getMinutes()).padStart(2,'0')};
let pg=await open('');
let s=await st(pg);ck(s&&s.disp==='none'&&s.ck===0&&s.btn==='Orologio: spento','di partenza è spento ('+s.btn+')');
await pg.evaluate(()=>{const v=document.getElementById('vg');v.click()});await pg.waitForTimeout(200);
await pg.click('#cksw');await pg.waitForTimeout(200);s=await st(pg);const t0=hhmm();
ck(s.disp==='flex'&&/^\d\d:\d\d$/.test(s.h)&&(s.h===t0||s.h===hhmm())&&s.dd==='none'&&s.btn==='Orologio: ora','un tocco: solo l\'ora vera ('+s.h+')');
await pg.click('#cksw');await pg.waitForTimeout(200);s=await st(pg);
const dt=new Date().toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'});
ck(s.dd!=='none'&&s.d.toLowerCase()===dt.toLowerCase()&&s.btn==='Orologio: ora e data','due tocchi: ora e data ('+s.d+')');
/* fascia libera sopra l'edificio: la scritta non copre la casa se c'è spazio, si adatta alla fascia, minimo piccolo se la casa riempie lo schermo */
const meas=()=>pg.evaluate(()=>{const e=document.getElementById('ck3'),r=e.getBoundingClientRect(),cv=v3.rd.domElement,cr=cv.getBoundingClientRect(),H=cv.clientHeight,P=ckPts();let minY=H;for(let i=0;i<P.length;i+=3){const q=new THREE.Vector3(P[i],P[i+1],P[i+2]).project(v3.cam);const y=(1-q.y)/2*H;if(y<minY)minY=y}return{fs:parseFloat(getComputedStyle(e.children[0]).fontSize),bottom:r.bottom-cr.top,top:r.top-cr.top,minY,H}});
await pg.evaluate(()=>{v3.t.set(400,150,300);v3.d=2600;v3.th=.5;v3.ph=.25;draw3()});await pg.waitForTimeout(300);const A=await meas();
ck(A.fs>=40&&A.bottom<=A.minY+1,'casa lontana, molto spazio: scritta grande ('+Math.round(A.fs)+' px) e sopra la casa (fondo '+Math.round(A.bottom)+' ≤ casa '+Math.round(A.minY)+')');
await pg.evaluate(()=>{v3.d=1100;v3.ph=.75;draw3()});await pg.waitForTimeout(300);const B=await meas();
ck(B.fs<A.fs&&B.fs>=20&&B.bottom<=B.minY+1,'casa più vicina: scritta più piccola ('+Math.round(B.fs)+' px), ancora sopra la casa');
await pg.evaluate(()=>{v3.d=500;v3.ph=.9;draw3()});await pg.waitForTimeout(300);const C=await meas();
ck(C.fs===20&&C.top<80,'casa che riempie lo schermo: piccola in alto ('+Math.round(C.fs)+' px, y='+Math.round(C.top)+')');
await pg.evaluate(()=>{v3.d=2600;v3.ph=.25;draw3()});await pg.waitForTimeout(300);const D2=await meas();ck(Math.abs(D2.fs-A.fs)<1,'tornando alla vista di prima torna la stessa dimensione');
/* non copre i comandi e non intercetta i tocchi */
ck(await pg.evaluate(()=>getComputedStyle(document.getElementById('ck3')).pointerEvents==='none'),'non intercetta i tocchi');
/* ora simulata con la barra del sole */
await pg.evaluate(()=>{v3.tb=true;v3.date='2026-07-04';v3.hr=18.25;applyL3()});await pg.waitForTimeout(200);s=await st(pg);
ck(s.h==='18:15'&&/sabato 4 luglio/i.test(s.d),'barra del sole: mostra l\'ora simulata ('+s.h+', '+s.d+')');
await pg.evaluate(()=>{v3.hr=24;applyL3()});s=await st(pg);ck(s.h==='00:00','24 diventa 00:00 ('+s.h+')');
await pg.evaluate(()=>{v3.tb=false;applyL3()});s=await st(pg);ck(s.h===hhmm()||s.h===t0,'senza barra del sole torna l\'ora vera');
/* terzo tocco = spento */
await pg.click('#cksw');await pg.waitForTimeout(200);s=await st(pg);ck(s.disp==='none'&&s.ck===0,'terzo tocco: spento');
/* si ricorda sul dispositivo */
await pg.click('#cksw');await pg.waitForTimeout(2200);const mem=await pg.evaluate(()=>[...Object.keys(localStorage)].filter(k=>/home3drone\.vw[le]@/.test(k)).map(k=>localStorage.getItem(k)));
ck(mem.some(m=>/"ck":1/.test(m)),'si ricorda sul dispositivo ('+mem.join('|')+')');
ck(!pg.errs.length,'nessun errore JS '+pg.errs.join('|'));await pg.close();
/* parametro indirizzo */
for(const [q,exp] of [['?orologio=ora',1],['?orologio=data',2],['?orologio=spento',0]]){const p2=await open(q);const x=await st(p2);ck(x&&x.ck===exp&&(exp?x.disp==='flex':x.disp==='none'),q+' → livello '+exp);await p2.close()}
/* aspetto della pianta: in Edit si imposta e vale per tutti (S.vista) */
pg=await open('?edit=1');if(!await pg.isVisible('#cksw')){await pg.evaluate(()=>document.getElementById('vg').click());await pg.waitForTimeout(300)}await pg.click('#cksw');await pg.waitForTimeout(200);await pg.evaluate(()=>{vdefSet();vdefSet()});await pg.waitForTimeout(300);
const sv=await pg.evaluate(()=>S.vista&&S.vista.ck);ck(sv===1,'Edit: «Imposta come aspetto della pianta» salva l\'orologio (S.vista.ck='+sv+')');await pg.close();
await b.close();console.log(ko?'KO':'TUTTO OK');process.exit(ko)})();
