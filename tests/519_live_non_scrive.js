// v.1.1.946 - chi è in Live non rimanda al server la sua copia della pianta (né all'avvio né quando la pagina torna visibile); in Edit sì
const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
const FILE=process.argv[2]||'/mnt/user-data/outputs/index.html';
const VILLA=fs.readFileSync('/mnt/user-data/outputs/home3drone-repo/esempi/villa_esempio.json','utf8');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let ko=0;const errs=[];const ck=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
const prova=async(q,server)=>{const pg=await (await b.newContext({viewport:{width:1100,height:750}})).newPage();pg.on('pageerror',e=>errs.push(String(e)));
 await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
 // la pianta è già nella memoria del browser (come un tablet rimasto aperto)
 await pg.addInitScript(t=>{const d=JSON.parse(t).s;localStorage.setItem('home3drone.pianta',JSON.stringify(d))},VILLA);
 await pg.goto('file://'+FILE+q);await pg.waitForTimeout(1200);
 await pg.evaluate(t=>{document.getElementById('ta').value=t;document.getElementById('ld').click()},VILLA);await pg.waitForTimeout(900);
 await pg.evaluate(srv=>{window.POSTS=0;window.GETS=0;const hs={states:{},callService:()=>Promise.resolve(),callWS:()=>Promise.resolve(),callApi:(m,p,d)=>{if(m==='POST'){window.POSTS++;return Promise.resolve({})}window.GETS++;return Promise.resolve(srv===null?null:srv)}};window.haConn=()=>hs;HA.ready=false;HA.via='';},server);
 await pg.evaluate(()=>haInit());await pg.waitForTimeout(1600);
 const n1=await pg.evaluate(()=>({posts:POSTS,live:liveMode}));
 // la pagina torna visibile
 await pg.evaluate(()=>{window.POSTS=0;document.dispatchEvent(new Event('visibilitychange'))});await pg.waitForTimeout(1600);
 const n2=await pg.evaluate(()=>POSTS);return{n1,n2}};
// 1) server senza pianta (cartella cancellata) e tablet in Live: non scrive
let r=await prova('',null);ck(r.n1.live===true&&r.n1.posts===0&&r.n2===0,'Live, server vuoto: nessuna scrittura (avvio '+r.n1.posts+', pagina visibile '+r.n2+')');
// 2) Live con indirizzo ?live (chiosco)
r=await prova('?live',null);ck(r.n1.posts===0&&r.n2===0,'chiosco (?live), server vuoto: nessuna scrittura');
// 3) Live, server con una pianta più vecchia: non scrive
r=await prova('',{ts:1,s:JSON.parse(VILLA).s});ck(r.n1.posts===0,'Live, server con copia più vecchia: nessuna scrittura');
// 4) Edit, server vuoto: scrive (comportamento voluto per chi modifica)
r=await prova('?edit',null);ck(r.n1.live===false&&r.n1.posts>=1,'Edit, server vuoto: scrive la pianta ('+r.n1.posts+')');
ck(errs.length===0,'nessun errore di pagina '+JSON.stringify(errs.slice(0,2)));
console.log(ko?'ESITO: KO':'ESITO: tutto OK');await b.close();process.exit(ko)})();
