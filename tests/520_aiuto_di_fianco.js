// v.1.1.948: la finestrella degli aiuti sta di fianco alla voce (menu ⚙ e pannello), non la copre, dentro lo schermo, e ha colore viola evidente
const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
let ko=0;const ck=(c,m)=>{console.log((c?'OK  ':'KO  ')+m);if(!c)ko++};
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
for(const [W,H] of [[1400,800],[1100,700]]){
const pg=await (await b.newContext({viewport:{width:W,height:H}})).newPage();
await pg.route('**/*',r=>{const u=r.request().url();if(/aiuto\.json/.test(u))return r.fulfill({status:200,contentType:'application/json',body:fs.readFileSync('/mnt/user-data/outputs/home3drone-repo/custom_components/home3drone/www/aiuto.json')});if(/^file:/.test(u))return r.continue();r.abort()});
await pg.goto('file:///mnt/user-data/outputs/index.html?edit');await pg.waitForTimeout(900);
await pg.click('#hlp');await pg.waitForTimeout(500);await pg.click('#smenu .gb');await pg.waitForTimeout(300);
const n=await pg.locator('#smenu .gmn button:visible').count();let bad=0,shown=0;
for(let i=0;i<n;i++){const l=pg.locator('#smenu .gmn button:visible').nth(i);await l.scrollIntoViewIfNeeded();await l.hover();await pg.waitForTimeout(450);
const r=await pg.evaluate(()=>{const h=document.getElementById('hlpbox');if(!h)return null;const q=e=>{const r=e.getBoundingClientRect();return{l:r.left,t:r.top,r:r.right,b:r.bottom}};return{h:q(h)}});
if(!r)continue;shown++;const e=await l.boundingBox(),cy=e.y+e.height/2,h=r.h;
const noOv=h.r<=e.x+1||h.l>=e.x+e.width-1,inside=h.l>=0&&h.t>=0&&h.r<=W&&h.b<=H,near=cy>=h.t-1&&cy<=h.b+1;
if(!(noOv&&inside&&near)){bad++;console.log('  voce',i,JSON.stringify(h),Math.round(e.x),Math.round(cy))}}
ck(shown>=6&&bad===0,W+'x'+H+': menu ⚙ — '+shown+' voci con aiuto, tutte con riquadro di fianco, senza coprire, dentro lo schermo, all\'altezza della voce (fuori posto: '+bad+')');
const st=await pg.evaluate(()=>{const h=document.getElementById('hlpbox'),c=getComputedStyle(h);return{bw:c.borderTopWidth,bc:c.borderTopColor,bg:c.backgroundColor,pn:getComputedStyle(document.body).backgroundColor}});
ck(st.bw==='2px'&&st.bc==='rgb(142, 68, 214)'&&st.bg!==st.pn,'colore: bordo viola 2px, sfondo con tinta viola ('+st.bg+')');
await pg.close()}
await b.close();console.log(ko?'KO '+ko:'TUTTO OK');process.exit(ko?1:0)})()
