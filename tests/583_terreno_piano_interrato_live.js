// v.1.1.1046 - il terreno e trasparente quando in 3D si sceglie un piano sotto il suolo (anche in Live), con l'interruttore spento
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
let ko=0;const t=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
const pg=await b.newPage({viewport:{width:900,height:620}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{try{localStorage.clear()}catch(e){}});
await pg.goto('file://'+(process.env.H||'/mnt/user-data/outputs/index.html')+'?edit');await pg.waitForTimeout(1200);
await pg.evaluate(async()=>{const sq=(n,x0,y0,x1,y1)=>[{id:'a'+n,x1:x0,y1:y0,x2:x1,y2:y0,t:20},{id:'b'+n,x1:x1,y1:y0,x2:x1,y2:y1,t:20},{id:'c'+n,x1:x1,y1:y1,x2:x0,y2:y1,t:20},{id:'d'+n,x1:x0,y1:y1,x2:x0,y2:y0,t:20}];
 S.walls=sq(1,0,0,500,400);S.rooms=[{id:'r1',name:'Salone',pts:[{x:0,y:0},{x:500,y:0},{x:500,y:400},{x:0,y:400}]}];addFloor(-1);S.walls=sq(2,0,0,300,300);S.rooms=[{id:'r2',name:'Cantina',pts:[{x:0,y:0},{x:300,y:0},{x:300,y:300},{x:0,y:300}]}];setFloor(S.floors.findIndex(f=>f.elev===0))});
// passa in Live
await pg.evaluate(()=>{liveMode=true;try{document.getElementById('bLive')&&document.getElementById('bLive').click()}catch(e){}});
await pg.evaluate(()=>toggle3D());await pg.waitForTimeout(1800);
const R=(fm,fl,gt)=>pg.evaluate(async({fm,fl,gt})=>{const w=ms=>new Promise(r=>setTimeout(r,ms));v3.sky=true;v3.vis=null;v3.fm=fm;LV.fl=fl==='all'?'all':fl;v3.gt=gt;fill3(true);draw3();await w(300);return{op:v3.ground.material.opacity,live:!!liveMode}},{fm,fl,gt});
const i0=await pg.evaluate(()=>S.floors.findIndex(f=>f.elev===0)),im=await pg.evaluate(()=>S.floors.findIndex(f=>f.elev<0));
let r=await R('upto',im,false);t(r.op<1,'Fino al piano scelto = piano interrato, interruttore spento: trasparente ('+r.op+')');
r=await R('one',im,false);t(r.op<1,'Solo il piano scelto = piano interrato: trasparente ('+r.op+')');
r=await R('upto',i0,false);t(r.op===1,'piano a quota zero, interruttore spento: terreno pieno ('+r.op+')');
r=await R('all','all',false);t(r.op===1,'Tutti i piani, interruttore spento: decide l\'interruttore, pieno ('+r.op+')');
r=await R('exp','all',false);t(r.op===1,'vista esplosa, interruttore spento: pieno ('+r.op+')');
r=await R('upto',i0,true);t(r.op<1,'piano a quota zero, interruttore acceso: trasparente ('+r.op+')');
r=await R('all','all',true);t(r.op<1,'Tutti, interruttore acceso: trasparente ('+r.op+')');
t(errs.length===0,'nessun errore JS '+errs.join('|'));await b.close();process.exit(ko)})();
