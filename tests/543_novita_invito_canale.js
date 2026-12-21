// v.1.1.983 - Nelle Novita compare, sotto l'elenco (sempre visibile), l'invito a sostenere lo sviluppatore con cuoricino rosso e link al canale
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const HT=process.argv[2]||'file:///mnt/user-data/outputs/index.html';const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let ko=0;const t=(c,m)=>{console.log((c?'OK ':'FAIL ')+m);if(!c)ko++};
const pg=await b.newPage({viewport:{width:420,height:600}});const er=[];pg.on('pageerror',e=>er.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{try{localStorage.clear()}catch(e){}});
await pg.goto(HT);await pg.waitForTimeout(900);
await pg.evaluate(()=>openNews());await pg.waitForTimeout(200);
const r=await pg.evaluate(()=>{const f=document.getElementById('newsft');if(!f)return null;const a=f.querySelector('a'),sv=f.querySelector('svg'),b=f.getBoundingClientRect(),w=document.querySelector('#newsd>div').getBoundingClientRect();return{txt:f.textContent,href:a&&a.href,tg:a&&a.target,rel:a&&a.rel,fill:sv&&getComputedStyle(sv).fill,vis:b.bottom<=w.bottom+1&&b.height>10}});
t(!!r,'il riquadro Novità ha la riga di invito');
t(r&&/Questo progetto . stato realizzato per la comunit., con lo spirito di imparare, costruire e condividere con il prossimo\.\s*Sentiti libero di supportare lo sviluppatore abbonandoti al suo canale YouTube, o in qualunque altro modo ritieni opportuno . grazie!/.test(r.txt),'testo come richiesto');
t(await pg.evaluate(()=>NEWS.length<=18&&NEWS[0][0]===VER&&[...document.querySelectorAll('#newsd b')].filter(e=>!e.closest('#newsft')).length===NEWS.length),'Novita: solo le ultime 15 versioni, la prima e quella attuale');
t(r&&/youtube\.com\/channel\/UCjcRwyrW7FgjIZdhUF6n3ng\/join/.test(r.href)&&r.tg==='_blank'&&/noopener/.test(r.rel),'link al canale, in una nuova scheda');
t(r&&/224, ?49, ?49|e03131/i.test(r.fill),'cuoricino rosso ('+(r&&r.fill)+')');
t(r&&r.vis,'riga sempre visibile in fondo (fuori dall\'elenco che scorre)');
await pg.evaluate(()=>{document.getElementById('newsd').remove();openHelp()});await pg.waitForTimeout(500);
const h=await pg.evaluate(()=>{const e=document.getElementById('hsupp');if(!e)return null;const a=e.querySelector('a'),bd=e.closest('#hcred').parentNode;bd.scrollTop=bd.scrollHeight;const r=e.getBoundingClientRect(),w=window.innerHeight;return{txt:e.textContent,href:a&&a.href,fill:getComputedStyle(e.querySelector('svg')).fill,vis:r.bottom<=w+1&&r.top>=0,bg:getComputedStyle(e).backgroundColor}});
t(!!h,'in fondo alle Istruzioni c\'e il riquadro di invito');
t(h&&/Questo progetto . stato realizzato per la comunit., con lo spirito di imparare, costruire e condividere con il prossimo\.\s*Sentiti libero di supportare lo sviluppatore abbonandoti al suo canale YouTube, o in qualunque altro modo ritieni opportuno . grazie!/.test(h.txt)&&/UCjcRwyrW7FgjIZdhUF6n3ng/.test(h.href),'Istruzioni: stesso testo e link');
t(h&&h.vis&&/224, ?49, ?49/.test(h.fill)&&/rgba\(224, ?49, ?49/.test(h.bg),'Istruzioni: riquadro rosato con cuoricino rosso, visibile arrivando in fondo');
t(!er.length,'nessun errore'+(er.length?': '+er[0]:''));
await pg.screenshot({path:'/tmp/news.png'});

const yg=await pg.evaluate(()=>{const calls=[];const ow=window.open;window.open=(u,tg)=>{calls.push([u,tg]);return {}};const ev={preventDefault(){this.p=1}};const r1=ytGo(ev);
 const aperto=document.getElementById('ytbox');
 window.open=()=>null;const ev2={preventDefault(){this.p=1}};ytGo(ev2);const b2=document.getElementById('ytbox');const v2=b2&&b2.querySelector('input').value;
 b2&&b2.querySelector('button').click();const chiuso=!document.getElementById('ytbox');
 window.open=ow;return{calls,r1,p1:ev.p,aperto:!!aperto,v2,chiuso}});
t(yg.calls.length===1&&/UCjcRwyrW7FgjIZdhUF6n3ng/.test(yg.calls[0][0])&&yg.calls[0][1]==='_blank'&&yg.p1===1&&yg.r1===false&&!yg.aperto,'ytGo: in pagina diretta apre il canale in una nuova scheda');
t(/UCjcRwyrW7FgjIZdhUF6n3ng/.test(yg.v2||'')&&yg.chiuso,'ytGo: se il browser blocca, mostra l\'indirizzo e si chiude');
// dentro un riquadro (come il pannello di Home Assistant): non apre nulla, mostra l'indirizzo
const fr=await b.newPage({viewport:{width:700,height:420}});await fr.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
require('fs').writeFileSync('/mnt/user-data/outputs/_fr543.html','<iframe id=f style="width:680px;height:400px" src="'+HT+'"></iframe>');await fr.goto('file:///mnt/user-data/outputs/_fr543.html');await fr.waitForTimeout(2500);
const fh=fr.frames().find(x=>x!==fr.mainFrame());
require('fs').unlinkSync('/mnt/user-data/outputs/_fr543.html');const rr=await fh.evaluate(()=>{let n=0;window.open=()=>{n++;return {}};ytGo({preventDefault(){}});const bx=document.getElementById('ytbox');return{n,box:!!bx,val:bx&&bx.querySelector('input').value}});
t(rr.n===0&&rr.box&&/UCjcRwyrW7FgjIZdhUF6n3ng/.test(rr.val),'dentro un riquadro: non apre nulla, mostra l\'indirizzo');
await b.close();console.log(ko?'ERRORI '+ko:'TUTTO OK');process.exit(ko?1:0)})();
