// v.1.1.998 - adattatore Zigbee2MQTT -> modello della rete Zigbee (solo logica, dati inventati; Node, senza browser)
const fs=require('fs');const h=fs.readFileSync(process.env.CASAMIA_HTML||'/mnt/user-data/outputs/index.html','utf8');
const ex=n=>{const i=h.indexOf('function '+n+'(');if(i<0)throw new Error('manca '+n);let d=0,j=h.indexOf('{',i);for(let k=j;k<h.length;k++){if(h[k]=='{')d++;else if(h[k]=='}'){d--;if(!d)return h.slice(i,k+1)}}};
const ZB_T={Coordinator:'C',Router:'R',EndDevice:'E'};
eval(ex('zbModelZ2M')+';'+ex('zbZ2MEnt')+';global.M=zbModelZ2M;global.E=zbZ2MEnt');
const NOW=1800000000000,D=(ieee,name,type,extra)=>Object.assign({ieee_address:ieee,friendly_name:name,type,disabled:false,interview_completed:true,interview_state:'SUCCESSFUL',network_address:1,power_source:type==='EndDevice'?'Battery':'Mains (single phase)',definition:{model:'M-'+name}},extra||{});
const devs=[D('0xc0','Coord','Coordinator',{definition:undefined}),D('0xa1','Router A','Router'),D('0xa2','Router B','Router'),D('0xe1','Sensore 1','EndDevice'),D('0xe2','Sensore 2','EndDevice'),D('0xff','Router rotto','Router',{interview_state:'FAILED',interview_completed:false}),D('0xdd','Disabilitato','Router',{disabled:true})];
const L=(s,t,lqi,rel,dt)=>({sourceIeeeAddr:s,targetIeeeAddr:t,lqi,linkquality:lqi,relationship:rel,deviceType:dt,depth:1});
const net={value:{nodes:[{ieeeAddr:'0xc0',failed:['lqi'],lastSeen:NOW},{ieeeAddr:'0xa1',failed:[],lastSeen:NOW-1e6},{ieeeAddr:'0xa2',failed:['lqi'],lastSeen:NOW-1e6},{ieeeAddr:'0xe1',lastSeen:NOW-1e6},{ieeeAddr:'0xe2',lastSeen:NOW-9e8},{ieeeAddr:'0xff',failed:['lqi'],lastSeen:NOW-9e9}],links:[
 L('0xc0','0xa1',200,2,0),L('0xa1','0xc0',180,0,1),   // stessa coppia in due direzioni: vince 200
 L('0xe1','0xa1',150,1,2),L('0xe1','0xa2',90,1,2),     // sensore 1: due tabelle lo elencano, padre = LQI piu alto (A)
 L('0xbad','0xa1',100,0,1),                            // fantasma: non esiste in elenco
 L('0xa1','0xa2',70,2,1),                              // la tabella di B non e stata letta (failed lqi): scartata
 L('0xe2','0xa1',60,1,2),                              // sensore 2 fermo da giorni (offline): scartato
 L('0xa1','0xc0',0,2,1)]}};
const ent=E([{id:'d1',identifiers:[['mqtt','zigbee2mqtt_0xa1']],area_id:'sala'},{id:'d2',identifiers:[['mqtt','zigbee2mqtt_0xe1']]},{id:'d3',identifiers:[['hue','abc']]}],{entities:[{ei:'switch.a',di:'d1'},{ei:'light.a',di:'d1',hb:true},{ei:'binary_sensor.e1',di:'d2'},{ei:'sensor.altro',di:'d3'}]});
const st={'switch.a':{state:'on'},'binary_sensor.e1':{state:'off'}};
const m=M(devs,net,ent,st,NOW),by=Object.fromEntries(m.nodes.map(n=>[n.ieee,n]));
let ok=true;const t=(n,c)=>{console.log((c?'OK  ':'KO  ')+n);if(!c)ok=false};
t('registro: entita abbinate per IEEE, nascoste escluse, area dal dispositivo',JSON.stringify(ent['0xa1'])==='{"eids":["switch.a"],"area":"sala"}'&&ent['0xe1'].eids[0]==='binary_sensor.e1'&&!ent['0xhue']);
t('nodi: disabilitati esclusi, ruoli C/R/E',m.nodes.length===6&&by['0xc0'].type==='C'&&by['0xa1'].type==='R'&&by['0xe1'].type==='E'&&!by['0xdd']);
t('nome, modello, alimentazione',by['0xa1'].name==='Router A'&&by['0xa1'].model==='M-Router A'&&by['0xa1'].mains&&!by['0xe1'].mains);
t('online da stato entita; senza entita da ultimo contatto recente',by['0xa1'].on&&by['0xe1'].on&&!by['0xe2'].on&&by['0xc0'].on);
t('interview fallita segnalata',by['0xff'].failed===true&&!by['0xa1'].failed);
const lk=(a,b)=>m.links.find(l=>(l.a===a&&l.b===b)||(l.a===b&&l.b===a));
t('stessa coppia in due direzioni: tiene il miglior LQI',lk('0xc0','0xa1').lqi===200);
t('padre del dispositivo finale = LQI piu alto',by['0xe1'].parent==='0xa1'&&by['0xe1'].parentLqi===150&&lk('0xe1','0xa1').kind==='child');
t('tabella non letta, fantasmi e nodi offline scartati',!lk('0xa2','0xa1')&&!m.links.some(l=>l.a==='0xbad'||l.b==='0xbad')&&!lk('0xe2','0xa1'));
t('collegamento del sensore verso il router B (B non letto) non diventa padre',!lk('0xe1','0xa2')||by['0xe1'].parent==='0xa1');
t('senza mappa: nodi presenti, nessun collegamento',M(devs,null,ent,st,NOW).links.length===0&&M(devs,null,ent,st,NOW).nodes.length===6);
console.log(ok?'TUTTO OK':'KO');process.exit(ok?0:1);
