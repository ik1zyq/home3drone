// v.1.6.0 - tour a piedi: con un'auto sul percorso ma spazio di lato, la aggira (non la scavalca); se non c'è spazio la scavalca (dati inventati)
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let ko=0;const t=(c,m)=>{console.log((c?'OK ':'FAIL ')+m);if(!c)ko++};
const pg=await b.newPage({viewport:{width:1100,height:800}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{try{localStorage.clear()}catch(e){}});
await pg.goto('file:///mnt/user-data/outputs/index.html');await pg.waitForTimeout(1200);
if(await pg.evaluate(()=>liveMode))await pg.evaluate(()=>toggleLive());
const o=await pg.evaluate(()=>{const o={};
  const R=(id,n,pts)=>({id,name:n,rc:1,pts:pts.map(([x,y])=>({x,y}))}),W=(id,a,b,c,d,k)=>({id,x1:a,y1:b,x2:c,y2:d,t:20,...(k?{kind:'fence',t:10}:{})});
  S.walls=[W('t',0,0,800,0),W('r',800,0,800,600),W('b',800,600,0,600),W('l',0,600,0,0),W('m1',400,300,400,600),W('m2',0,300,400,300),W('m3',400,300,800,300),W('f',-300,-900,500,-900,1)];
  S.rooms=[R('A','Ingresso',[[0,300],[400,300],[400,600],[0,600]]),R('B','Salotto',[[400,300],[800,300],[800,600],[400,600]]),R('C','Cucina',[[0,0],[400,0],[400,300],[0,300]]),R('D','Bagno',[[400,0],[800,0],[800,300],[400,300]])];
  S.openings=[{id:'o1',w:'b',f:.75,wd:90,type:'d',dk:'e'},{id:'o2',w:'m1',f:.5,wd:80,type:'d'},{id:'o3',w:'m2',f:.5,wd:80,type:'d'},{id:'o4',w:'m3',f:.5,wd:80,type:'d'},{id:'o5',w:'r',f:.5,wd:90,type:'d',dk:'e'},{id:'g1',w:'f',f:.5,wd:300,type:'c',h:230,eid:'cover.cancello'}];
  S.devs=[{id:'a1',type:'arr',ak:'divano',x:600,y:450},{id:'l1',type:'luce',x:200,y:100}];
  window.liveInfo=()=>({on:true});const e=tourEntrance(),p0=tourPlan(e.fi,e.d),w=p0.segs.filter(s=>s.k==='w'&&Math.hypot(s.b.x-s.a.x,s.b.y-s.a.y)>400)[0];
  const mx=(w.a.x+w.b.x)/2,my=(w.a.y+w.b.y)/2,ang=Math.atan2(w.b.y-w.a.y,w.b.x-w.a.x)*180/Math.PI;
  S.devs.push({id:'car',type:'auto',x:mx,y:my,rot:ang,bw:460,bd:180,h:145});
  const inCar=s=>{const th=-ang*Math.PI/180,co=Math.cos(th),si=Math.sin(th);let n=0;for(let k=0;k<=60;k++){const x=s.a.x+(s.b.x-s.a.x)*k/60-mx,y=s.a.y+(s.b.y-s.a.y)*k/60-my;if(Math.abs(x*co-y*si)<230&&Math.abs(x*si+y*co)<90)n++}return n};
  const p1=tourPlan(e.fi,e.d);o.scavalchi=p1.segs.filter(s=>s.hop).length;o.dentroAuto=p1.segs.filter(s=>s.k==='w').reduce((a,s)=>a+inCar(s),0);
  // cancello d'ingresso chiuso + auto sul tratto di avvicinamento: scavalca solo il cancello (andata e ritorno), l'auto la aggira
  window.liveInfo=()=>({on:false});const p3=tourPlan(e.fi,e.d);o.hopCancello=p3.segs.filter(s=>s.hop).map(s=>s.hop);o.dentroAutoChiuso=p3.segs.filter(s=>s.k==='w').reduce((a,s)=>a+inCar(s),0);window.liveInfo=()=>({on:true});
  // auto enorme che chiude lo spazio di lato: va scavalcata
  S.devs.find(d=>d.id==='car').bd=6000;const p2=tourPlan(e.fi,e.d);o.scavalchiEnorme=p2.segs.filter(s=>s.hop).length;
  // corridoio chiuso, un'auto lo sbarra del tutto e un'altra più avanti lascia spazio di lato: si scavalca solo la prima
  {S.walls.length=0;S.openings.length=0;S.devs.length=0;const WW=(id,a,b,c,d)=>({id,x1:a,y1:b,x2:c,y2:d,t:20});
   S.walls.push(WW('u',-200,-300,3200,-300),WW('d',-200,300,3200,300),WW('l',-200,-300,-200,300),WW('r',3200,-300,3200,300));
   S.devs.push({id:'A',type:'auto',x:1000,y:0,rot:0,bw:180,bd:700,h:145},{id:'B',type:'auto',x:2000,y:0,rot:0,bw:460,bd:180,h:145});
   const a={x:0,y:0},P=tourPath(0,a,{x:3000,y:0}),pts=[a,...P];let hA=0,hB=0,k=0;
   for(let i=1;i<pts.length;i++)for(const q of tourHopSplit(0,pts[i-1],pts[i]))if(q.hop){const m=(q.a.x+q.b.x)/2;if(Math.abs(m-1000)<400)hA++;else if(Math.abs(m-2000)<400)hB++}
   o.hopA=hA;o.hopB=hB}
  return o});
t(o.scavalchi===0,'auto con spazio di lato: nessuno scavalcamento');
t(o.dentroAuto===0,'il percorso non passa dentro l\'auto');
t(o.scavalchiEnorme>=1,'auto che non lascia passaggio: viene scavalcata');
t(o.hopCancello.length===2&&o.hopCancello.every(h=>h===230),'cancello chiuso con auto sul percorso: solo i 2 scavalcamenti del cancello '+o.hopCancello.join('/'));t(o.dentroAutoChiuso===0,'cancello chiuso: anche così non passa dentro l\'auto');t(o.hopA===1&&o.hopB===0,'auto che sbarra il corridoio: scavalcata (1); auto con spazio di lato: aggirata (0): '+o.hopA+'/'+o.hopB);t(!errs.length,'nessun errore '+errs.join('|'));await b.close();process.exit(ko?1:0)})();
