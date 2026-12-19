// v.1.1.973: in 3D il campanello (e la telecamera) montati su un palo si selezionano toccandone il corpo, non il palo
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const H=process.argv[2]||'/mnt/user-data/outputs/index.html';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const pg=await b.newPage({viewport:{width:1000,height:700}});let ko=0;const T=(c,m)=>{console.log((c?'OK   ':'KO   ')+m);if(!c)ko=1};const errs=[];pg.on('pageerror',e=>errs.push(e.message));
const S0={v:1,walls:[{id:'a',x1:0,y1:0,x2:400,y2:0,t:20}],openings:[],rooms:[],devs:[{id:'p',type:'palo',x:200,y:200,h:300,pd:10},{id:'c1',type:'cam',x:200,y:200,h:150,bell:true},{id:'p2',type:'palo',x:300,y:200,h:300,pd:10},{id:'c2',type:'cam',x:300,y:200,h:150}]};
await pg.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
await pg.addInitScript(s=>localStorage.setItem('pianta-v1',JSON.stringify(s)),S0);await pg.goto('file://'+H+'?edit=1');await pg.waitForTimeout(1200);
await pg.addScriptTag({path:'/mnt/user-data/outputs/three.min.js'});await pg.click('#b3 button[data-m="3d"]');await pg.waitForTimeout(1800);
for(const [nome,id,wx] of [['campanello','c1',200],['telecamera','c2',300]]){
 await pg.evaluate(()=>{sel=null;render()});
 const s=await pg.evaluate(([id,wx])=>{const c=v3.cam;c.position.set(wx+25,170,95);c.lookAt(wx,150,200);c.updateMatrixWorld();let q=null;v3.sc.traverse(o=>{if(o.userData&&o.userData.camBody){const w=new THREE.Vector3();o.getWorldPosition(w);if(Math.abs(w.x-wx)<60){const k=w.clone();k.y-=id==='c1'?6:0;const pr=k.project(c),r=v3.rd.domElement.getBoundingClientRect();q={x:r.left+(pr.x+1)/2*r.width,y:r.top+(1-pr.y)/2*r.height}}}});
  const cv=v3.rd.domElement,mk=(t)=>new PointerEvent(t,{pointerId:7,pointerType:'mouse',button:0,buttons:t==='pointerdown'?1:0,clientX:q.x,clientY:q.y,bubbles:true,cancelable:true});cv.dispatchEvent(mk('pointerdown'));cv.dispatchEvent(mk('pointerup'));return sel&&sel.id},[id,wx]);
 T(s===id,nome+': toccando il corpo in 3D si seleziona lui ('+s+')')}
const er=errs.filter(m=>!/setPointerCapture/.test(m));T(er.length===0,'nessun errore '+er);await b.close();process.exit(ko)})();
