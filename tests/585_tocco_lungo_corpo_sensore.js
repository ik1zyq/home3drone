// v.1.1.1048: tocco lungo in Live 3D su tutto il corpo del sensore (non solo sul punto al centro); non cambia il trascinamento, ne Edit, ne gli oggetti grandi, ne i dispositivi nascosti
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const H=process.env.H||'file:///mnt/user-data/outputs/index.html';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const pg=await (await b.newContext({viewport:{width:412,height:915},deviceScaleFactor:2})).newPage();let ko=0;const T=(c,m)=>{console.log((c?'OK   ':'KO   ')+m);if(!c)ko=1};const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
const S0={v:1,walls:[{id:'a',x1:0,y1:0,x2:800,y2:0,t:20},{id:'b',x1:800,y1:0,x2:800,y2:600,t:20},{id:'c',x1:800,y1:600,x2:0,y2:600,t:20},{id:'d',x1:0,y1:600,x2:0,y2:0,t:20}],openings:[],rooms:[],devs:[{id:'d1',type:'temp',x:400,y:300,h:90,eid:'sensor.temp'},{id:'l1',type:'luce',x:200,y:300,h:150,eid:'light.sala'}]};
await pg.addInitScript(s=>{localStorage.setItem('pianta-v1',JSON.stringify(s))},S0);
await pg.goto(H);await pg.waitForTimeout(1200);await pg.addScriptTag({path:'/mnt/user-data/outputs/three.min.js'});
await pg.evaluate(()=>{const now=Date.now()/1000;window.haConn=()=>({states:{'sensor.temp':{state:'18.3',attributes:{unit_of_measurement:'°C'}},'light.sala':{state:'on',attributes:{supported_color_modes:['brightness']}}},callWS:async m=>{const o={};(m.entity_ids||[]).forEach(e=>o[e]=[{s:'18',lu:now-5000}]);return o},callService:async()=>{}});render()});await pg.waitForTimeout(400);
await pg.click('#b3 button[data-m="3d"]');await pg.waitForTimeout(1800);
const cam=()=>pg.evaluate(()=>{v3.t.set(400,90,300);v3.d=70;v3.th=.5;v3.ph=1.0;draw3()}).then(()=>pg.waitForTimeout(400));
await cam();
/* il punto sensibile viene spostato 45 cm sopra il sensore: come se non coincidesse con la scatola */
await pg.evaluate(()=>{v3.grp.traverse(o=>{const u=o.userData;if(u&&u.dev&&u.dev.id==='d1'&&u.pts)u.pts[0].y+=45})});
const body=()=>pg.evaluate(()=>{let r=null;v3.grp.traverse(o=>{const u=o.userData;if(u&&u.dev&&u.dev.id==='d1'&&u.pts&&!r){const bx=new THREE.Box3().setFromObject(o),R=v3.rd.domElement.getBoundingClientRect(),c=bx.getCenter(new THREE.Vector3()),sz=bx.getSize(new THREE.Vector3());const pr=v=>{const q=v.clone().project(v3.cam);return{x:R.left+(q.x+1)/2*R.width,y:R.top+(1-q.y)/2*R.height}};r={c:pr(c),sz:[sz.x,sz.y,sz.z],pt:pr(o.localToWorld(u.pts[0].clone()))}}});return r});
const hold=async(x,y,ms=800)=>{await pg.mouse.move(x,y);await pg.mouse.down();await pg.waitForTimeout(ms);await pg.mouse.up();await pg.waitForTimeout(500);const o=await pg.evaluate(()=>{const e=document.getElementById('lpn');return e?e.innerText.replace(/\n/g,' | '):null});if(o)await pg.evaluate(()=>lightClose());await pg.waitForTimeout(250);return o};
let bd=await body();console.log('corpo (cm)',bd.sz.map(v=>Math.round(v)).join('x'),'centro',Math.round(bd.c.x),Math.round(bd.c.y),'punto sensibile spostato',Math.round(bd.pt.x),Math.round(bd.pt.y));
T(Math.max(...bd.sz)<=60,'il sensore è un oggetto piccolo (≤60 cm)');
/* A: tocco lungo al centro del corpo, con il punto sensibile fuori dal corpo */
let r=await hold(bd.c.x,bd.c.y);T(!!r&&/Ultime 24 ore/.test(r),'tocco lungo sul corpo del sensore (punto sensibile spostato): si apre lo storico');
/* B: lontano dal corpo e dal punto: niente */
r=await hold(60,820);T(!r,'tocco lungo lontano dal sensore: niente');
/* C: trascinare partendo dal corpo ruota la vista e non apre niente */
const th0=await pg.evaluate(()=>v3.th);await pg.mouse.move(bd.c.x,bd.c.y);await pg.mouse.down();await pg.mouse.move(bd.c.x+90,bd.c.y,{steps:8});await pg.waitForTimeout(700);await pg.mouse.up();await pg.waitForTimeout(400);
const th1=await pg.evaluate(()=>v3.th);T(Math.abs(th1-th0)>.05,'trascinando dal corpo la vista ruota ('+th0.toFixed(2)+' → '+th1.toFixed(2)+')');T(!await pg.$('#lpn'),'trascinando dal corpo non si apre nessuna finestra');
await cam();bd=await body();
/* D: tocco breve sul corpo: niente */
await pg.mouse.click(bd.c.x,bd.c.y);await pg.waitForTimeout(500);T(!await pg.$('#lpn'),'tocco breve sul corpo: niente');
/* E: oggetto grande (>60 cm): il corpo non vale; sotto i 60 cm vale ancora */
const sc=k=>pg.evaluate(k=>{let G=null;v3.grp.traverse(o=>{const u=o.userData;if(u&&u.dev&&u.dev.id==='d1'&&u.pts){o.scale.set(k,k,k);G=o}});const bx=new THREE.Box3().setFromObject(G),c=bx.getCenter(new THREE.Vector3()),sz=bx.getSize(new THREE.Vector3());v3.t.copy(c);v3.d=Math.max(70,Math.max(sz.x,sz.y,sz.z)*2.4);draw3()},k).then(()=>pg.waitForTimeout(400));
await sc(7);let big=await body();console.log('corpo ingrandito x7:',big.sz.map(v=>Math.round(v)).join('x'));T(Math.max(...big.sz)<=60,'x7: ancora sotto i 60 cm');r=await hold(big.c.x,big.c.y);T(!!r&&/Ultime 24 ore/.test(r),'oggetto di circa 40-50 cm: il corpo è sensibile');
await sc(13);big=await body();console.log('corpo ingrandito x13:',big.sz.map(v=>Math.round(v)).join('x'));T(Math.max(...big.sz)>60,'x13: sopra i 60 cm');r=await hold(big.c.x,big.c.y);T(!r,'oggetto grande (>60 cm): il corpo non è sensibile al tocco lungo');
await sc(1);
/* F: dispositivo nascosto: niente */
await pg.evaluate(()=>{v3.grp.traverse(o=>{const u=o.userData;if(u&&u.dev&&u.dev.id==='d1'&&u.pts)o.visible=false});});bd=await body();r=await hold(bd.c.x,bd.c.y);T(!r,'dispositivo nascosto (piano o gruppo non visibile): niente');
await pg.evaluate(()=>{v3.grp.traverse(o=>{const u=o.userData;if(u&&u.dev&&u.dev.id==='d1'&&u.pts)o.visible=true});draw3()});await pg.waitForTimeout(300);
/* G: luce: il suo tocco lungo resta il pannello della luce */
await pg.evaluate(()=>{v3.t.set(200,150,300);v3.d=160;draw3()});await pg.waitForTimeout(400);
const lp=await pg.evaluate(()=>{let r=null;v3.grp.traverse(o=>{const u=o.userData;if(u&&u.dev&&u.dev.id==='l1'&&u.pts&&!r){const q=o.localToWorld(u.pts[0].clone()).project(v3.cam),R=v3.rd.domElement.getBoundingClientRect();r={x:R.left+(q.x+1)/2*R.width,y:R.top+(1-q.y)/2*R.height}}});return r});
r=await hold(lp.x,lp.y);T(!!r&&!/Ultime 24 ore/.test(r),'luce: resta il pannello della luce ('+(r||'').slice(0,40)+')');
/* H: Edit: niente */
await cam();await pg.evaluate(()=>{toggleLive()});await pg.waitForTimeout(900);await cam();bd=await body();
r=await hold(bd.c.x,bd.c.y);T(!r,'Edit: il tocco lungo non apre lo storico');
T(!errs.length,'nessun errore JS '+errs.join('|'));await b.close();process.exit(ko)})();
