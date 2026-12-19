// v.1.1.951: l'asta del segnale in 3D non si vede attraverso i muri, ma esce sopra la casa; l'icona resta sempre visibile
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const H=process.env.CASAMIA_HTML||'/mnt/user-data/outputs/index.html';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const pg=await b.newPage({viewport:{width:1100,height:800}});let ko=0;const ck=(c,m)=>{console.log((c?'OK   ':'KO   ')+m);if(!c)ko=1};const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
const S0={v:1,walls:[{id:'a',x1:0,y1:0,x2:800,y2:0,t:30},{id:'b',x1:800,y1:0,x2:800,y2:600,t:30},{id:'c',x1:800,y1:600,x2:0,y2:600,t:30},{id:'d',x1:0,y1:600,x2:0,y2:0,t:30}],openings:[],rooms:[],devs:[{id:'d0',type:'luce',x:400,y:300,h:230,eid:'light.m0'}]};
await pg.addInitScript(s=>{localStorage.setItem('pianta-v1',JSON.stringify(s))},S0);
await pg.goto('file://'+H);await pg.waitForTimeout(1200);await pg.addScriptTag({path:'/mnt/user-data/outputs/three.min.js'});
await pg.evaluate(()=>{window.haConn=()=>({states:{'light.m0':{state:'unavailable',attributes:{}}},callWS:async()=>[],callService:async()=>{}})});
await pg.click('#b3 button[data-m="3d"]');await pg.waitForTimeout(1500);
/* vista bassa, dall'esterno: la parte dell'asta dentro la stanza è dietro il muro */
await pg.evaluate(()=>{v3.t.set(400,150,300);v3.d=1800;v3.th=.3;v3.ph=.12;draw3()});await pg.waitForTimeout(400);
const r=await pg.evaluate(()=>{const m=v3.qms[0];const mat=m.bar.material;
 const pr=(x,y,z)=>{const p=new THREE.Vector3(x,y,z).project(v3.cam),rr=v3.rd.domElement.getBoundingClientRect();return{x:(p.x+1)/2*rr.width,y:(1-p.y)/2*rr.height}};
 const bp=m.bar.position,half=m.bar.scale.y/2,low=pr(bp.x,m.top+12,bp.z),high=pr(bp.x,bp.y+half*.95,bp.z);
 const gl=v3.rd.getContext(),cv=v3.rd.domElement;v3.rd.render(v3.sc,v3.cam);
 const px=(q)=>{const a=new Uint8Array(4);gl.readPixels(Math.round(q.x*cv.width/cv.clientWidth),Math.round(cv.height-q.y*cv.height/cv.clientHeight),1,1,gl.RGBA,gl.UNSIGNED_BYTE,a);return[...a]};
 const isRed=a=>a[0]>180&&a[1]<90&&a[2]<90;
 return{dt:mat.depthTest,low:px(low),high:px(high),lowRed:isRed(px(low)),highRed:isRed(px(high)),icon:v3.qms[0].sp.visible,lowY:low.y,highY:high.y}});
console.log(JSON.stringify(r));
ck(r.dt===true,'l\'asta usa il test di profondità');
ck(!r.lowRed,'il tratto basso (dentro la stanza, dietro il muro) non si vede');
ck(r.highRed,'il tratto alto, sopra la casa, si vede');
ck(r.icon,'l\'icona resta visibile');
ck(!errs.length,'nessun errore JS '+errs.join('|'));console.log(ko?'KO':'TUTTO OK');await b.close();process.exit(ko)})();
