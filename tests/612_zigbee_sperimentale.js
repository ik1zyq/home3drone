// v.1.5.1: dicitura «sperimentale» nel menu Zigbee
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage({viewport:{width:1300,height:900}});let ko=0;const ck=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{try{localStorage.clear()}catch(e){}});
await pg.goto('file:///mnt/user-data/outputs/index.html');await pg.waitForTimeout(900);
const R=await pg.evaluate(()=>{window.haConn=()=>({states:{}});ZB.m={nodes:[{ieee:'a',name:'Porta',type:'E',eids:[],on:true}],links:[]};ZB.no=false;ZB.by={};
 const o={};ZB.src='zha';zbBox();document.getElementById('zbmenu').hidden=false;o.zha=document.getElementById('zbm').innerText;
 ZB.src='z2m';zbBox();o.z2m=document.getElementById('zbm').innerText;o.ver=VER;return o});
ck(/^1\.\d+\.\d+$/.test(R.ver),'versione '+R.ver);
ck(/ANIMAZIONE LIVE\s*·\s*SPERIMENTALE/i.test(R.zha),'ZHA: «Animazione live · sperimentale»');
ck(!/Zigbee2MQTT/i.test(R.zha),'ZHA: nessuna sezione Zigbee2MQTT');
ck(/ZIGBEE2MQTT\s*·\s*SPERIMENTALE/i.test(R.z2m)||/Zigbee2MQTT\s*·\s*sperimentale/i.test(R.z2m),'Z2M: «Zigbee2MQTT · sperimentale»');
ck(/Aggiorna mappa/.test(R.z2m),'Z2M: pulsante «Aggiorna mappa» presente');
ck(errs.length===0,'nessun errore '+errs);await b.close();process.exit(ko)})();
