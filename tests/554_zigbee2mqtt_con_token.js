// v.1.1.998 - Zigbee2MQTT col collegamento con token (WebSocket finto): codice errore di HA, sottoscrizione MQTT, lettura, scansione
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage({viewport:{width:1100,height:800}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource/.test(m.text()))errs.push(m.text())});
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{localStorage.clear();localStorage.setItem('home3drone.ha',JSON.stringify({url:'http://ha.test:8123',token:'tok'}));
 const D=(ieee,name,type)=>({ieee_address:ieee,friendly_name:name,type,disabled:false,interview_completed:true,network_address:1,power_source:'Mains (single phase)',definition:{model:'M'}});
 const devs=[D('0xc0','Coord','Coordinator'),D('0xa1','Presa','Router'),D('0xe1','Sensore','EndDevice')];
 const net={status:'ok',data:{type:'raw',value:{nodes:[{ieeeAddr:'0xc0',failed:['lqi']},{ieeeAddr:'0xa1',failed:[],lastSeen:Date.now()},{ieeeAddr:'0xe1',lastSeen:Date.now()}],links:[{sourceIeeeAddr:'0xe1',targetIeeeAddr:'0xa1',lqi:150,relationship:1},{sourceIeeeAddr:'0xc0',targetIeeeAddr:'0xa1',lqi:200,relationship:2}]}}};
 window.__log=[];
 window.WebSocket=class{constructor(u){window.__ws=this;this.subs={};setTimeout(()=>this.r({type:'auth_required'}),10)}
  r(m){this.onmessage&&this.onmessage({data:JSON.stringify(m)})}
  close(){}
  send(x){const m=JSON.parse(x);window.__log.push(m.type+(m.topic?':'+m.topic:''));
   if(m.type==='auth')return setTimeout(()=>this.r({type:'auth_ok'}),5);
   const ok=res=>setTimeout(()=>this.r({id:m.id,type:'result',success:true,result:res}),5);
   if(m.type==='subscribe_events')return ok(null);
   if(m.type==='get_states')return ok([{entity_id:'switch.presa',state:'on',attributes:{}}]);
   if(m.type==='zha/devices')return setTimeout(()=>this.r({id:m.id,type:'result',success:false,error:{code:'unknown_command',message:'Unknown command.'}}),5);
   if(m.type==='config/device_registry/list')return ok([{id:'d1',identifiers:[['mqtt','zigbee2mqtt_0xa1']]}]);
   if(m.type==='config/entity_registry/list_for_display')return ok({entities:[{ei:'switch.presa',di:'d1'}]});
   if(m.type==='mqtt/subscribe'){this.subs[m.topic]=m.id;ok(null);if(m.topic.endsWith('/bridge/devices'))setTimeout(()=>this.r({id:m.id,type:'event',event:{topic:m.topic,payload:JSON.stringify(devs),qos:0,retain:true}}),30);return}
   if(m.type==='unsubscribe_events'){window.__log.push('unsub');return ok(null)}
   if(m.type==='call_service'&&m.domain==='mqtt'){ok(null);setTimeout(()=>{const id=this.subs['zigbee2mqtt/bridge/response/networkmap'];if(id)this.r({id,type:'event',event:{topic:'zigbee2mqtt/bridge/response/networkmap',payload:JSON.stringify(net),qos:0,retain:false}})},40);return}
   ok(null)}}});
await pg.goto('file:///mnt/user-data/outputs/index.html');await pg.waitForTimeout(1500);let ko=0;const t=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
const r=await pg.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));
 o.coll=!!(HAX.ok&&haConn()===HAX.h);liveMode=false;ZB.no=0;ZB.m=null;ZB.t=0;ZB.src=null;zbFetch();await w(600);
 o.src=ZB.src;o.nodi=ZB.m&&ZB.m.nodes.length;o.eids=ZB.m&&ZB.m.nodes.find(n=>n.ieee==='0xa1').eids.join(',');o.link0=ZB.m&&ZB.m.links.length;
 zbScan();await w(700);o.link=ZB.m.links.length;o.padre=ZB.m.nodes.find(n=>n.ieee==='0xe1').parent;o.scanFinita=!ZB.scan;o.log=window.__log.filter(x=>/mqtt|unsub|call_service|zha/.test(x));return o});
t(r.coll,'collegamento con token attivo (WebSocket finto)');t(r.src==='z2m','ZHA risponde «unknown_command» (codice arrivato): passa a Zigbee2MQTT');
t(r.nodi===3&&r.eids==='switch.presa','nodi letti da MQTT e abbinati alle entita');t(r.link0===0,'prima della scansione nessun collegamento');
t(r.link===2&&r.padre==='0xa1'&&r.scanFinita,'scansione: collegamenti e padre');t(r.log.includes('unsub'),'sottoscrizioni chiuse');
t(!errs.length,'nessun errore JS '+errs.join('|'));console.log(JSON.stringify(r));console.log(ko?'KO':'TUTTO OK');await b.close()})();
