// v.1.4.1: privacy: three.js dalla copia locale, nessuna richiesta a siti esterni in uso normale; il sito esterno solo se la copia locale manca
const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs'),path=require('path'),os=require('os');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});let ko=0;const ck=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
const H=process.env.H0||'/mnt/user-data/outputs/index.html';const dir=path.dirname(H);
async function run(htmlPath){const pg=await b.newPage({viewport:{width:900,height:600}});const ext=[];pg.on('request',r=>{const u=r.url();if(/^https?:/.test(u))ext.push(u)});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
 await pg.goto('file://'+htmlPath);await pg.waitForTimeout(1500);const t=await pg.evaluate(()=>typeof THREE+':'+(window.THREE&&THREE.REVISION));await pg.close();return{ext,t,errs}}
// 1) con la copia locale accanto: nessuna richiesta esterna
const A=await run(H);console.log(JSON.stringify(A));
ck(/^object:/.test(A.t),'THREE caricato ('+A.t+')');ck(A.ext.length===0,'nessuna richiesta a siti esterni con la copia locale');
// 2) senza copia locale: usa il sito esterno come ripiego
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'h3d-'));fs.copyFileSync(H,path.join(tmp,'index.html'));
const B=await run(path.join(tmp,'index.html'));console.log(JSON.stringify(B));
ck(B.ext.some(u=>/cdnjs\.cloudflare\.com.*three/.test(u)),'senza copia locale: prova il sito esterno come ripiego');
ck(fs.readFileSync(H,'utf8').indexOf('src="three.min.js"')<fs.readFileSync(H,'utf8').indexOf('cdnjs.cloudflare.com'),'nel file la copia locale viene prima del sito esterno');
await b.close();process.exit(ko)})();
