// v.1.2.3: striscia LED in Live 2D: niente cerchio ne pallino, alone lungo la linea se accesa, tocco su tutta la lunghezza; in Edit il cerchio resta
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let ko=0;const ck=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
const S={v:1,walls:[{id:'a',x1:0,y1:0,x2:600,y2:0,t:20},{id:'b',x1:600,y1:0,x2:600,y2:400,t:20},{id:'c',x1:600,y1:400,x2:0,y2:400,t:20},{id:'d',x1:0,y1:400,x2:0,y2:0,t:20}],openings:[],rooms:[],devs:[{id:'l1',type:'led',x:200,y:120,len:200,rot:0,eid:'light.l1'},{id:'l2',type:'led',x:400,y:280,len:160,rot:30,eid:'light.l2'},{id:'l3',type:'luce',x:300,y:200,eid:'light.l3'}]};
const pg=await b.newPage({viewport:{width:760,height:520}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(s=>{if(!sessionStorage.i){sessionStorage.i=1;localStorage.clear();localStorage.setItem('pianta-v1',JSON.stringify(s))}},S);
await pg.goto('file://'+(process.env.H0||'/mnt/user-data/outputs/index.html'));await pg.waitForTimeout(1200);
await pg.evaluate(()=>{window.haConn=()=>({states:{'light.l1':{state:'on',attributes:{}},'light.l2':{state:'off',attributes:{}},'light.l3':{state:'on',attributes:{}}},base:''});render()});await pg.waitForTimeout(300);
const live=await pg.evaluate(()=>{const svgs=document.getElementById('svg').innerHTML;const gl=(svgs.match(/stroke-opacity="\.35" stroke-width="11"/g)||[]).length;return{gl,lv:liveMode,hit:[hitDev0({x:200,y:120}),hitDev0({x:290,y:120}),hitDev0({x:200,y:150}),hitDev0({x:400+Math.cos(.52)*60,y:280+Math.sin(.52)*60}),hitDev0({x:300,y:200})].map(g=>g&&g.id)}});
ck(live.lv,'Live');ck(live.gl===1,'alone giallo solo sulla striscia accesa ('+live.gl+')');
ck(JSON.stringify(live.hit)===JSON.stringify(['l1','l1',null,'l2','l3']),'tocco su tutta la striscia, non lontano da essa ('+live.hit+')');
// niente cerchio/puntino per le strisce in Live: contare i cerchi del dispositivo (la luce tonda l3 ne ha, le strisce no)
const n=await pg.evaluate(()=>{const g=[...document.querySelectorAll('#svg circle')].filter(c=>{const x=+c.getAttribute('cx'),y=+c.getAttribute('cy');return(Math.abs(x-200)<30&&Math.abs(y-120)<30)||(Math.abs(x-400)<30&&Math.abs(y-280)<30)});return g.length});
ck(n===0,'nessun cerchio né pallino sulle due strisce in Live ('+n+')');
await pg.evaluate(()=>{toggleLive()});await pg.waitForTimeout(400);
const ed=await pg.evaluate(()=>{const g=[...document.querySelectorAll('#svg circle')].filter(c=>{const x=+c.getAttribute('cx'),y=+c.getAttribute('cy');return Math.abs(x-200)<30&&Math.abs(y-120)<30});return g.length});
ck(ed>=1,'in Edit il cerchio della striscia resta ('+ed+')');
ck(errs.length===0,'nessun errore '+errs);await b.close();process.exit(ko)})();
