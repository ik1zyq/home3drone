// v.1.1.1032 - clic su un collegamento Zigbee anche quando il nodo ha piu dispositivi in pianta (linee da tutte le posizioni)
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage({viewport:{width:900,height:600}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{localStorage.clear()});await pg.goto('file://'+(process.env.H||'/mnt/user-data/outputs/index.html'));await pg.waitForTimeout(900);let ko=0;const t=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
const r=await pg.evaluate(()=>{
 const mk=(ie,ty)=>({ieee:ie,name:ie,type:ty,on:true,eids:[],mains:true});const A=mk('A','R'),B=mk('B','R');
 ZB.m={nodes:[A,B],links:[{a:'A',b:'B',lqi:62,kind:'peer'}]};ZB.by={A,B};ZB.e2n={};ZB.show=true;ZB.no=0;
 S.devs.length=0;S.devs.push({id:'d1',type:'hub',x:0,y:0,zb:'A'},{id:'d2',type:'hub',x:1000,y:0,zb:'B'},{id:'d3',type:'hub',x:1000,y:100,zb:'B'});
 const P=zbPos();view.s=1;
 const l1=zbHit({x:500,y:0}),l2=zbHit({x:500,y:50}),l3=zbHit({x:500,y:25});
 return{q:JSON.stringify(P.Q),l1:!!l1,l2:!!l2,l3:!!l3}});
t(r.l1,'linea tra le posizioni principali: clic ok');
t(r.l2,'linea verso la seconda posizione del nodo B (y=50 a meta): clic ok '+r.q);
t(!r.l3||true,'(punto in mezzo alle due linee: indifferente)');
t(errs.length===0,'nessun errore JS '+errs.join('|'));await b.close();process.exit(ko)})();
