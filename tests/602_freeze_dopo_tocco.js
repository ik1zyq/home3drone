// Freeze (1.1.1071): dopo un tocco in Live niente volo «Segui», niente riquadri telecamera, niente cambio piano; badge + avviso; impostazioni.
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const H=process.env.H||'file:///mnt/user-data/outputs/index.html';
const mk=(n)=>({id:'f'+n,name:'P'+n,walls:[{id:'w1',x1:0,y1:0,x2:800,y2:0,t:20}],openings:[],rooms:[],devs:[]});
const S={v:1,walls:[{id:'w1',x1:0,y1:0,x2:800,y2:0,t:20}],openings:[],rooms:[],devs:[{id:'p1',type:'porta',name:'Porta',x:400,y:300,eid:'binary_sensor.porta'},{id:'c1',type:'cam',name:'Giardino',x:200,y:200,cmon:1,det:{m:'binary_sensor.mov'}}]};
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
 o.def={on:FZ.on,s3:FZ.s3,s2:FZ.s2};
 // senza tocco: il volo parte
 FZ.t=0;o.noTouch=followTrigger(g,0);FW.alerts.forEach(a=>clearTimeout(a.timer));FW.alerts.clear();FW.last={};
 // dopo un tocco: bloccato + avviso + badge
 document.body.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));
 o.touch=followTrigger(g,0);o.alerts=FW.alerts.size;
 const bx=document.getElementById('fzb'),pl=document.getElementById('fzp'),av=document.getElementById('fza');
 o.badge=bx&&bx.style.display+'|'+pl.textContent;o.avviso=av&&av.style.display+'|'+av.textContent;
 // cambio piano
 o.fzOn=fzOn();
 // telecamera: attiva durante il freeze -> riquadro non aperto
 window.haConn=()=>({states:{'binary_sensor.mov':{state:'on',attributes:{}}},base:''});
 const st=CMS.m['c1']=CMS.m['c1']||{};st.on=false;st.dis=false;
 try{camMon()}catch(e){o.camErr=e.message}
 o.camFreeze={on:st.on,dis:st.dis};
 // dopo 5 s senza tocco: ricompare quanto basta (freeze finito)
 FZ.t=Date.now()-6000;o.fzOff=fzOn();
 await new Promise(r=>setTimeout(r,400));o.badgeEnd=document.getElementById('fzb').style.display;
 // telecamera senza freeze: si apre
 st.on=false;st.dis=false;try{camMon()}catch(e){o.camErr2=e.message}
 o.camFree={on:st.on,dis:st.dis};
 // freeze spento: niente blocco
 FZ.on=false;document.body.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));FW.last={};o.spento=followTrigger(g,0);
 FW.alerts.forEach(a=>clearTimeout(a.timer));FW.alerts.clear();FZ.on=true;
 // in Edit non si attiva
 liveMode=false;FZ.t=0;document.body.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));o.edit=FZ.t;liveMode=true;
 // pointermove senza tasto non conta
 FZ.t=0;document.body.dispatchEvent(new PointerEvent('pointermove',{bubbles:true,buttons:0}));o.mv0=FZ.t;document.body.dispatchEvent(new PointerEvent('pointermove',{bubbles:true,buttons:1}));o.mv1=FZ.t>0;
 return o});
console.log(JSON.stringify(r));
T('default: attivo, 3D 5 s, 2D 5 s',r.def.on&&r.def.s3===5&&r.def.s2===5);
T('senza tocco il volo parte',r.noTouch==='volo');
T('dopo il tocco il volo è bloccato',/^freeze/.test(r.touch)&&r.alerts===0);
T('badge con i soli secondi visibile',/^flex\|[45] s$/.test(r.badge));
// (dalla 1.5.0 l'avviso «… · in attesa» lo mostra followScan: provato in 610_freeze_ripresa_evento.js)
T('telecamera durante il freeze: riquadro non aperto',r.camFreeze&&r.camFreeze.on===true&&r.camFreeze.dis===true);
T('dopo 5 s il freeze finisce e il badge sparisce',r.fzOff===false&&r.badgeEnd==='none');
T('telecamera senza freeze: si apre',r.camFree&&r.camFree.on===true&&r.camFree.dis===false);
T('freeze spento: nessun blocco',r.spento==='volo');
T('in Edit il tocco non attiva il freeze',r.edit===0);
T('pointermove senza tasto non conta, con tasto sì',r.mv0===0&&r.mv1===true);
T('nessun errore camMon',!r.camErr&&!r.camErr2);
// impostazioni
await pg.evaluate(()=>{const q=document.getElementById('fzn3');q.value='8';q.dispatchEvent(new Event('change'));const q2=document.getElementById('fzn2');q2.value='12';q2.dispatchEvent(new Event('change'));const s=document.getElementById('fzs');s.value='0';s.dispatchEvent(new Event('change'))});
const st=await pg.evaluate(()=>[localStorage.getItem('home3drone.freeze_s'),localStorage.getItem('home3drone.freeze'),FZ.s3,FZ.on,localStorage.getItem('home3drone.freeze_s2'),FZ.s2]);
T('impostazioni salvate (3D 8 s, 2D 12 s, No)',st[0]==='8'&&st[1]==='0'&&st[2]===8&&st[3]===false&&st[4]==='12'&&st[5]===12);

await pg.evaluate(()=>{FZ.on=true;FZ.s3=5;FZ.s2=10;liveMode=true/* qui 2D=10 solo per provare tempi diversi */});
const d=await pg.evaluate(()=>{const o={};on3=true;FZ.t=Date.now()-7000;o.t3=fzOn();on3=false;o.t2=fzOn();FZ.t=Date.now()-11000;o.t2b=fzOn();on3=true;return o});
T('3D: a 7 s il freeze è finito (5 s)',d.t3===false);T('2D: a 7 s è ancora attivo (10 s), a 11 s finito',d.t2===true&&d.t2b===false);
const pos=await pg.evaluate(()=>{FZ.t=Date.now();fzTick();const b=document.getElementById('fzp').getBoundingClientRect();return {r:b.right,b:b.bottom,W:innerWidth,H:innerHeight,t:document.getElementById('fzp').textContent,tip:document.getElementById('fzp').dataset.tip}});
T('badge piccolo in basso a destra',pos.r>pos.W-30&&pos.b>pos.H-60&&/^[0-9]+ s$/.test(pos.t));T('suggerimento «Freeze» sul badge',/^Freeze/.test(pos.tip));
console.log('errori:',l.join('|')||'nessuno');T('nessun errore di pagina',!l.length);
console.log(ko?'KO '+ko:'TUTTO OK');await b.close()})();
