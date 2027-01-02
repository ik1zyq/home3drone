// v.1.5.0: Live 2D: il cambio piano arrivato durante il Freeze non va perso: a fine Freeze, se l'evento e' ancora attivo, cambia piano (non se e' finito o causato da un tuo comando)
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const file=process.argv[2]||'/mnt/user-data/outputs/index.html';const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const l=[];let ko=0;const t=(c,m)=>{console.log((c?'OK ':'FAIL ')+m);if(!c)ko++};
const open=async(qs,keep)=>{const pg=await b.newPage({viewport:{width:1100,height:700}});pg.on('pageerror',e=>{if(!/reading 'rd'/.test(e.message))l.push(e.message)});await pg.route('**/*',r=>{const u=r.request().url();(u.startsWith('file:')||u.startsWith('data:'))?r.continue():r.abort()});if(!keep)await pg.addInitScript(()=>{if(!sessionStorage.getItem('__i')){localStorage.clear();sessionStorage.setItem('__i','1')}});await pg.goto('file://'+file+qs);await pg.waitForTimeout(800);return pg};
const setup=pg=>pg.evaluate(async()=>{const box=(x0,y0,x1,y1)=>[{id:1,x1:x0,y1:y0,x2:x1,y2:y0,t:20},{id:2,x1:x1,y1:y0,x2:x1,y2:y1,t:20},{id:3,x1:x1,y1:y1,x2:x0,y2:y1,t:20},{id:4,x1:x0,y1:y1,x2:x0,y2:y0,t:20}];
 S.floors=[{id:1,name:'Terra',elev:0,h:270,d:null},{id:2,name:'Primo',elev:270,h:270,d:{walls:box(200,100,600,400),openings:[],rooms:[],devs:[]}}];S.cur=0;S.walls=box(0,0,1000,600);S.openings=[];S.rooms=[];S.devs=[];fillFl();render()});
const wt=(pg,ms)=>pg.waitForTimeout(ms);
let pg=await open('?edit=1');await setup(pg);
await pg.evaluate(()=>{const e=document.getElementById('sgp');e.value='1';e.dispatchEvent(new Event('change'))});
await pg.evaluate(()=>toggleLive());await wt(pg,400);
const R=await pg.evaluate(async()=>{const o={};const reset=()=>{setLive('0');FZ.q.clear();FZ.cmd={};FZ.t=0;for(const k in EVF)delete EVF[k]};const frozen=()=>{FZ.t=Date.now();fzTick()},unf=()=>{FZ.t=Date.now()-6000;fzTick()};
 // A: evento sul piano 1 durante il Freeze, ancora attivo a fine Freeze -> cambia piano
 reset();frozen();evfMark(1,'a',1,'binary_sensor.x');o.A1={cur:S.cur,q:FZ.q.size};unf();o.A2={cur:S.cur,q:FZ.q.size};
 // B: finisce durante il Freeze -> resta sul piano
 reset();frozen();evfMark(1,'a',1,'binary_sensor.x');evfMark(1,'a',0,'binary_sensor.x');unf();o.B={cur:S.cur};
 // C: causato da un tuo comando -> niente
 reset();frozen();fzCall({callService(){return Promise.resolve()}},'cover','toggle',{entity_id:'binary_sensor.x'});evfMark(1,'a',1,'binary_sensor.x');o.C1={q:FZ.q.size};unf();o.C2={cur:S.cur};
 // D: troppo vecchio -> niente
 reset();frozen();evfMark(1,'a',1,'binary_sensor.y');for(const e of FZ.q.values())e.t-=61000;unf();o.D={cur:S.cur};
 // E: Freeze spento -> subito
 reset();FZ.on=false;evfMark(1,'a',1,'binary_sensor.y');o.E={cur:S.cur,q:FZ.q.size};FZ.on=true;
 // F: sei gia' sul piano dell'evento -> nessun cambio
 reset();setLive('1');frozen();evfMark(1,'a',1,'binary_sensor.y');unf();o.F={cur:S.cur};
 return o});
console.log(JSON.stringify(R));
t(R.A1.cur===0&&R.A1.q===1,'durante il Freeze: resta sul piano, evento in attesa');
t(R.A2.cur===1&&R.A2.q===0,'a fine Freeze l\'evento e\' ancora attivo: cambia piano');
t(R.B.cur===0,'evento finito durante il Freeze: non cambia piano');
t(R.C1.q===0&&R.C2.cur===0,'evento causato da un tuo comando: non cambia piano');
t(R.D.cur===0,'evento piu\' vecchio di 60 s: non cambia piano');
t(R.E.cur===1&&R.E.q===0,'Freeze spento: cambia subito, niente coda');
t(R.F.cur===1,'gia\' sul piano dell\'evento: nessun cambio');
l.splice(0,l.length,...l.filter(m=>!/setPointerCapture/.test(m)));t(!l.length,'nessun errore pagina '+l.join('|'));await b.close();process.exit(ko?1:0)})();
