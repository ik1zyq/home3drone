// v.1.1.1027 - telecomando 4 tasti: nelle Proprietà si chiama «Telecomando 4 tasti» e in pianta 2D usa l'icona tel4; l'interruttore resta com'era
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage({viewport:{width:1100,height:760}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{localStorage.clear()});await pg.goto('file://'+(process.env.H||'/mnt/user-data/outputs/index.html'));await pg.waitForTimeout(900);let ko=0;const t=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
const r=await pg.evaluate(async()=>{const o={};if(liveMode)toggleLive();S.walls=[{id:'w',x1:0,y1:0,x2:600,y2:0,t:20,h:270}];S.devs=[{id:'a',type:'int',x:200,y:12,h:110},{id:'b',type:'int',tl:1,x:300,y:12,h:110}];render();
 const w=ms=>new Promise(r=>setTimeout(r,ms));
 sel={k:'g',id:'b'};panel();await w(200);o.tb=document.getElementById('pn').querySelector('b').textContent;
 sel={k:'g',id:'a'};panel();await w(200);o.ta=document.getElementById('pn').querySelector('b').textContent;
 o.pa=dvPath(S.devs[0],14).match(/d="([^"]{0,40})/)[1];o.pb=dvPath(S.devs[1],14).match(/d="([^"]{0,40})/)[1];o.mt=MDI.tel4.slice(0,40);o.mi=MDI.int.slice(0,40);return o});
t(r.tb==='Telecomando 4 tasti','Proprietà: «Telecomando 4 tasti» '+r.tb);t(r.ta==='Interruttore','interruttore invariato '+r.ta);
t(r.pb===r.mt&&r.pa===r.mi&&r.pa!==r.pb,'icona 2D diversa: telecomando=tel4, interruttore=int');t(errs.length===0,'nessun errore JS '+errs.join('|'));await b.close();process.exit(ko)})();
