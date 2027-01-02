// v.1.1.1036 - altezza minima di un muro: 5 cm (prima 50)
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const pg=await b.newPage({viewport:{width:1000,height:700}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{localStorage.clear()});await pg.goto('file://'+(process.env.H||'/mnt/user-data/outputs/index.html')+'?edit');await pg.waitForTimeout(900);let ko=0;const t=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
const r=await pg.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));
 S.walls.length=0;S.walls.push({id:'w1',x1:0,y1:0,x2:400,y2:0,t:20},{id:'w2',x1:0,y1:0,x2:0,y2:300,t:20});sel={k:'w',id:'w1'};ms=[];panel();await w(100);
 const inp=[...document.querySelectorAll('label')].find(l=>l.firstChild&&/^Altezza/.test(l.textContent.trim())&&l.querySelector('input[type=number]'));
 const out={};if(!inp)return{noinp:1};const i=inp.querySelector('input');
 i.value='5';i.dispatchEvent(new Event('change'));await w(100);out.h5=S.walls[0].h;
 i.value='3';i.dispatchEvent(new Event('change'));await w(100);out.h3=S.walls[0].h;
 i.value='20';i.dispatchEvent(new Event('change'));await w(100);out.h20=S.walls[0].h;
 i.value='700';i.dispatchEvent(new Event('change'));await w(100);out.h700=S.walls[0].h;
 S.walls[0].h=5;try{toggle3D();await w(1200);out.d3=!!on3}catch(e){out.err=String(e)}return out});
t(!r.noinp,'campo Altezza nel pannello del muro');
t(r.h5===5,'5 cm accettato '+r.h5);t(r.h3===5,'sotto 5 si ferma a 5 '+r.h3);t(r.h20===20,'20 cm ok '+r.h20);t(r.h700===600,'sopra 600 si ferma a 600 '+r.h700);
t(r.d3===true&&!r.err,'3D con un muro alto 5 cm si apre '+(r.err||''));
t(errs.length===0,'nessun errore JS '+errs.join('|'));await b.close();process.exit(ko)})();
