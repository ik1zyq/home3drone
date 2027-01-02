// v.1.5.4: un rifiuto 403 del server (utente non amministratore) non ripiega in silenzio sul profilo e il messaggio dice il perché. Solo dati inventati.
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let ko=0;const ck=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
const HTML=process.env.CASAMIA_HTML?'/mnt/user-data/outputs/'+process.env.CASAMIA_HTML:'/mnt/user-data/outputs/index.html';
const pg=await b.newPage({viewport:{width:1200,height:800}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{try{localStorage.clear()}catch(e){}});await pg.goto('file://'+HTML);await pg.waitForTimeout(900);
const R=await pg.evaluate(async()=>{const o={};const log=[];
 o.w403=haWhy({status_code:403});o.w403b=haWhy(new Error('403'));o.w401=haWhy(new Error('401'));o.w413=haWhy({status_code:413});o.w400=haWhy({status_code:400});o.wnet=haWhy(new TypeError('x'));o.w500=haWhy({status_code:500});
 const h={callApi:async(m,p,d)=>{log.push(m+' '+p);if(m==='POST')throw {status_code:403};return {}},callWS:async(x)=>{log.push('WS '+x.type);return {}}};
 HA.via='';let err=null;try{await haSet(h,{ts:1,s:{walls:[],openings:[]}})}catch(e){err=e}
 o.rifiutato=!!err&&haSt(err)===403;o.ws=log.some(x=>/^WS/.test(x));o.via=HA.via;
 // ripiego storico con integrazione mancante (404) resta com'è
 const log2=[];const h2={callApi:async(m,p)=>{log2.push(m);throw {status_code:404}},callWS:async(x)=>{log2.push('WS '+x.type);return {}}};HA.via='';try{await haSet(h2,{ts:1,s:{}})}catch(e){}o.ripiego404=log2.some(x=>/^WS/.test(x))&&HA.via==='utente';
 // stato in alto
 window.haConn=()=>h;HA.ready=true;HA.sw='';DEMO.on=false;HA.via='api';S.walls.length;save();await new Promise(r=>setTimeout(r,1300));
 o.sw=HA.sw;o.st=HA.st;const e1=document.getElementById('hast');o.txt=e1?e1.textContent:'';
 return o});
ck(/solo gli amministratori/.test(R.w403)&&/solo gli amministratori/.test(R.w403b),'403 → motivo: '+R.w403);
ck(/token/.test(R.w401)&&/troppo grande/.test(R.w413)&&/non riconosce/.test(R.w400)&&/browser/.test(R.wnet)&&/errore 500/.test(R.w500),'altri motivi scritti in chiaro');
ck(R.rifiutato&&!R.ws,'403: errore restituito e nessun ripiego silenzioso sul profilo (via='+R.via+')');
ck(R.ripiego404,'404 (integrazione mancante): il ripiego storico resta');
ck(R.st==='err'&&/amministratori/.test(R.sw),'stato di sincronizzazione: errore con motivo → '+R.sw);
ck(errs.length===0,'nessun errore '+errs);await b.close();process.exit(ko)})();
