// v.1.1.976 - Riquadri telecamera spostabili: trascinamento subito se l'immagine non e' ingrandita; con immagine ingrandita serve il tocco prolungato; zoom e doppio tocco restano; posizione non ricordata; il riquadro resta nello schermo
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const HT=process.argv[2]||'file:///mnt/user-data/outputs/index.html';const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const l=[];let ko=0;const t=(c,m)=>{console.log((c?'OK ':'FAIL ')+m);if(!c)ko++};
const pg=await b.newPage({viewport:{width:1100,height:700}});pg.on('pageerror',e=>l.push(e.message+' '+e.stack));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{try{localStorage.clear()}catch(e){}});
await pg.goto(HT);await pg.waitForTimeout(900);
await pg.evaluate(()=>{window.THREE={Vector3:function(x,y,z){this.x=x;this.y=y;this.z=z;this.project=()=>({x:.2,y:0,z:0})}};
 S.devs=[{id:'c1',type:'cam',x:300,y:300,cmon:1,eid:'camera.x',det:{}},{id:'c2',type:'cam',x:600,y:300,cmon:1,eid:'camera.y',det:{}}];
 liveMode=true;on3=true;const h=document.getElementById('v3');v3={cam:{},fm:'all',vis:[0],rd:{domElement:{}}};
 window.vKick=()=>{};window.draw3=()=>{};window.camMonImg=()=>{};
 Object.defineProperty(h,'clientWidth',{value:1000,configurable:true});Object.defineProperty(h,'clientHeight',{value:600,configurable:true});
 CMS.m={};CMS.sec=30;camMonClear&&camMonClear()});
const info=id=>pg.evaluate(id=>{const b=CM.box.get(id);if(!b)return null;const s=b.div.style;return{d:s.display,w:parseFloat(s.width),h:parseFloat(s.height),l:parseFloat(s.left),t:parseFloat(s.top),bc:s.borderColor}},id);
const ev=(id,on)=>pg.evaluate(([id,on])=>{CSIM[id]=on?{k:['m'],t:Date.now()+3600000}:null;if(!on)delete CSIM[id];camMon()},[id,on]);
const pe=(type,id,x,y,pid,tg)=>pg.evaluate(([type,id,x,y,pid,tg])=>{const d=CM.box.get(id).div;const e=new PointerEvent(type,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:pid||1,pointerType:'mouse'});(tg?d:window).dispatchEvent(e)},[type,id,x,y,pid,tg]);
await ev('c1',true);let i=await info('c1');const l0=i.l,t0=i.t;
// 1) immagine non ingrandita: trascinamento subito
await pe('pointerdown','c1',l0+50,t0+30,1,true);await pe('pointermove','c1',l0+50+3,t0+30,1);let k=await info('c1');t(k.l===l0,'sotto 6 px non si muove');
await pe('pointermove','c1',l0+50+120,t0+30+80,1);k=await info('c1');t(Math.abs(k.l-(l0+123))<=8&&Math.abs(k.t-(t0+80))<=8,'trascinamento immediato (immagine non ingrandita): '+l0+'→'+k.l+', '+t0+'→'+k.t);
t(/255, ?212|ffd43b/i.test(k.bc),'bordo evidenziato durante lo spostamento');
await pe('pointerup','c1',0,0,1);k=await info('c1');t(!/255, ?212|ffd43b/i.test(k.bc),'bordo normale al rilascio');
await ev('c1',true);k=await info('c1');t(Math.abs(k.l-(l0+123))<=8,'dopo un aggiornamento resta dov\'e\' stato messo');
// 2) limiti schermo
await pe('pointerdown','c1',k.l+10,k.t+10,2,true);await pe('pointermove','c1',-5000,-5000,2);await pe('pointerup','c1',0,0,2);k=await info('c1');t(k.l===0&&k.t===0,'non esce dallo schermo (alto sinistra)');
await pe('pointerdown','c1',10,10,3,true);await pe('pointermove','c1',9000,9000,3);await pe('pointerup','c1',0,0,3);k=await info('c1');t(Math.abs(k.l+k.w-1000)<=1&&Math.abs(k.t+k.h-600)<=1,'non esce dallo schermo (basso destra)');
// 3) doppio tocco senza spostamento funziona ancora
const dbl=()=>pg.evaluate(()=>{const d=CM.box.get('c1').div;for(let n=0;n<2;n++){d.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerId:9}));window.dispatchEvent(new PointerEvent('pointerup',{pointerId:9}))}});
await dbl();k=await info('c1');t(k.w>=900,'doppio tocco: ingrandisce ('+k.w+')');await dbl();k=await info('c1');t(k.w<400,'doppio tocco: riduce');
// 4) immagine ingrandita: trascinare subito sposta l'immagine, non il riquadro
await pg.evaluate(()=>{CMS.m.c1.pos={l:300,t:200};camMon();const b=CM.box.get('c1');camZoomAt(b,3,500,300)});k=await info('c1');const zl=k.l,zt=k.t;
const z0=await pg.evaluate(()=>({x:camZ('c1').x,y:camZ('c1').y}));
await pe('pointerdown','c1',zl+40,zt+40,4,true);await pe('pointermove','c1',zl+90,zt+70,4);await pe('pointerup','c1',0,0,4);k=await info('c1');const z1=await pg.evaluate(()=>({x:camZ('c1').x,y:camZ('c1').y}));
t(k.l===zl&&k.t===zt&&(z1.x!==z0.x||z1.y!==z0.y),'ingrandito: il dito sposta l\'immagine, il riquadro resta');
// 5) immagine ingrandita: tocco prolungato poi spostamento muove il riquadro
await pg.waitForTimeout(500);
await pe('pointerdown','c1',zl+40,zt+40,5,true);await pg.waitForTimeout(600);let hl=await info('c1');t(/255, ?212|ffd43b/i.test(hl.bc),'tocco prolungato: il bordo si illumina');
const z2=await pg.evaluate(()=>({x:camZ('c1').x,y:camZ('c1').y}));
await pe('pointermove','c1',zl+140,zt+100,5);k=await info('c1');const z3=await pg.evaluate(()=>({x:camZ('c1').x,y:camZ('c1').y}));
t(Math.abs(k.l-(zl+100))<=3&&Math.abs(k.t-(zt+60))<=3&&z3.x===z2.x&&z3.y===z2.y,'dopo il tocco prolungato si sposta il riquadro, non l\'immagine');await pe('pointerup','c1',0,0,5);
// 5b) a dimensione massima (doppio tocco) il riquadro non si sposta: la posizione e' sempre quella centrata
await pg.evaluate(()=>{camBoxX('c1')});await ev('c1',false);await ev('c1',true);await pg.waitForTimeout(500);await dbl();await pg.waitForTimeout(500);
let mx=await info('c1');t(mx.w>=900,'massima: riquadro grande ('+mx.w+')');
await pe('pointerdown','c1',mx.l+50,mx.t+50,6,true);await pg.waitForTimeout(600);let hm=await info('c1');t(!/255, ?212|ffd43b/i.test(hm.bc),'massima: il tocco prolungato non attiva lo spostamento');
await pe('pointermove','c1',mx.l+250,mx.t+150,6);await pe('pointerup','c1',0,0,6);await pg.evaluate(()=>camMon());let mx2=await info('c1');t(mx2.l===mx.l&&mx2.t===mx.t&&!(await pg.evaluate(()=>CMS.m.c1.pos)),'massima: la posizione non cambia e non resta uno spostamento nascosto');
await dbl();await pg.waitForTimeout(100);
// 6) rotellina ancora attiva
const s0=await pg.evaluate(()=>camZ('c1').s);await pg.evaluate(()=>{const d=CM.box.get('c1').div;d.dispatchEvent(new WheelEvent('wheel',{bubbles:true,cancelable:true,deltaY:-100,clientX:200,clientY:200}))});
t(await pg.evaluate(s=>camZ('c1').s>s,s0),'rotellina: zoom invariato');
// 7) chiusura: la posizione non si ricorda
await pg.evaluate(()=>camBoxX('c1'));await ev('c1',false);await ev('c1',true);k=await info('c1');t(Math.abs(k.l-l0)<=1&&Math.abs(k.t-t0)<=1,'alla riapertura torna alla posizione automatica ('+k.l+','+k.t+' vs '+l0+','+t0+')');
const er=l.filter(m=>!/setPointerCapture|setSize|fill3/.test(m));t(!er.length,'nessun errore di pagina'+(er.length?': '+er[0]:''));
await b.close();console.log(ko?'ERRORI '+ko:'TUTTO OK');process.exit(ko?1:0)})();
