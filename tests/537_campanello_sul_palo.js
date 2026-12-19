// v.1.1.972/974: il campanello video su un palo sta a 10 cm dal palo con una staffa corta; la telecamera normale mantiene la sua staffa
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const pg=await b.newPage({viewport:{width:1000,height:700}});let ko=0;const T=(c,m)=>{console.log((c?'OK   ':'KO   ')+m);if(!c)ko=1};const errs=[];pg.on('pageerror',e=>errs.push(e.message));
const S0={v:1,walls:[{id:'a',x1:0,y1:0,x2:400,y2:0,t:20}],openings:[],rooms:[],devs:[{id:'p',type:'palo',x:200,y:200,h:300,pd:10},{id:'c1',type:'cam',x:200,y:200,h:150,bell:true},{id:'p2',type:'palo',x:300,y:200,h:300,pd:10},{id:'c2',type:'cam',x:300,y:200,h:150}]};
await pg.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
await pg.addInitScript(s=>localStorage.setItem('pianta-v1',JSON.stringify(s)),S0);await pg.goto('file:///mnt/user-data/outputs/index.html?edit=1');await pg.waitForTimeout(1200);
const o=await pg.evaluate(()=>[camOff(S.devs[1]),camOff(S.devs[3])]);
T(Math.abs(o[0]-15)<.01,'campanello: a 10 cm dalla superficie del palo (distanza dal centro '+o[0]+' cm)');
T(Math.abs(o[1]-40.4)<.01,'telecamera normale: resta con la staffa ('+o[1]+' cm)');
await pg.addScriptTag({path:'/mnt/user-data/outputs/three.min.js'});await pg.click('#b3 button[data-m="3d"]');await pg.waitForTimeout(1800);
const d=await pg.evaluate(()=>{const r=[];v3.sc.traverse(o=>{if(o.userData&&o.userData.camBody){const w=new THREE.Vector3();o.getWorldPosition(w);r.push(Math.round(Math.hypot(w.x-200,w.z-200))+'|'+Math.round(Math.hypot(w.x-300,w.z-200)))}});return r});
T(d.length===2,'3D: due corpi telecamera ('+d+')');
T(d.some(x=>+x.split('|')[0]>=14&&+x.split('|')[0]<=16)&&d.some(x=>+x.split('|')[1]>=39&&+x.split('|')[1]<=42),'3D: il campanello a ~15 cm dal centro del palo, la telecamera a ~40');
const arm=await pg.evaluate(()=>{let n=0;v3.sc.traverse(o=>{if(o.userData&&o.userData.staffa)n++});return n});T(arm===1,'3D: staffa corta presente solo sul campanello ('+arm+')');T(errs.length===0,'nessun errore '+errs);await b.close();process.exit(ko)})();
