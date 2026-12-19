// v.1.1.950: in Live i segnali (?, batteria, non disponibile) si aprono col doppio tocco; trascinare partendo da un segnale sposta la vista; in Edit resta il tocco singolo (2D e 3D)
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const pg=await b.newPage({viewport:{width:1100,height:800}});let ko=0;const ck=(c,m)=>{console.log((c?'OK   ':'KO   ')+m);if(!c)ko=1};const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
const S0={v:1,walls:[{id:'a',x1:0,y1:0,x2:800,y2:0,t:20},{id:'b',x1:800,y1:0,x2:800,y2:600,t:20},{id:'c',x1:800,y1:600,x2:0,y2:600,t:20},{id:'d',x1:0,y1:600,x2:0,y2:0,t:20}],openings:[],rooms:[],devs:[{id:'d0',type:'luce',x:400,y:300,h:230,eid:'light.m0'}]};
await pg.addInitScript(s=>{localStorage.setItem('pianta-v1',JSON.stringify(s))},S0);
await pg.goto('file:///mnt/user-data/outputs/index.html');await pg.waitForTimeout(1200);await pg.addScriptTag({path:'/mnt/user-data/outputs/three.min.js'});
await pg.evaluate(()=>{window.haConn=()=>({states:{'light.m0':{state:'unavailable',attributes:{}}},callWS:async()=>[],callService:async()=>{}});render()});await pg.waitForTimeout(400);
const pop=()=>pg.evaluate(()=>{return !!document.getElementById('qpop')});
const mk2=async()=>pg.evaluate(()=>{const e=document.querySelector('#svg .qbd');const r=e.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2}});
const reset=()=>pg.evaluate(()=>{qClose&&qClose()});
ck(await pg.evaluate(()=>liveMode),'si parte in Live');
/* 2D Live */
let p=await mk2();ck(await pg.evaluate(()=>!!document.querySelector('#svg .qbd')),'in 2D il segnale c\'è');
await pg.mouse.click(p.x,p.y);await pg.waitForTimeout(500);ck(!(await pop()),'Live 2D: tocco singolo non apre il segnale');
await pg.waitForTimeout(500);
const v0=await pg.evaluate(()=>({x:view.x,y:view.y}));await pg.mouse.move(p.x,p.y);await pg.mouse.down();await pg.mouse.move(p.x+60,p.y+40,{steps:6});await pg.mouse.up();await pg.waitForTimeout(500);
const v1=await pg.evaluate(()=>({x:view.x,y:view.y}));ck(!(await pop()),'Live 2D: trascinare partendo dal segnale non lo apre');ck(Math.hypot(v1.x-v0.x,v1.y-v0.y)>10,'Live 2D: la vista si è spostata ('+Math.round(v1.x-v0.x)+','+Math.round(v1.y-v0.y)+')');
await pg.waitForTimeout(600);p=await mk2();await pg.mouse.click(p.x,p.y);await pg.waitForTimeout(90);await pg.mouse.click(p.x,p.y);await pg.waitForTimeout(500);
ck(await pop(),'Live 2D: doppio tocco apre il segnale');
await reset();await pg.waitForTimeout(700);
/* due tocchi lontani nel tempo non contano come doppio */
p=await mk2();await pg.mouse.click(p.x,p.y);await pg.waitForTimeout(700);await pg.mouse.click(p.x,p.y);await pg.waitForTimeout(400);ck(!(await pop()),'Live 2D: due tocchi distanziati (700 ms) non sono un doppio tocco');
/* Edit 2D */
await pg.evaluate(()=>{if(liveMode)toggleLive()});await pg.waitForTimeout(500);await reset();p=await mk2();await pg.mouse.click(p.x,p.y);await pg.waitForTimeout(500);ck(await pop(),'Edit 2D: il tocco singolo apre ancora il segnale');await reset();
/* 3D Live */
await pg.evaluate(()=>{if(!liveMode)toggleLive()});await pg.waitForTimeout(400);
await pg.click('#b3 button[data-m="3d"]');await pg.waitForTimeout(1500);
await pg.evaluate(()=>{v3.t.set(400,150,300);v3.d=1500;v3.th=.6;v3.ph=.9;draw3()});await pg.waitForTimeout(400);
const q3=()=>pg.evaluate(()=>{const m=v3.qms.find(m=>m.sp.visible);if(!m)return null;const p=m.sp.getWorldPosition(new THREE.Vector3()).project(v3.cam),r=v3.rd.domElement.getBoundingClientRect();return{x:r.left+(p.x+1)/2*r.width,y:r.top+(1-p.y)/2*r.height}});
let t3=await q3();ck(!!t3,'in 3D il segnale c\'è');
await reset();await pg.mouse.click(t3.x,t3.y);await pg.waitForTimeout(500);ck(!(await pop()),'Live 3D: tocco singolo non apre il segnale');
await pg.waitForTimeout(500);const th0=await pg.evaluate(()=>v3.th);await pg.mouse.move(t3.x,t3.y);await pg.mouse.down();await pg.mouse.move(t3.x+80,t3.y,{steps:8});await pg.mouse.up();await pg.waitForTimeout(400);
const th1=await pg.evaluate(()=>v3.th);ck(!(await pop()),'Live 3D: trascinare partendo dal segnale non lo apre');ck(Math.abs(th1-th0)>.05,'Live 3D: la vista ruota ('+th0.toFixed(2)+' → '+th1.toFixed(2)+')');
await pg.waitForTimeout(600);t3=await q3();await pg.mouse.click(t3.x,t3.y);await pg.waitForTimeout(90);await pg.mouse.click(t3.x,t3.y);await pg.waitForTimeout(500);
ck(await pop(),'Live 3D: doppio tocco apre il segnale');
/* 3D Edit */
await reset();await pg.evaluate(()=>{toggleLive()});await pg.waitForTimeout(800);t3=await q3();
if(t3){await pg.mouse.click(t3.x,t3.y);await pg.waitForTimeout(500);ck(await pop(),'Edit 3D: il tocco singolo apre ancora il segnale')}else ck(false,'Edit 3D: segnale non trovato');
ck(!errs.length,'nessun errore JS '+errs.join('|'));console.log(ko?'KO':'TUTTO OK');await b.close();process.exit(ko)})();
