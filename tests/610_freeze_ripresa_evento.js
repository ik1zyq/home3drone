// v.1.5.0: Freeze: l'evento arrivato durante il Freeze non va perso (ripreso a fine Freeze se ancora attivo; uno solo, il piu' recente, entro 60 s, non se causato da un tuo comando)
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const H=process.env.H||'file:///mnt/user-data/outputs/index.html';
const mk=(n)=>({id:'f'+n,name:'P'+n,walls:[{id:'w1',x1:0,y1:0,x2:800,y2:0,t:20}],openings:[],rooms:[],devs:[]});
const S={v:1,walls:[{id:'w1',x1:0,y1:0,x2:800,y2:0,t:20}],openings:[],rooms:[],devs:[{id:'p1',type:'porta',name:'Porta',x:400,y:300,eid:'binary_sensor.porta',follow:true},{id:'p2',type:'porta',name:'Porta2',x:500,y:300,eid:'binary_sensor.porta2',follow:true},{id:'c1',type:'cam',name:'Giardino',x:200,y:200,cmon:1,det:{m:'binary_sensor.mov'}}]};
const pg=await b.newPage({viewport:{width:1000,height:700}});const l=[];pg.on('pageerror',e=>{if(!/size3|fill3/.test(e.stack||''))l.push(e.message)})/* size3/fill3: errori del finto THREE di questo test */;
await pg.route('**/*',r=>{const u=r.request().url();(u.startsWith('file:')||u.startsWith('data:'))?r.continue():r.abort()});
await pg.addInitScript(s=>{if(!sessionStorage.fz0){sessionStorage.fz0=1;localStorage.clear();localStorage.setItem('pianta-v1',JSON.stringify(s))}},S);
await pg.goto(H);await pg.waitForTimeout(1200);
let ko=0;const T=(n,c)=>{if(!c)ko++;console.log((c?'OK  ':'KO  ')+n)};
const r=await pg.evaluate(async()=>{
 const o={};
 const V=function(x,y,z){this.x=x||0;this.y=y||0;this.z=z||0};V.prototype.set=function(x,y,z){this.x=x;this.y=y;this.z=z;return this};V.prototype.clone=function(){return new V(this.x,this.y,this.z)};V.prototype.copy=function(q){this.x=q.x;this.y=q.y;this.z=q.z;return this};V.prototype.lerpVectors=function(a,b,k){this.x=a.x+(b.x-a.x)*k;this.y=a.y+(b.y-a.y)*k;this.z=a.z+(b.z-a.z)*k;return this};V.prototype.project=function(){return this};
 const O=function(){this.position=new V();this.scale={set(){}};this.quaternion={copy(){}};this.material={opacity:1};this.geometry={dispose(){}}};
 window.THREE={Vector3:V,Group:function(){this.children=[];this.add=c=>c;this.remove=()=>{}},Mesh:function(){O.call(this)},RingGeometry:function(){this.dispose=()=>{}},MeshBasicMaterial:function(){},DoubleSide:2};
 THREE.Mesh.prototype.position=undefined;
 window.draw3=()=>{};on3=true;liveMode=true;
 v3={cam:{quaternion:{}},sc:{add(){}},t:new V(100,100,100),th:0,ph:.5,d:3000,ex:0,fm:'all',bb:{x0:0,x1:1000,y0:0,y1:1000,zlo:0,zhi:270,fd:1500}};
 const h3=document.getElementById('v3');h3.style.cssText='display:block;position:relative;width:800px;height:500px';window.fwApplyEx=()=>{};window.fwBanner=()=>{};window.fwVis=()=>{};
 FW.saved={t:v3.t.clone(),d:v3.d,th:v3.th,ph:v3.ph,fl:'all',fm:'all',vis:null};
 const g=S.devs[0];
 const st={'binary_sensor.porta':{state:'off',attributes:{}},'binary_sensor.porta2':{state:'off',attributes:{}},'binary_sensor.mov':{state:'off',attributes:{}}};
 window.haConn=()=>({states:st,base:'',callService(){return Promise.resolve()}});
 const clr=()=>{FW.alerts.forEach(a=>clearTimeout(a.timer));FW.alerts.clear();FW.last={};FZ.q.clear();FZ.cmd={};FZ.t=0;st['binary_sensor.porta'].state='off';st['binary_sensor.porta2'].state='off';followScan()};
 const frozen=()=>{FZ.t=Date.now();fzTick()};const unfreeze=()=>{FZ.t=Date.now()-6000;fzTick()};
 const av=()=>{const a=document.getElementById('fza');return a?a.style.display+'|'+a.textContent:''};
 // A: porta si apre durante il Freeze, a fine Freeze e' ancora aperta -> volo
 clr();frozen();st['binary_sensor.porta'].state='on';followScan();
 o.A1={alerts:FW.alerts.size,q:FZ.q.size,avviso:av()};unfreeze();o.A2={alerts:FW.alerts.size,q:FZ.q.size};
 // B: si apre e si richiude durante il Freeze -> nessun volo
 clr();frozen();st['binary_sensor.porta'].state='on';followScan();st['binary_sensor.porta'].state='off';followScan();unfreeze();o.B={alerts:FW.alerts.size,q:FZ.q.size};
 // C: troppo vecchio (oltre 60 s) -> nessun volo
 clr();frozen();st['binary_sensor.porta'].state='on';followScan();for(const e of FZ.q.values())e.t-=61000;unfreeze();o.C={alerts:FW.alerts.size};
 // D: causato da un tuo comando -> non in attesa, nessun avviso
 clr();frozen();document.getElementById('fza').style.display='none';fzCall(haConn(),'cover','toggle',{entity_id:'binary_sensor.porta'});st['binary_sensor.porta'].state='on';followScan();o.D1={q:FZ.q.size,avviso:av()};unfreeze();o.D2={alerts:FW.alerts.size};
 // E: due eventi -> parte solo il piu' recente
 clr();frozen();st['binary_sensor.porta'].state='on';followScan();await new Promise(r=>setTimeout(r,30));st['binary_sensor.porta2'].state='on';followScan();o.E1={q:FZ.q.size};unfreeze();o.E2={alerts:FW.alerts.size,chi:[...FW.alerts.values()].map(a=>a.g.name).join()};
 // F: se continui a toccare, l'evento aspetta; poi parte quando il Freeze finisce
 clr();frozen();st['binary_sensor.porta'].state='on';followScan();await new Promise(r=>setTimeout(r,60));frozen();o.F1={alerts:FW.alerts.size,q:FZ.q.size};unfreeze();o.F2={alerts:FW.alerts.size};
 // G: Freeze spento: come prima, parte subito
 clr();FZ.on=false;st['binary_sensor.porta'].state='on';followScan();o.G={alerts:FW.alerts.size,q:FZ.q.size};FZ.on=true;
 // H: telecamera: riquadro in attesa, poi si apre a fine Freeze se ancora attiva
 clr();FW.alerts.forEach(a=>clearTimeout(a.timer));FW.alerts.clear();const cs=CMS.m['c1']=CMS.m['c1']||{};cs.on=false;cs.dis=false;cs.fz=0;frozen();st['binary_sensor.mov'].state='on';try{camMon()}catch(e){o.camErr=e.message}
 o.H1={on:cs.on,dis:cs.dis,q:FZ.q.size};unfreeze();o.H2={dis:cs.dis,q:FZ.q.size};
 // I: telecamera: l'evento finisce durante il Freeze -> il riquadro non si apre
 cs.on=false;cs.dis=false;cs.fz=0;FZ.q.clear();st['binary_sensor.mov'].state='on';frozen();try{camMon()}catch(e){}st['binary_sensor.mov'].state='off';try{camMon()}catch(e){}unfreeze();o.I={dis:cs.dis,on:cs.on};
 return o});
console.log(JSON.stringify(r));
T('A: durante il Freeze niente volo, evento in attesa, avviso «in attesa»',r.A1.alerts===0&&r.A1.q===1&&/^block\|.*in attesa$/.test(r.A1.avviso));
T('A: a fine Freeze la porta e\' ancora aperta: parte il volo',r.A2.alerts===1&&r.A2.q===0);
T('B: aperta e richiusa durante il Freeze: nessun volo',r.B.alerts===0&&r.B.q===0);
T('C: evento piu\' vecchio di 60 s: nessun volo',r.C.alerts===0);
T('D: evento causato da un tuo comando: non messo in attesa, nessun avviso',r.D1.q===0&&/^none/.test(r.D1.avviso));
T('D: e a fine Freeze non parte niente',r.D2.alerts===0);
T('E: due eventi: in attesa entrambi, ne parte uno solo, il piu\' recente (Porta2)',r.E1.q===2&&r.E2.alerts===1&&r.E2.chi==='Porta2');
T('F: se continui a toccare l\'evento aspetta, poi parte',r.F1.alerts===0&&r.F1.q===1&&r.F2.alerts===1);
T('G: Freeze spento: parte subito, niente coda',r.G.alerts===1&&r.G.q===0);
T('H: telecamera in attesa durante il Freeze',r.H1.on===true&&r.H1.dis===true&&r.H1.q===1);
T('H: a fine Freeze il riquadro si apre (ancora attivo)',r.H2.dis===false&&r.H2.q===0);
T('I: telecamera: evento finito durante il Freeze, il riquadro non si apre',r.I.on===false);
T('nessun errore camMon',!r.camErr);
T('nessun errore di pagina',l.length===0);
if(l.length)console.log(l.slice(0,3));
await b.close();process.exit(ko)})();
