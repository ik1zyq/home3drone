// v.1.1.1035 - hub: dati (nome e valore) per lo script del doppio clic, inviati con script.turn_on nel campo variables
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage({viewport:{width:1000,height:700}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{localStorage.clear()});await pg.goto('file://'+(process.env.H||'/mnt/user-data/outputs/index.html')+'?edit');await pg.waitForTimeout(900);let ko=0;const t=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
// editor in Edit
const e=await pg.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));
 S.devs.length=0;S.devs.push({id:'h1',type:'hub',x:200,y:200,name:'Hub',se:'script.staradio_scenario'});sel={k:'g',id:'h1'};panel();await w(100);
 const p=document.getElementById('pn')||document.body,q=s=>document.querySelector(s);
 const add=[...document.querySelectorAll('button')].find(b=>b.textContent==='+ Dato');if(!add)return{noadd:1};
 add.click();await w(100);let k=q('[data-hk="0"]'),v=q('[data-hv="0"]');k.value='nome';k.dispatchEvent(new Event('change'));await w(100);v=q('[data-hv="0"]');v.value='Notte';v.dispatchEvent(new Event('change'));await w(100);
 [...document.querySelectorAll('button')].find(b=>b.textContent==='+ Dato').click();await w(100);k=q('[data-hk="1"]');k.value='azione';k.dispatchEvent(new Event('change'));await w(100);v=q('[data-hv="1"]');v.value='avvia';v.dispatchEvent(new Event('change'));await w(100);
 const sav=JSON.stringify(S.devs[0].sdv),txt=document.body.textContent.includes('Dati inviati: nome: "Notte", azione: "avvia"');
 // invio in Live
 const log=[],st={'script.staradio_scenario':{state:'off',attributes:{},last_updated:'x'}};window.haConn=()=>({states:st,callService:(d,s,data)=>{log.push([d,s,data]);return Promise.resolve()}});
 liveMode=true;DEMO.on=false;hubRun(S.devs[0]);await w(200);
 // senza dati
 delete S.devs[0].sdv;HUBR['h1']&&delete HUBR['h1'];hubRun(S.devs[0]);await w(200);
 // elimina riga (Edit)
 liveMode=false;S.devs[0].sdv=[{k:'a',v:'1'},{k:'b',v:'2'}];sel={k:'g',id:'h1'};panel();await w(100);
 [...document.querySelectorAll('button[title="Togli questo dato"]')][0].click();await w(100);
 return{sav,txt,log,dopo:JSON.stringify(S.devs[0].sdv)}});
t(!e.noadd,'«+ Dato» presente sotto lo script dell\'hub');
t(e.sav==='[{"k":"nome","v":"Notte"},{"k":"azione","v":"avvia"}]','le righe si salvano nel hub '+e.sav);
t(e.txt===true,'anteprima «Dati inviati» nel pannello');
t(JSON.stringify(e.log&&e.log[0])==='["script","turn_on",{"entity_id":"script.staradio_scenario","variables":{"nome":"Notte","azione":"avvia"}}]','con dati: script.turn_on con variables '+JSON.stringify(e.log&&e.log[0]));
t(JSON.stringify(e.log&&e.log[1])==='["script","turn_on",{"entity_id":"script.staradio_scenario"}]','senza dati: come prima '+JSON.stringify(e.log&&e.log[1]));
t(e.dopo==='[{"k":"b","v":"2"}]','✕ toglie la riga '+e.dopo);
t(errs.length===0,'nessun errore JS '+errs.join('|'));await b.close();process.exit(ko)})();
