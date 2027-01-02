// v.1.1.1063 - «Nascondi in Live 2D» anche su sensori, ripetitori/coordinatore, TV, telecomando, auto, batteria, tenda, fotovoltaico
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:1300,height:900}})).newPage();const logs=[];pg.on('pageerror',e=>logs.push(e.message));
 await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
 await pg.addInitScript(()=>{try{localStorage.clear()}catch(e){}});
 await pg.goto('file:///mnt/user-data/outputs/'+(process.env.H||'index.html'));await pg.waitForTimeout(1200);
 let ko=0;const t=(c,m)=>{console.log((c?'OK ':'FAIL ')+m);if(!c)ko++};
 const types=[['temp','Sensore temperatura'],['pir','Sensore movimento'],['pres','Sensore presenza'],['porta','Sensore generico'],['rip','Ripetitore Zigbee'],['zbc','Coordinatore Zigbee'],['tv','Televisore'],['tel4','Telecomando'],['auto','Auto'],['batt','Batteria'],['tenda','Tenda da sole'],['fv','Fotovoltaico'],['arr','Arredo'],['presa','Presa'],['int','Interruttore'],['luce','Luce generica'],['term','Termostato'],['serr','Serratura'],['spk','Speaker'],['cam','Telecamera'],['hub','Hub domotico']];
 for(const [ty,nome] of types){
  const r=await pg.evaluate(([ty])=>{if(liveMode)toggleLive();S.walls=[{id:'w1',x1:0,y1:0,x2:800,y2:0,t:20}];S.openings=[];S.rooms=[];
   const g=ty==='tel4'?{id:'d1',type:'int',tl:1,x:300,y:200,h:110}:{id:'d1',type:ty,x:300,y:200,h:100};if(ty==='arr'){g.ak='letto';g.av=0;g.aw=160;g.al=200}if(ty==='tenda'){g.w=200;g.l=150}S.devs=[g];
   sel={k:'g',id:'d1'};setTool('sel');panel();const o={}; o.box=[...document.getElementById('pn').querySelectorAll('label')].some(l=>/Nascondi in Live 2D/.test(l.textContent));
   toggleLive();toggleLive();g.nl=1;render();o.dim=svg.innerHTML.includes('<g opacity=".4">');g.nl=1;sel=null;toggleLive();render();o.hitNl=!!hitDev({x:300,y:200});o.len1=svg.innerHTML.length;
   delete g.nl;render();o.hitOn=!!hitDev({x:300,y:200});o.len0=svg.innerHTML.length;return o},[ty]);
  t(r.dim,nome+': in Edit col flag è attenuato');
  t(r.box,nome+': casella «Nascondi in Live 2D» nel pannello');
  t(!r.hitNl&&r.hitOn,nome+': nascosto in Live 2D non si tocca ('+r.hitOn+'/'+r.hitNl+')');
  t(r.len1<r.len0,nome+': nascosto non si disegna in Live 2D');
 }
 t(!logs.length,'nessun errore JS '+logs.join('|'));await b.close();process.exit(ko?1:0)})();
