// v.1.1.949: sottofondo — «Calibra scala» e «Raddrizza» con clic reali sulla pianta (anche con rotazione, immagine bloccata, annulla)
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const H=process.env.CASAMIA_HTML||'/mnt/user-data/outputs/index.html';let ko=0;const t=(c,m)=>{console.log((c?'OK   ':'KO   ')+m);if(!c)ko++};
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage({viewport:{width:1300,height:850}});const err=[];pg.on('pageerror',e=>err.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();(u.startsWith('file:')||u.startsWith('data:'))?r.continue():r.abort()});
await pg.addInitScript(()=>localStorage.clear());await pg.goto('file://'+H+'?edit=1');await pg.waitForTimeout(900);
await pg.evaluate(()=>{S.walls=[{id:'a',x1:0,y1:0,x2:800,y2:0,t:20}];const f=S.floors[S.cur];f.bg={file:'x.png',x:100,y:100,w:1000,op:40,rot:0};setTool('bg',true);render();panel()});
const click=async(X,Y)=>{const p=await pg.evaluate(([X,Y])=>{const r=svg.getBoundingClientRect();return{x:r.left+(X-view.x)*view.s,y:r.top+(Y-view.y)*view.s}},[X,Y]);await pg.mouse.move(p.x,p.y);await pg.mouse.down();await pg.mouse.up();await pg.waitForTimeout(120)};
const bg=()=>pg.evaluate(()=>{const o=S.floors[S.cur].bg;return{x:o.x,y:o.y,w:o.w,rot:o.rot||0}});
const wp=(o,u,v)=>{const r=o.rot*Math.PI/180;return{x:o.x+u*Math.cos(r)-v*Math.sin(r),y:o.y+u*Math.sin(r)+v*Math.cos(r)}};
await pg.evaluate(()=>{view.x=-100;view.y=-100;view.s=.6;render()});await pg.waitForTimeout(200);
/* 1) calibra: misura 400 cm, reale 800 → scala 2, il punto A resta fermo */
await pg.click('#pn button:text-is("Calibra scala")');await pg.waitForTimeout(150);
t(await pg.evaluate(()=>/Calibra scala/.test($('pn').innerText)&&/primo punto/.test($('pn').innerText)),'avvio: il pannello chiede il primo punto');
await click(300,300);t(await pg.evaluate(()=>/secondo punto/.test($('pn').innerText)),'dopo il primo clic chiede il secondo');
await click(700,300);let m=await pg.evaluate(()=>({txt:$('pn').innerText,d:+$('bgd').value}));
t(m.d===400&&/Distanza misurata: 400 cm/.test(m.txt),'misurata 400 cm ('+m.d+')');
const b0=await bg();const A0=wp(b0,200,200); // punto immagine sotto A
await pg.fill('#bgd','800');await pg.click('#pn button:text-is("Applica")');await pg.waitForTimeout(200);
let b1=await bg();t(b1.w===2000,'larghezza 1000 → 2000 ('+b1.w+')');
const A1=wp(b1,400,400);t(Math.abs(A1.x-300)<1.5&&Math.abs(A1.y-300)<1.5,'il punto cliccato resta fermo ('+A1.x.toFixed(1)+','+A1.y.toFixed(1)+')');
t(await pg.evaluate(()=>!bgm&&/Sottofondo/.test($('pn').innerText)),'finito: torna al pannello Sottofondo');
/* 2) annulla riporta la scala di prima */
await pg.evaluate(()=>undo());await pg.waitForTimeout(150);t((await bg()).w===1000,'Annulla (undo) ripristina la larghezza');
/* 3) con immagine ruotata e bloccata */
await pg.evaluate(()=>{const o=S.floors[S.cur].bg;o.rot=30;o.lock=true;render();panel()});
await pg.click('#pn button:text-is("Calibra scala")');await click(250,350);await click(450,550);
m=await pg.evaluate(()=>+$('bgd').value);t(m===283,'misura diagonale 283 cm ('+m+')');
const r0=await bg();const uv=(()=>{const r=r0.rot*Math.PI/180,dx=250-r0.x,dy=350-r0.y;return{u:dx*Math.cos(r)+dy*Math.sin(r),v:-dx*Math.sin(r)+dy*Math.cos(r)}})();
await pg.fill('#bgd','566');await pg.click('#pn button:text-is("Applica")');await pg.waitForTimeout(200);
const r1=await bg();t(Math.abs(r1.w-2000)<2&&r1.rot===30,'ruotata+bloccata: scala x2, rotazione invariata ('+r1.w+', '+r1.rot+')');
const A2=wp(r1,uv.u*2,uv.v*2);t(Math.abs(A2.x-250)<2&&Math.abs(A2.y-350)<2,'ruotata: il punto A resta fermo ('+A2.x.toFixed(1)+','+A2.y.toFixed(1)+')');
/* 4) valori non validi: niente cambia */
await pg.evaluate(()=>{const o=S.floors[S.cur].bg;o.rot=0;o.w=1000;o.lock=false;render();panel()});
await pg.click('#pn button:text-is("Calibra scala")');await click(300,300);await click(700,300);
await pg.fill('#bgd','0');await pg.click('#pn button:text-is("Applica")');await pg.waitForTimeout(150);t((await bg()).w===1000,'distanza reale 0: scala invariata');
await pg.click('#pn button:text-is("Annulla")');t(await pg.evaluate(()=>!bgm),'Annulla esce dalla modalità');
/* 5) raddrizza: due punti su una linea inclinata → orizzontale o verticale, il primo punto resta fermo */
const loc=(o,X,Y)=>{const r=o.rot*Math.PI/180,dx=X-o.x,dy=Y-o.y;return{u:dx*Math.cos(r)+dy*Math.sin(r),v:-dx*Math.sin(r)+dy*Math.cos(r)}};
{const p0=await bg(),la=loc(p0,200,300),lb=loc(p0,600,340);
await pg.click('#pn button:text-is("Raddrizza orizz.")');await click(200,300);await click(600,340);await pg.waitForTimeout(200);
const o5=await bg(),a=wp(o5,la.u,la.v),c=wp(o5,lb.u,lb.v);
t(Math.abs(a.y-c.y)<1.5&&Math.abs(a.x-200)<1.5&&Math.abs(a.y-300)<1.5,'raddrizza orizz.: la linea diventa orizzontale e A resta fermo (dy='+(c.y-a.y).toFixed(2)+')');
const q0=await bg(),qa=loc(q0,300,200),qb=loc(q0,340,600);
await pg.click('#pn button:text-is("Raddrizza vert.")');await click(300,200);await click(340,600);await pg.waitForTimeout(200);
const o6=await bg(),a6=wp(o6,qa.u,qa.v),c6=wp(o6,qb.u,qb.v);
t(Math.abs(a6.x-c6.x)<1.5&&Math.abs(a6.x-300)<1.5&&Math.abs(a6.y-200)<1.5,'raddrizza vert.: la linea diventa verticale e A resta fermo (dx='+(c6.x-a6.x).toFixed(2)+')');}
t(!err.length,'nessun errore JS '+err.join('|'));await b.close();console.log(ko?'KO '+ko:'TUTTO OK')})();
