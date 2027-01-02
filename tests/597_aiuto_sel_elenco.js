// v.1.1.1062 - testo di aiuto di Edit 2D (nessuna selezione) in elenco leggibile; sparisce con un elemento selezionato
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:1300,height:900}})).newPage();const logs=[];pg.on('pageerror',e=>logs.push(e.message));
 await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
 await pg.addInitScript(()=>{try{localStorage.clear()}catch(e){}});
 await pg.goto('file:///mnt/user-data/outputs/'+(process.env.H||'index.html'));await pg.waitForTimeout(1200);
 let ko=0;const t=(c,m)=>{console.log((c?'OK ':'FAIL ')+m);if(!c)ko++};
 const r=await pg.evaluate(()=>{if(liveMode)toggleLive();sel=null;setTool('sel');panel();const p=document.getElementById('pn');const o={li:p.querySelectorAll('li').length,tx:p.innerText};
  S.walls=[{id:'w1',x1:0,y1:0,x2:600,y2:0,t:20}];sel={k:'w',id:'w1'};panel();o.li2=document.getElementById('pn').querySelectorAll('li').length;
  sel=null;setTool('wall');panel();o.wall=document.getElementById('pn').innerText;return o});
 t(r.li===5,'Edit 2D senza selezione: 5 punti in elenco');
 t(/tasto destro o centrale/.test(r.tx)&&/barra spaziatrice/.test(r.tx)&&/riquadro di selezione/.test(r.tx)&&/rotella/.test(r.tx)&&/Qui sotto ci sono/.test(r.tx),'il testo dice come spostare la vista con dito e mouse, riquadro e zoom');
 t(r.li2===0,'con un elemento selezionato l\'elenco non c\'è');
 t(/Trascina per disegnare un muro/.test(r.wall),'gli altri strumenti hanno ancora il loro suggerimento');
 t(!logs.length,'nessun errore JS '+logs.join('|'));await b.close();process.exit(ko?1:0)})();
