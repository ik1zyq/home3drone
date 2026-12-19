// v.1.1.970: «Adesso» della barra del tempo = ora vera (non le 12:00 della luce da lavoro); l'orologio 3D la segue
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const pg=await b.newPage({viewport:{width:1200,height:800}});let ko=0;const T=(c,m)=>{console.log((c?'OK   ':'KO   ')+m);if(!c)ko=1};const errs=[];pg.on('pageerror',e=>errs.push(e.message));
const S0={v:1,walls:[{id:'a',x1:0,y1:0,x2:400,y2:0,t:20},{id:'b',x1:400,y1:0,x2:400,y2:300,t:20},{id:'c',x1:400,y1:300,x2:0,y2:300,t:20},{id:'d',x1:0,y1:300,x2:0,y2:0,t:20}],openings:[],rooms:[],devs:[]};
await pg.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
await pg.addInitScript(s=>localStorage.setItem('pianta-v1',JSON.stringify(s)),S0);await pg.goto('file:///mnt/user-data/outputs/index.html?edit=1');await pg.waitForTimeout(1200);
await pg.addScriptTag({path:'/mnt/user-data/outputs/three.min.js'});await pg.click('#b3 button[data-m="3d"]');await pg.waitForTimeout(1800);
const r=await pg.evaluate(()=>{v3.tb=true;v3.ck=1;v3.hr=3;v3.date='2020-01-01';applyL3();const a=document.getElementById('ck3').children[0].textContent;document.getElementById('pnow').click();const n=new Date(),q=Math.round((n.getHours()+n.getMinutes()/60)*4)/4;ckUpdate();const c=document.getElementById('ck3').children[0].textContent;return{a,hr:v3.hr,q,c,want:String(Math.floor(q)).padStart(2,'0')+':'+String(Math.round((q-Math.floor(q))*60)).padStart(2,'0'),wl:workLight(),tb:v3.tb}});
T(r.a==='03:00','prima: l\'orologio segue la barra ('+r.a+')');
T(r.hr===r.q,'«Adesso» mette l\'ora vera, non le 12 ('+r.hr+' = '+r.q+')');
T(r.c===r.want,'l\'orologio mostra l\'ora vera dopo Adesso ('+r.c+')');
T(r.wl===true,'(la luce da lavoro era attiva: Edit)');
T(errs.length===0,'nessun errore '+errs);await b.close();process.exit(ko)})();
