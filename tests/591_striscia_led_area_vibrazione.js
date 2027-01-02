// v.1.1.1054: Live 3D: striscia LED lunga = sensibile lungo tutta la sua lunghezza (doppio tocco e tocco lungo); vibrazione sul doppio tocco; niente suggerimento al primo tocco
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const H=process.env.H||'file:///mnt/user-data/outputs/index.html';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const pg=await (await b.newContext({viewport:{width:412,height:915},deviceScaleFactor:2})).newPage();let ko=0;const T=(c,m)=>{console.log((c?'OK   ':'KO   ')+m);if(!c)ko=1};const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
const S0={v:1,walls:[{id:'a',x1:0,y1:0,x2:800,y2:0,t:20},{id:'b',x1:800,y1:0,x2:800,y2:600,t:20},{id:'c',x1:800,y1:600,x2:0,y2:600,t:20},{id:'d',x1:0,y1:600,x2:0,y2:0,t:20}],openings:[],rooms:[],devs:[{id:'e1',type:'led',x:400,y:300,h:150,len:250,rot:20,eid:'light.led'},{id:'s1',type:'temp',x:400,y:300,h:100,eid:'sensor.temp'}]};
await pg.addInitScript(s=>{localStorage.setItem('pianta-v1',JSON.stringify(s));window.VB=0;navigator.vibrate=()=>{window.VB++;return true}},S0);
await pg.goto(H);await pg.waitForTimeout(1200);await pg.addScriptTag({path:'/mnt/user-data/outputs/three.min.js'});
await pg.evaluate(()=>{window.SV=[];window.TS=[];const t0=window.toast;window.toast=function(m){TS.push(m);return t0&&t0.apply(this,arguments)};window.haConn=()=>({states:{'light.led':{state:'off',attributes:{friendly_name:'Led',supported_color_modes:['brightness']}},'sensor.temp':{state:'18',attributes:{unit_of_measurement:'°C'}}},callWS:async()=>({}),callService:async(d,s,x)=>{SV.push(d+'.'+s)}});S.devs.find(d=>d.id==='s1').x=3000;S.devs.find(d=>d.id==='s1').y=3000;render()});
await pg.click('#b3 button[data-m="3d"]');await pg.waitForTimeout(1800);
await pg.evaluate(()=>{v3.t.set(400,150,300);v3.d=650;v3.th=.5;v3.ph=1.0;draw3()});await pg.waitForTimeout(500);
/* punti dello schermo lungo la striscia, a diverse frazioni (-1..1 della semi-lunghezza) */
const at=f=>pg.evaluate(f=>{let r=null;v3.grp.traverse(o=>{const u=o.userData;if(u&&u.dev&&u.dev.id==='e1'&&u.pts&&!r){const l2=u.dev.len/2,w=o.localToWorld(u.pts[0].clone().add(new THREE.Vector3(l2*f,0,0))),q=w.project(v3.cam),R=v3.rd.domElement.getBoundingClientRect();r={x:R.left+(q.x+1)/2*R.width,y:R.top+(1-q.y)/2*R.height}}});return r},f);
const dbl=async(x,y)=>{await pg.mouse.click(x,y);await pg.waitForTimeout(120);await pg.mouse.click(x,y);await pg.waitForTimeout(600)};
const hold=async(x,y)=>{await pg.mouse.move(x,y);await pg.mouse.down();await pg.waitForTimeout(800);await pg.mouse.up();await pg.waitForTimeout(500)};
const closeP=()=>pg.evaluate(()=>{if(window.lightClose)lightClose()}).then(()=>pg.waitForTimeout(250));
const p0=await at(0),p1=await at(.8),p2=await at(-.5);console.log('centro',JSON.stringify(p0),'estremi',JSON.stringify(p1),JSON.stringify(p2));
T(Math.hypot(p1.x-p2.x,p1.y-p2.y)>120,'la striscia sullo schermo è lunga ('+Math.round(Math.hypot(p1.x-p2.x,p1.y-p2.y))+' px)');
for(const [nm,p] of [['centro',p0],['vicino a un estremo',p1],['vicino all\'altro estremo',p2]]){
 await pg.evaluate(()=>{SV.length=0;VB=0});await dbl(p.x,p.y);T((await pg.evaluate(()=>SV)).includes('light.toggle'),'doppio tocco '+nm+': comanda la luce');T((await pg.evaluate(()=>VB))>=1,'doppio tocco '+nm+': vibra');
 await hold(p.x,p.y);T(!!await pg.$('#lpn'),'tocco lungo '+nm+': pannello della luce');await closeP()}
/* lontano dalla striscia */
await pg.evaluate(()=>{SV.length=0});await dbl(p1.x,p1.y+90);T(!(await pg.evaluate(()=>SV.length)),'doppio tocco 90 px sotto la striscia: niente');
await hold(p2.x+10,p2.y-90);T(!await pg.$('#lpn'),'tocco lungo 90 px sopra la striscia: niente');
/* nessun suggerimento */
T(!(await pg.evaluate(()=>TS)).some(m=>/Doppio tocco/.test(m)),'nessun suggerimento al primo tocco ('+await pg.evaluate(()=>TS.join('|'))+')');
/* trascinare dalla striscia ruota la vista */
const th0=await pg.evaluate(()=>v3.th);await pg.mouse.move(p1.x,p1.y);await pg.mouse.down();await pg.mouse.move(p1.x+90,p1.y,{steps:8});await pg.mouse.up();await pg.waitForTimeout(400);
T(Math.abs(await pg.evaluate(()=>v3.th)-th0)>.05&&!await pg.$('#lpn'),'trascinando dalla striscia la vista ruota');
T(!errs.length,'nessun errore JS '+errs.join('|'));await b.close();process.exit(ko)})();
