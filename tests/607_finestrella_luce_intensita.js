// v.1.3.1: finestrella della luce: da spenta la scritta e' solo «Intensità» (il pulsante dice gia' «Accendi»), da accesa «Intensità 60%»
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage({viewport:{width:1300,height:900}});let ko=0;const ck=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file://'+(process.env.H0||'/mnt/user-data/outputs/index.html'));await pg.waitForTimeout(900);
const R=await pg.evaluate(async()=>{const o={};const st={'light.x':{state:'off',attributes:{friendly_name:'Luce prova',brightness:153,supported_color_modes:['brightness','rgb']}}};
 window.haConn=()=>({states:st,callService:()=>Promise.resolve()});if(!liveMode)toggleLive();
 lightOpen({id:'d1',type:'luce',eid:'light.x',name:'Luce prova'},'light.x');await new Promise(r=>setTimeout(r,1000));
 const lab=()=>[...document.querySelectorAll('#lpn label')].map(l=>l.firstChild.textContent).find(t=>/^Intensit/.test(t));
 const btn=()=>[...document.querySelectorAll('#lpn button')].map(b=>b.textContent).find(t=>/Accendi|Spegni/.test(t));
 o.spenta={lab:lab(),btn:btn()};st['light.x'].state='on';await new Promise(r=>setTimeout(r,1100));o.accesa={lab:lab(),btn:btn()};return o});
console.log(JSON.stringify(R));
ck(R.spenta.lab==='Intensità'&&R.spenta.btn==='Accendi','spenta: «Intensità» + «Accendi»');
ck(/^Intensità \d+%$/.test(R.accesa.lab)&&R.accesa.btn==='Spegni','accesa: «Intensità NN%» + «Spegni» ('+R.accesa.lab+')');
ck(errs.length===0,'nessun errore '+errs);await b.close();process.exit(ko)})();
