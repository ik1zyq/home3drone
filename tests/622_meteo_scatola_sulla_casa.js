// v.1.6.0 - Meteo 3D: pioggia, neve e grandine cadono in una scatola fissa sopra l'ingombro della casa (muri di tutti i piani) + 40% di margine (20% per lato), dal suolo a 40 m; non seguono la camera. Chrome con THREE vero (3D software).
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader']});
const S={v:1,walls:[{id:'a',x1:0,y1:0,x2:1000,y2:0,t:20},{id:'b',x1:1000,y1:0,x2:1000,y2:600,t:20},{id:'c',x1:1000,y1:600,x2:0,y2:600,t:20},{id:'d',x1:0,y1:600,x2:0,y2:0,t:20}],openings:[],rooms:[],devs:[],cur:0,floors:[{name:'Piano terra',h:270,elev:0}]};
const pg=await b.newPage({viewport:{width:1000,height:700}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();(u.startsWith('file:')||u.startsWith('data:'))?r.continue():r.abort()});
await pg.addInitScript(s=>{localStorage.setItem('pianta-v1',JSON.stringify(s))},S);
await pg.goto('file:///mnt/user-data/outputs/index.html');await pg.waitForTimeout(1200);
await pg.click('text=3D');await pg.waitForTimeout(3000);
const o=await pg.evaluate(()=>{
 const r={};const W={pt:'s',m:2,vx:1,vz:0,wk:.4};
 // muri 0..1000 x 0..600, margine 20% per lato = 200 e 120, ma con minimo 300: scatola x -300..1300, z -300..900
 const inside=(v,x0,x1,z0,z1,h)=>v.wxq.every(L=>{for(let i=0;i<L.n;i++){if(L.X[i]<x0-1||L.X[i]>x1+1||L.Z[i]<z0-1||L.Z[i]>z1+1||L.Y[i]<-1||L.Y[i]>h+1)return false}return true});
 v3.wxqk='';v3.wxbx=null;wxPrecip(W);for(let i=0;i<20;i++)wxStep(v3,.05,W);
 r.dentro=inside(v3,-300,1300,-300,900,4000);r.n=v3.wxq[0].n;
 r.scatola=(()=>{const B=wxBox(v3);return[Math.round(B.x0),Math.round(B.z0),Math.round(B.w),Math.round(B.d)]})();
 // la camera e il punto guardato non spostano la scatola
 v3.cam.position.set(90000,800,-40000);v3.t.x=90500;v3.t.z=-40000;v3.d=9000;for(let i=0;i<10;i++)wxStep(v3,.05,W);r.ferma=inside(v3,-300,1300,-300,900,4000);
 // da vicino puntini pieni, da lontano piu piccoli e trasparenti ma mai spariti
 const B=wxBox(v3);const cen=[B.x0+B.w/2,B.z0+B.d/2];
 const mis=(dx,y)=>{v3.cam.position.set(cen[0]+dx,y,cen[1]);wxStep(v3,.05,W);const L=v3.wxq[0];return{o:L.obj.material.opacity/L.op,s:L.obj.material.size/L.size,v:L.obj.material.visible!==false}};
 r.vicino=mis(800,500);r.lontano=mis(20000,20000);r.medio=mis(8000,3000);
 // tutti i tipi
 r.tipi=[];for(const pt of['r','R','s','m','h']){const Wx={pt,m:2,vx:1,vz:0,wk:.4};wxPrecip(Wx);for(let i=0;i<5;i++)wxStep(v3,.05,Wx);r.tipi.push(v3.wxq.length>0&&inside(v3,-300,1300,-300,900,4000))}
 // piu piani: l'ingombro comprende anche i muri dell'altro piano
 S.floors.push({name:'Piano 1',h:270,elev:270,d:{walls:[{id:'z',x1:-500,y1:0,x2:1500,y2:0,t:20}],openings:[],rooms:[],devs:[]}});v3.wxbx=null;const B2=wxBox(v3);r.piani=B2.x0<-500&&B2.x0+B2.w>1500;
 // leggero: meno puntini del pieno
 S.floors.pop();v3.wxbx=null;wxPrecip({pt:'s',m:2,vx:1,vz:0,wk:.4});const pieno=v3.wxq[0].n;wxPrecip({pt:'s',m:1,vx:1,vz:0,wk:.4});r.leggero=v3.wxq[0].n<pieno;
 return r});
const t=(ok,m)=>console.log((ok?'OK ':'KO ')+m);
t(o.dentro,'tutti i puntini dentro la scatola (ingombro + margine, dal suolo a 40 m)');
t(o.scatola[0]===-300&&o.scatola[2]===1600&&o.scatola[1]===-300&&o.scatola[3]===1200,'la scatola misura ingombro + margine: '+o.scatola.join(','));
t(o.n>=700&&o.n<=3500,'numero di puntini tra il minimo e il massimo: '+o.n);
t(o.ferma,'camera e punto guardato spostati di 900 m: la scatola resta sopra la casa');
t(o.vicino.o===1&&o.vicino.s===1,'da vicino: puntini pieni e della misura normale');
t(o.lontano.o>=.1&&o.lontano.o<.2&&o.lontano.s<=.41&&o.lontano.v,'da lontano (200 m): trasparenti e piccoli ma visibili: '+o.lontano.o.toFixed(2)+' / '+o.lontano.s.toFixed(2));
t(o.medio.o>o.lontano.o&&o.medio.o<1&&o.medio.s>o.lontano.s&&o.medio.s<1,'a distanza media: a metà strada');
t(o.tipi.every(Boolean),'vale per pioggia, rovescio, neve, nevischio e grandine');
t(o.piani,'con piu piani conta l\'ingombro di tutti');
t(o.leggero,'in modalita Leggero i puntini sono meno');
t(!errs.length,'nessun errore '+errs.join('|'));
await b.close()})();
