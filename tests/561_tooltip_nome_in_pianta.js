// v.1.1.1011 - riquadro Zigbee al passaggio del mouse: il «Nome» scelto in pianta è il titolo (colore diverso), sotto il nome reale di Zigbee
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage({viewport:{width:1000,height:700}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{localStorage.clear()});await pg.goto('file://'+(process.env.H||'/mnt/user-data/outputs/index.html'));await pg.waitForTimeout(900);let ko=0;const t=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
const r=await pg.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));
 const raw=[{ieee:'00:C',user_given_name:'Coord',model:'SLZB',device_type:'Coordinator',power_source:'Mains',available:true,entities:[],neighbors:[]},
  {ieee:'00:R',user_given_name:'Schuko 1',model:'TS011F',device_type:'Router',power_source:'Mains',available:true,entities:[{entity_id:'switch.sch'},{entity_id:'switch.sch2'}],neighbors:[{ieee:'00:C',lqi:'150',relationship:'Parent'}]}];
 window.haConn=()=>({states:{'switch.sch':{state:'on',attributes:{}},'switch.sch2':{state:'on',attributes:{}}},callService(){},callWS(){return Promise.resolve(raw)}});
 S.walls=[{id:'w',x1:0,y1:0,x2:800,y2:0,t:20,h:270}];
 S.devs=[{id:'a',type:'presa',x:300,y:100,h:30,name:'Schuko 1 Tablet',eid:'switch.sch'},{id:'b',type:'presa',x:500,y:100,h:30,name:'',eid:'switch.sch2'},{id:'c',type:'presa',x:300,y:300,h:30,name:'',eid:'switch.sch'}];
 if(liveMode)toggleLive();ZB.no=0;ZB.m=null;ZB.t=0;ZB.src=null;zbFetch();await w(500);ZB.show=true;render();
 const hv=id=>{zbHide();zbHover(S.devs.find(x=>x.id===id),{clientX:300,clientY:300});const d=document.getElementById('zbh');const bs=[...d.querySelectorAll('b')].filter(x=>x.style.color);return{txt:d.innerText.replace(/\s+/g,' '),col:bs[0]?getComputedStyle(bs[0]).color:''}};
 o.a=hv('a');o.b=hv('b');zbHide();
 /* riquadro del tocco sulla linea: stessa scheda, il Nome viene cercato tra i dispositivi collegati al nodo */
 zbInfo({kind:'child',a:'00:R',b:'00:C',lqi:150});o.q=(document.getElementById('zbq')||{innerText:''}).innerText.replace(/\s+/g,' ');return o});
t(/Nome in pianta: Schuko 1 Tablet Nome Zigbee: Schuko 1 Funzione: Router \(ripetitore\)/.test(r.a.txt),'con Nome: tre righe con etichetta «Nome in pianta», «Nome Zigbee», «Funzione» '+r.a.txt.slice(0,120));
t(!!r.a.col,'il Nome ha un colore suo');
t(/Nome in pianta: - Nome Zigbee: Schuko 1 Funzione: Router/.test(r.b.txt),'senza Nome: «Nome in pianta: -»');t(/Dispositivo:/.test(r.b.txt)&&!/Dispositivo:/.test(r.a.txt),'riga «Dispositivo:» solo senza Nome e con più dispositivi sul nodo');
t(/Nome in pianta: Schuko 1 Tablet/.test(r.q)&&/Nome Zigbee: Coord/.test(r.q)&&/Nome in pianta: -/.test(r.q),'riquadro della linea: stesse etichette; Nome trovato tra i dispositivi del nodo ('+r.q.slice(0,200)+')');
t(!errs.length,'nessun errore JS '+errs.join('|'));console.log(JSON.stringify(r));console.log(ko?'KO':'TUTTO OK');await b.close()})();
