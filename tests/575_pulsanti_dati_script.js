// v.1.1.1034 - pulsanti di comando script: dati (nome e valore) inviati con script.turn_on nel campo variables; editor con «+ Dato»
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage({viewport:{width:900,height:700}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{localStorage.clear()});await pg.goto('file://'+(process.env.H||'/mnt/user-data/outputs/index.html')+'?edit');await pg.waitForTimeout(900);let ko=0;const t=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
// 1) conversione dei valori e nomi non validi
const a=await pg.evaluate(()=>pcVars({v:[{k:'nome',v:'Notte'},{k:'azione',v:' avvia '},{k:'n',v:'12'},{k:'d',v:'-3.5'},{k:'z',v:'007'},{k:'x',v:'true'},{k:'y',v:'FALSE'},{k:'t',v:'"123"'},{k:'1bad',v:'q'},{k:'',v:'senza nome'},{k:'con spazio',v:'q'},{k:'vuoto',v:''}]}));
t(JSON.stringify(a)==='{"nome":"Notte","azione":"avvia","n":12,"d":-3.5,"z":"007","x":true,"y":false,"t":"123","vuoto":""}','conversione: testo, numeri, true/false, "123" resta testo, 007 testo, nomi non validi scartati '+JSON.stringify(a));
// 2) invio con collegamento finto, in Live
const r=await pg.evaluate(async()=>{const log=[],st={'script.staradio_scenario':{state:'off',attributes:{},last_updated:'x'},'script.altro':{state:'off',attributes:{},last_updated:'x'}};
 window.haConn=()=>({states:st,callService:(d,s,data)=>{log.push([d,s,data]);return Promise.resolve()}});
 liveMode=true;DEMO.on=false;
 S.site=S.site||{};S.site.pc=[{id:'p1',n:'Notte',s:'script.staradio_scenario',a:true,v:[{k:'nome',v:'Notte'},{k:'azione',v:'avvia'}]},{id:'p2',n:'Altro',s:'script.altro',a:true}];
 pcTap(S.site.pc[0]);await new Promise(r=>setTimeout(r,150));pcTap(S.site.pc[1]);await new Promise(r=>setTimeout(r,150));return log});
t(r.length===2,'due chiamate a Home Assistant '+r.length);
t(JSON.stringify(r[0])==='["script","turn_on",{"entity_id":"script.staradio_scenario","variables":{"nome":"Notte","azione":"avvia"}}]','con dati: script.turn_on con variables '+JSON.stringify(r[0]));
t(JSON.stringify(r[1])==='["script","turn_on",{"entity_id":"script.altro"}]','senza dati: come prima, nessun campo variables '+JSON.stringify(r[1]));
// 3) editor (Edit): + Dato, compilazione, anteprima, eliminazione
const e=await pg.evaluate(async()=>{liveMode=false;S.site.pc=[{id:'p1',n:'Notte',s:'script.staradio_scenario',a:true}];pcOpen();const q=s=>document.querySelector('#pcq '+s),w=ms=>new Promise(r=>setTimeout(r,ms));
 q('[data-pcd=add]').click();await w(50);const k=q('[data-pck]'),v=q('[data-pcv]');k.value='nome';k.dispatchEvent(new Event('input'));k.dispatchEvent(new Event('change'));v.value='Notte';v.dispatchEvent(new Event('input'));v.dispatchEvent(new Event('change'));
 q('[data-pcd=add]').click();await w(50);const ks=document.querySelectorAll('#pcq [data-pck]'),vs=document.querySelectorAll('#pcq [data-pcv]');ks[1].value='1bad';ks[1].dispatchEvent(new Event('input'));ks[1].dispatchEvent(new Event('change'));vs[1].value='x';vs[1].dispatchEvent(new Event('change'));
 const saved=JSON.stringify(S.site.pc[0].v),prev=[...document.querySelectorAll('#pcq div')].map(d=>d.textContent).find(t=>/^Dati inviati/.test(t))||'',red=ks[1].style.borderColor,righe=document.querySelectorAll('#pcq [data-pck]').length;
 const rm=[...document.querySelectorAll('#pcq button[title="Togli questo dato"]')];rm[1].click();await w(50);
 return{saved,prev,red,righe,dopo:JSON.stringify(S.site.pc[0].v),righe2:document.querySelectorAll('#pcq [data-pck]').length,inputPrinc:document.querySelectorAll('#pcq .pcr > input[type=text]').length}});
t(e.saved==='[{"k":"nome","v":"Notte"},{"k":"1bad","v":"x"}]','le righe si salvano nel pulsante '+e.saved);
t(e.prev==='Dati inviati: nome: "Notte"','anteprima: solo i dati validi '+e.prev);
t(e.red!=='','nome non valido evidenziato in rosso '+e.red);
t(e.righe===2&&e.righe2===1&&e.dopo==='[{"k":"nome","v":"Notte"}]','✕ toglie la riga '+e.dopo);
t(e.inputPrinc===2,'campi principali (testo e script) invariati '+e.inputPrinc);
t(errs.length===0,'nessun errore JS '+errs.join('|'));await b.close();process.exit(ko)})();
