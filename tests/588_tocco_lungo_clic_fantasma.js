// v.1.1.1051: tocco lungo col dito (termostato, termosifone con entita climate, storico): il clic al rilascio non deve premere «−», «+» o «✕» del pannello appena comparso
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const H=process.env.H||'file:///mnt/user-data/outputs/index.html';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ctx=await b.newContext({viewport:{width:412,height:915},deviceScaleFactor:2,hasTouch:true,isMobile:true});const pg=await ctx.newPage();let ko=0;const T=(c,m)=>{console.log((c?'OK   ':'KO   ')+m);if(!c)ko=1};const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
const S0={v:1,walls:[{id:'a',x1:0,y1:0,x2:800,y2:0,t:20},{id:'b',x1:800,y1:0,x2:800,y2:600,t:20},{id:'c',x1:800,y1:600,x2:0,y2:600,t:20},{id:'d',x1:0,y1:600,x2:0,y2:0,t:20}],openings:[],rooms:[],devs:[{id:'t1',type:'term',x:400,y:300,h:150,eid:'climate.sala'},{id:'r1',type:'arr',ak:'termo',av:'p',x:400,y:300,h:60,eid:'climate.sala',hid:1},{id:'s1',type:'temp',x:400,y:300,h:90,eid:'sensor.temp'}]};
await pg.addInitScript(s=>{localStorage.setItem('pianta-v1',JSON.stringify(s))},S0);
await pg.goto(H);await pg.waitForTimeout(1200);await pg.addScriptTag({path:'/mnt/user-data/outputs/three.min.js'});
await pg.evaluate(()=>{const now=Date.now()/1000;window.HSX={'climate.sala':{state:'heat',attributes:{friendly_name:'Sala',current_temperature:19,temperature:21,min_temp:7,max_temp:30,target_temp_step:.5,supported_features:1,hvac_modes:['off','heat']}},'sensor.temp':{state:'18.3',attributes:{unit_of_measurement:'°C'}}};window.SV=[];window.haConn=()=>({states:window.HSX,callWS:async m=>{const o={};(m.entity_ids||[]).forEach(e=>o[e]=[{s:'18',lu:now-5000}]);return o},callService:async(d,s,x)=>{SV.push(s+' '+JSON.stringify(x))}});render()});await pg.waitForTimeout(300);
const c=await ctx.newCDPSession(pg);const tapAt=async(p,h=60)=>{await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:p.x,y:p.y,id:1}]});await pg.waitForTimeout(h);await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})};
const only=id=>pg.evaluate(id=>{S.devs.forEach(d=>d.hid=d.id===id?0:1);render()},id).then(()=>pg.waitForTimeout(200));
const rect=re=>pg.evaluate(s=>{const b=[...document.querySelectorAll('#lpn button')].find(x=>new RegExp(s).test(x.textContent.trim()));if(!b)return null;const r=b.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2}},re.source);
const open0=async(id)=>{/* apre il pannello col mouse per leggere dove sono i pulsanti, poi lo chiude */await pg.evaluate(id=>{const g=S.devs.find(d=>d.id===id);if(g.type==='temp')hsOpen(g);else thOpen(g)},id);await pg.waitForTimeout(500)};
const closeP=()=>pg.evaluate(()=>{if(window.lightClose)lightClose()}).then(()=>pg.waitForTimeout(250));
/* mette il dispositivo sotto il punto dello schermo (x,y) e fa un tocco lungo di 900 ms */
const holdOn=async(id,pt,ms=900)=>{const q=await pg.evaluate(a=>{const g=S.devs.find(d=>d.id===a.id),r=svg.getBoundingClientRect();S.devs.forEach(d=>{if(d!==g){d.x=3000;d.y=3000}});g.x=view.x+(a.x-r.left)/view.s;g.y=view.y+(a.y-r.top)/view.s;render();return 1},{id,x:pt.x,y:pt.y});await pg.waitForTimeout(250);await pg.evaluate(()=>{SV.length=0});await tapAt(pt,ms);await pg.waitForTimeout(1500)};
const panel=()=>pg.evaluate(()=>{const e=document.getElementById('lpn');return e?e.innerText.replace(/\n/g,' ').slice(0,70):null});
for(const id of ['t1','r1']){await only(id);const nm=id==='t1'?'termostato':'termosifone (arredo con entità climate)';
 await open0(id);const mi=await rect(/^−$|^-$/),pl=await rect(/^\+$/),xb=await rect(/^✕$/);await closeP();
 T(!!mi&&!!pl&&!!xb,nm+': trovati i pulsanti − + ✕');
 for(const [lab,pt] of [['«−»',mi],['«+»',pl],['«✕»',xb]]){await holdOn(id,pt);const pn=await panel();T(!!pn,nm+': dito su '+lab+' al tocco lungo: il pannello resta aperto ('+(pn||'chiuso')+')');T((await pg.evaluate(()=>SV.length))===0,nm+': dito su '+lab+': nessun comando a HA ('+await pg.evaluate(()=>SV.join(','))+')');await closeP()}
 /* un tocco volontario su + dopo il rilascio funziona ancora */
 await holdOn(id,{x:206,y:485});await pg.waitForTimeout(600);const pl2=await rect(/^\+$/);await tapAt(pl2);await pg.waitForTimeout(1500);T((await pg.evaluate(()=>SV.length))===1&&/21\.5/.test(await pg.evaluate(()=>SV[0])),nm+': un tocco volontario su «+» dopo il tocco lungo imposta 21,5 ('+await pg.evaluate(()=>SV.join(','))+')');await closeP()}
/* storico: dito su ✕ */
await only('s1');await open0('s1');const xh=await rect(/^✕$/);await closeP();await holdOn('s1',xh);T(!!await panel(),'storico: dito su «✕» al tocco lungo: la finestra resta aperta');await closeP();
/* 3D: termostato, dito su + */
await only('t1');await pg.evaluate(()=>{S.devs.forEach(d=>{d.x=d.id==='t1'?400:3000;d.y=d.id==='t1'?300:3000});render()});await pg.click('#b3 button[data-m="3d"]');await pg.waitForTimeout(1800);await pg.evaluate(()=>{v3.t.set(400,150,300);v3.d=300;v3.th=.5;v3.ph=1.0;draw3()});await pg.waitForTimeout(500);
await open0('t1');const pl3=await rect(/^\+$/),mi3=await rect(/^−$|^-$/);await closeP();
const p3=await pg.evaluate(()=>{let r=null;v3.grp.traverse(o=>{const u=o.userData;if(u&&u.dev&&u.dev.id==='t1'&&u.pts&&!r){const q=o.localToWorld(u.pts[0].clone()).project(v3.cam),R=v3.rd.domElement.getBoundingClientRect();r={x:R.left+(q.x+1)/2*R.width,y:R.top+(1-q.y)/2*R.height}}});return r});
/* in 3D: stesso tocco lungo con la camera in 4 posizioni, cosi il punto del dispositivo cade su punti diversi dello schermo (compresi i pulsanti del pannello) */
const pj=()=>pg.evaluate(()=>{let r=null;v3.grp.traverse(o=>{const u=o.userData;if(u&&u.dev&&u.dev.id==='t1'&&u.pts&&!r){const q=o.localToWorld(u.pts[0].clone()).project(v3.cam),R=v3.rd.domElement.getBoundingClientRect();r={x:R.left+(q.x+1)/2*R.width,y:R.top+(1-q.y)/2*R.height}}});return r});
for(const [tx,ty,tz] of [[400,150,300],[360,150,300],[440,150,300],[400,150,260]]){await pg.evaluate(a=>{v3.t.set(a[0],a[1],a[2]);v3.d=300;draw3()},[tx,ty,tz]);await pg.waitForTimeout(400);const pp=await pj();
 if(!pp||pp.x<5||pp.y<5||pp.x>405||pp.y>905){T(false,'3D: punto fuori schermo '+JSON.stringify(pp));continue}
 await pg.evaluate(()=>{SV.length=0});await tapAt(pp,900);await pg.waitForTimeout(1500);T(!!await panel(),'3D termostato: tocco lungo a '+Math.round(pp.x)+','+Math.round(pp.y)+': pannello aperto');T((await pg.evaluate(()=>SV.length))===0,'3D: nessun comando a HA ('+await pg.evaluate(()=>SV.join(','))+')');await closeP()}
T(!errs.length,'nessun errore JS '+errs.join('|'));await b.close();process.exit(ko)})();
