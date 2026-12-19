// v.1.1.957: menu 3D con barra automatica entra nello schermo; riquadro Zigbee in 3D non copre il pulsante del menu 3D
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

await pg.addScriptTag({path:'/mnt/user-data/outputs/three.min.js'});
await pg.evaluate(e=>{if(!e&&!liveMode)toggleLive()},EDIT);await pg.click('#b3 button[data-m="3d"]');await pg.waitForTimeout(1800);
await pg.evaluate(()=>{ZB.show=true;try{zbSrWin()}catch(e){}});await pg.waitForTimeout(300);
if(!await pg.isVisible('#cksw')){await pg.evaluate(()=>document.getElementById('vg').click());await pg.waitForTimeout(400)}
await pg.evaluate(()=>{const m=document.getElementById('vmenu');m.scrollTop=m.scrollHeight});await pg.waitForTimeout(200);

const T=(c,m)=>{console.log((c?'OK   ':'KO   ')+m);if(!c)ko=1};
const r=await pg.evaluate(()=>{const R=id=>{const b=document.getElementById(id).getBoundingClientRect();return[b.left,b.top,b.right,b.bottom]};const m=document.getElementById('vmenu'),k=[...m.children].filter(x=>x.offsetParent),l=k[k.length-1].getBoundingClientRect();return{H:innerHeight,vm:R('vmenu'),vg:R('vg'),z:R('zbsw'),last:l.bottom,bauto:document.body.classList.contains('bauto')}});
const ov=(a,b)=>a[0]<b[2]&&b[0]<a[2]&&a[1]<b[3]&&b[1]<a[3];
T(r.vm[3]<=r.H,(EDIT?'Edit':'Live')+' '+VW+'x'+VH+': il menu 3D entra nello schermo (fondo '+Math.round(r.vm[3])+' su '+r.H+')');
T(r.last<=r.H-2,'ultima voce visibile in fondo allo scorrimento ('+Math.round(r.last)+')');
T(!ov(r.z,r.vg),'il riquadro Zigbee non copre il pulsante del menu 3D');
T(!ov(r.z,r.vm),'il riquadro Zigbee non copre il menu 3D');
const z=await pg.evaluate(()=>{const b=document.getElementById('zbsw').getBoundingClientRect();const v=document.getElementById('v3').getBoundingClientRect();return{cx:(b.left+b.right)/2,W:v.left+v.width/2,bt:b.bottom,H:innerHeight}});
T(Math.abs(z.cx-z.W)<2&&z.H-z.bt<=14,'il riquadro Zigbee e in basso al centro della vista 3D ('+Math.round(z.cx)+' su '+z.W+', fondo '+Math.round(z.bt)+' su '+z.H+')');
/* orologio: non si vede con Struttura + Zigbee / Solo Zigbee */
const ckr=await pg.evaluate(()=>{const o=[];zbSoloSet(0);v3.ck=1;ckUpdate();o.push(getComputedStyle(document.getElementById('ck3')).display);zbSoloSet(1);o.push(getComputedStyle(document.getElementById('ck3')).display);zbSoloSet(2);o.push(getComputedStyle(document.getElementById('ck3')).display);zbSoloSet(0);o.push(getComputedStyle(document.getElementById('ck3')).display);return o});
T(ckr[0]!=='none'&&ckr[1]==='none'&&ckr[2]==='none'&&ckr[3]!=='none','orologio: normale '+ckr[0]+', Struttura+Zigbee '+ckr[1]+', Solo Zigbee '+ckr[2]+', di nuovo normale '+ckr[3]);
await b.close();process.exit(ko)})();
