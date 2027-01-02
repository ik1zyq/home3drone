// v.1.1.1061 - tocchi ripetuti sullo stesso punto: il ciclo passa per tutti gli elementi sovrapposti e ricomincia (porta/finestra, muro, stanza)
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:1300,height:900}})).newPage();const logs=[];pg.on('pageerror',e=>logs.push(e.message));
 await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
 await pg.addInitScript(()=>{try{localStorage.clear()}catch(e){}});
 await pg.goto('file:///mnt/user-data/outputs/'+(process.env.H||'index.html'));await pg.waitForTimeout(1200);
 await pg.evaluate(()=>{if(liveMode)toggleLive();S.walls=[{id:'w1',x1:0,y1:0,x2:600,y2:0,t:20},{id:'w2',x1:600,y1:0,x2:600,y2:400,t:20},{id:'w3',x1:600,y1:400,x2:0,y2:400,t:20},{id:'w4',x1:0,y1:400,x2:0,y2:0,t:20}];S.openings=[{id:'o1',w:'w1',f:.5,wd:90,type:'d'},{id:'o2',w:'w3',f:.5,wd:120,type:'f'}];S.rooms=[{id:'r1',pts:[{x:0,y:0},{x:600,y:0},{x:600,y:400},{x:0,y:400}]}];S.devs=[];sel=null;setTool('sel');view.x=-100;view.y=-100;view.s=1;render()});
 await pg.waitForTimeout(200);
 let ko=0;const t=(c,m)=>{console.log((c?'OK ':'FAIL ')+m);if(!c)ko++};
 const seq=async(wx,wy,n)=>{const sc=await pg.evaluate(([x,y])=>{const r=svg.getBoundingClientRect();return [r.left+(x-view.x)*view.s,r.top+(y-view.y)*view.s]},[wx,wy]);const o=[];for(let i=0;i<n;i++){await pg.mouse.click(sc[0],sc[1]);await pg.waitForTimeout(150);o.push(await pg.evaluate(()=>sel?sel.id:'-'))}return o.join('>')};
 const a=await seq(300,0,7);t(a==='o1>w1>r1>o1>w1>r1>o1','porta + muro + stanza: ciclo completo e si ricomincia ('+a+')');
 const c=await seq(300,400,6);t(c==='o2>w3>o2>w3>o2>w3','finestra + muro: si alternano ('+c+')');
 await pg.evaluate(()=>{sel=null});const d=await seq(100,0,4);t(/^w1>r1>w1>r1$/.test(d),'muro + stanza: si alternano ('+d+')');
 t(!logs.length,'nessun errore JS '+logs.join('|'));await b.close();process.exit(ko?1:0)})();
