// v.1.1.1072 - displayino di termostato e termometro: temperatura misurata + impostata, in Edit e in Live, solo da vicino
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const ctx=await b.newContext({viewport:{width:1100,height:800}});const pg=await ctx.newPage();let ko=0;const t=(c,m)=>{console.log((c?'OK ':'FAIL ')+m);if(!c)ko++};const errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
 const S0={v:1,walls:[{id:'a',x1:0,y1:0,x2:800,y2:0,t:20},{id:'b',x1:800,y1:0,x2:800,y2:600,t:20},{id:'c',x1:800,y1:600,x2:0,y2:600,t:20},{id:'d',x1:0,y1:600,x2:0,y2:0,t:20}],openings:[],rooms:[{id:'r1',name:'Salotto',nf:1,pts:[{x:20,y:20},{x:780,y:20},{x:780,y:580},{x:20,y:580}]}],devs:[{id:'t1',type:'term',x:300,y:11,eid:'climate.salotto',h:140},{id:'s1',type:'temp',x:500,y:11,eid:'sensor.temp_salotto',h:140},{id:'t2',type:'term',x:700,y:11,eid:'climate.spento',h:140}]};
 await pg.addInitScript(s=>{if(!sessionStorage.getItem('i')){sessionStorage.setItem('i','1');localStorage.clear();localStorage.setItem('pianta-v1',JSON.stringify(s))}},S0);
 const url='file:///mnt/user-data/outputs/'+(process.env.H||'index.html');
 await pg.goto(url);await pg.waitForTimeout(1000);
 await pg.addScriptTag({path:'/mnt/user-data/outputs/three.min.js'});
 await pg.evaluate(()=>{window.haConn=()=>({states:{'climate.salotto':{state:'heat',attributes:{current_temperature:20.5,temperature:22}},'climate.spento':{state:'off',attributes:{current_temperature:18.2,temperature:20}},'sensor.temp_salotto':{state:'19.4',attributes:{device_class:'temperature',unit_of_measurement:'°C'}}},base:''});if(liveMode)toggleLive()});
 await pg.click('#b3 button[data-m="3d"]');await pg.waitForTimeout(1500);
 const info=async()=>pg.evaluate(()=>{const l=v3.tmp||[];return l.map(e=>({id:e.g.id,th:!!e.th,vis:e.m.visible,key:e.key}))});
 let i=await info();t(i.length===3,'Edit 3D: tre displayini creati (termostati e termometro) '+JSON.stringify(i.map(x=>x.id)));
 t(i.every(x=>!x.vis),'da lontano: nessun testo visibile');
 // camera vicina al termostato t1
 await pg.evaluate(()=>{v3.t.set(300,140,11);v3.d=45;draw3();tmpVis();draw3()});await pg.waitForTimeout(500);
 i=await info();const a=i.find(x=>x.id==='t1');
 t(a&&a.vis&&a.key==='20,5°|imp. 22°','Edit: termostato vicino mostra «20,5°» e «imp. 22°» ('+(a&&a.key)+')');
 await pg.screenshot({path:'/tmp/fz/term_edit.png'});
 await pg.evaluate(()=>{v3.t.set(700,140,11);v3.d=45;draw3();tmpVis();draw3()});await pg.waitForTimeout(500);
 i=await info();const c=i.find(x=>x.id==='t2');t(c&&c.vis&&c.key==='18,2°|off','termostato spento: «18,2°» e «off» ('+(c&&c.key)+')');
 await pg.evaluate(()=>{v3.t.set(500,140,11);v3.d=45;draw3();tmpVis();draw3()});await pg.waitForTimeout(500);
 i=await info();const d=i.find(x=>x.id==='s1');t(d&&d.vis&&/^19,4°\|null$/.test(d.key),'Edit: termometro vicino mostra «19,4°» ('+(d&&d.key)+')');
 await pg.screenshot({path:'/tmp/fz/temp_edit.png'});
 // Live
 await pg.evaluate(()=>{toggleLive()});await pg.waitForTimeout(1500);
 await pg.evaluate(()=>{v3.t.set(300,140,11);v3.d=45;draw3();tmpVis();draw3()});await pg.waitForTimeout(500);
 i=await info();const e=i.find(x=>x.id==='t1');t(e&&e.vis&&e.key==='20,5°|imp. 22°','Live: termostato vicino mostra misurata e impostata ('+(e&&e.key)+')');
 // cambio valore impostato
 await pg.evaluate(()=>{const o=haConn;window.haConn=()=>{const r=o();r.states['climate.salotto'].attributes.temperature=23.5;return r};tmpVis();draw3()});await pg.waitForTimeout(300);
 i=await info();t(i.find(x=>x.id==='t1').key==='20,5°|imp. 23,5°','cambio della temperatura impostata: il display si aggiorna');
 t(!errs.length,'nessun errore JS '+errs.join('|'));console.log(ko?'KO '+ko:'TUTTO OK');await b.close();process.exit(ko)})();
