// v.1.1.1053: Live 3D: il doppio tocco vale su tutto il corpo del dispositivo (luce, speaker); tocco lungo anche sullo speaker (2D e 3D)
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const H=process.env.H||'file:///mnt/user-data/outputs/index.html';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const pg=await (await b.newContext({viewport:{width:412,height:915},deviceScaleFactor:2})).newPage();let ko=0;const T=(c,m)=>{console.log((c?'OK   ':'KO   ')+m);if(!c)ko=1};const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
const S0={v:1,walls:[{id:'a',x1:0,y1:0,x2:800,y2:0,t:20},{id:'b',x1:800,y1:0,x2:800,y2:600,t:20},{id:'c',x1:800,y1:600,x2:0,y2:600,t:20},{id:'d',x1:0,y1:600,x2:0,y2:0,t:20}],openings:[],rooms:[],devs:[{id:'l1',type:'luce',x:400,y:300,h:150,eid:'light.sala'},{id:'k1',type:'spk',x:400,y:300,h:100,eid:'media_player.cucina'},{id:'s1',type:'temp',x:400,y:300,h:100,eid:'sensor.temp'}]};
await pg.addInitScript(s=>{localStorage.setItem('pianta-v1',JSON.stringify(s))},S0);
await pg.goto(H);await pg.waitForTimeout(1200);await pg.addScriptTag({path:'/mnt/user-data/outputs/three.min.js'});
await pg.evaluate(()=>{window.SV=[];window.haConn=()=>({states:{'light.sala':{state:'off',attributes:{friendly_name:'Sala',supported_color_modes:['brightness']}},'media_player.cucina':{state:'idle',attributes:{friendly_name:'Cucina'}},'sensor.temp':{state:'18',attributes:{unit_of_measurement:'°C'}}},callWS:async()=>({}),callService:async(d,s,x)=>{SV.push(d+'.'+s)}});render()});
const only=id=>pg.evaluate(id=>{S.devs.forEach(d=>{d.x=d.id===id?400:3000;d.y=d.id===id?300:3000});render()},id).then(()=>pg.waitForTimeout(500));
const panel=()=>pg.evaluate(()=>{const e=document.getElementById('spkq')||document.getElementById('lpn');return e?e.innerText.replace(/\n/g,' ').slice(0,40):null});
const closeAll=()=>pg.evaluate(()=>{const e=document.getElementById('spkq');if(e)e.remove();if(window.lightClose)lightClose()}).then(()=>pg.waitForTimeout(250));
/* 2D: tocco lungo sullo speaker */
await only('k1');const p2=await pg.evaluate(()=>{const g=S.devs.find(d=>d.id==='k1'),r=svg.getBoundingClientRect();return{x:r.left+(g.x-view.x)*view.s,y:r.top+(g.y-view.y)*view.s}});
const p2b=await pg.evaluate(()=>{const g=S.devs.find(d=>d.id==='k1'),r=svg.getBoundingClientRect();return{x:r.left+(g.x-view.x)*view.s,y:r.top+(g.y-view.y)*view.s}});
await pg.mouse.move(p2b.x,p2b.y);await pg.mouse.down();await pg.waitForTimeout(800);await pg.mouse.up();await pg.waitForTimeout(500);
T(!!await panel(),'2D: tocco lungo sullo speaker apre il suo pannello ('+await panel()+')');await closeAll();
/* 3D */
await pg.click('#b3 button[data-m="3d"]');await pg.waitForTimeout(1800);
const cam=y=>pg.evaluate(y=>{v3.t.set(400,y,300);v3.d=70;v3.th=.5;v3.ph=1.0;draw3()},y).then(()=>pg.waitForTimeout(400));
const body=id=>pg.evaluate(id=>{let r=null;v3.grp.traverse(o=>{const u=o.userData;if(u&&u.dev&&u.dev.id===id&&u.pts&&!r){const bx=new THREE.Box3().setFromObject(o),R=v3.rd.domElement.getBoundingClientRect(),c=bx.getCenter(new THREE.Vector3()),q=c.clone().project(v3.cam);r={x:R.left+(q.x+1)/2*R.width,y:R.top+(1-q.y)/2*R.height}}});return r},id);
const shift=id=>pg.evaluate(id=>{v3.grp.traverse(o=>{const u=o.userData;if(u&&u.dev&&u.dev.id===id&&u.pts)u.pts[0].y+=45})},id);
const dbl=async(x,y)=>{await pg.mouse.click(x,y);await pg.waitForTimeout(120);await pg.mouse.click(x,y);await pg.waitForTimeout(600)};
const hold=async(x,y)=>{await pg.mouse.move(x,y);await pg.mouse.down();await pg.waitForTimeout(800);await pg.mouse.up();await pg.waitForTimeout(500)};
/* luce: doppio tocco sul corpo, punto sensibile spostato */
await only('l1');await cam(150);await shift('l1');let bd=await body('l1');
await pg.evaluate(()=>{SV.length=0});await dbl(bd.x,bd.y);T((await pg.evaluate(()=>SV)).some(x=>/light\./.test(x)),'3D luce: doppio tocco sul corpo (punto spostato) comanda la luce ('+await pg.evaluate(()=>SV.join(','))+')');
await pg.evaluate(()=>{SV.length=0});await dbl(60,820);T(!(await pg.evaluate(()=>SV.length)),'3D luce: doppio tocco lontano: niente');
/* speaker: doppio tocco sul corpo e tocco lungo sul corpo */
await only('k1');await cam(100);await shift('k1');bd=await body('k1');
await dbl(bd.x,bd.y);T(!!await panel(),'3D speaker: doppio tocco sul corpo apre il pannello');await closeAll();
await hold(bd.x,bd.y);T(!!await panel(),'3D speaker: tocco lungo sul corpo apre il pannello');await closeAll();
await hold(60,820);T(!await panel(),'3D speaker: tocco lungo lontano: niente');
/* sensore: il doppio tocco sul corpo non comanda niente, il lungo apre lo storico */
await only('s1');await cam(100);await shift('s1');bd=await body('s1');
await pg.evaluate(()=>{SV.length=0});await dbl(bd.x,bd.y);T(!await panel()&&!(await pg.evaluate(()=>SV.length)),'3D sensore: doppio tocco: niente');
await hold(bd.x,bd.y);T(/Ultime 24 ore/.test(await panel()||''),'3D sensore: tocco lungo apre lo storico');await closeAll();
/* trascinare dal corpo ruota la vista */
const th0=await pg.evaluate(()=>v3.th);await pg.mouse.move(bd.x,bd.y);await pg.mouse.down();await pg.mouse.move(bd.x+90,bd.y,{steps:8});await pg.mouse.up();await pg.waitForTimeout(400);
T(Math.abs(await pg.evaluate(()=>v3.th)-th0)>.05&&!await panel(),'trascinando dal corpo la vista ruota e non si apre niente');
T(!errs.length,'nessun errore JS '+errs.join('|'));await b.close();process.exit(ko)})();
