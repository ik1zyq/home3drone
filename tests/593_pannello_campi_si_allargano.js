// v.1.1.1057: nel pannello proprieta allargato i campi di testo lunghi (Nome, Display, foto, file sottofondo) si allargano come gli ID/entità; a larghezza standard restano com'erano
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const H=process.env.H||'file:///mnt/user-data/outputs/index.html';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let ko=0;const T=(c,m)=>{console.log((c?'OK   ':'KO   ')+m);if(!c)ko=1};
const run=async pnw=>{const pg=await (await b.newContext({viewport:{width:1500,height:1000}})).newPage();await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
 await pg.addInitScript(w=>{localStorage.setItem('pianta-v1',JSON.stringify({v:1,walls:[{id:'a',x1:0,y1:0,x2:800,y2:0,t:20}],openings:[{id:'o1',type:'d',dk:'i',w:'a',f:.5,wd:90}],rooms:[{id:'r1',name:'Sala',pts:[{x:10,y:10},{x:300,y:10},{x:300,y:300},{x:10,y:300}]}],devs:[]}));localStorage.setItem('home3drone.pnw',String(w))},pnw);
 await pg.goto(H);await pg.waitForTimeout(1400);
 const r=await pg.evaluate(()=>{if(liveMode)toggleLive();const out={};const w=(k,lab)=>{const p=document.getElementById('pn');for(let n=0;n<30;n++){const sh=p.querySelector('.pn-sh[aria-expanded="false"]');if(!sh)break;sh.click()}const e=[...p.querySelectorAll('input[type=text],input:not([type])')].find(x=>(x.closest('label')||x.parentElement).textContent.trim().startsWith(lab));out[k]=e?Math.round(e.getBoundingClientRect().width):-1};
  const g=mkDevT('luce',{x:300,y:300});S.devs.push(g);sel={k:'g',id:g.id};render();panel();w('dispositivo Nome','Nome');
  sel={k:'o',id:'o1'};render();panel();w('porta Nome','Nome');
  sel={k:'r',id:'r1'};render();panel();w('stanza Nome','Nome');
  sel=null;setTool('fl');panel();w('piano Nome','Nome');
  sel=null;setTool('bg');panel();w('sottofondo File','File');
  return out});await pg.close();return r};
const A=await run(300),B=await run(700);console.log('300:',JSON.stringify(A),'700:',JSON.stringify(B));
for(const k of Object.keys(A)){if(A[k]<0||B[k]<0){console.log('   (campo non trovato: '+k+')');continue}T(B[k]>=A[k]+150,k+': si allarga ('+A[k]+' → '+B[k]+' px)');T(A[k]<=200,k+': a larghezza standard resta com\'era ('+A[k]+' px)')}
T(Object.values(B).filter(v=>v>0).length>=4,'almeno 4 campi verificati');
await b.close();process.exit(ko)})();
