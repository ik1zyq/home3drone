// v.1.1.998 - rete Zigbee da Zigbee2MQTT: riconoscimento (ZHA assente), lettura, abbinamento alle entita, pulsante «Aggiorna mappa», scansione ok ed errore (HA finto con dati inventati)
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage({viewport:{width:1100,height:800}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource/.test(m.text()))errs.push(m.text())});
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{localStorage.clear()});await pg.goto('file:///mnt/user-data/outputs/index.html');await pg.waitForTimeout(800);let ko=0;const t=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
const r=await pg.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));
 const D=(ieee,name,type)=>({ieee_address:ieee,friendly_name:name,type,disabled:false,interview_completed:true,interview_state:'SUCCESSFUL',network_address:1,power_source:type==='EndDevice'?'Battery':'Mains (single phase)',definition:{model:'M'}});
 const devs=[D('0xc0','Coord','Coordinator'),D('0xa1','Presa','Router'),D('0xe1','Sensore','EndDevice')];
 const L=(s,tg,q,rel)=>({sourceIeeeAddr:s,targetIeeeAddr:tg,lqi:q,relationship:rel});
 const mapResp={status:'ok',data:{type:'raw',value:{nodes:[{ieeeAddr:'0xc0',failed:['lqi']},{ieeeAddr:'0xa1',failed:[],lastSeen:Date.now()},{ieeeAddr:'0xe1',lastSeen:Date.now()}],links:[L('0xc0','0xa1',200,2),L('0xa1','0xc0',180,0),L('0xe1','0xa1',150,1)]}}};
 const subs={};let mode='ok',pub=[],unsubs=0;
 const states={'switch.presa':{state:'on',attributes:{friendly_name:'Presa'}},'binary_sensor.pir':{state:'off',attributes:{}}};
 window.haConn=()=>({states,
  callWS(m){if(m.type==='zha/devices'){const e=new Error('Unknown command.');e.code='unknown_command';return Promise.reject(e)}
   if(m.type==='config/device_registry/list')return Promise.resolve([{id:'d1',identifiers:[['mqtt','zigbee2mqtt_0xa1']],area_id:'sala'},{id:'d2',identifiers:[['mqtt','zigbee2mqtt_0xe1']]}]);
   if(m.type==='config/entity_registry/list_for_display')return Promise.resolve({entities:[{ei:'switch.presa',di:'d1'},{ei:'binary_sensor.pir',di:'d2'}]});return Promise.reject(new Error('?'))},
  callService(d,s,data){pub.push([d,s,data.topic,data.payload]);setTimeout(()=>{const f=subs['zigbee2mqtt/bridge/response/networkmap'];if(f)f({topic:'zigbee2mqtt/bridge/response/networkmap',payload:JSON.stringify(mode==='ok'?mapResp:{status:'error',error:'Network map scan already in progress'})})},50);return Promise.resolve()},
  connection:{subscribeMessage(cb,m){subs[m.topic]=cb;if(m.topic==='zigbee2mqtt/bridge/devices')setTimeout(()=>cb({topic:m.topic,payload:JSON.stringify(devs),retain:true}),30);return Promise.resolve(()=>{unsubs++;delete subs[m.topic]})}}});
 S.walls=[{id:'w',x1:0,y1:0,x2:800,y2:0,t:20,h:270},{id:'w2',x1:800,y1:0,x2:800,y2:500,t:20,h:270},{id:'w3',x1:800,y1:500,x2:0,y2:500,t:20,h:270},{id:'w4',x1:0,y1:500,x2:0,y2:0,t:20,h:270}];
 S.devs=[{id:'d1',type:'presa',x:200,y:200,name:'',h:30,eid:'switch.presa'},{id:'d2',type:'pir',x:600,y:300,name:'',h:200,eid:'binary_sensor.pir'}];
 liveMode=false;ZB.no=0;ZB.m=null;ZB.t=0;ZB.src=null;zbFetch();await w(500);
 o.src=ZB.src;o.no=ZB.no;o.nodi=ZB.m&&ZB.m.nodes.length;o.linkPrima=ZB.m&&ZB.m.links.length;o.entita=ZB.m&&ZB.m.nodes.find(n=>n.ieee==='0xa1').eids.join(',');o.nodoPresa=zbNode(S.devs[0])&&zbNode(S.devs[0]).name;o.nodoPir=zbNode(S.devs[1])&&zbNode(S.devs[1]).name;o.chiusa=unsubs;
 zbToggle(true);zbBox();const bx=document.getElementById('zbm').innerHTML;o.pulsante=/Aggiorna mappa/.test(bx);o.senzaScan=/Nessuna scansione/.test(bx);
 mode='err';zbScan();await w(300);o.errore=ZB.z2err;o.erroreMenu=/Network map scan already/.test(document.getElementById('zbm').innerHTML);o.scanLibera=!ZB.scan;
 mode='ok';zbScan();o.inCorso=!!ZB.scan&&/Scansione in corso/.test(document.getElementById('zbm').innerHTML);await w(600);
 o.pubblicato=JSON.stringify(pub[pub.length-1]);o.link=ZB.m.links.length;o.figlio=ZB.m.nodes.find(n=>n.ieee==='0xe1').parent;o.salvata=!!JSON.parse(localStorage.getItem('home3drone.z2net')||'null');o.dopo=/Collegamenti dell/.test(document.getElementById('zbm').innerHTML);o.chiuse=unsubs;
 o.svg=zbSvg().length>200;return o});
t(r.src==='z2m'&&!r.no,'ZHA assente: riconosciuto Zigbee2MQTT');t(r.nodi===3,'3 nodi letti');t(r.linkPrima===0,'prima della scansione nessun collegamento');
t(r.entita==='switch.presa'&&r.nodoPresa==='Presa'&&r.nodoPir==='Sensore','entita abbinate ai nodi tramite registri');t(r.chiusa>=1,'sottoscrizione chiusa dopo la lettura');
t(r.pulsante&&r.senzaScan,'menu: «Aggiorna mappa» e avviso senza scansione');
t(/already in progress/.test(r.errore)&&r.erroreMenu&&r.scanLibera,'scansione con errore: messaggio mostrato, pulsante di nuovo libero');
t(r.inCorso,'scansione in corso: pulsante «in corso»');
t(r.pubblicato==='["mqtt","publish","zigbee2mqtt/bridge/request/networkmap","{\\"type\\":\\"raw\\",\\"routes\\":false}"]','richiesta pubblicata sull\'argomento giusto');
t(r.link===2&&r.figlio==='0xa1','dopo la scansione: 2 collegamenti e padre del sensore');t(r.salvata&&r.dopo,'scansione ricordata e ora dell\'ultima scansione mostrata');t(r.svg,'la rete si disegna in 2D');
t(!errs.length,'nessun errore JS '+errs.join('|'));console.log(JSON.stringify(r));console.log(ko?'KO':'TUTTO OK');await b.close()})();
