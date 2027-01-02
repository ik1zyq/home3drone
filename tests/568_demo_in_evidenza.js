// v.1.1.1026 - Istruzioni: il menu demo/tour è in evidenza (a tutta larghezza, verde acqua, prima dei pulsanti piccoli) e funziona ancora
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage({viewport:{width:420,height:800}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{localStorage.clear()});await pg.goto('file://'+(process.env.H||'/mnt/user-data/outputs/index.html'));await pg.waitForTimeout(900);let ko=0;const t=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
const r=await pg.evaluate(async()=>{const o={};openHelp();await new Promise(r=>setTimeout(r,300));const d=document.getElementById('demosel');const rc=d.getBoundingClientRect(),pr=d.parentNode.parentNode.getBoundingClientRect();const bt=[...d.parentNode.parentNode.querySelectorAll('button')].filter(x=>/Novità|GitHub/.test(x.textContent))[0].getBoundingClientRect();
o.bg=getComputedStyle(d).backgroundColor;o.w=rc.width;o.pw=pr.width;o.sopra=rc.bottom<=bt.top+1;o.opt=[...d.options].map(x=>x.textContent);o.h=rc.height;return o});
t(r.bg==='rgb(18, 184, 134)','verde acqua '+r.bg);t(r.w>r.pw*0.85,'a tutta larghezza '+Math.round(r.w)+'/'+Math.round(r.pw));t(r.sopra,'sopra i pulsanti piccoli');t(r.opt.length===4&&/Prova una demo/.test(r.opt[0]),'voci del menu invariate '+JSON.stringify(r.opt));t(r.h>=44,'altezza comoda '+r.h);t(errs.length===0,'nessun errore JS '+errs.join('|'));
await pg.screenshot({path:'/tmp/demo568.png'});console.log(JSON.stringify(r));await b.close();process.exit(ko)})();
