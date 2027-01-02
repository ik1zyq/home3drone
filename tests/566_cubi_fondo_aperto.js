// v.1.1.1021 - Mobile a cubi: opzione «Fondo aperto» (si vede dall'altra parte); di partenza il fondo c'è
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const pg=await b.newPage({viewport:{width:1000,height:700}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{localStorage.clear()});await pg.goto('file://'+(process.env.H||'/mnt/user-data/outputs/index.html'));await pg.waitForTimeout(900);let ko=0;const t=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
const r=await pg.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));window.haConn=()=>({states:{},callService(){},callWS(){return Promise.resolve([])}});
 S.walls=[{id:'w',x1:0,y1:0,x2:600,y2:0,t:20,h:270}];S.devs=[{id:'c',type:'arr',ak:'cubi',av:'22',x:300,y:200,rot:0},{id:'d',type:'arr',ak:'cubi',av:'22',x:450,y:200,rot:0,fo:1}];
 if(liveMode)toggleLive();render();
 sel={k:'g',id:'c'};panel();await w(200);o.campo=/Fondo aperto/.test(document.getElementById('pn').innerText);o.chk0=(document.querySelector('#pn input[onchange*="setFo"]')||{}).checked;
 sel=null;
 toggle3D();await w(2500);fill3();draw3();await w(300);
 const hits=id=>{let G=null;v3.sc.traverse(x=>{if(x.userData&&x.userData.dev&&x.userData.dev.id===id)G=x});if(!G)return -1;G.updateMatrixWorld(true);const g=S.devs.find(x=>x.id===id),D=arD(g),a=G.localToWorld(new THREE.Vector3(-D.w/4,D.h/2,-150)),c=G.localToWorld(new THREE.Vector3(-D.w/4,D.h/2,150)),rc=new THREE.Raycaster(a,c.clone().sub(a).normalize(),0,500),m=[];G.traverse(y=>{if(y.isMesh)m.push(y)});return rc.intersectObjects(m,false).length};
 o.chiuso=hits('c');o.aperto=hits('d');
 sel={k:'g',id:'c'};setFo(true);sel=null;render();await w(300);fill3();draw3();await w(300);o.dopo=hits('c');o.fo=S.devs[0].fo;
 sel={k:'g',id:'c'};setFo(false);sel=null;render();await w(300);fill3();draw3();await w(300);o.torna=hits('c');o.fo2=S.devs[0].fo;
 return o});
t(r.campo&&r.chk0===false,'pannello: casella «Fondo aperto» spenta di partenza');t(r.chiuso>0,'3D: con il fondo, il raggio da dietro lo incontra ('+r.chiuso+')');t(r.aperto<r.chiuso,'3D: con fondo aperto il raggio incontra un oggetto in meno ('+r.aperto+' contro '+r.chiuso+')');
t(r.fo===1&&r.dopo===r.aperto,'attivando l\'opzione dal pannello il fondo sparisce ('+r.dopo+')');t(r.fo2===undefined&&r.torna===r.chiuso,'togliendola il fondo torna ('+r.torna+')');
t(!errs.length,'nessun errore JS '+errs.join('|'));console.log(JSON.stringify(r));console.log(ko?'KO':'TUTTO OK');await b.close()})();
