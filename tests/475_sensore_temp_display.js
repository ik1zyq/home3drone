// v.1.1.891: display del sensore di temperatura in 3D Live: valore da vicino, alternanza temperatura/umidita, niente da lontano
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const ctx=await b.newContext({viewport:{width:1100,height:800}});const pg=await ctx.newPage();let ko=0;const ck=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
const S0={v:1,walls:[{id:'a',x1:0,y1:0,x2:800,y2:0,t:20},{id:'b',x1:800,y1:0,x2:800,y2:600,t:20},{id:'c',x1:800,y1:600,x2:0,y2:600,t:20},{id:'d',x1:0,y1:600,x2:0,y2:0,t:20}],openings:[],rooms:[],devs:[{id:'t1',type:'temp',x:400,y:300,h:120,eid:'sensor.t',hue:'sensor.u'},{id:'t2',type:'temp',x:200,y:300,h:120,eid:'sensor.t'}]};
await pg.addInitScript(s=>{if(!sessionStorage.getItem('i')){sessionStorage.setItem('i','1');localStorage.setItem('pianta-v1',JSON.stringify(s))}},S0);
await pg.goto('file:///mnt/user-data/outputs/index.html');await pg.waitForTimeout(900);
await pg.evaluate(()=>{const mk=(s,a)=>({state:s,attributes:a||{},last_changed:'t',last_updated:'t'});window.HST={'sensor.t':mk('21.46',{device_class:'temperature',unit_of_measurement:'°C'}),'sensor.u':mk('48.2',{device_class:'humidity',unit_of_measurement:'%'})};window.haConn=()=>({states:window.HST});if(!liveMode)toggleLive();haSg=null;on3||(window.__go3=1)});
await pg.evaluate(()=>{const bt=[...document.querySelectorAll('button')].find(x=>/^3D$/.test(x.textContent.trim()));if(bt&&!on3)bt.click()});await pg.waitForTimeout(1200);
ck(await pg.evaluate(()=>on3),'3D attivo');
const st=()=>pg.evaluate(()=>{tmpVis();return(v3.tmp||[]).map(e=>({id:e.g.id,vis:e.m.visible,key:e.key}))});
// lontano
await pg.evaluate(()=>{v3.d=600;draw3()});let r=await st();ck(r.length===2&&r.every(e=>!e.vis),'lontano: display spento ('+JSON.stringify(r)+')');
// vicino al sensore t1
await pg.evaluate(()=>{const e=v3.tmp.find(x=>x.g.id==='t1'),p=new THREE.Vector3();e.m.getWorldPosition(p);v3.t.copy(p);v3.d=60;v3.th=0;v3.ph=.05;draw3()});
const seen=new Set();for(let i=0;i<8;i++){await pg.evaluate(()=>{tmpVis()});const r=await st();seen.add(r.find(e=>e.id==='t1').key);await pg.waitForTimeout(700)}
r=await st();ck(r.find(e=>e.id==='t1').vis,'vicino: display acceso');
ck(seen.has('21,5°|null')&&seen.has('48%|null'),'alterna temperatura e umidita ('+[...seen]+')');
// senza umidita
const t2=await pg.evaluate(()=>{const e=v3.tmp.find(x=>x.g.id==='t2'),p=new THREE.Vector3();e.m.getWorldPosition(p);v3.t.copy(p);v3.d=60;draw3();const o=[];return new Promise(res=>{let n=0;const iv=setInterval(()=>{tmpVis();o.push(e.key);if(++n>7){clearInterval(iv);res(o)}},700)})});
ck(new Set(t2).size===1&&t2[0]==='21,5°|null','senza umidita resta la sola temperatura ('+[...new Set(t2)]+')');
// edit: niente display
await pg.evaluate(()=>{toggleLive()});await pg.waitForTimeout(800);
/* v.1.1.1072: il displayino si vede anche in Edit (stessa regola: solo da vicino) */await pg.evaluate(()=>{v3.d=600;draw3();tmpVis()});ck(await pg.evaluate(()=>{const l=v3.tmp||[];return l.length===2&&l.every(e=>!e.m.visible)}),'Edit: display presente, spento da lontano');
// pannello 2D
await pg.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/^2D$/.test(x.textContent.trim()));if(b)b.click()});await pg.waitForTimeout(300);
ck(errs.length===0,'nessun errore '+errs);await b.close();process.exit(ko)})();
