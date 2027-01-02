// v.202 - Area: colore da entità HA (stato -> colore) e flag Pulsa per regola. Regole, stato attuale nel pannello, aggiornamento dal vivo in 2D (haLive) e nel colore 3D, entità non trovata / senza HA, ritorno al colore del materiale. Chrome.
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const S={v:1,walls:[],openings:[],rooms:[{id:'a1',name:'Prato',rc:1,area:'erba',pts:[{x:100,y:100},{x:400,y:100},{x:400,y:300},{x:100,y:300}]}],devs:[],cur:0,floors:[{name:'Piano terra',h:270,elev:0}]};
const pg=await b.newPage({viewport:{width:1000,height:700}});const l=[];pg.on('pageerror',e=>l.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();(u.startsWith('file:')||u.startsWith('data:'))?r.continue():r.abort()});
await pg.addInitScript(s=>{localStorage.setItem('pianta-v1',JSON.stringify(s));window.__hs={states:{'switch.irrigazione':{state:'off',attributes:{}},'binary_sensor.pioggia':{state:'on',attributes:{}}}}},S);
await pg.goto('file:///mnt/user-data/outputs/index.html');await pg.waitForTimeout(1000);
await pg.evaluate(()=>{window.haConn=()=>window.__hs});
if(await pg.evaluate(()=>liveMode))await pg.evaluate(()=>toggleLive());
const w=ms=>pg.waitForTimeout(ms),out={};
const fill=()=>pg.evaluate(()=>{const p=[...document.querySelectorAll('#svg polygon')].find(x=>(x.getAttribute('fill')||'').startsWith('#'));return p&&p.getAttribute('fill')});
await pg.evaluate(()=>{view={s:1,x:0,y:0};sel={k:'r',id:'a1'};render();panel()});await w(250);
out.senzaEntita={colore:await fill(),sezione:await pg.evaluate(()=>document.getElementById('pn').innerText.includes('Colore da entità')),righeRegole:await pg.evaluate(()=>document.querySelectorAll('#pn input[list="dl_as"]').length)};
await pg.evaluate(()=>setAe('eid',0,'switch.irrigazione'));await w(250);
out.conEntita=await pg.evaluate(()=>({ae:JSON.stringify(S.rooms[0].ae),righeRegole:document.querySelectorAll('#pn input[list="dl_as"]').length,testo:(document.getElementById('pn').innerText.match(/Stato attuale:\s+\S+/)||[''])[0],opzioniEntita:document.querySelectorAll('#dl_ae option').length}));
out.spenta=await fill();
await pg.evaluate(()=>{window.__hs.states['switch.irrigazione'].state='on';haLive()});await w(250);out.accesa=await fill();
await pg.evaluate(()=>setAe('s',1,'off'));await pg.evaluate(()=>setAe('c',1,'#888888'));await pg.evaluate(()=>{window.__hs.states['switch.irrigazione'].state='off';haLive()});await w(250);out.regolaOff=await fill();
await pg.evaluate(()=>{window.__hs.states['switch.irrigazione'].state='unavailable';haLive()});await w(250);out.senzaRegola=await fill();
await pg.evaluate(()=>{window.__hs.states['switch.irrigazione'].state='ON';haLive()});await w(250);out.maiuscole=await fill();
// pannello aggiornato dal cambio stato? e entità inesistente
await pg.evaluate(()=>setAe('eid',0,'switch.nonce'));await w(250);out.nonTrovata={testo:await pg.evaluate(()=>(document.getElementById('pn').innerText.match(/Entità non trovata/)||[''])[0]),colore:await fill()};
await pg.evaluate(()=>setAe('eid',0,'switch.irrigazione'));await w(200);
// cancello la prima regola (stato vuoto) -> le altre restano?
await pg.evaluate(()=>setAe('s',0,''));await w(200);out.regoleDopoCancella=await pg.evaluate(()=>JSON.stringify(S.rooms[0].ae.rl));
// 3D finto: colore regola
out.t3d=await pg.evaluate(()=>{const o={};const O=function(){this.position={x:0,y:0,z:0};this.rotation={};this.userData={};this.children=[];this.add=function(c){this.children.push(c)}};
 window.THREE={Group:function(){O.call(this)},Mesh:function(g,m){O.call(this);this.geometry=g;this.material=m},Shape:function(p){this.holes=[]},Path:function(p){},Vector2:function(x,y){},ExtrudeGeometry:function(){},MeshStandardMaterial:function(op){this.op=op},CanvasTexture:function(c){this.c=c;this.repeat={set(){}}},RepeatWrapping:1,EdgesGeometry:function(){},LineSegments:function(){O.call(this)}};
 v3={ed:false};sel=null;const A=S.rooms[0];A.ae={eid:'switch.irrigazione',rl:[{s:'on',c:'#3a9bff'},{s:'off',c:'#888888'}]};window.__hs.states['switch.irrigazione'].state='on';
 let m1;area3({add:m=>{m1=m}},A,{},0,{});o.on=areaCol(A);window.__hs.states['switch.irrigazione'].state='off';let m2;area3({add:m=>{m2=m}},A,{},0,{});o.off=areaCol(A);
 o.texDiverse=m1.material.op.map!==m2.material.op.map;return o});
// senza HA
await pg.evaluate(()=>{window.haConn=()=>null;sel={k:'r',id:'a1'};S.rooms[0].ae={eid:'switch.irrigazione',rl:[{s:'on',c:'#3a9bff'}]};render();panel()});await w(200);out.senzaHA={colore:await fill(),testo:await pg.evaluate(()=>(document.getElementById('pn').innerText.match(/Senza collegamento a Home Assistant/)||[''])[0])};
// copia mantiene l'entità; Torna stanza la toglie
out.copia=await pg.evaluate(()=>{sel={k:'r',id:'a1'};ms=[];copySel();pasteClip(50,50);const n=S.rooms[S.rooms.length-1];return{eidCopia:n.ae&&n.ae.eid,tot:S.rooms.length}});
out.tornaStanza={rimosso:await pg.evaluate(()=>typeof window.areaOff==='undefined')};
// ---- flag Pulsa ----
await pg.evaluate(()=>{window.haConn=()=>window.__hs;sel={k:'r',id:'a1'};ms=[];S.rooms[0].area='erba';S.rooms[0].ae={eid:'switch.irrigazione',rl:[{s:'on',c:'#3a9bff'},{s:'off',c:'#888888'}]};window.__hs.states['switch.irrigazione'].state='on';haSg=null;render();panel()});await w(250);
const anim=()=>pg.evaluate(()=>document.querySelectorAll('#svg animate[attributeName="fill-opacity"]').length);
out.pulsa={caselle:await pg.evaluate(()=>document.querySelectorAll('#pn input[type=checkbox]').length),animSenzaFlag:await anim()};
await pg.evaluate(()=>setAe('p',0,true));await w(250);out.pulsa.regola=await pg.evaluate(()=>JSON.stringify(S.rooms[0].ae.rl[0]));out.pulsa.animConFlag=await anim();out.pulsa.casellaSpuntata=await pg.evaluate(()=>document.querySelectorAll('#pn input[type=checkbox]:checked').length);
await pg.evaluate(()=>{window.__hs.states['switch.irrigazione'].state='off';haLive()});await w(250);out.pulsa.animAltraRegola=await anim();
await pg.evaluate(()=>{window.__hs.states['switch.irrigazione'].state='on';haLive();toggleLive()});await w(300);out.pulsa.animInLive=await anim();await pg.evaluate(()=>toggleLive());await w(200);
await pg.evaluate(()=>{sel={k:'r',id:'a1'};ms=[];setAe('p',0,false)});await w(200);out.pulsa.animTolto=await anim();out.pulsa.regolaSenzaP=await pg.evaluate(()=>JSON.stringify(S.rooms[0].ae.rl[0]));
out.pulsa3d=await pg.evaluate(()=>{const o={};const O=function(){this.position={x:0,y:0,z:0};this.rotation={};this.userData={};this.children=[];this.add=function(c){this.children.push(c)}};
 window.THREE={Group:function(){O.call(this)},Mesh:function(g,m){O.call(this);this.geometry=g;this.material=m},Shape:function(){this.holes=[]},Path:function(){},Vector2:function(){},ExtrudeGeometry:function(){},MeshStandardMaterial:function(op){this.op=op},CanvasTexture:function(c){this.c=c;this.repeat={set(){}}},RepeatWrapping:1,EdgesGeometry:function(){},LineSegments:function(){O.call(this)}};
 sel=null;const A=S.rooms[0];v3={ed:false,xm:[]};A.ae.rl[0].p=1;window.__hs.states['switch.irrigazione'].state='on';let m1;area3({add:m=>{m1=m}},A,{},0,{});o.conFlag={xm:v3.xm.length,emissive:m1.material.op.emissive,intensita:m1.material.op.emissiveIntensity,voce:v3.xm[0]&&v3.xm[0].a};
 v3.xm=[];window.__hs.states['switch.irrigazione'].state='off';area3({add:m=>{}},A,{},0,{});o.altraRegola={xm:v3.xm.length};
 v3.xm=[];A.ae.rl[0].p=0;window.__hs.states['switch.irrigazione'].state='on';let m3;area3({add:m=>{m3=m}},A,{},0,{});o.senzaFlag={xm:v3.xm.length,emissive:m3.material.op.emissive||null};return o});
console.log(JSON.stringify(out,null,1));console.log('errori:',l.join('|')||'nessuno');await b.close()})();
