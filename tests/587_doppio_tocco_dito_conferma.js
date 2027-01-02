// v.1.1.1050: doppio tocco col dito su una presa (switch) in Live: la finestra «Accendere?» resta aperta (il clic che segue il secondo tocco non deve premere «Sì» né chiuderla); si può confermare e ripetere piu volte, in 2D e in 3D
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const H=process.env.H||'file:///mnt/user-data/outputs/index.html';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ctx=await b.newContext({viewport:{width:412,height:915},deviceScaleFactor:2,hasTouch:true,isMobile:true});const pg=await ctx.newPage();let ko=0;const T=(c,m)=>{console.log((c?'OK   ':'KO   ')+m);if(!c)ko=1};const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
const S0={v:1,walls:[{id:'a',x1:0,y1:0,x2:800,y2:0,t:20},{id:'b',x1:800,y1:0,x2:800,y2:600,t:20},{id:'c',x1:800,y1:600,x2:0,y2:600,t:20},{id:'d',x1:0,y1:600,x2:0,y2:0,t:20}],openings:[],rooms:[],devs:[{id:'p1',type:'presa',x:400,y:300,h:30,eid:'switch.presa'},{id:'p2',type:'presa',x:250,y:300,h:30,eid:'switch.altra'}]};
await pg.addInitScript(s=>{localStorage.setItem('pianta-v1',JSON.stringify(s))},S0);
await pg.goto(H);await pg.waitForTimeout(1200);await pg.addScriptTag({path:'/mnt/user-data/outputs/three.min.js'});
await pg.evaluate(()=>{const mk=n=>({state:'off',attributes:{friendly_name:n}});window.HSX={'switch.presa':mk('Presa test'),'switch.altra':mk('Altra presa')};window.CALLS=[];
window.haConn=()=>({states:window.HSX,callWS:async()=>[],callService:async(d,s,x)=>{CALLS.push(x.entity_id+':'+s);const e=HSX[x.entity_id];HSX[x.entity_id]={state:e.state==='on'?'off':'on',attributes:e.attributes};/* HA manda subito il nuovo stato: la pianta si aggiorna */setTimeout(()=>{try{haLive()}catch(_){}},60)}});render()});await pg.waitForTimeout(300);
const dlg=()=>pg.evaluate(()=>[...document.querySelectorAll('div')].some(d=>d.style.zIndex==='60'&&/Sì, (accendi|spegni)/.test(d.innerText||'')));
const posOf=(m,id)=>pg.evaluate(a=>{if(a.m.toLowerCase()==='3d'){let r=null;v3.grp.traverse(o=>{const u=o.userData;if(u&&u.dev&&u.dev.id===a.id&&u.pts&&!r){const q=o.localToWorld(u.pts[0].clone()).project(v3.cam),R=v3.rd.domElement.getBoundingClientRect();r={x:R.left+(q.x+1)/2*R.width,y:R.top+(1-q.y)/2*R.height}}});return r}const g=S.devs.find(d=>d.id===a.id),r=svg.getBoundingClientRect();return{x:r.left+(g.x-view.x)*view.s,y:r.top+(g.y-view.y)*view.s}},{m,id});
const c=await ctx.newCDPSession(pg);const tapAt=async(p,hold=60)=>{await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:p.x,y:p.y,id:1}]});await pg.waitForTimeout(hold);await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})};
const dbl=async p=>{await tapAt(p);await pg.waitForTimeout(110);await tapAt(p)};
const btn=re=>pg.evaluate(s=>{const b=[...document.querySelectorAll('button')].find(x=>new RegExp(s).test(x.textContent));if(!b)return null;const r=b.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2}},re.source);
const suite=async(m)=>{
 let p=await posOf(m,'p1');
 await pg.evaluate(()=>{CALLS.length=0});
 await dbl(p);await pg.waitForTimeout(900);
 T(await dlg(),m+': dopo il doppio tocco la finestra «Accendere?» resta aperta');
 T((await pg.evaluate(()=>CALLS.length))===0,m+': nessun comando a HA prima della conferma');
 const bs=await btn(/Annulla/);await tapAt(bs);await pg.waitForTimeout(500);T(!await dlg()&&(await pg.evaluate(()=>CALLS.length))===0,m+': Annulla (col dito) chiude senza comandare');
 for(let i=1;i<=4;i++){p=await posOf(m,'p1');await dbl(p);await pg.waitForTimeout(900);const o=await dlg();T(o,m+': ripetizione '+i+': la finestra si apre');
  if(o){const k=await btn(/Sì, (accendi|spegni)/);await tapAt(k);await pg.waitForTimeout(700);T(!await dlg(),m+': ripetizione '+i+': «Sì» comanda e chiude')}
  await pg.waitForTimeout(300)}
 T((await pg.evaluate(()=>CALLS.length))===4,m+': 4 conferme = 4 comandi a HA ('+await pg.evaluate(()=>CALLS.join(','))+')');
 /* subito dopo i comandi: un tocco sulla pianta e un altro dispositivo */
 const q=await posOf(m,'p2');await pg.evaluate(()=>{CALLS.length=0});await dbl(q);await pg.waitForTimeout(900);T(await dlg(),m+': anche un altro dispositivo si apre subito dopo');const k2=await btn(/Sì, (accendi|spegni)/);if(k2)await tapAt(k2);await pg.waitForTimeout(600);T((await pg.evaluate(()=>CALLS.join()))==='switch.altra:toggle',m+': comanda quello giusto')};
await suite('2D');
await pg.click('#b3 button[data-m="3d"]');await pg.waitForTimeout(1800);
await pg.evaluate(()=>{v3.t.set(325,30,300);v3.d=560;v3.th=.5;v3.ph=1.0;draw3()});await pg.waitForTimeout(500);
await suite('3D');
T(!errs.length,'nessun errore JS '+errs.join('|'));await b.close();process.exit(ko)})();
