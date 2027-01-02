// v.1.1.1044 - scala: maniglia tonda di rotazione in pianta (Edit)
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
let ko=0;const t=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
const pg=await b.newPage({viewport:{width:1000,height:700}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{try{localStorage.clear()}catch(e){}});
await pg.goto('file://'+(process.env.H||'/mnt/user-data/outputs/index.html')+'?edit');await pg.waitForTimeout(1200);
const pos=async(tp)=>pg.evaluate((tp)=>{S.walls=[{id:'a',x1:0,y1:0,x2:600,y2:0,t:20}];ST().length=0;const s={id:'s1',x:300,y:300,w:90,l:300,l2:300,t:tp,d:1,a:0};if(tp==='c')s.dm=160;ST().push(s);sel={k:'s',id:'s1'};setTool('sel');render();
 const r=svg.getBoundingClientRect(),P=q=>({x:r.left+(q.x-view.x)*view.s,y:r.top+(q.y-view.y)*view.s});const q=stRotPt(s);
 return{h:P(q),c:P({x:s.x,y:s.y}),n:document.querySelectorAll('[data-strot]').length,nsz:document.querySelectorAll('[data-asz]').length,d:Math.hypot(q.x-s.x,q.y-s.y)}},tp);
for(const tp of ['s','l','u','c']){
 const o=await pos(tp);t(o.n===1,tp+': la maniglia di rotazione c\'è ('+o.n+') insieme a '+o.nsz+' maniglie di misura');
 // trascina la maniglia verso destra: la scala deve guardare a est (90°)
 await pg.mouse.move(o.h.x,o.h.y);await pg.mouse.down();await pg.mouse.move(o.c.x+120,o.c.y,{steps:6});await pg.mouse.up();await pg.waitForTimeout(150);
 const a=await pg.evaluate(()=>ST()[0].a);t(a===90,tp+': trascinata a destra la scala va a 90° ('+a+')');
 // la maniglia segue la scala
 const o2=await pg.evaluate(()=>{const s=ST()[0],q=stRotPt(s);return{dx:q.x-s.x,dy:q.y-s.y}});t(o2.dx>0&&Math.abs(o2.dy)<1,tp+': la maniglia segue la scala (a destra del centro)');
 await pg.evaluate(()=>undo());const a2=await pg.evaluate(()=>ST()[0]&&ST()[0].a);t(a2===0||a2===undefined,tp+': annulla riporta a 0° ('+a2+')');
}
// non si sovrappone alla maniglia di lunghezza
const o=await pos('s');const sz=await pg.evaluate(()=>{const s=ST()[0];const I=szInfo(s),q=arSzPt(s,'d',I),r=stRotPt(s);return Math.hypot(q.x-r.x,q.y-r.y)});t(sz>20,'distante dalla maniglia della lunghezza ('+Math.round(sz)+' cm)');
// sulle ruote 3D e in Live niente maniglie
await pg.evaluate(()=>{liveMode=true;render()});const nl=await pg.evaluate(()=>document.querySelectorAll('[data-strot]').length);t(nl===0,'in Live non compare');
t(errs.length===0,'nessun errore JS '+errs.join('|'));await b.close();process.exit(ko)})();
