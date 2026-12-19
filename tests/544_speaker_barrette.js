// v.1.1.986 - Speaker in riproduzione: tre barrette verdi (come StaRadio) in 2D e 3D; opzione per pianta: barrette (default), onde blu, nessuna
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const HT=process.argv[2]||'file:///mnt/user-data/outputs/index.html';const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});let ko=0;const l=[];const t=(c,m)=>{console.log((c?'OK ':'FAIL ')+m);if(!c)ko++};
const P={v:1,unit:'cm',walls:[{id:'w1',x1:0,y1:0,x2:600,y2:0,t:20,h:270},{id:'w2',x1:600,y1:0,x2:600,y2:400,t:20,h:270},{id:'w3',x1:600,y1:400,x2:0,y2:400,t:20,h:270},{id:'w4',x1:0,y1:400,x2:0,y2:0,t:20,h:270}],openings:[],rooms:[],devs:[{id:'s1',type:'spk',x:300,y:200,eid:'media_player.x',h:100,name:'Cucina'}]};
const pg=await b.newPage({viewport:{width:1000,height:640}});pg.on('pageerror',e=>l.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(p=>{try{localStorage.clear();localStorage.setItem('pianta-v1',JSON.stringify(p))}catch(e){}},P);
await pg.goto(HT);await pg.waitForTimeout(900);
const set=(st,mu)=>pg.evaluate(([st,mu])=>{window.HST={'media_player.x':{state:st,attributes:{is_volume_muted:!!mu,volume_level:.6,media_title:'Brano'}}};window.haConn=()=>({states:HST,base:'',callService:()=>Promise.resolve()});liveMode=true;render()},[st,mu]);
const q2=()=>pg.evaluate(()=>{const g=document.querySelector('#svg [data-spkw]');if(!g)return{n:0,c:0};const r=[...g.querySelectorAll('rect')],c=g.querySelectorAll('circle');return{n:r.length,c:c.length,fill:r[0]&&r[0].getAttribute('fill'),an:r[0]?r[0].querySelectorAll('animate').length:0,ys:r.map(x=>x.getAttribute('y')).join()}});
await set('playing');let a=await q2();
t(a.n===3&&a.fill==='#66bb6a'&&a.an===2,'2D, in riproduzione (predefinito): tre barrette verdi animate');
await set('paused');a=await q2();t(a.n===0,'2D, in pausa: niente');
await set('playing',true);a=await q2();t(a.n===3,'2D, in riproduzione ma muto: le barrette restano (come StaRadio)');
await set('playing',false);await pg.evaluate(()=>{S.site.spkfx='o';render()});a=await q2();t(a.n===0&&a.c===2,'2D, opzione Onde blu: i due anelli come prima');
await set('playing');await pg.evaluate(()=>{S.site.spkfx='n';render()});a=await q2();t(a.n===0&&a.c===0,'2D, opzione Nessuna: nessuna animazione');
// 2D: con le barrette sparisce il puntino acceso/spento dello speaker; con le altre opzioni resta
const dot=()=>pg.evaluate(()=>[...document.querySelectorAll('#svg circle')].filter(c=>/#2fb344|#9aa4b0/i.test(c.getAttribute('fill')||'')&&Math.abs(+c.getAttribute('cx')-(300+ +c.getAttribute('r')/.3*.8))<2).length);
await pg.evaluate(()=>{delete S.site.spkfx;render()});t(await dot()===0,'2D, barrette: nessun puntino sullo speaker che suona');await set('paused');t(await dot()===0,'2D, barrette: nessun puntino neanche in pausa');
await pg.evaluate(()=>{S.site.spkfx='o';render()});t(await dot()===1,'2D, onde blu: il puntino resta');await pg.evaluate(()=>{S.site.spkfx='n';render()});t(await dot()===1,'2D, nessuna animazione: il puntino resta');
await pg.evaluate(()=>{delete S.site.spkfx});await set('playing');
await pg.evaluate(()=>{delete S.site.spkfx;render()});
// opzione nel pannello Icone dispositivi
const op=await pg.evaluate(()=>{tool='icone';panel();const s=[...document.querySelectorAll('select')].find(x=>[...x.options].some(o=>/Barrette verdi/.test(o.text)));return s?[...s.options].map(o=>o.text).join('|'):null});
t(op==='Barrette verdi|Onde blu|Nessuna animazione','pannello Icone dispositivi: opzione con le tre voci');
await pg.evaluate(()=>{setSiteC('spkfx','o')});t(await pg.evaluate(()=>S.site.spkfx==='o'),'scelta salvata nella pianta');await pg.evaluate(()=>{setSiteC('spkfx','')});t(await pg.evaluate(()=>!S.site.spkfx),'«Barrette verdi» = predefinito (nessun valore salvato)');
// 3D
await pg.addScriptTag({path:'/mnt/user-data/outputs/three.min.js'});await pg.evaluate(()=>{tool='sel';panel()});await pg.click('#b3 button[data-m="3d"]');await pg.waitForTimeout(1800);
await set('playing');await pg.evaluate(()=>{render()});await pg.waitForTimeout(600);
const r3=()=>pg.evaluate(()=>{const sw=(v3&&v3.sw)||[];const bars=sw.filter(e=>e.b);let gm=0;v3.sc.traverse(m=>{if(m.isMesh&&m.material&&m.material.color&&m.material.color.getHexString()==='66bb6a')gm++});return{n:bars.length,rings:sw.filter(e=>!e.b&&!e.bill).length,gm,sy:bars.map(e=>+e.m.scale.y.toFixed(1))}});
let c=await r3();t(c.n===3&&c.gm>=3&&c.rings===0,'3D, in riproduzione: tre barrette verdi, niente anelli ('+JSON.stringify(c)+')');
await pg.waitForTimeout(500);const c2=await r3();t(JSON.stringify(c2.sy)!==JSON.stringify(c.sy),'3D: le barrette si muovono ('+c.sy+' → '+c2.sy+')');
// 3D: barrette sempre in piedi e allineate sullo schermo anche se lo speaker e' ruotato
const bb=await pg.evaluate(()=>{const e=v3.sw.find(x=>x.bill),G=e.W.parent;G.rotation.y=1.0;G.rotation.x=.4;v3.grp.updateMatrixWorld(true);swStep(v3.sw,0);v3.grp.updateMatrixWorld(true);const P=e.W.children.map(m=>{const v=new THREE.Vector3();m.getWorldPosition(v);return v}),up=new THREE.Vector3(0,1,0).applyQuaternion(e.W.getWorldQuaternion(new THREE.Quaternion())),th=v3.th,fx=-Math.sin(th),fz=-Math.cos(th),dx=P[2].x-P[0].x,dz=P[2].z-P[0].z;return{dist:Math.hypot(dx,dz),par:Math.abs(dx*fx+dz*fz),dy:Math.abs(P[2].y-P[0].y),up:up.y}});
t(Math.abs(bb.dist-11)<.5&&bb.par<.3&&bb.dy<.3&&bb.up>.999,'3D: speaker ruotato/inclinato, barrette in piedi e allineate sullo schermo ('+JSON.stringify(bb)+')');
// 3D: nascoste dietro un muro, visibili se non c'e' nulla in mezzo
const oc=await pg.evaluate(()=>{occIndex();const bars=v3.labels.filter(m=>m.parent&&m.parent.children.length===3);const cam=v3.cam;const p0=cam.position.clone();cam.position.set(900,100,200);occLabels();const sb=bars.map(m=>+m.material.opacity.toFixed(2));v3.occ=v3.occ.concat(v3.tocc);v3.tocc=[];occLabels();const fuori=bars.map(m=>m.visible);cam.position.set(300,150,340);occLabels();const dentro=bars.map(m=>m.visible);cam.position.copy(p0);return{n:bars.length,fuori,dentro,sbiadite:sb}});
t(oc.n===3&&oc.sbiadite.every(v=>v<1)&&oc.fuori.every(v=>v===false)&&oc.dentro.every(v=>v===true),'3D: dietro un muro trasparente le barrette sbiadiscono, dietro un muro opaco spariscono, senza ostacoli sono visibili ('+JSON.stringify(oc)+')');
await pg.evaluate(()=>{S.site.spkfx='o';render()});await pg.waitForTimeout(600);c=await r3();t(c.n===0&&c.rings===2,'3D, opzione Onde blu: anelli come prima');
await pg.evaluate(()=>{S.site.spkfx='n';render()});await pg.waitForTimeout(600);c=await r3();t(c.n===0&&c.rings===0,'3D, opzione Nessuna: niente');
await pg.evaluate(()=>{delete S.site.spkfx;render()});await set('paused');await pg.evaluate(()=>{render()});await pg.waitForTimeout(600);c=await r3();t(c.n===0,'3D, in pausa: niente');
const er=l.filter(m=>!/setPointerCapture/.test(m));t(!er.length,'nessun errore di pagina'+(er.length?': '+er[0]:''));
await b.close();console.log(ko?'ERRORI '+ko:'TUTTO OK');process.exit(ko?1:0)})();
