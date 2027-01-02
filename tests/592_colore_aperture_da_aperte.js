// v.1.1.1055: colore «da aperta» delle aperture collegate (finestre, porte interne, portoncino, cancelli): per categoria nei colori default e per singola apertura; predefinito rosso; 2D e 3D
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const H=process.env.H||'file:///mnt/user-data/outputs/index.html';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const pg=await (await b.newContext({viewport:{width:900,height:800}})).newPage();let ko=0;const T=(c,m)=>{console.log((c?'OK   ':'KO   ')+m);if(!c)ko=1};const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
const S0={v:1,walls:[{id:'a',x1:0,y1:0,x2:800,y2:0,t:20},{id:'b',x1:800,y1:0,x2:800,y2:600,t:20},{id:'c',x1:800,y1:600,x2:0,y2:600,t:20},{id:'d',x1:0,y1:600,x2:0,y2:0,t:20}],rooms:[],devs:[],
openings:[{id:'o1',type:'f',w:'a',f:.2,wd:100,eid:'binary_sensor.fin'},{id:'o2',type:'d',dk:'i',w:'a',f:.5,wd:90,eid:'binary_sensor.pint'},{id:'o3',type:'d',dk:'e',w:'a',f:.8,wd:90,eid:'binary_sensor.pent'},{id:'o4',type:'c',w:'b',f:.5,wd:200,eid:'binary_sensor.canc'}]};
await pg.addInitScript(s=>{localStorage.setItem('pianta-v1',JSON.stringify(s))},S0);
await pg.goto(H);await pg.waitForTimeout(1200);await pg.addScriptTag({path:'/mnt/user-data/outputs/three.min.js'});
await pg.evaluate(()=>{const st={};['fin','pint','pent','canc'].forEach(k=>st['binary_sensor.'+k]={state:'on',attributes:{device_class:'door',friendly_name:k}});window.haConn=()=>({states:st,callWS:async()=>({}),callService:async()=>{}});haSg=null;render()});await pg.waitForTimeout(600);
const n=c=>pg.evaluate(c=>{const h=document.getElementById('svg').innerHTML.toLowerCase();return h.split(c.toLowerCase()).length-1},c);
const R=await n('#ff1744');T(R>=8,'predefinito: le 4 aperture aperte sono rosse (occorrenze '+R+')');
const setC=(k,v)=>pg.evaluate(a=>setSiteC(a[0],a[1]),[k,v]).then(()=>pg.waitForTimeout(300));
await setC('odo','#00b050');let G=await n('#00b050'),R2=await n('#ff1744');T(G>=2&&R2<R,'porte interne: colore scelto ('+G+' occorrenze), le altre restano rosse ('+R2+')');
await setC('owo','#ffa500');T(await n('#ffa500')>=2,'finestre: colore proprio');
await setC('oeo','#8000ff');T(await n('#8000ff')>=2,'portoncino: colore proprio');
await setC('ogo','#00ffff');T(await n('#00ffff')>=2,'cancelli e portoni: colore proprio');
T(await n('#ff1744')===0,'nessun rosso rimasto con tutte le categorie impostate');
/* singola apertura */
await pg.evaluate(()=>{const o=S.openings.find(x=>x.id==='o2');o.colo='#123456';render()});await pg.waitForTimeout(300);
T(await n('#123456')>=2,'porta interna con colore proprio: vale quello dell\'apertura');
/* 3D */
await pg.click('#b3 button[data-m="3d"]').catch(async()=>{await pg.evaluate(()=>{const e=document.querySelector('[data-m="3d"]');e&&e.click()})});await pg.waitForTimeout(2000);
const m3=pg.evaluate(()=>{const out={};v3.grp.traverse(o=>{if(o.isMesh&&o.material&&o.material.color&&o.material.emissive){const h=o.material.color.getHexString();out[h]=(out[h]||0)+1}});return out});
const M=await m3;T(!!M['123456']&&!!M['ffa500']&&!!M['8000ff']&&!!M['00ffff']&&!M['ff1744'],'3D: finestre, porte e cancelli aperti col colore scelto, nessun rosso rimasto '+JSON.stringify(Object.fromEntries(Object.entries(M).filter(([k])=>['123456','ffa500','8000ff','00ffff','ff1744','00b050'].includes(k)))));
/* ripristino */
await pg.evaluate(()=>{['owo','odo','oeo','ogo'].forEach(k=>setSiteC(k,''));S.openings.forEach(o=>delete o.colo);render()});await pg.waitForTimeout(500);
T((await n('#ff1744'))>=8,'ripristino: tornano tutte rosse');
/* pannelli */
await pg.evaluate(()=>{setTool('colori')});await pg.waitForTimeout(300);
T(/Aperta[\s\S]*Cancelli e portoni/.test(await pg.evaluate(()=>document.getElementById('pn')?document.getElementById('pn').innerText:document.body.innerText)),'pannello colori default: griglia Chiusa/Aperta con Cancelli e portoni');
T(!errs.length,'nessun errore JS '+errs.join('|'));await b.close();process.exit(ko)})();
