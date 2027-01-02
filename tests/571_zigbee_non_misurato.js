// v.1.1.1029 - scheda Zigbee: con LQI 0 e RSSI -100 (valori vuoti di ZHA) compare «(non misurato)»; con altri valori no
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage({viewport:{width:900,height:600}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{localStorage.clear()});await pg.goto('file://'+(process.env.H||'/mnt/user-data/outputs/index.html'));await pg.waitForTimeout(900);let ko=0;const t=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
const r=await pg.evaluate(()=>{const E=x=>String(x),mk=(l,s)=>({type:'E',mains:false,eids:[],lqi:l,rssi:s,seen:Date.now(),ieee:'aa:bb',nwk:1});const sg=h=>(h.match(/<b>Segnale:<\/b>[^<]*/)||[''])[0];
 return{a:sg(zbMore(mk(0,-100),E)),b:sg(zbMore(mk(92,-77),E)),c:sg(zbMore(mk(0,-80),E)),d:sg(zbMore(mk(40,-100),E)),e:sg(zbMore(mk(null,null),E))}});
t(r.a==='<b>Segnale:</b> LQI 0 · RSSI -100 dBm (non misurato)','0 e −100: scrive «(non misurato)» '+r.a);
t(r.b==='<b>Segnale:</b> LQI 92 · RSSI -77 dBm','valori veri: nessuna scritta '+r.b);
t(!/non misurato/.test(r.c)&&!/non misurato/.test(r.d),'solo se sono entrambi 0 e −100 '+r.c+' | '+r.d);t(r.e==='','senza valori: nessuna riga');t(errs.length===0,'nessun errore JS '+errs.join('|'));await b.close();process.exit(ko)})();
