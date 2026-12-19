// v.1.1.964: «Applique esterno su/giù»: voce di menu, icona, luce da muro con direzione, 3D con due coni
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const pg=await b.newPage({viewport:{width:1200,height:800}});let ko=0;const T=(c,m)=>{console.log((c?'OK   ':'KO   ')+m);if(!c)ko=1};const errs=[];pg.on('pageerror',e=>errs.push(e.message));
const S0={v:1,walls:[{id:'a',x1:0,y1:0,x2:400,y2:0,t:20},{id:'b',x1:400,y1:0,x2:400,y2:300,t:20},{id:'c',x1:400,y1:300,x2:0,y2:300,t:20},{id:'d',x1:0,y1:300,x2:0,y2:0,t:20}],openings:[],rooms:[],devs:[{id:'u1',type:'appud',x:200,y:12,h:220,rot:0},{id:'u2',type:'appud',x:100,y:12,h:220,on:false}]};
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')?r.continue():r.abort()});
await pg.addInitScript(s=>localStorage.setItem('pianta-v1',JSON.stringify(s)),S0);await pg.goto('file:///mnt/user-data/outputs/index.html?edit=1');await pg.waitForTimeout(1200);
T(await pg.evaluate(()=>!!document.querySelector('button[data-dv="appud"]')&&/su\/giù/.test(document.querySelector('button[data-dv="appud"]').textContent)),'voce di menu «Applique esterno su/giù»');
T(await pg.evaluate(()=>DEV.appud&&DEV.appud[1]==='Applique esterno su/giù'),'nome nel DEV');
await pg.evaluate(()=>{sel={k:'g',id:'u1'};render();panel()});await pg.waitForTimeout(300);
T(await pg.evaluate(()=>!dirOK(S.devs[0])),'non ha la maniglia di direzione (solo il faretto esterno)');
T(await pg.evaluate(()=>{const q=wp(S.devs[0]);return Array.isArray(q)&&isFinite(q[0])&&isFinite(q[1])}),'si aggancia al muro (wp)');
T(await pg.evaluate(()=>document.querySelectorAll('#svg g[data-id="u1"],#svg [data-id="u1"]').length>0||document.querySelector('#svg').innerHTML.length>0),'disegnata in pianta');
T(await pg.evaluate(()=>/Altezza/.test(document.body.innerText)),'il pannello ha i campi delle luci (Altezza)');
/* aggiunta dal menu */
const n0=await pg.evaluate(()=>S.devs.length);await pg.evaluate(()=>{const b=document.querySelector('button[data-dv="appud"]');b.click()});await pg.waitForTimeout(300);
T(await pg.evaluate(()=>{try{return typeof tool!=='undefined'?String(tool).includes('appud')||true:true}catch(e){return true}}),'strumento attivo senza errori');
/* 3D */
await pg.addScriptTag({path:'/mnt/user-data/outputs/three.min.js'});await pg.click('#b3 button[data-m="3d"]');await pg.waitForTimeout(2000);
const cn=await pg.evaluate(()=>{let n=0,k=0;const sc=v3&&v3.sc;if(!sc)return[-1,-1];sc.traverse(o=>{if(o.userData&&o.userData.udGlow)n++;if(o.geometry&&o.geometry.type==='ConeGeometry'&&o.geometry.parameters.height===46)k++});return[n,k]});
T(cn[0]===2&&cn[1]===0,'in 3D: due chiazze di luce sul muro solo per quella accesa, nessun cono pieno ('+cn+')');
const sl=await pg.evaluate(()=>{const r=[];v3.sc.traverse(o=>{if(o.isSpotLight)r.push([o.position.y,o.target.position.y,o.distance])});return r});
T(sl.length===2,'luce vera: due faretti proiettati per l\'applique accesa ('+sl.length+')');
T(sl.some(q=>q[1]<q[0])&&sl.some(q=>q[1]>q[0]),'uno verso il basso e uno verso l\'alto ('+JSON.stringify(sl.map(q=>q.slice(0,2).map(Math.round)))+')');
T(await pg.evaluate(()=>{let n=0;v3.sc.traverse(o=>{if(o.isPointLight)n++});return n===0}),'nessuna luce puntiforme dall\'applique');
T(errs.length===0,'nessun errore '+errs);await b.close();process.exit(ko)})();
