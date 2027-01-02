// v.1.1.1065 - display in 2D: testo lungo limitato alla larghezza (scorre in Live / rimpicciolisce / «…» in Edit) e miniatura dell'immagine opzionale
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:1300,height:900}})).newPage();const logs=[];pg.on('pageerror',e=>logs.push(e.message));
 await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
 await pg.addInitScript(()=>{try{localStorage.clear()}catch(e){}});
 await pg.goto('file:///mnt/user-data/outputs/'+(process.env.H||'index.html'));await pg.waitForTimeout(1200);
 let ko=0;const t=(c,m)=>{console.log((c?'OK ':'FAIL ')+m);if(!c)ko++};
 const LONG='Questo e un testo davvero molto molto lungo per un display piccolo';
 const set=async(extra,live)=>pg.evaluate(([extra,live])=>{if(liveMode!==!!live)toggleLive();S.walls=[];S.openings=[];S.rooms=[];view.x=-50;view.y=-50;view.s=2;
   S.devs=[{id:'d1',type:'disp',x:150,y:100,w:100,dh:30,mt:'p',rot:0,off:0,txt:'Questo e un testo davvero molto molto lungo per un display piccolo',...extra}];sel=null;render();
   const st=svg.innerHTML;const tx=[...svg.querySelectorAll('text')].map(x=>x.textContent).find(x=>/Questo|…/.test(x))||'';return {txt:tx,anim:/<animate attributeName="x"/.test(st),clip:/clipPath id="dcd1t"/.test(st)}},[extra,live]);
 let r=await set({},false);t(r.txt.endsWith('…')&&!r.anim,'parete, Edit: testo lungo fermo con «…» ('+r.txt.slice(-6)+')');
 r=await set({},true);t(r.anim&&r.clip&&r.txt===LONG,'parete, Live: «Scorre» dentro la larghezza del display');
 r=await set({lg:'r'},true);t(!r.anim&&r.txt.length<=LONG.length&&r.txt.endsWith('…')||(!r.anim&&r.txt===LONG),'parete, Live: «Rimpicciolisce» senza animazione ('+r.txt.slice(-6)+')');
 r=await set({txt:'Corto'},true);t(!r.anim&&!r.clip,'testo corto: nessun cambiamento');
 r=await set({mt:'f',w:100,dh:30},true);t(r.anim,'pavimento, Live: testo lungo scorre nel riquadro');
 r=await set({mt:'f',w:100,dh:30},false);t(!r.anim&&r.txt.endsWith('…'),'pavimento, Edit: fermo con «…»');
 // misura: il testo non supera mai la larghezza (60 px minimo sullo schermo)
 const wOK=await pg.evaluate(()=>{toggleLive();toggleLive();S.devs[0].mt='p';render();const e=[...svg.querySelectorAll('text')].find(x=>/…/.test(x.textContent));if(!e)return null;const bb=e.getBBox();return {w:bb.width,lim:Math.max(100,60/view.s)}});
 t(wOK&&wOK.w<=wOK.lim+1,'in Edit il testo con «…» sta nella larghezza ('+(wOK&&wOK.w.toFixed(0))+' ≤ '+(wOK&&wOK.lim.toFixed(0))+')');
 // immagine
 const im=await pg.evaluate(()=>{if(liveMode)toggleLive();S.devs=[{id:'d2',type:'disp',im:1,is:'u',url:'data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2240%22 height=%2230%22><rect width=%2240%22 height=%2230%22 fill=%22red%22/></svg>',x:150,y:100,w:100,dh:30,mt:'p',rot:0,off:0}];sel=null;render();const a=svg.querySelectorAll('image[data-di="d2"]').length;S.devs[0].i2=1;render();const b2=svg.querySelectorAll('image[data-di="d2"]').length;const e=svg.querySelector('image[data-di="d2"]');return {a,b2,w:e?+e.getAttribute('width'):0}});
 t(im.a===0,'display immagine a parete: senza opzione niente miniatura');
 t(im.b2===1&&im.w===100,'con «Mostra immagine in 2D» la miniatura è larga quanto il display ('+im.w+')');
 const box=await pg.evaluate(()=>{S.devs[0].mt='p';sel={k:'g',id:'d2'};setTool('sel');panel();return [...document.getElementById('pn').querySelectorAll('label')].some(l=>/Mostra l'immagine in 2D/.test(l.textContent))});
 t(box,'pannello: casella «Mostra l\'immagine in 2D»');
 const rot=await pg.evaluate(()=>{S.devs[0].rot=180;S.devs[0].i2=1;delete S.devs[0].i2r;render();const g0=svg.querySelector('image[data-di="d2"]').parentElement.getAttribute('transform');S.devs[0].i2r=1;render();const g1=svg.querySelector('image[data-di="d2"]').parentElement.getAttribute('transform');sel={k:'g',id:'d2'};setTool('sel');panel();const bx=[...document.getElementById('pn').querySelectorAll('label')].some(l=>/Ruota come il display/.test(l.textContent));return {g0,g1,bx}});
 t(!/rotate/.test(rot.g0)&&/rotate\(180\)/.test(rot.g1)&&rot.bx,'«Ruota come il display»: dritta di partenza, inclinata con la casella ('+rot.g1+')');
 t(!logs.length,'nessun errore JS '+logs.join('|'));await b.close();process.exit(ko?1:0)})();
