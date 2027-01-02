// v.1.1.1052: Live 3D: il tocco lungo su termostato e termosifone (entita climate) vale su tutto il corpo, non solo sul punto al centro
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const H=process.env.H||'file:///mnt/user-data/outputs/index.html';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const pg=await (await b.newContext({viewport:{width:412,height:915},deviceScaleFactor:2})).newPage();let ko=0;const T=(c,m)=>{console.log((c?'OK   ':'KO   ')+m);if(!c)ko=1};const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
const S0={v:1,walls:[{id:'a',x1:0,y1:0,x2:800,y2:0,t:20},{id:'b',x1:800,y1:0,x2:800,y2:600,t:20},{id:'c',x1:800,y1:600,x2:0,y2:600,t:20},{id:'d',x1:0,y1:600,x2:0,y2:0,t:20}],openings:[],rooms:[],devs:[{id:'t1',type:'term',x:400,y:300,h:150,eid:'climate.sala'},{id:'r1',type:'arr',ak:'termo',av:'p',x:400,y:300,h:40,eid:'climate.sala',hid:1}]};
await pg.addInitScript(s=>{localStorage.setItem('pianta-v1',JSON.stringify(s))},S0);
await pg.goto(H);await pg.waitForTimeout(1200);await pg.addScriptTag({path:'/mnt/user-data/outputs/three.min.js'});
await pg.evaluate(()=>{window.haConn=()=>({states:{'climate.sala':{state:'heat',attributes:{friendly_name:'Sala',current_temperature:19,temperature:21,min_temp:7,max_temp:30,target_temp_step:.5,supported_features:1,hvac_modes:['off','heat']}}},callWS:async()=>({}),callService:async()=>{}});render()});
await pg.click('#b3 button[data-m="3d"]');await pg.waitForTimeout(1800);
const only=id=>pg.evaluate(id=>{S.devs.forEach(d=>{d.x=d.id===id?400:3000;d.y=d.id===id?300:3000});render()},id).then(()=>pg.waitForTimeout(600));
const cam=id=>pg.evaluate(id=>{v3.t.set(400,id==='t1'?150:60,300);v3.d=id==='t1'?45:110;v3.th=.5;v3.ph=1.0;draw3()},id).then(()=>pg.waitForTimeout(400));
const body=id=>pg.evaluate(id=>{let r=null;v3.grp.traverse(o=>{const u=o.userData;if(u&&u.dev&&u.dev.id===id&&u.pts&&!r){const bx=new THREE.Box3().setFromObject(o),R=v3.rd.domElement.getBoundingClientRect(),c=bx.getCenter(new THREE.Vector3()),sz=bx.getSize(new THREE.Vector3());const q=c.clone().project(v3.cam);r={c:{x:R.left+(q.x+1)/2*R.width,y:R.top+(1-q.y)/2*R.height},sz:[sz.x,sz.y,sz.z]}}});return r},id);
const hold=async(x,y,ms=800)=>{await pg.mouse.move(x,y);await pg.mouse.down();await pg.waitForTimeout(ms);await pg.mouse.up();await pg.waitForTimeout(500);const o=await pg.evaluate(()=>{const e=document.getElementById('lpn');return e?e.innerText.replace(/\n/g,' '):null});if(o)await pg.evaluate(()=>lightClose()).then(()=>pg.waitForTimeout(300));return o};
for(const id of ['t1','r1']){await only(id);await cam(id);
 await pg.evaluate(id=>{v3.grp.traverse(o=>{const u=o.userData;if(u&&u.dev&&u.dev.id===id&&u.pts)u.pts[0].y+=45})},id);
 const bd=await body(id);console.log(id,'corpo (cm)',bd.sz.map(v=>Math.round(v)).join('x'));
 let r=await hold(bd.c.x,bd.c.y);T(!!r&&/Sala/.test(r),id+': tocco lungo sul corpo (punto sensibile spostato di 45 cm): si apre la regolazione ('+(r||'niente').slice(0,30)+')');
 r=await hold(60,820);T(!r,id+': lontano dal dispositivo: niente');
 await pg.mouse.click(bd.c.x,bd.c.y);await pg.waitForTimeout(500);T(!await pg.$('#lpn'),id+': tocco breve: niente')}
T(!errs.length,'nessun errore JS '+errs.join('|'));await b.close();process.exit(ko)})();
