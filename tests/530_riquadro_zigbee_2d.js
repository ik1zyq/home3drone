// v.1.1.959: riquadro Zigbee in 2D (Live e Edit): in alto al centro, sotto la barra dei menu; si sposta se la barra cambia
// v.1.1.954: in «Struttura + Zigbee» e «Solo Zigbee» segnalazioni (3D e 2D) e tocco sulle telecamere solo per i dispositivi Zigbee
// v.1.1.885: «Solo Zigbee» senza effetti dei sensori (onde/pulsazione, aree, coni camera) in 2D e 3D
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const VW=+(process.argv[2]||1366),VH=+(process.argv[3]||768),EDIT=process.argv[4]==='e';(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const ctx=await b.newContext({viewport:{width:VW,height:VH}});const pg=await ctx.newPage();let ko=0;const ck=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
const S0={v:1,walls:[{id:'a',x1:0,y1:0,x2:800,y2:0,t:20},{id:'b',x1:800,y1:0,x2:800,y2:600,t:20},{id:'c',x1:800,y1:600,x2:0,y2:600,t:20},{id:'d',x1:0,y1:600,x2:0,y2:0,t:20}],openings:[],rooms:[],devs:[{id:'h1',type:'hub',x:400,y:300,h:100,zb:'coo'},{id:'p1',type:'presa',x:150,y:450,h:30,eid:'switch.a'},{id:'s1',type:'sensore',x:650,y:150,h:100,eid:'binary_sensor.mov'},{id:'cm',type:'cam',x:500,y:200,h:200,eid:'camera.x'},{id:'pb',type:'presa',x:150,y:150,h:30,eid:'switch.b'}]};
await pg.addInitScript(s=>{if(!sessionStorage.getItem('i')){sessionStorage.setItem('i','1');localStorage.setItem('pianta-v1',JSON.stringify(s));localStorage.setItem('home3drone.zbmap','1');localStorage.removeItem('home3drone.zbfx');localStorage.removeItem('home3drone.zbfxv')}},S0);
await pg.goto('file:///mnt/user-data/outputs/index.html');await pg.waitForTimeout(900);
await pg.evaluate(async()=>{const raw=[{ieee:'coo',name:'Coordinator',device_type:'Coordinator',available:true,entities:[],neighbors:[{ieee:'pa',lqi:'150',relationship:'Sibling'}]},{ieee:'pa',name:'Presa A',device_type:'Router',available:true,entities:[{entity_id:'switch.a'}],neighbors:[{ieee:'coo',lqi:'150',relationship:'Sibling'},{ieee:'mov',lqi:'120',relationship:'Child'}]},{ieee:'mov',name:'Movimento',device_type:'EndDevice',available:true,power_source:'Battery',entities:[{entity_id:'binary_sensor.mov'},{entity_id:'sensor.temp'}],neighbors:[]}];
 const mk=(s,t)=>({state:s,attributes:{},last_changed:t,last_updated:t});window.HST={'switch.a':mk('unavailable','t0'),'camera.x':mk('unavailable','t0'),'switch.b':mk('unavailable','t0'),'binary_sensor.mov':mk('off','t0'),'sensor.temp':mk('20.1','t0')};
 window.haConn=()=>({states:window.HST,callWS:async()=>raw});if(liveMode)toggleLive();ZB.t=0;ZB.m=null;zbFetch();await new Promise(r=>setTimeout(r,500));view.s=.9;view.x=-20;view.y=-20;render()});


const T=(c,m)=>{console.log((c?'OK   ':'KO   ')+m);if(!c)ko=1};
await pg.evaluate(e=>{if(!e&&!liveMode)toggleLive();ZB.show=true;try{zbSrWin()}catch(x){}},EDIT);await pg.waitForTimeout(500);
const M=()=>pg.evaluate(()=>{const R=id=>{const b=document.getElementById(id).getBoundingClientRect();return[b.left,b.top,b.right,b.bottom]};return{z:R('zbsw'),bar:R('bar'),sv:R('svg')}});
let r=await M();const tag=(EDIT?'Edit':'Live')+' 2D '+VW+'x'+VH;
T(Math.abs((r.z[0]+r.z[2])/2-(r.sv[0]+r.sv[2])/2)<2,tag+': centrato nell\'area della pianta ('+Math.round((r.z[0]+r.z[2])/2)+' su '+Math.round((r.sv[0]+r.sv[2])/2)+')');
T(r.z[1]>=r.bar[3]&&r.z[1]<=r.bar[3]+30,tag+': sotto la barra dei menu (barra fino a '+Math.round(r.bar[3])+', riquadro da '+Math.round(r.z[1])+')');
/* la barra cambia altezza: il riquadro la segue */
await pg.evaluate(()=>{const b=document.getElementById('bar');b.style.paddingBottom='40px'});await pg.waitForTimeout(400);
const r2=await M();T(r2.bar[3]>r.bar[3]+20&&r2.z[1]>=r2.bar[3],tag+': la barra sale a '+Math.round(r2.bar[3])+' e il riquadro la segue (da '+Math.round(r2.z[1])+')');
/* in 3D torna in basso al centro */
await pg.evaluate(()=>{document.getElementById('bar').style.paddingBottom=''});
await pg.addScriptTag({path:'/mnt/user-data/outputs/three.min.js'});await pg.click('#b3 button[data-m="3d"]');await pg.waitForTimeout(1500);
const r3=await M();T(r3.z[3]>=VH-20,tag+': in 3D torna in basso (fondo '+Math.round(r3.z[3])+' su '+VH+')');
await pg.click('#b3 button[data-m="2d"]');await pg.waitForTimeout(600);const r4=await M();T(Math.abs(r4.z[1]-r4.bar[3]-8)<30&&r4.z[1]<200,tag+': tornando in 2D risale sotto la barra (da '+Math.round(r4.z[1])+')');
await b.close();process.exit(ko)})();
