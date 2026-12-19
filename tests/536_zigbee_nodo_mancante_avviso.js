// v.1.1.971: animazione Zigbee: se un nodo del percorso non è inserito in pianta, tratto tratteggiato + avviso arancione «Manca in pianta: nome»
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const ctx=await b.newContext({viewport:{width:1100,height:800}});const pg=await ctx.newPage();let ko=0;const ck=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
const S0={v:1,walls:[{id:'a',x1:0,y1:0,x2:800,y2:0,t:20},{id:'b',x1:800,y1:0,x2:800,y2:600,t:20},{id:'c',x1:800,y1:600,x2:0,y2:600,t:20},{id:'d',x1:0,y1:600,x2:0,y2:0,t:20}],openings:[],rooms:[],devs:[{id:'h1',type:'hub',x:400,y:300,h:100,zb:'coo'},{id:'p1',type:'presa',x:150,y:450,h:30,eid:'switch.a'},{id:'s1',type:'sensore',x:650,y:150,h:100,eid:'binary_sensor.mov'}]};
await pg.addInitScript(s=>{if(!sessionStorage.getItem('i')){sessionStorage.setItem('i','1');localStorage.setItem('pianta-v1',JSON.stringify(s));localStorage.setItem('home3drone.zbmap','1');localStorage.removeItem('home3drone.zbfx');localStorage.removeItem('home3drone.zbfxv')}},S0);
await pg.goto('file:///mnt/user-data/outputs/index.html');await pg.waitForTimeout(900);
await pg.evaluate(async()=>{const raw=[{ieee:'coo',name:'Coordinator',device_type:'Coordinator',available:true,entities:[],neighbors:[{ieee:'pa',lqi:'150',relationship:'Sibling'}]},{ieee:'pa',name:'Presa A',device_type:'Router',available:true,entities:[{entity_id:'switch.a'}],neighbors:[{ieee:'coo',lqi:'150',relationship:'Sibling'},{ieee:'mov',lqi:'120',relationship:'Child'}]},{ieee:'mov',name:'Movimento',device_type:'EndDevice',available:true,power_source:'Battery',entities:[{entity_id:'binary_sensor.mov'},{entity_id:'sensor.temp'}],neighbors:[]}];
 const mk=(s,t)=>({state:s,attributes:{},last_changed:t,last_updated:t});window.HST={'switch.a':mk('on','t0'),'binary_sensor.mov':mk('off','t0'),'sensor.temp':mk('20.1','t0')};
 window.haConn=()=>({states:window.HST,callWS:async()=>raw});if(liveMode)toggleLive();ZB.t=0;ZB.m=null;zbFetch();await new Promise(r=>setTimeout(r,500));view.s=.9;view.x=-20;view.y=-20;render()});
const path=await pg.evaluate(()=>zbPath('mov'));ck(path.join()==='mov,pa,coo','percorso sensore -> padre -> coordinator ('+path+')');
await pg.evaluate(()=>zbFxScan());
ck(await pg.evaluate(()=>Object.keys(ZFX.act).length)===0,'prima lettura: nessun effetto');
const orange=()=>pg.evaluate(()=>{const c=document.getElementById('zbfx');if(!c)return-1;const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>200&&Math.abs(d[i]-232)<12&&Math.abs(d[i+1]-89)<14&&d[i+2]<40)n++;return n});
const lines=()=>pg.evaluate(()=>{const c=document.getElementById('zbfx');if(!c)return-1;const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>60&&d[i]>200&&d[i+1]>170&&d[i+2]<140)n++;return n});
/* 1: la presa A (ripetitore del sensore) è in pianta -> nessun avviso */
await pg.evaluate(()=>{ZFX.act={};zbFxGo('mov')});await pg.waitForTimeout(300);
const o1=await orange(),l1=await lines();ck(o1===0,'ripetitore in pianta: nessun avviso arancione ('+o1+')');ck(l1>300,'ripetitore in pianta: linea gialla presente ('+l1+')');
/* 2: tolgo la presa A dalla pianta -> tratto tratteggiato + avviso col nome */
await pg.evaluate(()=>{S.devs=S.devs.filter(g=>g.id!=='p1');render();ZFX.act={};zbFxGo('mov')});await pg.waitForTimeout(300);
const o2=await orange(),l2=await lines();ck(o2>300,'ripetitore non inserito: compare l\'avviso arancione ('+o2+' pixel)');ck(l2>100,'ripetitore non inserito: la linea gialla c\'è ancora, tratteggiata ('+l2+' pixel)');
ck(await pg.evaluate(()=>{const p=zbPath('mov'),F=zbPos().F;return p.join()==='mov,pa,coo'&&!('pa' in F)&&('coo' in F)&&('mov' in F)}),'il percorso passa da «pa», che non è in nessun piano');
ck(errs.length===0,'nessun errore '+errs);await b.close();process.exit(ko)})();
