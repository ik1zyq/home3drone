// v.1.1.975: telecamera/campanello su un palo: staffa e corpo centrati sull'asse del palo anche se il dispositivo e a qualche cm di distanza
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const H=process.argv[2]||'/mnt/user-data/outputs/index.html';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const pg=await b.newPage({viewport:{width:1000,height:700}});let ko=0;const T=(c,m)=>{console.log((c?'OK   ':'KO   ')+m);if(!c)ko=1};const errs=[];pg.on('pageerror',e=>errs.push(e.message));
const S0={v:1,walls:[{id:'a',x1:0,y1:0,x2:400,y2:0,t:20}],openings:[],rooms:[],devs:[{id:'p',type:'palo',x:200,y:200,h:300,pd:16},{id:'c1',type:'cam',x:206,y:203,h:150,bell:true},{id:'p2',type:'palo',x:300,y:200,h:300,pd:16},{id:'c2',type:'cam',x:306,y:203,h:150}]};
await pg.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
await pg.addInitScript(s=>localStorage.setItem('pianta-v1',JSON.stringify(s)),S0);await pg.goto('file://'+H+'?edit=1');await pg.waitForTimeout(1200);
T(await pg.evaluate(()=>{const o=camO(S.devs[1]);return Math.abs(o.x-200)<.01&&Math.abs(o.y-(200-18))<.01}),'2D: l\'origine del campanello parte dal centro del palo (non dal suo punto spostato di 6,3 cm)');
await pg.addScriptTag({path:'/mnt/user-data/outputs/three.min.js'});await pg.click('#b3 button[data-m="3d"]');await pg.waitForTimeout(1800);
const r=await pg.evaluate(()=>{const o={};v3.sc.traverse(m=>{if(m.userData&&m.userData.camBody){const w=new THREE.Vector3();m.getWorldPosition(w);if(Math.abs(w.x-200)<40)o.bell=Math.round(Math.hypot(w.x-200,w.z-200)*10)/10;else o.cam=Math.round(Math.hypot(w.x-300,w.z-200)*10)/10}if(m.userData&&m.userData.fascia){const w=new THREE.Vector3();m.getWorldPosition(w);o.fa=[Math.round(w.x*10)/10,Math.round(w.z*10)/10]}});return o});
T(Math.abs(r.bell-18)<.6,'3D: il campanello sta a 18 cm dall\'asse del palo ('+r.bell+')');
T(r.fa&&Math.abs(r.fa[0]-200)<.2&&Math.abs(r.fa[1]-200)<.2,'3D: la fascia del campanello e centrata sul palo ('+r.fa+')');
T(Math.abs(r.cam-43)<.8,'3D: la telecamera normale resta a 43 cm dall\'asse ('+r.cam+')');
const er=errs.filter(m=>!/setPointerCapture/.test(m));T(er.length===0,'nessun errore '+er);await b.close();process.exit(ko)})();
