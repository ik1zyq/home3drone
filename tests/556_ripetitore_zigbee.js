// v.1.1.1000 - ripetitore Zigbee: voce nel menu, icona, pannello con nodo Zigbee, spia 3D e punto Live secondo lo stato del nodo, nessun comando in Live
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const pg=await b.newPage({viewport:{width:1100,height:800}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource|ERR_FAILED/.test(m.text()))errs.push(m.text())});
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{localStorage.clear()});await pg.goto('file:///mnt/user-data/outputs/index.html');await pg.waitForTimeout(900);let ko=0;const t=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
const r=await pg.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));
 const raw=[{ieee:'00:C',user_given_name:'Coord',model:'S',device_type:'Coordinator',power_source:'Mains',available:true,entities:[],neighbors:[]},
  {ieee:'00:R',user_given_name:'Ripetitore IKEA',model:'E1746',device_type:'Router',power_source:'Mains',available:true,entities:[{entity_id:'update.rip_ikea'},{entity_id:'button.rip_ikea_identify'}],neighbors:[{ieee:'00:C',lqi:'150',relationship:'Parent'}]},
  {ieee:'00:O',user_given_name:'Ripetitore spento',model:'E1746',device_type:'Router',power_source:'Mains',available:false,entities:[{entity_id:'update.rip_off'}],neighbors:[]}];
 let calls=[];window.haConn=()=>({states:{'update.rip_ikea':{state:'off',attributes:{}},'button.rip_ikea_identify':{state:'unknown',attributes:{}},'update.rip_off':{state:'unavailable',attributes:{}}},callService(d,s,x){calls.push(d+'.'+s)},callWS(){return Promise.resolve(raw)}});
 S.walls=[{id:'w',x1:0,y1:0,x2:800,y2:0,t:20,h:270},{id:'w2',x1:800,y1:0,x2:800,y2:500,t:20,h:270},{id:'w3',x1:800,y1:500,x2:0,y2:500,t:20,h:270},{id:'w4',x1:0,y1:500,x2:0,y2:0,t:20,h:270}];
 S.devs=[{id:'r1',type:'rip',x:200,y:200,name:'',h:30,eid:'update.rip_ikea'},{id:'r2',type:'rip',x:500,y:200,name:'',h:30,eid:'update.rip_off'},{id:'r3',type:'rip',x:300,y:350,name:'',h:30}];
 liveMode=false;ZB.no=0;ZB.m=null;ZB.t=0;ZB.src=null;zbFetch();await w(500);
 o.menu=!!document.querySelector('[data-dv="rip"]');o.dev=DEV.rip&&DEV.rip[1];o.ico=typeof MDI!=='undefined'?!!MDI.rip:null;
 o.nodo1=zbNode(S.devs[0])&&zbNode(S.devs[0]).name;o.live1=JSON.stringify(liveInfo(S.devs[0]));o.live2=JSON.stringify(liveInfo(S.devs[1]));o.live3=JSON.stringify(liveInfo(S.devs[2]));
 // pannello
 sel={k:'g',id:'r3'};panel();const pn=document.getElementById('pn').innerText;o.pannelloZigbee=/Nodo Zigbee|Collega a nodo Zigbee/i.test(pn);o.pannelloEntita=/ID\/entit/i.test(pn);
 // collegamento manuale al nodo
 S.devs[2].zb='00:R';o.live3b=JSON.stringify(liveInfo(S.devs[2]));
 // 3D
 toggle3D();await w(2500);fill3();draw3();await w(300);
 const led=id=>{let c=null;v3.sc.traverse(x=>{if(x.userData&&x.userData.dev&&x.userData.dev.id===id){x.traverse(y=>{if(y.isMesh&&y.geometry&&y.geometry.type==='SphereGeometry'&&y.material&&y.material.emissive)c=y.material.color.getHexString()})}});return c};
 o.led=[led('r1'),led('r2'),led('r3')];
 // Live: nessun comando
 toggle3D();await w(800);liveMode=true;render();o.liveDot=/#2fb344/.test(document.getElementById('svg').innerHTML);
 o.tap=liveTap(S.devs[0]);o.tap2=liveTap(S.devs[0]);o.chiamate=calls.length;return o});
t(r.menu&&r.dev==='Ripetitore Zigbee','voce «Ripetitore Zigbee» nel menu dei dispositivi');t(r.ico,'icona definita');
t(r.nodo1==='Ripetitore IKEA','nodo riconosciuto dall\'entità update.*');
t(/"on":true/.test(r.live1)&&/"on":false/.test(r.live2)&&r.live3==='null','stato = nodo online/offline; senza nodo niente stato');
t(r.pannelloEntita,'pannello: campo ID/entità');t(r.pannelloZigbee,'pannello: riga per collegare il nodo Zigbee');
t(/"on":true/.test(r.live3b),'senza entità, collegamento manuale a un nodo: stato del nodo');
t(JSON.stringify(r.led)==='["2fb344","e53935","2fb344"]','spia 3D: verde online, rossa offline, verde dopo il collegamento manuale ('+JSON.stringify(r.led)+')');
t(r.liveDot,'Live 2D: puntino verde del nodo online');t(r.tap===false&&r.tap2===false&&r.chiamate===0,'Live: doppio tocco non comanda nulla');
t(!errs.length,'nessun errore JS '+errs.join('|'));console.log(JSON.stringify(r).slice(0,600));console.log(ko?'KO':'TUTTO OK');await b.close()})();
