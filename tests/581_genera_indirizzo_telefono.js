// v.1.1.1040 - «Genera indirizzo…» su schermo stretto: la finestra sta nello schermo, la lista scorre, Copia/Chiudi sempre visibili
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
let ko=0;const t=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
const pg=await b.newPage({viewport:{width:393,height:700}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{localStorage.clear()});await pg.goto('file://'+(process.env.H||'/mnt/user-data/outputs/index.html')+'?edit');await pg.waitForTimeout(900);
const o=await pg.evaluate(async()=>{S.walls.length=0;S.walls.push({id:'w1',x1:0,y1:0,x2:400,y2:0,t:20},{id:'w2',x1:400,y1:0,x2:400,y2:300,t:20});toggle3D();await new Promise(r=>setTimeout(r,1500));ugOpen();
 const d=document.querySelector('#ugq>div'),sc=d.children[2],r=x=>x.getBoundingClientRect(),c=r(document.getElementById('ugc')),x=r(document.getElementById('ugx')),tt=r(d.children[0]);
 const before=sc.scrollTop;sc.scrollTop=9999;return{vh:innerHeight,top:r(d).top,bot:r(d).bottom,tit:tt.top,cb:c.bottom,xb:x.bottom,scroll:sc.scrollHeight>sc.clientHeight,moved:sc.scrollTop>before,ta:r(document.getElementById('ugo')).height}});
t(o.top>=0&&o.bot<=o.vh,'la finestra sta nello schermo '+o.top+'-'+o.bot+' / '+o.vh);t(o.tit>=0,'il titolo si vede');t(o.cb<=o.vh&&o.xb<=o.vh,'Copia e Chiudi si vedono');t(o.scroll&&o.moved,'la lista scorre');t(o.ta<100,'indirizzo basso '+o.ta);
t(errs.length===0,'nessun errore JS '+errs.join('|'));await b.close();process.exit(ko)})();
