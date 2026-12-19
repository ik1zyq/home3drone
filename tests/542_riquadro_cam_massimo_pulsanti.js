// v.1.1.979 - Riquadro telecamera al massimo: faretto e sirena + X in basso a destra; sotto la barra in alto (3D Live) quando e visibile
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const HT=process.argv[2]||'file:///mnt/user-data/outputs/index.html';const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const l=[];let ko=0;const t=(c,m)=>{console.log((c?'OK ':'FAIL ')+m);if(!c)ko++};
const pg=await b.newPage({viewport:{width:1100,height:700}});pg.on('pageerror',e=>l.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{try{localStorage.clear()}catch(e){}});
await pg.goto(HT);await pg.waitForTimeout(900);
await pg.evaluate(()=>{window.CALLS=[];window.HST={'light.f':{state:'off',attributes:{}},'siren.s':{state:'off',attributes:{}},'camera.x':{state:'idle',attributes:{}}};
 window.haConn=()=>({states:HST,base:'',callService:(d,s,x)=>{CALLS.push(d+'.'+s+':'+x.entity_id);window.CALLD=x;return Promise.resolve()}});
 BT.m={dev:{'camera.x':'d1'},byDev:{d1:['camera.x','siren.s','light.f']}};BT.hid=null;
 S.devs=[{id:'c1',type:'cam',x:300,y:300,eid:'camera.x',lte:'light.f',det:{}}];liveMode=true;render();CMS.m.c1={man:true,u:Date.now(),max:true};camMon()});
await pg.waitForTimeout(500);
const q=()=>pg.evaluate(()=>{const d=document.querySelector('#cmon>div'),r=d.getBoundingClientRect(),cx=d.querySelector('[data-cx]').getBoundingClientRect(),bt=[...d.querySelectorAll('div button')].map(x=>x.title).filter(x=>x!=='Chiudi');const c0=d.querySelector('button[aria-label="Chiudi immagine"]').getBoundingClientRect();return{top:r.top,bottom:r.bottom,right:r.right,cxb:c0.bottom,cxr:c0.right,bt}});
let r=await q();
t(r.bt.length===2&&/faretto/i.test(r.bt[0])&&/irena/i.test(r.bt[1]),'al massimo: pulsanti faretto e sirena ('+r.bt.join(' | ')+')');
t(Math.abs(r.cxb-r.bottom)<=4&&Math.abs(r.cxr-r.right)<=4,'la X e\' in basso a destra');
// la X non e coperta da altri elementi
t(await pg.evaluate(()=>{const c=document.querySelector('button[aria-label="Chiudi immagine"]').getBoundingClientRect();const e=document.elementFromPoint(c.left+c.width/2,c.top+c.height/2);return e&&e.closest('[data-cx]')!==null}),'la X si puo toccare (niente sopra)');
// faretto
await pg.evaluate(()=>{[...document.querySelectorAll('#cmon button')].find(x=>/faretto/i.test(x.title)).click()});t(await pg.evaluate(()=>CALLS.includes('light.toggle:light.f')),'faretto: comando inviato');
t(await pg.evaluate(()=>CMS.m.c1.max===true),'il pulsante non riduce il riquadro');
// sirena: due tocchi
await pg.evaluate(()=>{[...document.querySelectorAll('#cmon button')].find(x=>/irena/i.test(x.title)).click()});t(await pg.evaluate(()=>!CALLS.some(c=>c.startsWith('siren.'))),'sirena: il primo tocco chiede conferma, nessun comando');
await pg.waitForTimeout(100);const tt=await pg.evaluate(()=>[...document.querySelectorAll('#cmon button')].map(x=>x.title));t(tt.some(x=>/Conferma/.test(x)),'sirena: compare Conferma');
await pg.evaluate(()=>{[...document.querySelectorAll('#cmon button')].find(x=>/Conferma/.test(x.title)).click()});t(await pg.evaluate(()=>CALLS.includes('siren.turn_on:siren.s')),'sirena: secondo tocco avvia');
await pg.evaluate(()=>{HST['siren.s'].state='on';camMon()});await pg.waitForTimeout(100);
await pg.evaluate(()=>{[...document.querySelectorAll('#cmon button')].find(x=>/Ferma/.test(x.title)).click()});t(await pg.evaluate(()=>CALLS.includes('siren.turn_off:siren.s')),'sirena accesa: un tocco la ferma');
// sirena che non dichiara mai "acceso" (es. Reolink): dopo l'avvio resta il pulsante Ferma
await pg.evaluate(()=>{HST['siren.s'].state='off';delete SIRS['siren.s'];CALLS.length=0;CM.box.get('c1').sig='x';camMon()});await pg.waitForTimeout(100);
await pg.evaluate(()=>{[...document.querySelectorAll('#cmon button')].find(x=>/irena/i.test(x.title)).click()});await pg.waitForTimeout(100);
await pg.evaluate(()=>{[...document.querySelectorAll('#cmon button')].find(x=>/Conferma/.test(x.title)).click()});await pg.waitForTimeout(100);await pg.evaluate(()=>camMon());await pg.waitForTimeout(100);
t(await pg.evaluate(()=>[...document.querySelectorAll('#cmon button')].some(x=>/Ferma/.test(x.title))),'sirena che resta "spenta" nello stato: dopo l\'avvio compare Ferma');
await pg.evaluate(()=>{[...document.querySelectorAll('#cmon button')].find(x=>/Ferma/.test(x.title)).click()});await pg.waitForTimeout(100);
t(await pg.evaluate(()=>CALLS.includes('siren.turn_off:siren.s')&&![...document.querySelectorAll('#cmon button')].some(x=>/Ferma/.test(x.title))),'Ferma invia turn_off e sparisce');
// pulsanti grandi (adatti al dito)
const sz=await pg.evaluate(()=>[...document.querySelectorAll('#cmon div button')].filter(x=>/faretto|irena/i.test(x.title)).map(x=>{const r=x.getBoundingClientRect();return Math.round(r.width)+'x'+Math.round(r.height)}));
t(sz.length===2&&sz.every(v=>{const[w,h]=v.split('x').map(Number);return w>=56&&h>=48}),'pulsanti grandi: '+sz.join(', '));
// sirena "non disponibile" (telecamera senza sirena a bordo): nessun pulsante sirena, ne riga nel pannello
await pg.evaluate(()=>{HST['siren.s'].state='unavailable';delete SIRS['siren.s'];CM.box.get('c1').sig='x';camMon()});await pg.waitForTimeout(100);
t(await pg.evaluate(()=>![...document.querySelectorAll('#cmon button')].some(x=>/irena/i.test(x.title))&&[...document.querySelectorAll('#cmon button')].some(x=>/faretto/i.test(x.title))),'sirena non disponibile: niente pulsante sirena, resta il faretto');
t(await pg.evaluate(()=>!camActs(S.devs[0]).some(e=>e.startsWith('siren.'))&&camActs(S.devs[0]).includes('light.f')),'sirena non disponibile: non compare neanche tra le azioni del pannello');
await pg.evaluate(()=>{HST['light.f'].state='unavailable';CM.box.get('c1').sig='x';camMon()});await pg.waitForTimeout(100);
t(await pg.evaluate(()=>{const x=[...document.querySelectorAll('#cmon button')].find(x=>/faretto/i.test(x.title));return !!x&&x.disabled}),'faretto non disponibile: pulsante spento');
await pg.evaluate(()=>{HST['light.f'].state='off';HST['siren.s'].state='off';CM.box.get('c1').sig='x';camMon()});
// durata: se la sirena la supporta (supported_features bit 16) si manda duration 6 e Ferma sparisce da solo dopo 9 s; altrimenti nessuna durata
await pg.evaluate(()=>{HST['siren.s'].state='off';HST['siren.s'].attributes={supported_features:19};delete SIRS['siren.s'];CALLD=null;CM.box.get('c1').sig='x';camMon()});await pg.waitForTimeout(100);
await pg.evaluate(()=>{[...document.querySelectorAll('#cmon button')].find(x=>/irena/i.test(x.title)).click()});await pg.waitForTimeout(100);await pg.evaluate(()=>{[...document.querySelectorAll('#cmon button')].find(x=>/Conferma/.test(x.title)).click()});await pg.waitForTimeout(100);
t(await pg.evaluate(()=>CALLD&&CALLD.duration===6),'sirena con durata supportata: turn_on con duration 6');
await pg.evaluate(()=>{SIRS['siren.s'].t=Date.now()-10000;camMon()});await pg.waitForTimeout(100);t(await pg.evaluate(()=>![...document.querySelectorAll('#cmon button')].some(x=>/Ferma/.test(x.title))),'dopo la durata il pulsante Ferma sparisce da solo');
await pg.evaluate(()=>{HST['siren.s'].attributes={supported_features:3};delete SIRS['siren.s'];CALLD=null;CM.box.get('c1').sig='x';camMon()});await pg.waitForTimeout(100);
await pg.evaluate(()=>{[...document.querySelectorAll('#cmon button')].find(x=>/irena/i.test(x.title)).click()});await pg.waitForTimeout(100);await pg.evaluate(()=>{[...document.querySelectorAll('#cmon button')].find(x=>/Conferma/.test(x.title)).click()});await pg.waitForTimeout(100);
t(await pg.evaluate(()=>CALLD&&CALLD.duration===undefined&&[...document.querySelectorAll('#cmon button')].some(x=>/Ferma/.test(x.title))),'sirena senza durata: nessun duration e resta Ferma');
await pg.evaluate(()=>{HST['siren.s'].attributes={};delete SIRS['siren.s']});
// senza entita non ci sono i pulsanti
await pg.evaluate(()=>{S.devs[0].lte='';BT.m={dev:{},byDev:{}};CM.box.get('c1').sig='x';camMon()});await pg.waitForTimeout(100);r=await q();t(r.bt.length===0,'senza faretto e sirena: nessun pulsante');
// barra in alto
await pg.evaluate(()=>{document.documentElement.style.setProperty('--bh','56px');document.body.classList.add('bauto');camMon()});await pg.waitForTimeout(400);r=await q();t(r.top>=56,'barra visibile: il riquadro sta sotto la barra (top '+r.top+')');
await pg.evaluate(()=>{document.body.classList.add('bhid');camMon()});await pg.waitForTimeout(400);r=await q();t(r.top<56,'barra nascosta: il riquadro risale (top '+r.top+')');
await pg.evaluate(()=>{document.body.classList.remove('bhid');camMon()});await pg.waitForTimeout(400);r=await q();t(r.top>=56,'barra di nuovo visibile: il riquadro scende');
// ridotto: X torna in alto a destra, nessun pulsante
await pg.evaluate(()=>{document.body.classList.remove('bauto');CMS.m.c1.max=false;camMon()});await pg.waitForTimeout(100);t(await pg.evaluate(()=>{const d=document.querySelector('#cmon>div'),c=d.querySelector('button[aria-label="Chiudi immagine"]').getBoundingClientRect(),r=d.getBoundingClientRect();return Math.abs(c.top-r.top)<3&&Math.abs(c.right-r.right)<3}),'ridotto: la X torna in alto a destra');
const er=l.filter(m=>!/setPointerCapture|setSize|fill3/.test(m));t(!er.length,'nessun errore di pagina'+(er.length?': '+er[0]:''));
await b.close();console.log(ko?'ERRORI '+ko:'TUTTO OK');process.exit(ko?1:0)})();
