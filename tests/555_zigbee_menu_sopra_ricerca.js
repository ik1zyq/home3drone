// v.1.1.999 - il menu aperto sta sopra la finestra «Cerca nella rete Zigbee»; testo del padre non trovato con Zigbee2MQTT
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage({viewport:{width:700,height:700}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource/.test(m.text()))errs.push(m.text())});
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{localStorage.clear()});await pg.goto('file:///mnt/user-data/outputs/index.html');await pg.waitForTimeout(800);let ko=0;const t=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
const r=await pg.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));
 const raw=[{ieee:'00:C',user_given_name:'Coord',model:'S',device_type:'Coordinator',power_source:'Mains',available:true,entities:[],neighbors:[]},{ieee:'00:S',user_given_name:'Batteria',model:'B',device_type:'EndDevice',power_source:'Battery',available:true,entities:[{entity_id:'binary_sensor.b'}],neighbors:[]}];
 window.haConn=()=>({states:{'binary_sensor.b':{state:'off',attributes:{}}},callService(){return Promise.resolve()},callWS(){return Promise.resolve(raw)}});
 S.walls=[{id:'w',x1:0,y1:0,x2:800,y2:0,t:20,h:270},{id:'w2',x1:800,y1:0,x2:800,y2:500,t:20,h:270},{id:'w3',x1:800,y1:500,x2:0,y2:500,t:20,h:270},{id:'w4',x1:0,y1:500,x2:0,y2:0,t:20,h:270}];
 liveMode=false;ZB.no=0;ZB.m=null;ZB.t=0;ZB.src=null;zbFetch();await w(400);zbToggle(true);zbMenuOn();zbSrWin();
 const g=document.getElementById('zbmenu'),sw=document.getElementById('zbsw');o.hasSw=!!sw&&!sw.hidden;
 g.classList.add('open');zbBox();const mn=g.querySelector('.gmn');o.zMenu=+getComputedStyle(mn).zIndex;o.zSw=+getComputedStyle(sw).zIndex;
 const ZZ=(sel)=>+getComputedStyle(document.querySelector(sel)).zIndex;
 o.menuSopra=o.zMenu>o.zSw;o.hdlSopra=ZZ('#hdl')>o.zMenu;
 const a=mn.getBoundingClientRect(),c=sw.getBoundingClientRect();o.ov=!(a.right<c.left||c.right<a.left||a.bottom<c.top||c.bottom<a.top);const el=document.elementFromPoint(Math.max(a.left,c.left)+5,Math.max(a.top,c.top)+5);o.sopraReale=!!(el&&mn.contains(el));
 // testo del padre
 ZB.m.nodes.forEach(n=>{n.z2m=1});ZB.z2n=null;ZB.by['00:S'].z2m=1;
 const n=ZB.by['00:S'];o.testoSenza=n.z2m;return o});
t(r.hasSw,'la finestra di ricerca c\'e');t(r.menuSopra,'menu aperto sopra la ricerca (z '+r.zMenu+' > '+r.zSw+')');t(r.ov&&r.sopraReale,'dove menu e ricerca si sovrappongono, il punto toccato e del menu');t(r.hdlSopra,'le finestre di dialogo restano sopra il menu');
const src=require('fs').readFileSync('/mnt/user-data/outputs/index.html','utf8');
t(/non risulta nell\\'ultima scansione/.test(src)&&/nessuna scansione fatta: premi/.test(src)&&/nessun router lo elenca come figlio/.test(src),'testi del padre: Z2M con e senza scansione, ZHA invariato');
t(!errs.length,'nessun errore JS '+errs.join('|'));console.log(ko?'KO':'TUTTO OK');await b.close()})();
