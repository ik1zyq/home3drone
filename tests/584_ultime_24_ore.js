// v.1.1.1047: «Ultime 24 ore»: tocco lungo in Live su un dispositivo con entita senza pannello proprio = finestra con lo storico di HA
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:1100,height:800}})).newPage();let ko=0;const T=(c,m)=>{console.log((c?'OK   ':'KO   ')+m);if(!c)ko=1};const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
const S0={v:1,walls:[{id:'a',x1:0,y1:0,x2:900,y2:0,t:20},{id:'b',x1:900,y1:0,x2:900,y2:600,t:20},{id:'c',x1:900,y1:600,x2:0,y2:600,t:20},{id:'d',x1:0,y1:600,x2:0,y2:0,t:20}],openings:[],rooms:[],devs:[
{id:'d1',type:'temp',x:100,y:100,h:150,eid:'sensor.temp',hue:'sensor.umid'},
{id:'d2',type:'pir',x:250,y:100,h:150,eid:'binary_sensor.mov'},
{id:'d3',type:'luce',x:400,y:100,h:150,eid:'light.sala'},
{id:'d4',type:'term',x:550,y:100,h:150,eid:'climate.sala'},
{id:'d5',type:'rip',x:700,y:100,h:150},
{id:'d6',type:'presa',x:100,y:300,h:150,eid:'switch.vuota'},
{id:'d7',type:'porta',x:250,y:300,h:150,eid:'binary_sensor.errore'},
{id:'d8',type:'presa',x:400,y:300,h:150,eid:'switch.assente'}]};
await pg.addInitScript(s=>{localStorage.setItem('pianta-v1',JSON.stringify(s))},S0);
await pg.goto('file:///mnt/user-data/outputs/index.html?edit');await pg.waitForTimeout(900);
await pg.evaluate(()=>{const mk=(s,a)=>({state:s,attributes:a||{},last_changed:'t0',last_updated:'t0'});const now=Date.now()/1000;
window.HST={'sensor.temp':mk('21.5',{unit_of_measurement:'°C',friendly_name:'Temperatura sala'}),'sensor.umid':mk('48',{unit_of_measurement:'%',friendly_name:'Umidità sala'}),'binary_sensor.mov':mk('off',{friendly_name:'Movimento corridoio'}),'light.sala':mk('on',{supported_color_modes:['brightness']}),'climate.sala':mk('heat',{current_temperature:19,temperature:21,min_temp:7,max_temp:30,target_temp_step:.5,supported_features:1}),'switch.vuota':mk('off'),'binary_sensor.errore':mk('off')};
window.WS=[];
const H={'sensor.temp':[{s:'20.0',lu:now-86400},{s:'20.5',lu:now-70000},{s:'23.0',lu:now-40000},{s:'21.5',lu:now-9000}],'sensor.umid':[{s:'50',lu:now-86400},{s:'45',lu:now-30000},{s:'48',lu:now-5000}],'binary_sensor.mov':[{s:'off',lu:now-86400},{s:'on',lu:now-50000},{s:'off',lu:now-49800},{s:'on',lu:now-20000},{s:'off',lu:now-19000}],'switch.vuota':[]};
window.haConn=()=>({states:window.HST,callWS:async m=>{window.WS.push(m);if(m.entity_ids.includes('binary_sensor.errore')){const e=new Error('boom');e.code='unknown_command';throw e}const o={};for(const e of m.entity_ids)o[e]=H[e]||[];return o},callService:async()=>{}})});
const pos=id=>pg.evaluate(id=>{const r=svg.getBoundingClientRect(),g=S.devs.find(d=>d.id===id);return{x:r.left+(g.x-view.x)*view.s,y:r.top+(g.y-view.y)*view.s}},id);
const hold=async id=>{const p=await pos(id);await pg.mouse.move(p.x,p.y);await pg.mouse.down();await pg.waitForTimeout(900);await pg.mouse.up();await pg.waitForTimeout(500)};
const close=async()=>{const x=await pg.$('#lpn button[aria-label=Chiudi]');if(x)await x.click();await pg.waitForTimeout(150)};
/* Edit: niente */
await hold('d2');T(!await pg.$('#lpn'),'Edit: tocco lungo non apre lo storico');
await pg.evaluate(()=>{if(!liveMode)toggleLive();render()});await pg.waitForTimeout(500);
/* movimento: barre */
await hold('d2');T(!!await pg.$('#lpn'),'Live: tocco lungo sul sensore di movimento apre la finestra');
let tx=await pg.evaluate(()=>document.querySelector('#lpn').innerText);T(/Ultime 24 ore/.test(tx),'titolo «Ultime 24 ore» ('+tx.replace(/\n/g,' | ')+')');
T(/4 cambi/.test(tx)&&/attivo/.test(tx),'riga di sintesi: 4 cambi e tempo attivo');
T((await pg.evaluate(()=>document.querySelectorAll('#lpn svg rect').length))===5,'cinque barre (una per voce di storico)');
let w=await pg.evaluate(()=>WS.filter(m=>m.type==='history/history_during_period'));T(w.length===1&&w[0].type==='history/history_during_period'&&w[0].entity_ids.join()==='binary_sensor.mov'&&w[0].minimal_response===true&&w[0].no_attributes===true,'una sola chiamata history_during_period, solo su quell\'entità, formato minimo ('+JSON.stringify(w[0]).slice(0,160)+')');
const span=(Date.parse(w[0].end_time)-Date.parse(w[0].start_time))/36e5;T(Math.abs(span-24)<.01,'intervallo di 24 ore');
await close();T(!await pg.$('#lpn'),'✕ chiude');
/* temperatura: linea + umidita */
await pg.evaluate(()=>{WS.length=0});await hold('d1');
tx=await pg.evaluate(()=>document.querySelector('#lpn').innerText);
T(await pg.evaluate(()=>document.querySelectorAll('#lpn svg path').length)===2,'temperatura e umidità: due linee');
T(/Min 20 °C/.test(tx)&&/Max 23 °C/.test(tx)&&/Ora 21,5 °C/.test(tx),'temperatura: min 20, max 23, ora 21,5 ('+tx.replace(/\n/g,' | ')+')');
T(/Min 45 %/.test(tx)&&/Max 50 %/.test(tx),'umidità: min 45, max 50');
w=await pg.evaluate(()=>WS.filter(m=>m.type==='history/history_during_period'));T(w.length===1&&w[0].entity_ids.join()==='sensor.temp,sensor.umid','una sola chiamata con le due entità');
await pg.keyboard.press('Escape');await pg.waitForTimeout(150);T(!await pg.$('#lpn'),'Esc chiude');
/* dispositivi con pannello proprio: non lo storico */
await hold('d3');tx=await pg.evaluate(()=>(document.querySelector('#lpn')||{innerText:''}).innerText);T(!/Ultime 24 ore/.test(tx),'luce: resta il suo pannello (non lo storico)');await close();
await hold('d4');tx=await pg.evaluate(()=>(document.querySelector('#lpn')||{innerText:''}).innerText);T(!/Ultime 24 ore/.test(tx),'termostato: resta il suo pannello');await close();
/* ripetitore: niente */
await hold('d5');T(!await pg.$('#lpn'),'ripetitore: nessuna finestra');
/* nessun dato / errore / entita assente */
await hold('d6');tx=await pg.evaluate(()=>document.querySelector('#lpn').innerText);T(/Nessun dato nelle ultime 24 ore/.test(tx)&&/recorder/.test(tx),'storico vuoto: messaggio chiaro');await close();
await hold('d7');tx=await pg.evaluate(()=>document.querySelector('#lpn').innerText);T(/Storico non disponibile/.test(tx)&&/unknown_command/.test(tx),'errore di HA: messaggio chiaro con il codice');await close();
await hold('d8');T(!await pg.$('#lpn'),'entità non presente in HA: nessuna finestra');
T(errs.length===0,'nessun errore '+errs);await b.close();process.exit(ko)})();
