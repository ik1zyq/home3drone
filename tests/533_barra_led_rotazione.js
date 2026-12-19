// v.1.1.963: barra LED: maniglia di rotazione (2D e 3D); il pannello ha Rotazione e Lunghezza una sola volta
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const pg=await b.newPage({viewport:{width:1200,height:800}});let ko=0;const T=(c,m)=>{console.log((c?'OK   ':'KO   ')+m);if(!c)ko=1};const errs=[];pg.on('pageerror',e=>errs.push(e.message));
const S0={v:1,walls:[{id:'a',x1:0,y1:0,x2:400,y2:0,t:20},{id:'b',x1:400,y1:0,x2:400,y2:300,t:20},{id:'c',x1:400,y1:300,x2:0,y2:300,t:20},{id:'d',x1:0,y1:300,x2:0,y2:0,t:20}],openings:[],rooms:[],devs:[{id:'l1',type:'led',x:200,y:150,h:200}]};
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')?r.continue():r.abort()});
await pg.addInitScript(s=>localStorage.setItem('pianta-v1',JSON.stringify(s)),S0);await pg.goto('file:///mnt/user-data/outputs/index.html?edit=1');await pg.waitForTimeout(1200);
await pg.evaluate(()=>{sel={k:'g',id:'l1'};render();panel()});await pg.waitForTimeout(300);
T(await pg.evaluate(()=>dirOK(S.devs[0])),'la barra LED ha la maniglia di rotazione');
const pt=await pg.evaluate(()=>{const q=dirPt(S.devs[0]);return[q.x,q.y]});T(Math.abs(pt[1]-150)<1&&pt[0]>200,'a rotazione 0 la maniglia sta in linea con la barra, oltre la sua estremità ('+pt.map(Math.round)+')');
const sc=()=>pg.evaluate(()=>{const q=dirPt(S.devs[0]),r=svg.getBoundingClientRect(),m=(x,y)=>({x:r.left+(x-view.x)*view.s,y:r.top+(y-view.y)*view.s});return{h:m(q.x,q.y),c:m(200,150)}});
let s=await sc();await pg.mouse.move(s.h.x,s.h.y);await pg.mouse.down();await pg.mouse.move(s.c.x,s.c.y+80,{steps:8});await pg.mouse.up();await pg.waitForTimeout(300);
let rot=await pg.evaluate(()=>S.devs[0].rot);T(rot===90,'trascinando la maniglia in basso la barra ruota a 90° ('+rot+')');
const ln=await pg.evaluate(()=>{const g=document.querySelector('#svg')?document.querySelectorAll('line'):[];return[...g].some(l=>{const x1=+l.getAttribute('x1'),x2=+l.getAttribute('x2'),y1=+l.getAttribute('y1'),y2=+l.getAttribute('y2');return Math.abs(x1-x2)<1&&Math.abs(y2-y1)>50})});T(ln,'in 2D la barra ora è verticale');
/* pannello */
const f=await pg.evaluate(()=>({rot:[...document.querySelectorAll('#panel label,.panel label,label')].some(l=>/^Rotazione/.test(l.textContent.trim())),len:[...document.querySelectorAll('label')].some(l=>/^Lunghezza/.test(l.textContent.trim()))}));const cnt=await pg.evaluate(()=>({r:[...document.querySelectorAll('label')].filter(l=>/^Rotazione/.test(l.textContent.trim())).length,l:[...document.querySelectorAll('label')].filter(l=>/^Lunghezza/.test(l.textContent.trim())).length}));T(cnt.r===1&&cnt.l===1,'il pannello ha Rotazione e Lunghezza una volta sola ('+JSON.stringify(cnt)+')');
await pg.evaluate(()=>{setN('rot','45',0,359);setN('len','250',10,1000)});await pg.waitForTimeout(200);
const v=await pg.evaluate(()=>[S.devs[0].rot,S.devs[0].len]);T(v[0]===45&&v[1]===250,'valori dal pannello: rotazione 45°, lunghezza 250 cm ('+v+')');
/* 3D */
await pg.addScriptTag({path:'/mnt/user-data/outputs/three.min.js'});await pg.click('#b3 button[data-m="3d"]');await pg.waitForTimeout(1800);
await pg.evaluate(()=>{sel={k:'g',id:'l1'}});await pg.waitForTimeout(600);
T(await pg.evaluate(()=>{try{return!!(v3&&v3.hg&&v3.hg.visible)}catch(e){return false}}),'in 3D la maniglia di rotazione è visibile');
T(errs.length===0,'nessun errore '+errs);await b.close();process.exit(ko)})();
