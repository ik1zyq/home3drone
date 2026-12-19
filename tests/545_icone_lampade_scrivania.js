// v.1.1.988 - Icone lampada da scrivania e articolata: due lampade disegnate di lato (pannello MDI e simbolo 2D)
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const HT=process.argv[2]||'file:///mnt/user-data/outputs/index.html';const SH=process.argv[3]||'';const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let ko=0;const t=(c,m)=>{console.log((c?'OK ':'FAIL ')+m);if(!c)ko++};
const pg=await b.newPage({viewport:{width:700,height:420}});const er=[];pg.on('pageerror',e=>er.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{try{localStorage.clear()}catch(e){}});
await pg.goto(HT+(HT.includes('?')?'&':'?')+'edit');await pg.waitForTimeout(900);
const r=await pg.evaluate(()=>{S.devs=[{id:'a',type:'scrivania',x:200,y:200},{id:'b',type:'articolata',x:400,y:200},{id:'c',type:'piantana',x:600,y:200}];view.x=0;view.y=0;view.s=1.2;render();
 const h=document.documentElement.innerHTML;
 return{ms:MDI.scrivania,ma:MDI.articolata,ds:/translate\(.*scale/.test(h),dist:MDI.scrivania!==MDI.articolata,
  n:[...document.querySelectorAll('svg path')].filter(p=>p.getAttribute('d')===MDI.scrivania||p.getAttribute('d')===MDI.articolata).length,
  oldS:MDI.scrivania.startsWith('M9,3L16,3'),oldA:MDI.articolata.startsWith('M17,3L22,8')}});
t(!r.oldS&&!r.oldA,'icone MDI nuove');
t(r.dist,'le due lampade sono diverse');
t(r.n>=2,'in pianta compaiono le icone nuove di entrambe ('+r.n+')');
t(!er.length,'nessun errore'+(er.length?': '+er[0]:''));
if(SH)await pg.screenshot({path:SH});
await b.close();console.log(ko?'ERRORI '+ko:'TUTTO OK');process.exit(ko?1:0)})();
