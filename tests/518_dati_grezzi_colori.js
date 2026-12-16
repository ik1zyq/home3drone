// v.1.1.945 - dati grezzi: messaggi a colori (rosso errore, verde letto bene) e controllo subito con «Apri file»
const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
const FILE=process.argv[2]||'/mnt/user-data/outputs/index.html';
const VILLA=fs.readFileSync('/mnt/user-data/outputs/home3drone-repo/esempi/villa_esempio.json','utf8');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let ko=0;const errs=[];const ck=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
const pg=await (await b.newContext({viewport:{width:1100,height:750}})).newPage();pg.on('pageerror',e=>errs.push(String(e)));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.goto('file://'+FILE+'?edit');await pg.waitForTimeout(1200);
await pg.evaluate(t=>{document.getElementById('ta').value=t;document.getElementById('ld').click()},VILLA);await pg.waitForTimeout(900);
await pg.evaluate(()=>document.getElementById('dt').click());await pg.waitForTimeout(200);
const st=()=>pg.evaluate(()=>{const p=document.getElementById('dlg').querySelector('p'),cs=getComputedStyle(p),m=cs.color.match(/\d+/g).map(Number);return{c:p.className,t:p.textContent,rgb:m,ta:document.getElementById('ta').value.length}});
let o=await st();ck(o.c===''&&/Esporta/.test(o.t),'apertura: messaggio normale, senza colore');
fs.writeFileSync('/tmp/_ok.json',VILLA);fs.writeFileSync('/tmp/_ko.json','{"walls":[],"openings":[]}');fs.writeFileSync('/tmp/_bad.json','questo non è json');
await pg.setInputFiles('#lfi','/tmp/_ok.json');await pg.waitForTimeout(500);o=await st();
ck(o.c==='ok'&&/letto: pianta valida, 2 piani, \d+ muri/.test(o.t)&&o.rgb[1]>o.rgb[0],'file valido: verde, «pianta valida, 2 piani, N muri» '+o.t.slice(0,90));
await pg.setInputFiles('#lfi','/tmp/_ko.json');await pg.waitForTimeout(500);o=await st();
ck(o.c==='err'&&o.rgb[0]>o.rgb[1]+60&&/non è una pianta di Home3Drone/.test(o.t),'file nel vecchio formato: rosso e motivo subito, senza Applica '+o.t.slice(0,80));
await pg.setInputFiles('#lfi','/tmp/_bad.json');await pg.waitForTimeout(500);o=await st();
ck(o.c==='err'&&/non è un JSON valido/.test(o.t),'file che non è JSON: rosso');
// Applica con errore: rosso, pianta non cambiata
const before=await pg.evaluate(()=>JSON.stringify(S));
await pg.evaluate(()=>{document.getElementById('ta').value='{"ts":1,"s":{"walls":[]}}';document.getElementById('ld').click()});await pg.waitForTimeout(300);o=await st();
const after=await pg.evaluate(()=>JSON.stringify(S));ck(o.c==='err'&&after===before,'Applica con testo sbagliato: rosso e pianta invariata');
// Copia: verde
await pg.evaluate(()=>{document.getElementById('cp').click()});await pg.waitForTimeout(500);o=await st();ck(o.c==='ok'||o.c==='err','Copia: colorato a seconda dell\'esito ('+o.c+')');
// riaprendo il dialogo: di nuovo normale
await pg.evaluate(()=>{document.getElementById('cx').click();document.getElementById('dt').click()});await pg.waitForTimeout(200);o=await st();ck(o.c==='','riaprendo la finestra il messaggio torna normale');
// tema chiaro: contrasto
await pg.evaluate(()=>{document.documentElement.setAttribute('data-theme','light')});await pg.setInputFiles('#lfi','/tmp/_ko.json');await pg.waitForTimeout(400);o=await st();
ck(o.c==='err'&&o.rgb[0]>150&&o.rgb[1]<80,'tema chiaro: rosso scuro leggibile '+o.rgb.join(','));
ck(errs.length===0,'nessun errore di pagina '+JSON.stringify(errs.slice(0,2)));
console.log(ko?'ESITO: KO':'ESITO: tutto OK');await b.close();process.exit(ko)})();
