// v.1.1.977 - Icona del faretto esterno: proiettore su staffa a muro con raggi (non piu corpo + cono, che sembrava una telecamera)
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const HT=process.argv[2]||'file:///mnt/user-data/outputs/index.html';const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let ko=0;const t=(c,m)=>{console.log((c?'OK ':'FAIL ')+m);if(!c)ko++};
const pg=await b.newPage({viewport:{width:700,height:420}});const er=[];pg.on('pageerror',e=>er.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{try{localStorage.clear()}catch(e){}});
await pg.goto(HT);await pg.waitForTimeout(900);
const r=await pg.evaluate(()=>{S.devs=[{id:'a',type:'fest',x:200,y:200},{id:'b',type:'cam',x:400,y:200}];view.x=100;view.y=80;view.s=.8;render();
 const f=MDI.fest,c=MDI.cam||'';const sv=[...document.querySelectorAll('svg path')].map(p=>p.getAttribute('d')||'');return{f,diff:f!==c,inPlan:sv.some(d=>d===f)||sv.some(d=>d.startsWith('M2 3H4V21H2V3')),old:f.startsWith('M3 5H14V13')}});
t(r.f.startsWith('M2 3H4V21H2V3')&&!r.old,'icona nuova (staffa a muro + corpo + raggi)');
t(r.diff,'diversa da quella della telecamera');
t(r.inPlan,'compare in pianta');
t(!er.length,'nessun errore'+(er.length?': '+er[0]:''));
await b.close();console.log(ko?'ERRORI '+ko:'TUTTO OK');process.exit(ko?1:0)})();
