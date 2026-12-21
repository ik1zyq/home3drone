// v.1.1.995/997 - auto SUV verde e cane giallo in 3D (forme piene, 2 oggetti), cane solo con casella «Figura animale» + entita «Animale»; persona invariata (Chrome, 3D vero)
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const S0={v:1,walls:[{id:'w1',x1:0,y1:0,x2:1200,y2:0,t:20,h:270},{id:'w2',x1:1200,y1:0,x2:1200,y2:900,t:20,h:270},{id:'w3',x1:1200,y1:900,x2:0,y2:900,t:20,h:270},{id:'w4',x1:0,y1:900,x2:0,y2:0,t:20,h:270}],openings:[],rooms:[],devs:[
  {id:'c1',type:'cam',x:1000,y:800,cdir:270,fg:'p',fgv:1,fga:1,det:{a:'binary_sensor.cane'},eid:'camera.x'},
  {id:'c2',type:'cam',x:200,y:100,cdir:180,fga:1,det:{a:'binary_sensor.gatto'},eid:'camera.y'},
  {id:'c3',type:'cam',x:600,y:100,cdir:180,eid:'camera.z'},
  {id:'c4',type:'cam',x:900,y:100,cdir:180,det:{a:'binary_sensor.volpe'},eid:'camera.w'}]};
 const pg=await b.newPage({viewport:{width:1100,height:800}});const logs=[];pg.on('pageerror',e=>logs.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED/.test(m.text()))logs.push(m.text())});
 await pg.route('**/*',r=>{const u=r.request().url();if(u.startsWith('file:')||u.startsWith('data:'))r.continue();else r.abort()});
 await pg.addInitScript(s=>{localStorage.setItem('pianta-v1',JSON.stringify(s))},S0);
 await pg.goto('file:///mnt/user-data/outputs/index.html');await pg.waitForTimeout(1200);
 if(await pg.evaluate(()=>typeof liveMode!=='undefined'&&liveMode))await pg.evaluate(()=>toggleLive());
 await pg.evaluate(()=>{toggle3D()});await pg.waitForTimeout(2500);
 const r=await pg.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));
  const F=(id,k)=>v3.fg.find(e=>e.g.id===id&&e.k===k);
  o.figure=v3.fg.map(e=>e.g.id+':'+e.k).sort().join(',');
  o.oggetti=v3.fg.map(e=>e.G.children.length);o.matcapDiversi=new Set([fgMc('p').uuid,fgMc('v').uuid,fgMc('a').uuid]).size===3;
  o.dim=['p','v','a'].map(k=>{const e=v3.fg.find(x=>x.k===k);const g=e.G.children[1].geometry;g.computeBoundingBox();const z=g.boundingBox.getSize(new THREE.Vector3());return[k,Math.round(z.x),Math.round(z.y),Math.round(z.z)]});o.colori=['p','v','a'].map(k=>FGK[k].c).join(' ');
  const show=async(id,k,d,ph)=>{CSIM.c1=CSIM.c2=null;CSIM[id]={k:[k],t:Date.now()+60000};await w(1600);const e=F(id,k),P=e.G.position;v3.t.set(P.x,k==='v'?40:60,P.z);v3.d=d;v3.th=.9;v3.ph=ph;draw3();await w(500);return{a:+e.a.toFixed(2),vis:e.G.visible,ry:+e.G.rotation.y.toFixed(2)}};
  o.persona=await show('c1','p',330,.9);window.__shot1=1;return o});
 await pg.screenshot({path:'fg_t1.png',clip:{x:150,y:100,width:500,height:600}});
 const r2=await pg.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms)),F=(id,k)=>v3.fg.find(e=>e.g.id===id&&e.k===k);
  CSIM.c1={k:['v'],t:Date.now()+60000};await w(1600);let e=F('c1','v'),P=e.G.position;v3.t.set(P.x,40,P.z);v3.d=1100;v3.th=.9;v3.ph=.8;draw3();await w(500);o.auto={a:+e.a.toFixed(2),vis:e.G.visible,altrePersona:F('c1','p').G.visible};return o});
 await pg.screenshot({path:'fg_t2.png',clip:{x:50,y:100,width:700,height:600}});
 const r3=await pg.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms)),F=(id,k)=>v3.fg.find(e=>e.g.id===id&&e.k===k);
  CSIM.c1={k:[],t:0};CSIM.c2={k:['a'],t:Date.now()+60000};await w(1600);let e=F('c2','a'),P=e.G.position;v3.t.set(P.x,40,P.z);v3.d=380;v3.th=.9;v3.ph=.8;draw3();await w(500);o.cane={a:+e.a.toFixed(2),vis:e.G.visible,soloAnimale:!F('c2','p')&&!F('c2','v')};return o});
 await pg.screenshot({path:'fg_t3.png',clip:{x:150,y:100,width:500,height:600}});
 let ok=true;const t=(n,c)=>{console.log((c?'OK  ':'KO  ')+n);if(!c)ok=false};
 t('c1: persona, auto e cane; c2: solo cane; c3 (senza entita) e c4 (entita ma casella spenta): niente',r.figure==='c1:a,c1:p,c1:v,c2:a');
 t('ogni figura = 2 oggetti',r.oggetti.every(n=>n===2));t('tre ombreggiature diverse (rosso, verde, giallo)',r.matcapDiversi);
 t('persona accesa e visibile',r.persona.a>.5&&r.persona.vis);t('auto accesa, persona spenta',r2.auto.a>.5&&r2.auto.vis&&!r2.auto.altrePersona);
 t('cane acceso con la casella «Figura animale», senza persona ne auto',r3.cane.a>.5&&r3.cane.vis&&r3.cane.soloAnimale);const D=Object.fromEntries(r.dim.map(a=>[a[0],a.slice(1)]));t('proporzioni: persona alta 170-180 cm',D.p[1]>=170&&D.p[1]<=180);t('proporzioni: SUV lungo 440-470, alto 160-175, largo meno di 200',D.v[0]>=440&&D.v[0]<=470&&D.v[1]>=160&&D.v[1]<=175&&D.v[2]<200);t('proporzioni: cane alto 60-80, lungo 110-145 (grandezza reale)',D.a[1]>=60&&D.a[1]<=80&&D.a[0]>=110&&D.a[0]<=145);t('nessun errore JS',!logs.length);
 console.log(JSON.stringify([r,r2,r3]),logs.join('|'));console.log(ok?'TUTTO OK':'KO');await b.close();
})();
