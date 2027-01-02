// v.1.1.1033 - icone= e luce= non sono piu parametri dell'indirizzo: contano solo le impostazioni della pianta
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage({viewport:{width:900,height:600}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{localStorage.clear()});await pg.goto('file://'+(process.env.H||'/mnt/user-data/outputs/index.html')+'?edit&icone=200&luce=0');await pg.waitForTimeout(900);let ko=0;const t=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
const r=await pg.evaluate(()=>{const a={i:icoK(),l:lzK()};S.site.ic=150;S.site.lz=50;const b={i:icoK(),l:lzK()};return{a,b,h:(()=>{openHelp();const t=document.getElementById('hlpd').textContent;return{i:/icone=100/.test(t),l:/luce=100/.test(t),v:/view=2d/.test(t)}})()}});
t(r.a.i===1&&r.a.l===1,'con icone=200&luce=0 nell\'indirizzo: ignorati (100%) '+JSON.stringify(r.a));
t(r.b.i===1.5&&r.b.l===.5,'contano le impostazioni della pianta (150% e 50%) '+JSON.stringify(r.b));
t(!r.h.i&&!r.h.l&&r.h.v,'le Istruzioni non elencano piu icone= e luce= (le altre righe restano) '+JSON.stringify(r.h));
t(errs.length===0,'nessun errore JS '+errs.join('|'));await b.close();process.exit(ko)})();
