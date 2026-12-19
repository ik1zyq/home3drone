// v.1.1.954: in «Struttura + Zigbee» e «Solo Zigbee» segnalazioni (3D e 2D) e tocco sulle telecamere solo per i dispositivi Zigbee
// v.1.1.885: «Solo Zigbee» senza effetti dei sensori (onde/pulsazione, aree, coni camera) in 2D e 3D
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const ctx=await b.newContext({viewport:{width:1100,height:800}});const pg=await ctx.newPage();let ko=0;const ck=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
const S0={v:1,walls:[{id:'a',x1:0,y1:0,x2:800,y2:0,t:20},{id:'b',x1:800,y1:0,x2:800,y2:600,t:20},{id:'c',x1:800,y1:600,x2:0,y2:600,t:20},{id:'d',x1:0,y1:600,x2:0,y2:0,t:20}],openings:[],rooms:[],devs:[{id:'h1',type:'hub',x:400,y:300,h:100,zb:'coo'},{id:'p1',type:'presa',x:150,y:450,h:30,eid:'switch.a'},{id:'s1',type:'sensore',x:650,y:150,h:100,eid:'binary_sensor.mov'},{id:'cm',type:'cam',x:500,y:200,h:200,eid:'camera.x'},{id:'pb',type:'presa',x:150,y:150,h:30,eid:'switch.b'}]};
await pg.addInitScript(s=>{if(!sessionStorage.getItem('i')){sessionStorage.setItem('i','1');localStorage.setItem('pianta-v1',JSON.stringify(s));localStorage.setItem('home3drone.zbmap','1');localStorage.removeItem('home3drone.zbfx');localStorage.removeItem('home3drone.zbfxv')}},S0);
await pg.goto('file:///mnt/user-data/outputs/index.html');await pg.waitForTimeout(900);
await pg.evaluate(async()=>{const raw=[{ieee:'coo',name:'Coordinator',device_type:'Coordinator',available:true,entities:[],neighbors:[{ieee:'pa',lqi:'150',relationship:'Sibling'}]},{ieee:'pa',name:'Presa A',device_type:'Router',available:true,entities:[{entity_id:'switch.a'}],neighbors:[{ieee:'coo',lqi:'150',relationship:'Sibling'},{ieee:'mov',lqi:'120',relationship:'Child'}]},{ieee:'mov',name:'Movimento',device_type:'EndDevice',available:true,power_source:'Battery',entities:[{entity_id:'binary_sensor.mov'},{entity_id:'sensor.temp'}],neighbors:[]}];
 const mk=(s,t)=>({state:s,attributes:{},last_changed:t,last_updated:t});window.HST={'switch.a':mk('unavailable','t0'),'camera.x':mk('unavailable','t0'),'switch.b':mk('unavailable','t0'),'binary_sensor.mov':mk('off','t0'),'sensor.temp':mk('20.1','t0')};
 window.haConn=()=>({states:window.HST,callWS:async()=>raw});if(liveMode)toggleLive();ZB.t=0;ZB.m=null;zbFetch();await new Promise(r=>setTimeout(r,500));view.s=.9;view.x=-20;view.y=-20;render()});

await pg.addScriptTag({path:'/mnt/user-data/outputs/three.min.js'});
await pg.click('#b3 button[data-m="3d"]');await pg.waitForTimeout(1500);


const T=(c,m)=>{console.log((c?'OK   ':'KO   ')+m);if(!c)ko=1};
await pg.evaluate(()=>{window._co=[];window.camOpen=d=>{window._co.push(d.id)};window.camOK=()=>true});
const q3=m=>pg.evaluate(m=>{zbSoloSet(m);fill3();draw3();let n=0;v3.grp.traverse(o=>{const u=o.userData;if(u&&u.qm&&o.visible!==false&&o.isSprite)n++});return n},m);
const a=await q3(0),b1=await q3(1),c=await q3(2);T(a===3&&b1===1&&c===1,'3D: segnalazioni normale '+a+', Struttura+Zigbee '+b1+', Solo Zigbee '+c+' (solo quella del nodo Zigbee)');
await pg.click('#b3 button[data-m="2d"]');await pg.waitForTimeout(500);
const q2=m=>pg.evaluate(m=>{zbSoloSet(m);render();return[...document.querySelectorAll('.qbd')].map(x=>x.dataset.q).sort().join()},m);
const a2=await q2(0),b2=await q2(1),c2=await q2(2);T(a2==='cm,p1,pb'&&b2==='p1'&&c2==='p1','2D: segnalazioni normale ('+a2+'), Struttura+Zigbee ('+b2+'), Solo Zigbee ('+c2+')');
await pg.evaluate(()=>{if(!liveMode)toggleLive()});await pg.waitForTimeout(600);
for(const m of[0,1,2]){await pg.evaluate(m=>{zbSoloSet(m);render();window._co=[]},m);const p=await pg.evaluate(()=>{const r=svg.getBoundingClientRect();const g=S.devs.find(d=>d.id==='cm');return{x:r.left+(g.x-view.x)*view.s,y:r.top+(g.y-view.y)*view.s}});await pg.mouse.move(p.x,p.y);await pg.mouse.down();await pg.waitForTimeout(900);await pg.mouse.up();await pg.waitForTimeout(200);const o=await pg.evaluate(()=>window._co.length);T(m===0?o===1:o===0,'Live 2D, tenuta sulla telecamera non Zigbee, modo '+m+(m===0?': si apre':': non si apre')+' ('+o+')')}
T(errs.length===0,'nessun errore '+errs);await b.close();process.exit(ko)})();
