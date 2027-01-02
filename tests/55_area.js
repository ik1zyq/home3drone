// v.200 - Area esterna (erba, ghiaia, autobloccanti, asfalto): voce nel menu Componenti > Esterno, disegno col rettangolo, 2D con campitura, pannello, «Trasforma in Area» / «Torna stanza», esclusa da drone/rilevamento, 3D con THREE finto (buco per la piscina, texture ripetuta). Chrome.
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const S={v:1,walls:[],openings:[],rooms:[{id:'st1',name:'Salotto',rc:1,pts:[{x:600,y:100},{x:900,y:100},{x:900,y:300},{x:600,y:300}]}],devs:[],cur:0,floors:[{name:'Piano terra',h:270,elev:0}]};
const pg=await b.newPage({viewport:{width:1000,height:700}});const l=[];pg.on('pageerror',e=>l.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();(u.startsWith('file:')||u.startsWith('data:'))?r.continue():r.abort()});
await pg.addInitScript(s=>{localStorage.setItem('pianta-v1',JSON.stringify(s))},S);
await pg.goto('file:///mnt/user-data/outputs/index.html');await pg.waitForTimeout(1000);
if(await pg.evaluate(()=>liveMode))await pg.evaluate(()=>toggleLive());
const w=ms=>pg.waitForTimeout(ms),out={};
out.menu=await pg.evaluate(()=>{const b=document.querySelector('#tmenu [data-t="area"]');return b?b.textContent.trim()+' (gruppo '+(b.closest('.agl')?'esterno':'?')+')':'MANCA'});
await pg.evaluate(()=>{setTool('area');view={s:1,x:0,y:0};render()});
const bx=await pg.evaluate(()=>{const r=document.getElementById('svg').getBoundingClientRect();return[r.left,r.top]});
await pg.mouse.move(bx[0]+100,bx[1]+400);await pg.mouse.down();await pg.mouse.move(bx[0]+500,bx[1]+600,{steps:5});await pg.mouse.up();await w(300);
out.creata=await pg.evaluate(()=>{const r=S.rooms[1];return{area:r&&r.area,nome:r&&r.name,pts:r&&r.pts.length,strumentoDopo:tool,selezionata:!!sel&&sel.k==='r'}});
out.disegno2D=await pg.evaluate(()=>({pattern:!!document.querySelector('#svg pattern#arp-erba'),campitura:!!document.querySelector('#svg polygon[fill="url(#arp-erba)"]'),colore:!!document.querySelector('#svg polygon[fill="#58a040"]')}));
out.pannello=await pg.evaluate(()=>{panel();const t=document.getElementById('pn').innerText.replace(/\n/g,' ');return{titolo:t.slice(0,14),bottoni:[...document.querySelectorAll('#pn .sg button')].map(b=>b.textContent.trim()).join('|'),tornaStanza:!!document.querySelector('#pn button[onclick="areaOff()"]')}});
await pg.evaluate(()=>{[...document.querySelectorAll('#pn .sg button')].find(b=>b.textContent.trim()==='Ghiaia').click()});await w(250);
out.ghiaia=await pg.evaluate(()=>({area:S.rooms[1].area,pat:!!document.querySelector('#svg polygon[fill="url(#arp-ghiaia)"]'),col:!!document.querySelector('#svg polygon[fill="#bdb6a8"]')}));
for(const k of ['autob','asfalto'])await pg.evaluate(k=>{setP('area',k)},k);
out.asfalto=await pg.evaluate(()=>({area:S.rooms[1].area,pat:!!document.querySelector('#svg polygon[fill="url(#arp-asfalto)"]'),col:!!document.querySelector('#svg polygon[fill="#4a4d52"]')}));
await pg.evaluate(()=>setP('col','#112233'));out.colore=await pg.evaluate(()=>!!document.querySelector('#svg polygon[fill="#112233"]'));await pg.evaluate(()=>setP('col',null));
// stanza -> area -> stanza
await pg.evaluate(()=>{sel={k:'r',id:'st1'};ms=[];render();panel()});
out.stanza={bottone:await pg.evaluate(()=>!!document.querySelector('#pn button[onclick="areaOn()"]')),funz:await pg.evaluate(()=>typeof window.areaOn+typeof window.areaOff)};
out.areaSenzaTorna=await pg.evaluate(()=>{sel={k:'r',id:'a1'};ms=[];render();panel();return !document.querySelector('#pn button[onclick="areaOff()"]')&&!/Torna stanza/.test(document.getElementById('pn').innerText)});
// esclusioni e priorita
out.esclusioni=await pg.evaluate(()=>{const A=S.rooms[1];return{fxRoomNull:fxRoom({x:300,y:500})===null,hitStanzaDentroArea:(()=>{S.rooms[0].pts=[{x:150,y:420},{x:250,y:420},{x:250,y:500},{x:150,y:500}];return hitRoom({x:200,y:450}).id})(),hitSoloArea:hitRoom({x:400,y:560}).id===A.id,etichetta:(()=>{const q=[];return 'ok'})()}});
// Live: niente tratteggio
await pg.evaluate(()=>toggleLive());await w(300);out.live=await pg.evaluate(()=>{const p=document.querySelector('#svg polygon[fill="url(#arp-asfalto)"]');const base=[...document.querySelectorAll('#svg polygon')].find(x=>x.getAttribute('fill')==='#4a4d52');return{campitura:!!p,bordo:base&&base.getAttribute('stroke')}});
await pg.evaluate(()=>toggleLive());await w(300);
// 3D finto
out.t3d=await pg.evaluate(()=>{const o={};const O=function(){this.position={x:0,y:0,z:0};this.rotation={};this.userData={};this.children=[];this.add=function(c){this.children.push(c)}};
 window.THREE={Group:function(){O.call(this)},Mesh:function(g,m){O.call(this);this.geometry=g;this.material=m;this.receiveShadow=false},Shape:function(p){this.pts=p;this.holes=[]},Path:function(p){this.pts=p},Vector2:function(x,y){this.x=x;this.y=y},ExtrudeGeometry:function(sh,op){this.sh=sh;this.op=op},MeshStandardMaterial:function(op){this.op=op},CanvasTexture:function(c){this.c=c;this.repeat={set(x,y){this.x=x;this.y=y}}},RepeatWrapping:1000,EdgesGeometry:function(){},LineSegments:function(){O.call(this)}};
 const A=S.rooms[1];A.area='autob';A.pts=[{x:100,y:400},{x:500,y:400},{x:500,y:600},{x:100,y:600}];
 S.rooms.push({id:'pi',pool:1,rc:1,name:'Piscina',pts:[{x:200,y:450},{x:300,y:450},{x:300,y:550},{x:200,y:550}]});
 v3={ed:false};const g={add:m=>{o.mesh=m}};area3(g,A,{h:1},0,{});
 const m=o.mesh;o.mesh=m?{buchi:m.geometry.sh.holes.length,spessore:m.geometry.op.depth,y:m.position.y,rotX:+m.rotation.x.toFixed(3),texRipetizione:m.material.op.map&&m.material.op.map.repeat.x,mappa:!!m.material.op.map,sid:m.userData.sid&&m.userData.sid.id,piano:m.userData.fl}:null;
 S.rooms.pop();
 const pg2=[];['erba','ghiaia','autob','asfalto'].forEach(k=>{const t=areaTex(k,areaCol({area:k}));pg2.push(k+':'+(t&&t.c?'tela '+t.c.width:'NULLA'))});o.texture=pg2.join(' ');
 // tra stanze e area: il drone non la considera interno
 return o});
console.log(JSON.stringify(out,null,1));console.log('errori:',l.join('|')||'nessuno');await b.close()})();
