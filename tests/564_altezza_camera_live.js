// v.1.1.1018 - casella «Altezza» della camera anche in Live (opzione «Altezza camera in Live», di partenza accesa), senza sovrapporsi ad altri elementi
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const pg=await b.newPage({viewport:{width:1100,height:700}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{localStorage.clear()});await pg.goto('file://'+(process.env.H||'/mnt/user-data/outputs/index.html'));await pg.waitForTimeout(900);let ko=0;const t=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
const r=await pg.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));window.haConn=()=>({states:{},callService(){},callWS(){return Promise.resolve([])}});
 S.walls=[{id:'w',x1:0,y1:0,x2:600,y2:0,t:20,h:270},{id:'w2',x1:600,y1:0,x2:600,y2:400,t:20,h:270}];S.devs=[];
 const st=()=>{const e=document.getElementById('hq');return e?e.style.display:'nessuna'};const cyc=async()=>{draw3();await w(900);draw3();await w(700)};
 if(liveMode)toggleLive();toggle3D();await w(2500);await cyc();o.edit=st();
 toggleLive();await w(1200);await cyc();o.live=st();o.btn=!!document.getElementById('hqsw')&&document.getElementById('hqsw').classList.contains('on');
 document.getElementById('hqsw').click();await cyc();o.liveOff=st();document.getElementById('hqsw').click();await cyc();o.liveOn=st();
 const vg=document.getElementById('vg').getBoundingClientRect();const d=document.createElement('div');d.id='tstov';d.style.cssText='position:fixed;left:'+(vg.left-10)+'px;top:'+(vg.bottom+8)+'px;width:80px;height:30px;background:red;z-index:90';document.body.append(d);
 await cyc();o.ovl=st();d.remove();await cyc();o.libero=st();
 toggleLive();await w(800);await cyc();o.edit2=st();return o});
t(r.edit==='','Edit 3D: la casella c\'è come prima ('+r.edit+')');t(r.live==='','Live 3D: la casella compare ('+r.live+')');t(r.btn,'opzione presente e accesa di partenza');
t(r.liveOff==='none','opzione spenta: in Live si nasconde');t(r.liveOn==='','riaccesa: torna');t(r.ovl==='none','se un altro elemento sta nello stesso punto si nasconde ('+r.ovl+')');t(r.libero==='','tolto l\'ostacolo, torna');t(r.edit2==='','Edit: sempre visibile, anche con l\'opzione');
t(!errs.length,'nessun errore JS '+errs.join('|'));console.log(JSON.stringify(r));console.log(ko?'KO':'TUTTO OK');await b.close()})();
