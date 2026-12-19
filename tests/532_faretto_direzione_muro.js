// v.1.1.961: faretto esterno con maniglia di direzione (dalla 1.1.969 non più su applique e luce a parete); con la direzione impostata stanno sul lato del muro verso cui guardano
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const pg=await b.newPage({viewport:{width:1200,height:800}});let ko=0;const T=(c,m)=>{console.log((c?'OK   ':'KO   ')+m);if(!c)ko=1};const errs=[];pg.on('pageerror',e=>errs.push(e.message));
const S0={v:1,walls:[{id:'a',x1:0,y1:0,x2:400,y2:0,t:20},{id:'b',x1:400,y1:0,x2:400,y2:300,t:20},{id:'c',x1:400,y1:300,x2:0,y2:300,t:20},{id:'d',x1:0,y1:300,x2:0,y2:0,t:20}],openings:[],rooms:[],devs:[{id:'f1',type:'fest',x:200,y:100,h:250}]};
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')?r.continue():r.abort()});
await pg.addInitScript(s=>localStorage.setItem('pianta-v1',JSON.stringify(s)),S0);await pg.goto('file:///mnt/user-data/outputs/index.html?edit=1');await pg.waitForTimeout(1200);
const push=(x,y,rot)=>pg.evaluate(([x,y,rot])=>{const g={type:'fest',x,y,h:250};if(rot!==null)g.rot=rot;pushOutWall(g);return[g.x,g.y]},[x,y,rot]);
/* muro in alto (y=0, spessore 20): l'esterno e y<0 (nord); direzione 0 = verso l'alto della pianta */
let r=await push(200,3,0);T(r[1]===-12,'faretto esterno rivolto a nord, centro dal lato interno (y=3): va fuori, y=-12 ('+r+')');
r=await push(200,-3,180);T(r[1]===12,'rivolto a sud, centro dal lato esterno (y=-3): va dentro, y=12 ('+r+')');
r=await push(200,3,null);T(r[1]===12,'senza direzione: faccia più vicina come prima (y=12)');
r=await push(200,3,90);T(r[1]===12,'direzione parallela al muro: faccia più vicina (y=12)');
r=await push(397,150,90);T(r[0]===412,'muro a destra, rivolto a est, centro dal lato interno (x=397): va fuori, x=412 ('+r+')');
r=await push(403,150,270);T(r[0]===388,'muro a destra, rivolto a ovest dal lato esterno: va dentro, x=388 ('+r+')');
r=await push(200,40,0);T(r[1]===40,'lontano dai muri non si muove');
const l=await pg.evaluate(()=>{const g={type:'luce',x:200,y:3,h:200,rot:0};pushOutWall(g);return g.y});T(l===12,'altre luci (non da muro) invariate: faccia più vicina (y=12)');
const fz=await pg.evaluate(()=>{const g={type:'faretto',x:200,y:3,h:200,rot:0};pushOutWall(g);return[g.y,dirOK(g)]});T(fz[0]===12&&fz[1]===false,'il faretto da soffitto resta com\'era (nessuna maniglia, faccia più vicina)');
const w1=await pg.evaluate(()=>{const g={type:'fest',x:200,y:3,h:250};const q=wp(g);return[q[0],q[1],faceAng(g)]}),w2=await pg.evaluate(()=>{const g={type:'fest',x:200,y:3,h:250,rot:0};const q=wp(g);return[q[0],q[1],faceAng(g)]});
T(w1[1]===18&&w1[2]===180,'3D senza direzione: sta sul lato dove l\'ho messo (interno, guarda a sud) '+w1);
T(w2[1]===-18&&w2[2]===0,'3D con direzione nord: sta fuori dal muro e guarda a nord '+w2);
/* maniglia */
T(await pg.evaluate(()=>dirOK(S.devs[0])),'il faretto esterno ha la maniglia di direzione (Edit)');
await pg.evaluate(()=>{sel={k:'g',id:'f1'};render();panel()});await pg.waitForTimeout(300);
const hp=await pg.evaluate(()=>{const q=dirPt(S.devs[0]),r=svg.getBoundingClientRect();return{x:r.left+(q.x-view.x)*view.s,y:r.top+(q.y-view.y)*view.s,c:{x:r.left+(200-view.x)*view.s,y:r.top+(100-view.y)*view.s}}});
await pg.mouse.move(hp.x,hp.y);await pg.mouse.down();await pg.mouse.move(hp.c.x+60,hp.c.y,{steps:6});await pg.mouse.up();await pg.waitForTimeout(300);
const rot=await pg.evaluate(()=>S.devs[0].rot);T(rot===90,'trascinando la maniglia verso destra la direzione diventa 90° ('+rot+')');
/* 3D: maniglia visibile */
await pg.addScriptTag({path:'/mnt/user-data/outputs/three.min.js'});await pg.click('#b3 button[data-m="3d"]');await pg.waitForTimeout(1800);
await pg.evaluate(()=>{sel={k:'g',id:'f1'};try{hnd3&&hnd3()}catch(e){}});await pg.waitForTimeout(500);
T(await pg.evaluate(()=>{try{return!!(v3&&v3.hg&&v3.hg.visible)}catch(e){return false}}),'in 3D la maniglia di direzione del faretto esterno è visibile');
T(errs.length===0,'nessun errore '+errs);await b.close();process.exit(ko)})();
