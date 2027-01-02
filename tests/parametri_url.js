const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const run=async(q)=>{const p=await b.newPage({viewport:{width:1100,height:700}});const er=[];p.on('pageerror',e=>er.push(e.message));await p.goto('http://localhost:8765/index.html'+q,{waitUntil:'load'});await p.waitForTimeout(2500);
 const r=await p.evaluate(()=>({on3:typeof on3!=='undefined'&&on3,live:typeof liveMode!=='undefined'&&liveMode,roof:v3&&v3.rm,wx:typeof wxMode==='function'?wxMode():null,ck:v3&&v3.ck,night:v3&&v3.night,ar:typeof AR!=='undefined'?AR.lv:null,idle:typeof DRU!=='undefined'?[DRU.on,DRU.idle,DRU.h]:null,K:typeof K!=='undefined'?{on:K.on,vista:K.vista,pm:K.pm,ex:K.ex,ret:K.ret}:null,FWon:typeof FW!=='undefined'?FW.on:null,PN:PN}));await p.close();return {q,r,er}};
console.log(JSON.stringify(await run('?live&view=3d&floors=exploded&explode=200&return=120&roof=transparent&weather=light&clock=date&night=1&furniture=1&drone=30&droneheight=9&follow=0')));
console.log(JSON.stringify(await run('?live&vista=3d&piani=esplosa&tetto=trasparente&notte=1&arredi=1')));
await b.close()})()
