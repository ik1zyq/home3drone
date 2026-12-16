#!/usr/bin/env python3
# Villa su due piani con giardino per Home3Drone. Uso: python3 genera_villa.py  ->  villa_esempio.json
# Si carica da «Dati: copia, carica, svuota» > Apri file (o incollando il testo) > Applica e salva.
import json,math
class P:
    """un piano: muri, aperture, stanze, dispositivi, scale, tetti"""
    def __init__(s,pre):
        s.pre=pre;s.n=0;s.walls=[];s.openings=[];s.rooms=[];s.devs=[];s.stairs=[];s.roofs=[];s.W={}
    def id(s,p):
        s.n+=1;return f'{s.pre}{p}{s.n}'
    def wall(s,x1,y1,x2,y2,t=10,**k):
        i=s.id('m');w={'id':i,'x1':x1,'y1':y1,'x2':x2,'y2':y2,'t':t};w.update(k);s.walls.append(w);s.W[i]=w;return i
    def op(s,w,pos,wd,tipo,**k):
        W=s.W[w];L=math.hypot(W['x2']-W['x1'],W['y2']-W['y1']);o={'id':s.id('a'),'w':w,'f':round(pos/L,4),'wd':wd,'type':tipo,'flip':0,'ante':1 if tipo=='d' else 2 if tipo=='f' else 1};o.update(k);s.openings.append(o)
    def room(s,nome,x0,y0,x1,y1,**k):
        r={'id':s.id('s'),'name':nome,'pts':[{'x':x0,'y':y0},{'x':x1,'y':y0},{'x':x1,'y':y1},{'x':x0,'y':y1}]};r.update(k);s.rooms.append(r)
    def ar(s,k,v,x,y,rot=0,**kw):
        g={'id':s.id('r'),'type':'arr','x':x,'y':y,'name':'','ak':k,'av':v}
        if rot:g['rot']=rot
        g.update(kw);s.devs.append(g)
    def dev(s,t,x,y,nome='',h=None,**k):
        g={'id':s.id('d'),'type':t,'x':x,'y':y,'name':nome}
        if h is not None:g['h']=h
        g.update(k);s.devs.append(g)
    def pianta(s,pk,x,y,nome=''):
        d={'cespuglio':{'h':120,'pd':120,'td':6},'pino':{'h':600,'pd':250,'td':25}}.get(pk,{'h':400,'pd':300,'td':25})
        g={'id':s.id('v'),'type':'pianta','pk':pk,'x':x,'y':y,'name':nome};g.update(d);s.devs.append(g)
    def tetto(s,pts,a,b,pitch=25):
        r={'id':s.id('t'),'pts':[{'x':x,'y':y} for x,y in pts],'a':{'x':a[0],'y':a[1]},'b':{'x':b[0],'y':b[1]},'flip':0,'pitch':pitch,'ov':40,'th':20};s.roofs.append(r)
    def d(s):
        return {'walls':s.walls,'openings':s.openings,'rooms':s.rooms,'devs':s.devs,'stairs':s.stairs,'roofs':s.roofs}

W_,H_=1100,800        # impronta della casa (cm, linee d'asse)
E_=30;I_=10
# ---------------------------------------------------------------- PIANO TERRA
t=P('a')
N=t.wall(0,0,W_,0,E_,fin='b');Ea=t.wall(W_,0,W_,H_,E_,fin='b');S=t.wall(W_,H_,0,H_,E_,fin='b');O=t.wall(0,H_,0,0,E_,fin='b')
V1=t.wall(650,0,650,H_,I_);H1=t.wall(0,420,650,420,I_);H2=t.wall(650,250,W_,250,I_);H3=t.wall(650,520,W_,520,I_);V2=t.wall(850,520,850,H_,I_)
t.room('Soggiorno e cucina',15,15,645,415);t.room('Ingresso e scala',15,425,645,785)
t.room('Bagno',655,15,1085,245);t.room('Studio',655,255,1085,515)
t.room('Ripostiglio',655,525,845,785,nof=1);t.room('Camera ospiti',855,525,1085,785)
# porte (pos = cm dal primo estremo del muro)
t.op(S,800,110,'d',dk='e',name='Portoncino')                 # S va da x=1100 a x=0: x=300
t.op(H1,330,130,'d',ante=0,name='Arco soggiorno')
t.op(V1,120,80,'d');t.op(V1,390,90,'d');t.op(V1,700,80,'d')
t.op(H3,325,85,'d')
# finestre
t.op(N,150,140,'f');t.op(N,420,140,'f');t.op(N,880,90,'f')
t.op(O,200,140,'f');t.op(O,640,100,'f');t.op(Ea,140,70,'f');t.op(Ea,380,120,'f');t.op(Ea,680,120,'f')
t.op(S,980,120,'f');t.op(S,600,110,'f')
# soggiorno e cucina
for k,v,x in(('cucina','r',45),('cucina','b',105),('cucina','s',185),('cucina','n',265),('cucina','b',325)):t.ar(k,v,x,47)
t.ar('tavolo','r',200,230);[t.ar('sedia','s',x,172,0) for x in(170,230)];[t.ar('sedia','s',x,288,180) for x in(170,230)]
t.ar('divano','3',595,170,90);t.ar('cubi','42',393,170,270);t.ar('tavolo','r',505,170,90,aw=80,ad=50,ah=40);t.ar('sedia','p',520,330,180)
# bagno
t.ar('bagno','d',705,50);t.ar('bagno','l',800,32);t.ar('bagno','w',1050,70,90);t.ar('bagno','b',1050,125,90);t.ar('bagno','a',985,225,180)
# studio
t.ar('tavolo','r',870,390,0,aw=140,ad=70);t.ar('sedia','s',870,340,0);t.ar('armadio','3',870,490,180);t.ar('cassettiera','3',1060,330,90)
# camera ospiti
t.ar('letto','m',970,640);t.ar('comodino','1',905,562);t.ar('comodino','1',1035,562);t.ar('armadio','2',1060,755,180)
# ripostiglio e ingresso
t.ar('cassettiera','3',300,762,180);t.ar('sedia','g',560,762,180)
# scala a L (piena) nell'ingresso: parte a sud, sale a nord, gira a est
t.stairs.append({'id':'as1','x':85,'y':640,'w':90,'l':180,'t':'l','d':1,'a':0,'n':0,'l2':140})
# domotica
t.dev('serr',330,812,'Serratura portoncino',eid='lock.portoncino')
t.dev('luce',330,300,'Luce soggiorno',eid='light.soggiorno',li=50);t.dev('luce',300,650,'Luce ingresso',eid='light.ingresso',li=50)
t.dev('int',360,412,'Interruttore soggiorno',eid='switch.luce_soggiorno');t.dev('presa',630,60,'Presa cucina',eid='switch.presa_cucina')
t.dev('pir',320,350,'Presenza soggiorno',eid='binary_sensor.presenza_soggiorno');t.dev('temp',620,320,'Temperatura soggiorno',eid='sensor.temperatura_soggiorno')
t.dev('term',40,330,'Termostato',eid='climate.casa');t.dev('porta',1099,380,'Finestra studio',eid='binary_sensor.finestra_studio')
t.dev('cam',1112,60,'Telecamera giardino',eid='camera.giardino',rot=300)
# giardino: recinzione, cancello, siepe, prato, piscina, porticato, piante
t0,t1,t2,t3=-500,-450,1650,1250
F=lambda x1,y1,x2,y2,**k:t.wall(x1,y1,x2,y2,6,kind='fence',st='doghe',h=160,**k)
FN=F(t0,t1,t2,t1);FE=F(t2,t1,t2,t3);FS=F(t2,t3,t0,t3);FO=F(t0,t3,t0,t1)
t.op(FS,1650-300,300,'c',name='Cancello')
t.wall(t0+40,200,t0+40,1000,60,kind='hedge',h=150)
t.rooms.insert(0,{'id':t.id('s'),'name':'Prato','area':'erba','pts':[{'x':t0+10,'y':t1+10},{'x':t2-10,'y':t1+10},{'x':t2-10,'y':t3-10},{'x':t0+10,'y':t3-10}]})
t.room('Piscina',1250,150,1600,450,pool=1,pd=150)
t.room('Porticato',650,805,1100,1000,por=1)
t.pianta('pino',-300,-250,'Pino');t.pianta('pino',-180,1050,'Pino');t.pianta('albero',1400,900,'Ulivo');t.pianta('albero',-250,500,'Albero')
for x,y in((40,-90),(300,-90),(560,-90)):t.pianta('cespuglio',x,y)
t.dev('lampione',330,1200,'Lampione ingresso',eid='light.lampione')
# ---------------------------------------------------------------- PIANO SUPERIORE
u=P('b')
N2=u.wall(0,0,W_,0,E_,fin='i');E2=u.wall(W_,0,W_,H_,E_,fin='i');S2=u.wall(W_,H_,0,H_,E_,fin='i');O2=u.wall(0,H_,0,0,E_,fin='i')
HA=u.wall(0,420,W_,420,I_);VA=u.wall(625,0,625,420,I_);VB=u.wall(850,420,850,H_,I_)
u.room('Camera matrimoniale',15,15,620,415);u.room('Camera 2',630,15,1085,415)
u.room('Disimpegno e scala',15,425,845,785);u.room('Bagno piano superiore',855,425,1085,785)
u.room('Balcone',100,-130,520,-30,bal=1)
u.op(N2,310,120,'d',name='Portafinestra balcone');u.op(N2,850,100,'f')
u.op(HA,300,90,'d');u.op(HA,750,90,'d');u.op(VB,600,80,'d')
u.op(O2,200,140,'f');u.op(O2,660,100,'f');u.op(E2,200,120,'f');u.op(E2,600,70,'f')
u.op(S2,980,70,'f');u.op(S2,600,140,'f');u.op(S2,250,120,'f')
u.ar('letto','d',310,140);u.ar('comodino','2',190,37);u.ar('comodino','2',430,37);u.ar('armadio','3',310,385,180)
u.ar('letto','s',760,140);u.ar('armadio','2',1060,360,90);u.ar('cassettiera','3',665,380,270)
u.ar('bagno','d',905,470);u.ar('bagno','l',1000,452);u.ar('bagno','w',1060,520,90);u.ar('bagno','b',1060,580,90);u.ar('bagno','a',1000,760,180)
u.dev('luce',310,300,'Luce camera matrimoniale',eid='light.camera',li=50);u.dev('luce',760,300,'Luce camera 2',eid='light.camera2',li=50)
u.dev('term',40,440,'Termostato piano superiore',eid='climate.piano_superiore')
u.dev('temp',620,470,'Temperatura disimpegno',eid='sensor.temperatura_piano_superiore')
# tetto a due falde (due falde singole che si incontrano al colmo, y=400)
u.tetto([(-40,-40),(1140,-40),(1140,400),(-40,400)],(-40,-40),(1140,-40))
u.tetto([(-40,400),(1140,400),(1140,840),(-40,840)],(1140,840),(-40,840))
# fotovoltaico sulla falda sud + batteria al piano terra
u.dev('fv',560,640,'Fotovoltaico',eid='sensor.fotovoltaico_potenza',cols=4,rows=1,pw=100,pl=170,gap=2,rot=180,tl=25,ht=560,roof=1)
t.dev('batt',1005,775,'Batteria',eid='sensor.batteria_carica',h=130,bw=60,bd=40)
# ---------------------------------------------------------------- FILE
out=dict(v=1,unit='cm',**t.d(),
  floors=[{'id':'p0','name':'Piano terra','num':0,'elev':0,'h':270,'d':None},{'id':'p1','name':'Piano 1','num':1,'elev':270,'h':270,'d':u.d()}],
  cur=0,site={'lat':43.77,'lon':11.25,'north':0})
json.dump({'ts':1796947200000,'s':out},open('villa_esempio.json','w'),ensure_ascii=False,separators=(',',':'))
print('villa_esempio.json',len(json.dumps(out)),'byte;',len(t.walls),'muri piano terra,',len(u.walls),'piano 1')
