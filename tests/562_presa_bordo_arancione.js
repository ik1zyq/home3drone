// v.1.1.1014 - 3D: in Live il bordo tondo intorno ai fori della presa è arancione quando è accesa; grigio/bianco da spenta e in Edit
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const pg=await b.newPage({viewport:{width:1000,height:700}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{localStorage.clear()});await pg.goto('file://'+(process.env.H||'/mnt/user-data/outputs/index.html'));await pg.waitForTimeout(900);let ko=0;const t=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
const r=await pg.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));
 const st={'switch.a':{state:'on',attributes:{}},'switch.b':{state:'off',attributes:{}}};
 window.haConn=()=>({states:st,callService(){},callWS(){return Promise.resolve([])}});
 S.walls=[{id:'w',x1:0,y1:0,x2:600,y2:0,t:20,h:270},{id:'w2',x1:600,y1:0,x2:600,y2:400,t:20,h:270},{id:'w3',x1:600,y1:400,x2:0,y2:400,t:20,h:270},{id:'w4',x1:0,y1:400,x2:0,y2:0,t:20,h:270}];
 S.devs=[{id:'a',type:'presa',x:150,y:12,h:30,eid:'switch.a'},{id:'b',type:'presa',x:300,y:12,h:30,eid:'switch.b'}];
 const orange=id=>{let n=0;v3.sc.traverse(x=>{if(x.userData&&x.userData.dev&&x.userData.dev.id===id)x.traverse(y=>{if(y.isMesh&&y.material&&y.material.color&&y.material.color.getHexString()==='ff9a1f')n++})});return n};
 if(liveMode)toggleLive();toggle3D();await w(2500);fill3();draw3();o.edit=orange('a');
 toggle3D();await w(600);toggleLive();await w(600);toggle3D();await w(2500);fill3();draw3();o.live=!!liveMode;o.on=orange('a');o.off=orange('b');
 st['switch.b']={state:'on',attributes:{}};fill3();draw3();o.off2on=orange('b');return o});
t(r.edit===0,'Edit: nessun bordo arancione');t(r.live&&r.on>0,'Live, presa accesa: bordo arancione ('+r.on+' parti)');t(r.off===0,'Live, presa spenta: nessun arancione');t(r.off2on>0,'accendendola dopo, il bordo diventa arancione');
t(!errs.length,'nessun errore JS '+errs.join('|'));console.log(JSON.stringify(r));console.log(ko?'KO':'TUTTO OK');await b.close()})();
