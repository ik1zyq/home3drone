// v.1.1.1038 - la data resta centrata sotto l'ora, con o senza temperatura
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
let ko=0;const t=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
const pg=await b.newPage({viewport:{width:1000,height:700}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{localStorage.clear()});await pg.goto('file://'+(process.env.H||'/mnt/user-data/outputs/index.html')+'?edit');await pg.waitForTimeout(900);
const o=await pg.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));
 S.walls.length=0;S.walls.push({id:'w1',x1:0,y1:0,x2:400,y2:0,t:20},{id:'w2',x1:400,y1:0,x2:400,y2:300,t:20},{id:'w3',x1:400,y1:300,x2:0,y2:300,t:20},{id:'w4',x1:0,y1:300,x2:0,y2:0,t:20});
 toggle3D();await w(1500);const e=document.getElementById('ck3'),c=r=>{const q=r.getBoundingClientRect();return q.left+q.width/2},o={};
 v3.ck=2;v3.tp=false;ckUpdate();ckPos();await w(200);const T=e.children[0].children[0],D=e.children[1];o.dsolo=Math.abs(c(T)-c(D));o.ds=D.style.display;
 v3.tp=true;ckUpdate();ckPos();await w(200);o.dtemp=Math.abs(c(T)-c(D));o.ttx=e.children[0].children[1].textContent;o.dtempShow=e.children[0].children[1].style.display;
 o.tdx=Math.abs(c(T)-c(e.parentElement.querySelector('canvas')||e));return o});
t(o.ds==='','la data si vede '+o.ds);
t(o.dsolo<1.5,'senza temperatura data centrata sotto l\'ora '+o.dsolo);
t(o.ttx==='--°','temperatura presente (Edit) '+o.ttx);
t(o.dtemp<1.5,'con temperatura la data resta centrata sotto l\'ora '+o.dtemp);
t(errs.length===0,'nessun errore JS '+errs.join('|'));await b.close();process.exit(ko)})();
