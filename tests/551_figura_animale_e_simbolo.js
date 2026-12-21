// v.1.1.997 - casella «Figura animale» nel pannello; in 3D il simbolo del rilevamento sparisce quando c'e la figura (Chrome, 3D vero)
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const S0={v:1,walls:[{id:'w1',x1:0,y1:0,x2:1200,y2:0,t:20,h:270},{id:'w2',x1:1200,y1:0,x2:1200,y2:900,t:20,h:270},{id:'w3',x1:1200,y1:900,x2:0,y2:900,t:20,h:270},{id:'w4',x1:0,y1:900,x2:0,y2:0,t:20,h:270}],openings:[],rooms:[],devs:[
  {id:'c1',type:'cam',x:600,y:800,cdir:270,fg:'p',det:{p:'binary_sensor.p',m:'binary_sensor.m'},eid:'camera.x'},
  {id:'c2',type:'cam',x:200,y:800,cdir:270,det:{p:'binary_sensor.p2',a:'binary_sensor.a2'},eid:'camera.y'},
  {id:'c3',type:'cam',x:900,y:800,cdir:270,eid:'camera.z'}]};
 const pg=await b.newPage({viewport:{width:1100,height:800}});const logs=[];pg.on('pageerror',e=>logs.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED/.test(m.text()))logs.push(m.text())});
 await pg.route('**/*',r=>{const u=r.request().url();if(u.startsWith('file:')||u.startsWith('data:'))r.continue();else r.abort()});
 await pg.addInitScript(s=>{localStorage.setItem('pianta-v1',JSON.stringify(s))},S0);
 await pg.goto('file:///mnt/user-data/outputs/index.html');await pg.waitForTimeout(1200);
 if(await pg.evaluate(()=>typeof liveMode!=='undefined'&&liveMode))await pg.evaluate(()=>toggleLive());
 await pg.evaluate(()=>{toggle3D()});await pg.waitForTimeout(2500);
 const r=await pg.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));
  const cnt=id=>{let n=0;v3.sc.traverse(x=>{if(x.userData&&x.userData.camvol===id){x.traverse(y=>{if(y.isSprite)n++})}});return n};
  const run=async(id,k)=>{['c1','c2','c3'].forEach(i=>CSIM[i]=null);CSIM[id]={k,t:Date.now()+60000};sel={k:'g',id};fill3();draw3();await w(600);return cnt(id)};
  o.fgPersona=await run('c1',['p']);o.fgPersonaMov=await run('c1',['p','m']);o.mov=await run('c1',['m']);
  o.senzaFigura=await run('c2',['p']);
  o.animaleSenzaCasella=await run('c2',['a']);
  const g2=S.devs.find(x=>x.id==='c2');g2.fga=1;o.animaleConCasella=await run('c2',['a']);
  sel={k:'g',id:'c2'};panel();o.panel2=(document.querySelector('#panel,.panel,body')||document.body).innerHTML;
  return o});
 const h2=r.panel2;delete r.panel2;
 let ok=true;const t=(n,c)=>{console.log((c?'OK  ':'KO  ')+n);if(!c)ok=false};
 t('persona con figura: niente simbolo',r.fgPersona===0);
 t('persona + movimento: resta solo il simbolo di movimento',r.fgPersonaMov===1);
 t('movimento (nessuna figura): simbolo presente',r.mov===1);
 t('persona senza casella figura: simbolo presente',r.senzaFigura===1);
 t('animale con entita ma senza casella: simbolo presente',r.animaleSenzaCasella===1);
 t('animale con casella: niente simbolo (c\'e il cane)',r.animaleConCasella===0);
 t('pannello: casella «Figura animale» presente e spuntata',/Figura animale/.test(h2)&&/checked[^>]*onchange="setP\('fga'/.test(h2));
 t('nessun errore JS',!logs.length);
 console.log(JSON.stringify(r),logs.join('|'));console.log(ok?'TUTTO OK':'KO');await b.close();
})();
