// v.1.1.960: collegamento con token da fuori: in Edit la pianta si salva sul server (anche prima di cambiare pianta), in Live solo lettura
const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let ko=0;const T=(c,m)=>{console.log((c?'OK   ':'KO   ')+m);if(!c)ko=1};
const SRV={},LOG=[];const mk=w=>({ts:Date.now()-100000,s:{v:1,unit:'cm',walls:w,openings:[],rooms:[],devs:[],floors:[{name:'T',h:270}],cur:0,site:{lat:'',lon:'',north:0}}});
SRV['Casa Mia']=mk([{id:'a1',x1:0,y1:0,x2:400,y2:0,t:20},{id:'a2',x1:400,y1:0,x2:400,y2:300,t:20}]);SRV['Seconda']=mk([{id:'b1',x1:0,y1:0,x2:300,y2:0,t:20}]);
const ctx=await b.newContext({viewport:{width:1200,height:800}});
await ctx.addInitScript(()=>{try{localStorage.setItem('home3drone.ha',JSON.stringify({url:'http://x.test',token:'tok'}))}catch(e){}
 window.WebSocket=class{constructor(){this.readyState=1;setTimeout(()=>{this.onopen&&this.onopen();this.onmessage&&this.onmessage({data:JSON.stringify({type:'auth_required'})})},10)}send(s){const m=JSON.parse(s);setTimeout(()=>{const r=x=>this.onmessage&&this.onmessage({data:JSON.stringify(x)});if(m.type==='auth')r({type:'auth_ok'});else if(m.id)r({id:m.id,type:'result',success:true,result:[]})},5)}close(){}}});
const pg=await ctx.newPage();
await pg.route('**/*',async r=>{const u=new URL(r.request().url());if(u.hostname!=='x.test')return r.abort();
 if(u.pathname.startsWith('/app/'))return r.fulfill({contentType:'text/html',body:fs.readFileSync('/mnt/user-data/outputs/index.html')});
 if(u.pathname.endsWith('/home3drone/piante'))return r.fulfill({contentType:'application/json',body:JSON.stringify({predefinita:'Casa Mia',piante:Object.keys(SRV)})});
 if(u.pathname.endsWith('/home3drone/data')){const n=u.searchParams.get('nome')||'Casa Mia';if(r.request().method()==='POST'){const d=JSON.parse(r.request().postData());LOG.push([n,d.s.walls.length]);SRV[n]=d;return r.fulfill({contentType:'application/json',body:'{"message":"ok"}'})}return r.fulfill({contentType:'application/json',body:JSON.stringify(SRV[n]||{ts:0,s:{v:1,walls:[],openings:[],rooms:[],devs:[]}})})}
 return r.fulfill({status:404,body:''})});
const W=1500;const fr=()=>pg;
/* Live: nessuna scrittura */
await pg.goto('http://x.test/app/index.html');await pg.waitForTimeout(2000);
T(await pg.evaluate(()=>haConn()===HAX.h&&HAX.ok&&HA.ready),'collegamento con token attivo');
await pg.evaluate(()=>{haPush()});await pg.waitForTimeout(1200);T(LOG.length===0,'Live: haPush non scrive sul server');
/* Edit: copia in A, incolla in B, poi cambio pianta */
await pg.goto('http://x.test/app/index.html?edit=1&pianta=Casa%20Mia');await pg.waitForTimeout(2000);
await pg.evaluate(()=>{sel={k:'w',id:'a1'};copySel()});
await pg.evaluate(()=>plGo('Seconda'));await pg.waitForTimeout(2500);
T(await pg.evaluate(()=>PN==='Seconda'&&S.walls.length===1),'in Seconda: 1 muro');
LOG.length=0;await pg.evaluate(()=>{pasteClip(30,30,true)});await pg.waitForTimeout(1500);
T(LOG.some(l=>l[0]==='Seconda'&&l[1]===2),'Edit con token: dopo l\'incolla la pianta Seconda è salvata sul server (2 muri) '+JSON.stringify(LOG));
await pg.evaluate(()=>plGo('Casa Mia'));await pg.waitForTimeout(2500);
await pg.evaluate(()=>{sel={k:'w',id:'a2'};copySel()});
await pg.evaluate(()=>plGo('Seconda'));await pg.waitForTimeout(2500);
T(await pg.evaluate(()=>PN==='Seconda'&&S.walls.length===2),'tornando in Seconda c\'è ancora l\'elemento incollato (2 muri)');
/* modifica subito seguita dal cambio pianta, prima del salvataggio automatico */
LOG.length=0;await pg.evaluate(()=>{sel={k:'w',id:S.walls[0].id};copySel();pasteClip(60,60,false);plGo('Casa Mia')});await pg.waitForTimeout(2500);
T(SRV['Seconda'].s.walls.length===3,'modifica e cambio pianta subito: salvata lo stesso (3 muri sul server)');
/* Live: il cambio pianta non scrive */
await pg.goto('http://x.test/app/index.html?pianta=Seconda');await pg.waitForTimeout(2000);LOG.length=0;
await pg.evaluate(()=>{plGo('Casa Mia')});await pg.waitForTimeout(2500);T(LOG.length===0,'Live: il cambio pianta non scrive sul server');
T(true,'stato: '+await pg.evaluate(()=>document.getElementById('hast')?document.getElementById('hast').textContent:''));
await b.close();process.exit(ko)})();
