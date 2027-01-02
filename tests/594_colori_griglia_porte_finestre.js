// v.1.1.1058: Colori default: gruppo «Porte e finestre» a griglia (Chiusa / Aperta) con menu «⋯» (Copia, Incolla, Predefinito); niente sezioni automatiche colorate sui pannelli di impostazioni
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const H=process.env.H||'file:///mnt/user-data/outputs/index.html';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:1500,height:1000}})).newPage();let ko=0;const T=(c,m)=>{console.log((c?'OK   ':'KO   ')+m);if(!c)ko=1};const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{localStorage.setItem('pianta-v1',JSON.stringify({v:1,walls:[{id:'a',x1:0,y1:0,x2:800,y2:0,t:20}],openings:[{id:'o1',type:'d',dk:'i',w:'a',f:.5,wd:90}],rooms:[],devs:[]}));localStorage.removeItem('home3drone.lastcol')});
await pg.goto(H);await pg.waitForTimeout(1400);
await pg.evaluate(()=>{if(liveMode)toggleLive();sel={k:'o',id:'o1'};render();panel();setTool('colori')});await pg.waitForTimeout(400);
T(await pg.evaluate(()=>document.querySelectorAll('#pn .pn-sh').length)===0,'con un elemento selezionato il pannello Colori NON diventa sezioni colorate automatiche');
T(await pg.evaluate(()=>document.querySelectorAll('#pn .gg .gr:not(.gh)').length)===4,'griglia con 4 righe (porta interna, portoncino, finestre, cancelli e portoni)');
T(/Chiusa\s*Aperta/.test(await pg.evaluate(()=>document.querySelector('#pn .gh').innerText.replace(/\n/g,' '))),'intestazione Chiusa / Aperta scritta una sola volta');
T(await pg.evaluate(()=>document.querySelectorAll('#pn .gg .gd').length)===7,'7 caselle colore con il codice sotto (il cancello non ha colore da chiuso)');
T(await pg.evaluate(()=>document.querySelectorAll('#pn .gg .hx').length)===0,'le caselle della griglia non ricevono i campi codice automatici');
const cell=n=>pg.evaluate(n=>{const c=document.querySelectorAll('#pn .gg .gc')[n];return c?c.querySelector('input').value:null},n);
const setCell=(n,v)=>pg.evaluate(a=>{const i=document.querySelectorAll('#pn .gg .gc')[a[0]].querySelector('input');i.value=a[1];i.dispatchEvent(new Event('change',{bubbles:true}))},[n,v]).then(()=>pg.waitForTimeout(300));
const menu=async(n,t)=>{await pg.evaluate(n=>document.querySelectorAll('#pn .gg .gc .gm')[n].click(),n);await pg.waitForTimeout(150);const ok=await pg.evaluate(t=>{const b=[...document.querySelectorAll('#gmenu button')].find(x=>x.textContent===t);if(!b||b.disabled)return false;b.click();return true},t);await pg.waitForTimeout(400);return ok};
/* cella 0 = porta interna chiusa; 1 = porta interna aperta */
await setCell(0,'#123456');T((await cell(0))==='#123456'&&(await pg.evaluate(()=>S.site.dd))==='#123456','scegliere il colore nella casella: salvato nei colori default (dd)');
T(await menu(0,'Copia'),'menu: Copia disponibile');T((await pg.evaluate(()=>localStorage.getItem('home3drone.lastcol')))==='#123456','Copia: ricorda il colore ('+await pg.evaluate(()=>localStorage.getItem('home3drone.lastcol'))+')');
await pg.waitForTimeout(800);
T(await menu(1,'Incolla'),'menu: Incolla disponibile dopo la copia');T((await pg.evaluate(()=>S.site.odo))==='#123456'&&(await cell(1))==='#123456','Incolla: la porta interna aperta prende il colore copiato');
T(await menu(0,'Predefinito'),'menu: Predefinito');T((await pg.evaluate(()=>S.site.dd))===undefined,'Predefinito: tolta la scelta (torna al colore originale)');
T(await menu(1,'Predefinito'),'Predefinito anche sul colore da aperta');T((await pg.evaluate(()=>S.site.odo))===undefined&&(await cell(1))==='#ff1744','da aperta torna rosso');
/* il menu si chiude toccando fuori */
await pg.evaluate(()=>document.querySelectorAll('#pn .gg .gc .gm')[2].click());await pg.waitForTimeout(150);T(!!await pg.$('#gmenu'),'menu aperto');await pg.mouse.click(700,500);await pg.waitForTimeout(200);T(!await pg.$('#gmenu'),'toccando fuori il menu si chiude');
/* senza elemento selezionato */
await pg.evaluate(()=>{sel=null;setTool('sel');setTool('colori')});await pg.waitForTimeout(300);T(await pg.evaluate(()=>document.querySelectorAll('#pn .gg .gr:not(.gh)').length)===4,'senza selezione: stessa griglia');
T(!errs.length,'nessun errore JS '+errs.join('|'));await b.close();process.exit(ko)})();
