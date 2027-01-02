// v.1.1.1001 - coordinatore Zigbee: menu, icona, collegamento al nodo, spia 3D, linee che partono dal coordinatore anche con un hub sullo stesso nodo
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const pg=await b.newPage({viewport:{width:1100,height:800}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource|ERR_FAILED/.test(m.text()))errs.push(m.text())});
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{localStorage.clear()});await pg.goto('file:///mnt/user-data/outputs/index.html');await pg.waitForTimeout(900);let ko=0;const t=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
const r=await pg.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));
 const raw=[{ieee:'00:C',user_given_name:'Coord',model:'SLZB',device_type:'Coordinator',power_source:'Mains',available:true,entities:[],neighbors:[]},
  {ieee:'00:R',user_given_name:'Router',model:'E1746',device_type:'Router',power_source:'Mains',available:true,entities:[{entity_id:'update.rip_ikea'}],neighbors:[{ieee:'00:C',lqi:'150',relationship:'Parent'}]}];
 let calls=[];window.haConn=()=>({states:{'update.rip_ikea':{state:'off',attributes:{}}},callService(){calls.push(1)},callWS(){return Promise.resolve(raw)}});
 S.walls=[{id:'w',x1:0,y1:0,x2:800,y2:0,t:20,h:270},{id:'w2',x1:800,y1:0,x2:800,y2:500,t:20,h:270},{id:'w3',x1:800,y1:500,x2:0,y2:500,t:20,h:270},{id:'w4',x1:0,y1:500,x2:0,y2:0,t:20,h:270}];
 S.devs=[{id:'h',type:'hub',x:100,y:300,name:'Hub',zb:'00:C'},{id:'c',type:'zbc',x:400,y:300,name:'Coordinatore',h:30,zb:'00:C'},{id:'r',type:'rip',x:300,y:100,name:'',h:30,eid:'update.rip_ikea'},{id:'c2',type:'zbc',x:600,y:300,name:'',h:30}];
 liveMode=false;ZB.no=0;ZB.m=null;ZB.t=0;ZB.src=null;zbFetch();await w(500);
 o.menu=!!document.querySelector('[data-dv="zbc"]');o.dev=DEV.zbc&&DEV.zbc[1];o.ico=!!MDI.zbc;
 o.live=JSON.stringify(liveInfo(S.devs[1]));o.live2=JSON.stringify(liveInfo(S.devs[3]));
 const P=zbPos().P;o.pos=P['00:C']&&P['00:C'].x;ZB.show=true;render();{const ls=[...document.querySelectorAll('#svg [data-zb] line')].map(l=>[+l.getAttribute('x1'),+l.getAttribute('x2')]);o.l100=ls.some(a=>a.includes(100));o.l400=ls.some(a=>a.includes(400));o.nl=ls.length;o.lbl=[...document.querySelectorAll('#svg [data-zb] text')].filter(x=>/^\d+$/.test(x.textContent)).length}
 sel={k:'g',id:'c'};panel();o.campoEntita=/ID\/entit/i.test(document.getElementById('pn').innerText);{const sec=k=>{const m=document.querySelector('[data-dv="'+k+'"]'),l=m&&m.parentElement,hd=l&&l.previousElementSibling;return hd&&hd.querySelector('span')&&hd.querySelector('span').textContent};o.menuAltro=sec('zbc');o.menuCmd=sec('presa');o.menuRip=sec('rip')}
 sel={k:'g',id:'c2'};panel();const pn=document.getElementById('pn').innerText;o.pan=/Collega a nodo Zigbee|Nodo Zigbee/i.test(pn);
 zbHide();for(const id of['h','c']){const g=S.devs.find(x=>x.id===id);zbHover(g,{clientX:300,clientY:300});o['tip_'+id]=(document.getElementById('zbh')||{}).innerText||''}o.tip_r=(()=>{zbHover(S.devs.find(x=>x.id==='r'),{clientX:300,clientY:300});return(document.getElementById('zbh')||{}).innerText||''})();zbHide();
 toggle3D();await w(2500);fill3();draw3();await w(300);
 const led=id=>{let c=null,ant=false;v3.sc.traverse(x=>{if(x.userData&&x.userData.dev&&x.userData.dev.id===id){x.traverse(y=>{if(y.isMesh&&y.geometry){if(y.geometry.type==='SphereGeometry'&&y.material&&y.material.emissive)c=y.material.color.getHexString();if(y.geometry.type==='CylinderGeometry')ant=true}})}});return c};
 o.led=[led('c'),led('c2')];
 const zp=v3.zbn&&v3.zbn.find(z=>z.ie==='00:C');o.zbn=!!zp;
 toggle3D();await w(800);liveMode=true;render();o.tap=liveTap(S.devs[1])||liveTap(S.devs[1]);o.calls=calls.length;return o});
t(r.menu&&r.dev==='Coordinatore Zigbee','voce «Coordinatore Zigbee» nel menu');t(r.ico,'icona definita');
t(/"on":true/.test(r.live)&&r.live2==='null','stato dal nodo collegato; senza collegamento niente');
t(r.l100&&r.l400,'linee dal coordinatore (x=400) E dall\'hub (x=100) sullo stesso nodo: '+r.nl);t(/Nome in pianta:\s*Hub/.test(r.tip_h)&&/Nome in pianta:\s*Coordinatore/.test(r.tip_c),'tooltip: il Nome in pianta è il titolo, distingue i due dispositivi sullo stesso nodo');t(!/Dispositivo:/.test(r.tip_r),'tooltip: nessuna riga se il nodo ha un solo dispositivo');t(r.lbl===2,'il valore LQI compare su entrambe le linee ('+r.lbl+')');t(!r.campoEntita,'coordinatore: niente campo ID/entità');t(r.menuAltro==='Altro'&&r.menuRip==='Altro'&&r.menuCmd==='Comandi','menu: ripetitore e coordinatore in «Altro», presa resta in «Comandi» ('+r.menuAltro+'/'+r.menuCmd+')');t(r.pos===400,'le linee partono dal coordinatore (x=400) e non dall\'hub (x=100): '+r.pos);t(r.pan,'pannello con collegamento al nodo');
t(JSON.stringify(r.led)==='["2fb344","9aa4b0"]','3D: spia verde (collegato) / grigia (non collegato) '+JSON.stringify(r.led));
t(r.tap===false&&r.calls===0,'Live: nessun comando');t(!errs.length,'nessun errore JS '+errs.join('|'));console.log(JSON.stringify(r));console.log(ko?'KO':'TUTTO OK');await b.close()})();
