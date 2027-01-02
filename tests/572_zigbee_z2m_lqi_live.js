// v.1.1.1031 - Zigbee2MQTT: LQI in tempo reale dai messaggi <prefisso>/<nome>; la scheda lo mostra con l'ora; RSSI mai
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage({viewport:{width:900,height:600}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{localStorage.clear()});await pg.goto('file://'+(process.env.H||'/mnt/user-data/outputs/index.html'));await pg.waitForTimeout(900);let ko=0;const t=(c,m)=>{console.log((c?'OK ':'KO ')+m);if(!c)ko=1};
const r=await pg.evaluate(()=>{const E=x=>String(x),sg=h=>(h.match(/<b>Segnale:<\/b>[^<]*/)||[''])[0],uc=h=>(h.match(/<b>Ultimo contatto:<\/b>[^<]*/)||[''])[0];
 // finto collegamento: registra la sottoscrizione e permette di inviare messaggi
 let cb=null,top=null;const h={subscribe:(m,f)=>{top=m.topic;cb=f;return Promise.resolve(()=>{})}};
 ZB.zs=null;ZB.zq=null;zbLive(h);const t1=top;zbLive(h);
 const nd={type:'E',mains:false,eids:[],lqi:undefined,rssi:undefined,seen:0,ieee:'0xaa',nwk:1,z2m:1,name:'Infra ikea'};
 const prima=sg(zbMore(nd,E));
 cb({topic:'zigbee2mqtt/Infra ikea',payload:JSON.stringify({battery:100,linkquality:153,occupancy:true})});
 cb({topic:'zigbee2mqtt/bridge',payload:'{"linkquality":1}'});cb({topic:'zigbee2mqtt/Altro',payload:'non json'});cb({topic:'zigbee2mqtt/Muto',payload:'{"state":"ON"}'});
 const dopo=sg(zbMore(nd,E)),ult=uc(zbMore(nd,E));
 cb({topic:'zigbee2mqtt/Infra ikea',payload:JSON.stringify({linkquality:91})});const poi=sg(zbMore(nd,E));
 const zha=sg(zbMore({type:'E',mains:false,eids:[],lqi:40,rssi:-90,seen:Date.now(),ieee:'a',nwk:1,name:'Infra ikea'},E));
 return{t1,n:Object.keys(ZB.zq).join(','),prima,dopo,ult,poi,zha}});
t(r.t1==='zigbee2mqtt/+','ascolta zigbee2mqtt/+ (una sola volta) '+r.t1);
t(r.n==='Infra ikea','solo i messaggi con linkquality, non bridge né altri: '+r.n);
t(r.prima==='','prima del primo messaggio: nessuna riga');
t(r.dopo==='<b>Segnale:</b> LQI 153 (ricevuto adesso)','dopo il messaggio: LQI 153 + ora: '+r.dopo);
t(/adesso/.test(r.ult),'Ultimo contatto si aggiorna: '+r.ult);
t(r.poi==='<b>Segnale:</b> LQI 91 (ricevuto adesso)','nuovo messaggio: LQI 91: '+r.poi);
t(r.zha==='<b>Segnale:</b> LQI 40 · RSSI -90 dBm','ZHA invariato: '+r.zha);
t(!/RSSI/.test(r.dopo+r.poi),'con Z2M mai RSSI');t(errs.length===0,'nessun errore JS '+errs.join('|'));await b.close();process.exit(ko)})();
