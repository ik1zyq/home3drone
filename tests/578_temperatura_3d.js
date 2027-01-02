// v.1.1.1037 - temperatura esterna in 3D: pulsante nel menu, a destra dell'ora o da sola, fonte stazione meteo poi entita weather, parametro temperature=1
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
let ko=0;const t=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
const open=async(q)=>{const pg=await b.newPage({viewport:{width:1000,height:700}});pg.errs=[];pg.on('pageerror',e=>pg.errs.push(e.message));
 await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
 await pg.addInitScript(()=>{localStorage.clear()});await pg.goto('file://'+(process.env.H||'/mnt/user-data/outputs/index.html')+(q||'?edit'));await pg.waitForTimeout(900);return pg};
const pg=await open();
const a=await pg.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));
 S.walls.length=0;S.walls.push({id:'w1',x1:0,y1:0,x2:400,y2:0,t:20},{id:'w2',x1:400,y1:0,x2:400,y2:300,t:20},{id:'w3',x1:400,y1:300,x2:0,y2:300,t:20},{id:'w4',x1:0,y1:300,x2:0,y2:0,t:20});
 toggle3D();await w(1500);const e=document.getElementById('ck3'),bt=document.getElementById('tpsw'),o={};
 o.btn=bt?bt.textContent:null;o.on3=!!on3;o.boxOff=e.style.display;
 bt.click();await w(200);o.btn2=bt.textContent;o.box=e.style.display;o.txt=e.children[0].children[1].textContent;o.timeHidden=e.children[0].children[0].style.display;o.stile=document.getElementById('cssw').style.display;o.vn=vistaNow().tp;
 document.getElementById('cksw').click();await w(200);const R=e.children[0],tm=R.children[0].getBoundingClientRect(),tp=R.children[1].getBoundingClientRect();
 o.timeShown=R.children[0].style.display;o.destra=tp.left>tm.left;o.piccola=parseFloat(getComputedStyle(R.children[1]).fontSize)<parseFloat(getComputedStyle(R.children[0]).fontSize)*0.6;o.hhmm=/^\d\d:\d\d$/.test(R.children[0].textContent);
 return o});
t(a.on3,'3D aperto');t(a.btn==='Temperatura: spenta','pulsante «Temperatura: spenta» nel menu '+a.btn);t(a.boxOff==='none','spenta e orologio spento: niente da vedere');
t(a.btn2==='Temperatura: accesa'&&a.box==='flex','acceso: appare');t(a.txt==='--°','in Edit segnaposto --° '+a.txt);t(a.timeHidden==='none','orologio spento: solo la temperatura');t(a.stile==='flex','stili visibili anche con solo la temperatura');t(a.vn===true,'vistaNow salva tp');
t(a.timeShown===''&&a.hhmm,'con orologio acceso: ora visibile '+a.hhmm);t(a.destra,'temperatura a destra dell\'ora');t(a.piccola,'temperatura piu piccola dell\'ora');
// Live: fonti
const f=await pg.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),o={};
 const mk=(st)=>{window.haConn=()=>({states:st,callService:()=>Promise.resolve()})};
 liveMode=true;DEMO.on=false;const R=()=>document.getElementById('ck3').children[0].children[1];
 // 1) solo weather
 S.site=S.site||{};S.site.wxe='weather.casa';mk({'weather.casa':{state:'sunny',attributes:{temperature:8.4,temperature_unit:'°C'}}});ckUpdate();o.w=R().textContent+'|'+r1(8.4);
 // 2) stazione meteo + weather: vince la stazione
 S.devs.length=0;S.devs.push({id:'m1',type:'meteo',x:50,y:50,eid:'sensor.t'});mk({'weather.casa':{state:'sunny',attributes:{temperature:8.4}},'sensor.t':{state:'12.3',attributes:{unit_of_measurement:'°C',device_class:'temperature'}}});ckUpdate();o.s=R().textContent+'|'+r1(12.3);
 // 3) Fahrenheit
 mk({'sensor.t':{state:'50',attributes:{unit_of_measurement:'°F',device_class:'temperature'}}});ckUpdate();o.f=R().textContent;
 // 4) stazione non disponibile -> weather
 mk({'weather.casa':{state:'sunny',attributes:{temperature:8.4}},'sensor.t':{state:'unavailable',attributes:{}}});ckUpdate();o.u=R().textContent;
 // 5) nessuna fonte: niente, e con orologio spento la casella sparisce
 S.site.wxe='';mk({});v3.ck=0;ckUpdate();o.n=R().textContent+'|'+document.getElementById('ck3').style.display;
 return o});
t(f.w.split('|')[0]===f.w.split('|')[1]+'°'&&/^8/.test(f.w),'solo weather: '+f.w);
t(f.s.split('|')[0]===f.s.split('|')[1]+'°'&&/^12/.test(f.s),'stazione meteo prima di weather: '+f.s);
t(/^10(\.0)?°$/.test(f.f),'Fahrenheit convertito (50°F = 10°) '+f.f);
t(/^8/.test(f.u),'stazione non disponibile: ripiega su weather '+f.u);
t(f.n==='|none','nessuna fonte in Live: niente '+f.n);
t(pg.errs.length===0,'nessun errore JS '+pg.errs.join('|'));await pg.close();
// parametro indirizzo
const p2=await open('?edit&temperature=1');
const u=await p2.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));S.walls.length=0;S.walls.push({id:'w1',x1:0,y1:0,x2:400,y2:0,t:20},{id:'w2',x1:400,y1:0,x2:400,y2:300,t:20});toggle3D();await w(1600);return{tp:!!v3.tp,bt:document.getElementById('tpsw').textContent}});
t(u.tp&&u.bt==='Temperatura: accesa','temperature=1 nell\'indirizzo accende la temperatura '+JSON.stringify(u));
t(p2.errs.length===0,'nessun errore JS (indirizzo) '+p2.errs.join('|'));await b.close();process.exit(ko)})();
