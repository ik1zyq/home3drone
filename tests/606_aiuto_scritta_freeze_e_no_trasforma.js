// v.1.3.0: aiuto per la scritta del Freeze (#fzp) e niente piu' «Trasforma in Area» / «Torna stanza»
const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage({viewport:{width:1300,height:900}});let ko=0;const ck=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();if(/aiuto\.json/.test(u))return r.fulfill({status:200,contentType:'application/json',body:fs.readFileSync(process.env.AJ||'/mnt/user-data/outputs/aiuto.json')});u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.goto('file://'+(process.env.H0||'/mnt/user-data/outputs/index.html'));await pg.waitForTimeout(900);
await pg.evaluate(()=>{if(liveMode)toggleLive();setTool('sel')});
const R=await pg.evaluate(async()=>{await hlpLoad();const o={};fzBox();const p=document.getElementById('fzp');const h=hlpFind(p);o.pill=h?h.t:null;
 S.rooms.length=0;S.rooms.push({id:'r1',name:'S',pts:[{x:0,y:0},{x:600,y:0},{x:600,y:300},{x:0,y:300}],rc:1});sel={k:'r',id:'r1'};panel();o.stanzaBtn=/Trasforma in Area/.test(document.getElementById('pn').innerText);
 S.rooms[0].area='erba';panel();o.areaBtn=/Torna stanza/.test(document.getElementById('pn').innerText);
 o.funz=typeof window.areaOn+typeof window.areaOff;
 o.aiutoVoci=HLP.d.v.filter(e=>e.m.some(m=>/trasforma in area|torna stanza/.test(m))).length;return o});
console.log(JSON.stringify(R));
ck(R.pill==='Scritta «5 s» del Freeze (in basso a destra)','aiuto per la scritta dei secondi del Freeze');
ck(!R.stanzaBtn,'stanza: nessun «Trasforma in Area»');ck(!R.areaBtn,'area: nessun «Torna stanza»');ck(R.funz==='undefinedundefined','funzioni di trasformazione rimosse');ck(R.aiutoVoci===0,'nessuna voce di aiuto orfana');
ck(errs.length===0,'nessun errore '+errs);await b.close();process.exit(ko)})();
