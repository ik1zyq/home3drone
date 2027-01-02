// v.1.1.1049: Live 3D da telefono: durante il tocco lungo il sistema manda anche l'evento «contextmenu»: non deve annullare il tocco lungo (luci, sensori, termostati, telecamere)
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const H=process.env.H||'file:///mnt/user-data/outputs/index.html';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ctx=await b.newContext({viewport:{width:412,height:915},deviceScaleFactor:2,hasTouch:true,isMobile:true});const pg=await ctx.newPage();let ko=0;const T=(c,m)=>{console.log((c?'OK   ':'KO   ')+m);if(!c)ko=1};const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
const S0={v:1,walls:[{id:'a',x1:0,y1:0,x2:800,y2:0,t:20},{id:'b',x1:800,y1:0,x2:800,y2:600,t:20},{id:'c',x1:800,y1:600,x2:0,y2:600,t:20},{id:'d',x1:0,y1:600,x2:0,y2:0,t:20}],openings:[],rooms:[],devs:[{id:'d1',type:'temp',x:400,y:300,h:90,eid:'sensor.temp'},{id:'l1',type:'luce',x:200,y:300,h:150,eid:'light.sala'}]};
await pg.addInitScript(s=>{localStorage.setItem('pianta-v1',JSON.stringify(s))},S0);
await pg.goto(H);await pg.waitForTimeout(1200);await pg.addScriptTag({path:'/mnt/user-data/outputs/three.min.js'});
await pg.evaluate(()=>{const now=Date.now()/1000;window.haConn=()=>({states:{'sensor.temp':{state:'18.3',attributes:{unit_of_measurement:'°C'}},'light.sala':{state:'on',attributes:{supported_color_modes:['brightness']}}},callWS:async m=>{const o={};(m.entity_ids||[]).forEach(e=>o[e]=[{s:'18',lu:now-5000}]);return o},callService:async()=>{}});render()});await pg.waitForTimeout(400);
await pg.click('#b3 button[data-m="3d"]');await pg.waitForTimeout(1800);
const scr=id=>pg.evaluate(id=>{let r=null;v3.grp.traverse(o=>{const u=o.userData;if(u&&u.dev&&u.dev.id===id&&u.pts&&!r){const q=o.localToWorld(u.pts[0].clone()).project(v3.cam),R=v3.rd.domElement.getBoundingClientRect();r={x:R.left+(q.x+1)/2*R.width,y:R.top+(1-q.y)/2*R.height}}});return r},id);
const view=(x,y,z,d)=>pg.evaluate(a=>{v3.t.set(a[0],a[1],a[2]);v3.d=a[3];v3.th=.5;v3.ph=1.0;draw3()},[x,y,z,d]).then(()=>pg.waitForTimeout(400));
/* dito: tocco fermo di 800 ms; il sistema manda «contextmenu» dopo ctxAt ms (come Chrome/WebView su Android) */
const hold=async(p,ctxAt,ms=800)=>{const c=await ctx.newCDPSession(pg);await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:p.x,y:p.y,id:1}]});
 if(ctxAt!==null){await pg.waitForTimeout(ctxAt);await pg.evaluate(a=>{const el=document.querySelector('#v3 canvas')||document.getElementById('v3');el.dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true,buttons:0,clientX:a.x,clientY:a.y}))},p);await pg.waitForTimeout(Math.max(0,ms-ctxAt))}else await pg.waitForTimeout(ms);
 await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await pg.waitForTimeout(500);const o=await pg.evaluate(()=>{const e=document.getElementById('lpn');return e?e.innerText.replace(/\n/g,' | '):null});if(o)await pg.evaluate(()=>lightClose());await pg.waitForTimeout(250);return o};
await view(400,90,300,110);let p=await scr('d1');
let r=await hold(p,null);T(!!r&&/Ultime 24 ore/.test(r),'senza menu di sistema: si apre lo storico');
r=await hold(p,430);T(!!r&&/Ultime 24 ore/.test(r),'menu di sistema a 430 ms (prima del conteggio): si apre lo storico');
r=await hold(p,480);T(!!r&&/Ultime 24 ore/.test(r),'menu di sistema a 480 ms: si apre lo storico');
r=await hold(p,650);T(!!r&&/Ultime 24 ore/.test(r),'menu di sistema a 650 ms (dopo il conteggio): si apre lo storico, una sola volta');
await view(200,150,300,160);p=await scr('l1');
r=await hold(p,430);T(!!r&&!/Ultime 24 ore/.test(r)&&/Spegni|Intensità/.test(r),'luce con menu di sistema a 430 ms: si apre il pannello della luce');
/* un tocco breve con menu non deve aprire niente; un trascinamento nemmeno */
await view(400,90,300,110);p=await scr('d1');r=await hold(p,null,200);T(!r,'tocco breve: niente');
const th0=await pg.evaluate(()=>v3.th);{const c=await ctx.newCDPSession(pg);await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:p.x,y:p.y,id:1}]});for(let i=1;i<=8;i++){await pg.waitForTimeout(40);await c.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:p.x+i*12,y:p.y,id:1}]})}await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await pg.waitForTimeout(400)}
T(Math.abs(await pg.evaluate(()=>v3.th)-th0)>.05&&!await pg.$('#lpn'),'trascinamento col dito: la vista ruota e non si apre niente');
T(!errs.length,'nessun errore JS '+errs.join('|'));await b.close();process.exit(ko)})();
