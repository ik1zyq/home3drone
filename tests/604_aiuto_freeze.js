// v.1.2.3: aiuto delle impostazioni Freeze (sezione «Freeze (Live)»): ogni riga ha la sua voce
const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage({viewport:{width:1300,height:900}});let ko=0;const ck=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();if(/aiuto\.json/.test(u))return r.fulfill({status:200,contentType:'application/json',body:fs.readFileSync(process.env.AJ||'/mnt/user-data/outputs/aiuto.json')});u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.goto('file://'+(process.env.H0||'/mnt/user-data/outputs/index.html'));await pg.waitForTimeout(900);
await pg.evaluate(()=>{if(liveMode)toggleLive()});
const R=await pg.evaluate(async()=>{await hlpLoad();const o={},q=id=>document.getElementById(id);for(const id of['fzs','fzn3','fzn2']){const row=q(id).closest('.mrow'),sp=row.querySelector('span');const a=hlpFind(sp),c=hlpFind(q(id)),r=hlpFind(row);o[id]={sp:a&&a.t,el:c&&c.t,row:r&&r.t,x:a&&a.x||''}}return o});
console.log(JSON.stringify(R).slice(0,900));
const E={fzs:'Freeze dopo il tocco (Live 2D e 3D)',fzn3:'Freeze in 3D: secondi dopo l\'ultimo tocco',fzn2:'Freeze in 2D: secondi dopo l\'ultimo tocco'};
for(const k in E){ck(R[k].sp===E[k],'scritta «'+E[k]+'» → aiuto'+(R[k].sp===E[k]?'':' (trovato: '+R[k].sp+')'));ck(R[k].el===E[k],'campo → aiuto'+(R[k].el===E[k]?'':' (trovato: '+R[k].el+')'))}
ck(/10 secondi fissi/.test(R.fzn2.x)||/icone nascoste/.test(R.fzn2.x),'aiuto 2D spiega la differenza dalle icone nascoste');
ck(errs.length===0,'nessun errore '+errs);await b.close();process.exit(ko)})();
