const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
// v.1.5.5 sicurezza: nomi, attributi e immagini che arrivano da Home Assistant (anche Zigbee) avvelenati con codice: non deve eseguire nulla né scrivere HTML grezzo. Solo dati inventati.
const HTML=process.env.CASAMIA_HTML?'/mnt/user-data/outputs/'+process.env.CASAMIA_HTML:'/mnt/user-data/outputs/index.html',MODE=process.env.M||'num',D3=process.env.D3==='1';let KO=0;
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const pg=await b.newPage({viewport:{width:1300,height:900}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route('**/*',r=>{const u=r.request().url();u.startsWith('file:')||u.startsWith('data:')?r.continue():r.abort()});
await pg.addInitScript(()=>{try{localStorage.clear()}catch(e){};window.__h={};window.__raw={};
 const chk=(s,w)=>{if(typeof s==='string'){const ma=s.match(/[=:]\s*"[^"<>]{0,200}"'>(?:&lt;|<)img src=x onerror="window\.__h\['(h\d+)'\]/g)||[];for(const x of ma){const id=(x.match(/h\d+/)||['?'])[0];window.__raw['ATTRIBUTO '+id+' @'+w]=1}}if(typeof s==='string'&&/&lt;img src=x/.test(s)){for(const m of s.matchAll(/__h\['(h\d+)'\]/g))(window.__seen=window.__seen||{})[m[1]]=1}if(typeof s==='string'&&/<img src=x onerror=/.test(s)){const m=s.match(/__h\['([a-z0-9_:.\-]+)'\]/);const k=(m?m[1]:'?')+' @'+w;window.__raw[k]=1}};
 const d=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');Object.defineProperty(Element.prototype,'innerHTML',{set(v){chk(v,'innerHTML '+(this.id||this.tagName));d.set.call(this,v)},get(){return d.get.call(this)},configurable:true});
 const o=Object.getOwnPropertyDescriptor(Element.prototype,'outerHTML');Object.defineProperty(Element.prototype,'outerHTML',{set(v){chk(v,'outerHTML');o.set.call(this,v)},get(){return o.get.call(this)},configurable:true});
 const a=Element.prototype.insertAdjacentHTML;Element.prototype.insertAdjacentHTML=function(p,h){chk(h,'insertAdjacentHTML '+(this.id||this.tagName));return a.call(this,p,h)}});
await pg.goto('file://'+HTML);await pg.waitForTimeout(800);
if(D3)await pg.addScriptTag({path:'/mnt/user-data/outputs/three.min.js'});
const J=fs.readFileSync('/mnt/user-data/outputs/home3drone-repo/esempi/villa_esempio.json','utf8');
await pg.evaluate(j=>{$('ta').value=j;$('ld').click()},J);await pg.waitForTimeout(1200);
const r=await pg.evaluate(async({MODE,D3})=>{
 let n=0;const map={};const P=k=>{const id='h'+(n++);map[id]=k;return `"'><img src=x onerror="window.__h['${id}']=1">`};
 const eids=new Set();const walk=o=>{if(typeof o==='string'){if(/^[a-z_]+\.[a-z0-9_]+$/.test(o))eids.add(o)}else if(o&&typeof o==='object')Object.values(o).forEach(walk)};walk(S);
 ['light','switch','cover','sensor','binary_sensor','camera','climate','media_player','alarm_control_panel','lock','input_number','number','script','scene','fan','vacuum','weather','person','device_tracker','input_boolean','button','select','input_select','sun','update','water_heater','humidifier'].forEach(d=>{eids.add(d+'.x');eids.add(d+'.y')});
 const st={};
 for(const e of eids){const dm=e.split('.')[0];const at=new Proxy({},{get:(t,k)=>typeof k==='symbol'?undefined:(k==='friendly_name'||k==='media_title'||k==='media_artist'||k==='source'||k==='entity_picture'||k==='unit_of_measurement'||k==='icon'||k==='device_class'?P(e+':'+k):(/^(brightness|current_position|temperature|current_temperature|volume_level|battery_level|min_temp|max_temp|target_temp_step)$/.test(k)?21:(k==='supported_features'?0:(Array.isArray(t[k])?t[k]:P(e+':'+k))))),has:()=>true,ownKeys:()=>['friendly_name'],getOwnPropertyDescriptor:()=>({enumerable:true,configurable:true,value:P('own')})});
  st[e]={entity_id:e,state:MODE==='txt'?P(e+':state'):(dm==='sensor'?'21.5':(dm==='climate'?'heat':(dm==='cover'?'open':(dm==='media_player'?'playing':(dm==='lock'?'locked':(dm==='weather'?'sunny':(dm==='alarm_control_panel'?'armed_away':'on'))))))),attributes:at,last_changed:new Date().toISOString(),last_updated:new Date().toISOString(),context:{id:'x'}}}
 // registro entita/dispositivi
 const ents=[...eids].map((e,i)=>({ei:e,di:'dev'+(i%7),en:P('reg:'+e),ai:'a1',hb:false}));
 const devs=[...Array(7).keys()].map(i=>({id:'dev'+i,name:P('devname'+i),name_by_user:P('devuser'+i),manufacturer:P('manuf'+i),model:P('model'+i),area_id:'a1',identifiers:[['zha','00:11:22:33:44:55:66:0'+i]]}));
 const zha=[{ieee:'00:11:22:33:44:55:66:00',name:P('zha0'),user_given_name:P('zha0u'),manufacturer:P('zhaman'),model:P('zhamod'),device_type:'Coordinator',power_source:'Mains',available:true,last_seen:new Date().toISOString(),entities:[],neighbors:[{ieee:'00:11:22:33:44:55:66:01',lqi:'200',relationship:'Child'}]},
  {ieee:'00:11:22:33:44:55:66:01',name:P('zha1'),user_given_name:P('zha1u'),manufacturer:P('zhaman1'),model:P('zhamod1'),device_type:'Router',power_source:'Mains',available:true,last_seen:new Date().toISOString(),entities:[...eids].slice(0,3).map(e=>({entity_id:e,name:P('zhaent:'+e)})),neighbors:[{ieee:'00:11:22:33:44:55:66:00',lqi:'180',relationship:'Parent'}]},
  {ieee:P('ieeepay'),name:P('zha2'),user_given_name:P('zha2u'),manufacturer:'x',model:'y',device_type:'EndDevice',power_source:'Battery',available:true,last_seen:'2026-12-01T10:00:00',entities:[],neighbors:[{ieee:'00:11:22:33:44:55:66:01',lqi:'90',relationship:'Parent'}]}];
 const h={states:st,user:{name:P('user'),is_admin:true},config:{location_name:P('loc'),unit_system:{temperature:'°C'}},language:'it',callService(){return Promise.resolve()},callApi(){return Promise.reject({status_code:404})},callWS:async(m)=>{if(m.type==='zha/devices')return zha;if(m.type==='config/entity_registry/list_for_display')return {entities:ents};if(m.type==='config/device_registry/list')return devs;if(m.type==='config/area_registry/list')return [{area_id:'a1',name:P('area')}];return []},connection:{subscribeEvents(){return Promise.resolve(()=>{})}},themes:{},entities:{},devices:{},areas:{}};
 window.haConn=()=>h;
 try{HA.ready=true}catch(e){}
 const sl=ms=>new Promise(r=>setTimeout(r,ms));
 const tryf=(f)=>{try{const r=f();if(r&&r.then)return r.catch(()=>{});return r}catch(e){}};
 // dispositivi di ogni tipo, collegati alle entità avvelenate
 const DOM={appliq:'light',appud:'light',dalm:'light',dimg:'camera',faretto:'light',fest:'light',lampadario:'light',lampione:'light',led:'light',luce:'light',parete:'light',piantana:'light',plafoniera:'light',soffitto:'light',scrivania:'light',int:'switch',presa:'switch',pres:'switch',pir:'binary_sensor',porta:'binary_sensor',cam:'camera',spk:'media_player',tv:'media_player',term:'climate',temp:'sensor',meteo:'weather',meteou:'weather',disp:'sensor',hub:'script',serr:'lock',tenda:'cover',rip:'sensor',pc:'sensor',tel4:'sensor',nb:'sensor',zbc:'sensor',chim:'sensor'};
 let gi=0;for(const t of Object.keys(DOM)){tryf(()=>{const g=mkDevT(t,{x:200+(gi%10)*60,y:200+Math.floor(gi/10)*60});gi++;const e=DOM[t]+'.'+(['x','y'][gi%2]);g.eid=e;g.e=e;g.se=[e,'sensor.x'];g.ent=e;g.cam=e;g.cm=e;FD(0).devs.push(g)});}
 const all=[];
 // 1) Edit 2D: pannelli di tutti i dispositivi
 const _all=[];S.floors.forEach((f,i)=>{(FD(i).devs||[]).forEach(g=>all.push([i,g]))});
 for(const [i,g] of all){tryf(()=>{setFloor(i);S.sel=[g];sel=g;panel();draw()});await sl(25)}
 // 2) Zigbee
 tryf(()=>{ZB.show=true;ZB.no=0;ZB.src='zha'});tryf(()=>{zbFetch()});await sl(600);
 tryf(()=>{if(!ZB.m)zbSet(zbModel(zha))});await sl(100);
 tryf(()=>{draw()});tryf(()=>{zbBox();const m=document.getElementById('zbmenu');if(m)m.hidden=false});tryf(()=>{ZB.q='zha';zbList()});
 for(const nd of ((ZB.m&&ZB.m.nodes)||[])){tryf(()=>{ZB.q=nd.name||'a';zbSrHtml()});tryf(()=>zbCard(nd.ieee,t=>String(t||'').replace(/&/g,'&amp;').replace(/</g,'&lt;')));tryf(()=>zbHide());tryf(()=>zbUI({zb:nd.ieee}));}
 tryf(()=>{ZB.src='z2m';zbSet(zbModelZ2M([{ieee_address:'0x00124b0001',friendly_name:P('z2mname'),type:'Router',definition:{vendor:P('z2mvend'),model:P('z2mmodel'),description:P('z2mdesc')},model_id:P('mid'),manufacturer:P('mfr'),power_source:'Mains',supported:true,disabled:false,network_address:1},{ieee_address:'0x00124b0002',friendly_name:P('z2mname2'),type:'EndDevice',definition:{vendor:'a',model:'b'},power_source:'Battery',supported:true,network_address:2},{ieee_address:'0x00124b0000',friendly_name:'Coordinator',type:'Coordinator',supported:true,network_address:0}],{links:[{source:{ieeeAddr:'0x00124b0002'},target:{ieeeAddr:'0x00124b0001'},lqi:120,relationship:1}]},{},{},Date.now()))});
 tryf(()=>{draw();zbBox();zbList()});
 for(const nd of ((ZB.m&&ZB.m.nodes)||[])){tryf(()=>zbCard(nd.ieee,t=>String(t||'').replace(/&/g,'&amp;').replace(/</g,'&lt;')));tryf(()=>zbUI({zb:nd.ieee}))}
 tryf(()=>{ZB.src='zha';ZB.show=false});
 // 3) Live: popup di ogni dispositivo
 tryf(()=>{if(!liveMode)toggleLive()});await sl(300);
 for(const [i,g] of all){tryf(()=>{setFloor(i);liveTap(g);const nowx=Date.now();DT.id=null;});await sl(30);tryf(()=>{liveTap(g)});await sl(20);tryf(()=>{const x=document.querySelector('.lpop,#lpop,.pop');if(x)x.remove()})}
 for(let k=0;k<4;k++){tryf(()=>draw());await sl(150)}
 // 4) 3D
 if(D3){tryf(()=>{if(!on3)toggle3D()});await sl(1500);for(let k=0;k<5;k++){tryf(()=>draw3&&draw3());await sl(200)};for(const [i,g] of all){tryf(()=>{liveTap(g)});await sl(20)}}
 return {seenk:Object.keys(window.__seen||{}).map(i=>map[i].replace(/^[a-z_]+\.[a-z0-9_]+:/,'').replace(/[0-9]+$/,'')),seen:Object.keys(window.__seen||{}).length,fired:Object.keys(window.__h),raw:Object.keys(window.__raw),map,n,nodes:((ZB.m&&ZB.m.nodes)||[]).length,devs:all.length,txt:(document.body.innerHTML.match(/<img src="?x"?/g)||[]).length}},{MODE,D3});
console.log(`modo ${MODE}${D3?' +3D':''}: campi avvelenati ${r.n}, dispositivi provati ${r.devs}, nodi Zigbee ${r.nodes}`);
console.log('  tipi di campo arrivati a una scritta:',[...new Set(r.seenk)].join(', '));console.log('  campi avvelenati che sono arrivati a una scritta sullo schermo (e sono stati neutralizzati):',r.seen);
console.log('  codice eseguito (campi):',r.fired.length,r.fired.slice(0,12).map(i=>r.map[i]).join(' | '));
console.log('  punti che scrivono HTML grezzo:',r.raw.length);r.raw.slice(0,25).forEach(k=>{const id=k.split(' @')[0];console.log('    ',(r.map[id]||id),'→',k.split(' @')[1])});
console.log('  errori pagina:',errs.length,errs.slice(0,2));
if(r.fired.length||r.raw.length){KO=1;console.log('KO: codice eseguito o HTML grezzo')}else console.log('OK nessun codice eseguito, nessun HTML grezzo');
// indirizzo immagine con virgolette: non deve aggiungere attributi
const im=await pg.evaluate(()=>{const pay='/x.png" onload="window.__h.a=1" x="';window.haConn=()=>({states:{'camera.x':{state:'idle',attributes:{entity_picture:pay}}},base:''});const g={id:'d1',type:'dimg',x:100,y:100,eid:'camera.x',w:120,dh:40,is:'e'};const d=document.createElement('div');d.innerHTML='<svg>'+imgSvg(g,{floor:true},120,40,'t1',1)+'</svg>';const e=d.querySelector('image');return e?[...e.attributes].map(a=>a.name):['nessuna']});
if(im.includes('onload')){KO=1;console.log('KO: indirizzo immagine inietta onload')}else console.log('OK indirizzo immagine con virgolette: nessun attributo aggiunto');
await b.close();process.exit(KO)})();
