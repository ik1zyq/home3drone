// v.1.1.846: aiuto pannelli Colori e Icone
const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage({viewport:{width:1300,height:900}});let ko=0;const ck=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();if(/aiuto\.json/.test(u))return r.fulfill({status:200,contentType:'application/json',body:fs.readFileSync('/mnt/user-data/outputs/aiuto.json')});u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.goto('file:///mnt/user-data/outputs/index.html');await pg.waitForTimeout(900);await pg.addScriptTag({path:'/mnt/user-data/outputs/three.min.js'});
await pg.evaluate(()=>{if(liveMode)toggleLive();setTool('sel')});await pg.waitForTimeout(300);const R=await pg.evaluate(async()=>{await hlpLoad();const out={};
 const look=(ts)=>{const pn=document.getElementById('pn'),r={};for(const t of ts){const e=[...pn.querySelectorAll('label,button,span')].filter(l=>!l.closest('.ddl')).find(l=>l.textContent.trim().toLowerCase().startsWith(t));if(!e){r[t]='-';continue}const h=hlpFind(e);r[t]=h?h.t:null}return r};
 const mkr=(o)=>{S.rooms.length=0;const r=Object.assign({id:'r1',name:'X',pts:[{x:0,y:0},{x:600,y:0},{x:600,y:300},{x:0,y:300}],rc:1},o);S.rooms.push(r);sel={k:'r',id:'r1'};panel()};
 mkr({bal:1});out.bal=look(['ringhiera']);
 mkr({por:1});out.por=look(['lato dei pali','altezza lato opposto','pali anche','altezza trave','numero traverse']);
 mkr({area:'erba',ae:{eid:'switch.x',rl:[{s:'on',c:'#3a9bff'}]}});out.area=look(['id/entità','prova']);
 {const pn=document.getElementById('pn');const e=[...pn.querySelectorAll('button')].find(b=>b.textContent.trim()==='Ghiaia');const h=e&&hlpFind(e);out.area.ghiaia=h?h.t:null}
 S.rooms.length=0;S.stairs=[{id:'c1',x1:0,y1:0,x2:200,y2:0,w:90,t:'c',dm:160,a:0}];sel={k:'s',id:'c1'};panel();out.chi=look(['giri','si sale','diametro','direzione']);return out});
console.log(JSON.stringify(R).slice(0,200));
for(const g in R)for(const k in R[g])ck(R[g][k]!==null&&R[g][k]!=='-',g+' '+k+' → '+R[g][k]);
ck(errs.length===0,'nessun errore '+errs);await b.close();process.exit(ko)})();
