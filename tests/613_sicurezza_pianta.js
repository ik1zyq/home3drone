// v.1.5.2 sicurezza: una pianta con valori «avvelenati» (colori, nomi, aree) non deve eseguire codice; le piante normali restano identiche. Solo dati inventati.
const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let ko=0;const ck=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
const HTML=process.env.CASAMIA_HTML?'/mnt/user-data/outputs/'+process.env.CASAMIA_HTML:'/mnt/user-data/outputs/index.html';
const ESEMPIO=fs.existsSync('/mnt/user-data/outputs/home3drone-repo/esempi/villa_esempio.json')?'/mnt/user-data/outputs/home3drone-repo/esempi/villa_esempio.json':'esempi/villa_esempio.json';
const J=JSON.parse(fs.readFileSync(ESEMPIO,'utf8'));
const PAY=id=>`"'><img src=x onerror="window.__h['${id}']=1">`;
async function nuova(){const pg=await b.newPage({viewport:{width:1300,height:900}});pg.errs=[];pg.on('pageerror',e=>pg.errs.push(e.message));
 await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
 await pg.addInitScript(()=>{window.__h={};if(!sessionStorage.getItem('__m')){try{localStorage.clear()}catch(e){}sessionStorage.setItem('__m','1')}});return pg}
const avvelena=(o)=>{let n=0;const w=(x)=>{if(Array.isArray(x))x.forEach(w);else if(x&&typeof x==='object'){for(const k of Object.keys(x)){if(/^(col|fcol)$/.test(k))x[k]=PAY('c'+(n++));else if(k==='name'||k==='area')x[k]=PAY('n'+(n++));else w(x[k])}}};w(o);return n};
// A) importazione
{const pg=await nuova();await pg.goto('file://'+HTML);await pg.waitForTimeout(800);
 const P=JSON.parse(JSON.stringify(J));const n=avvelena(P.s);
 await pg.evaluate(j=>{$('ta').value=j;$('ld').click()},JSON.stringify(P));await pg.waitForTimeout(1500);
 const r=await pg.evaluate(()=>({h:Object.keys(window.__h).length,cols:JSON.stringify(S).match(/"col":"[^"]*[<>"][^"]*"/g)||[],nome:(S.rooms[0]||{}).name}));
 ck(n>50,'importazione: campi avvelenati '+n);ck(r.h===0,'importazione: codice eseguito = '+r.h);ck(r.cols.length===0,'importazione: nessun colore con simboli pericolosi');ck(/‹img/.test(r.nome||''),'importazione: il nome è reso innocuo → '+r.nome);ck(pg.errs.length===0,'nessun errore '+pg.errs);await pg.close()}
// B) pianta già nel browser (localStorage)
{const pg=await nuova();await pg.goto('file://'+HTML);await pg.waitForTimeout(600);
 const P=JSON.parse(JSON.stringify(J.s));avvelena(P);
 await pg.evaluate(p=>{localStorage.setItem('pianta-v1',JSON.stringify(p))},P);await pg.reload();await pg.waitForTimeout(1500);
 const h=await pg.evaluate(()=>Object.keys(window.__h).length);ck(h===0,'pianta nel browser: codice eseguito = '+h);await pg.close()}
// C) appunti di copia
{const pg=await nuova();await pg.goto('file://'+HTML);await pg.waitForTimeout(600);
 const h=await pg.evaluate(()=>{const C={walls:[],openings:[],rooms:[{id:'r1',pts:[[0,0],[100,0],[100,100]],name:`"'><img src=x onerror="window.__h['clip']=1">`,col:`"><img src=x onerror="window.__h['clipc']=1">`}],devs:[],stairs:[],solo:[],fl:0,pn:'x',fn:''};
  const o=sanPl(JSON.parse(JSON.stringify(C)));const d=document.createElement('div');d.innerHTML=`<svg><circle stroke="${o.rooms[0].col||'x'}"/></svg>${o.rooms[0].name}`;return{h:Object.keys(window.__h).length,col:o.rooms[0].col}});
 ck(h.h===0&&h.col===undefined,'appunti: filtro attivo, colore tolto');await pg.close()}
// D) colori e testi normali non cambiano
{const pg=await nuova();await pg.goto('file://'+HTML);await pg.waitForTimeout(600);
 const r=await pg.evaluate(()=>{const o=sanPl({devs:[{col:'#abc'},{col:'#aabbcc'},{col:'#aabbccdd'},{col:'red'},{col:'rgb(1, 2, 3)'},{col:'url(x)'},{col:'#fff"><b>'},{name:"Camera dell'ospite"},{name:'Cucina & Sala'},{name:'Tavolo «grande» 50°'}],site:{pc:[{v:[{k:'t',v:'"123"'}]}],notes:'dice "ciao"'}});
  return{c:o.devs.slice(0,6).map(d=>d.col),n:o.devs.slice(7).map(d=>d.name),v:o.site.pc[0].v[0].v,no:o.site.notes}});
 ck(JSON.stringify(r.c)==='["#abc","#aabbcc","#aabbccdd","red","rgb(1, 2, 3)",null]'.replace('null','undefined')||(r.c[0]==='#abc'&&r.c[1]==='#aabbcc'&&r.c[2]==='#aabbccdd'&&r.c[3]==='red'&&r.c[4]==='rgb(1, 2, 3)'&&r.c[5]==null),'colori veri conservati, url(...) tolto '+JSON.stringify(r.c));
 ck(r.n[0]==="Camera dell'ospite"&&r.n[1]==='Cucina & Sala'&&r.n[2]==='Tavolo «grande» 50°','nomi normali identici '+JSON.stringify(r.n));
 ck(r.v==='"123"'&&r.no==='dice "ciao"','dati degli script e note: virgolette conservate');await pg.close()}
// E) piante normali identiche
{const pg=await nuova();await pg.goto('file://'+HTML);await pg.waitForTimeout(600);
 const same=await pg.evaluate(j=>{const a=JSON.stringify(j.s);const c=JSON.parse(a);sanPl(c);return JSON.stringify(c)===a},J);ck(same,'la pianta di esempio non cambia di un carattere');await pg.close()}
// F) i tre ingressi passano dal filtro
{const s=fs.readFileSync(HTML,'utf8');ck(/function healDemo\(d\)\{let n=0;try\{if\(!d\)return 0;sanPl\(d\)/.test(s),'healDemo applica il filtro');
 const sites=[/function load\(\)\{try\{const d=JSON\.parse\(localStorage\.getItem\(KEY\)\);if\(d&&d\.walls\)\{healDemo\(d\)/,/else if\(v&&v\.s&&v\.s\.walls&&\(v\.ts>lts\|\|!has\)\)\{const d=v\.s;healDemo\(d\)/,/const b=JSON\.stringify\(S\);healDemo\(d\)/];
 ['browser','server','importazione'].forEach((n,i)=>ck(sites[i].test(s),'ingresso «'+n+'» chiama healDemo'))}
await b.close();process.exit(ko)})();
