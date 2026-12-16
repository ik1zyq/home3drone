#!/usr/bin/env python3
# Genera piante di esempio per Home3Drone (formato JSON dell'editor). Uso: python3 genera_case.py [seme]
import json,random,sys,math
class Casa:
    def __init__(s,seme=0):
        s.r=random.Random(seme);s.n=0;s.walls=[];s.openings=[];s.rooms=[];s.devs=[];s.W={}
    def id(s,p='e'):
        s.n+=1;return p+str(s.n)
    def wall(s,x1,y1,x2,y2,t=10,**k):
        i=s.id('m');w={'id':i,'x1':x1,'y1':y1,'x2':x2,'y2':y2,'t':t};w.update(k);s.walls.append(w);s.W[i]=w;return i
    def op(s,w,pos,wd,tipo,**k):
        W=s.W[w];L=math.hypot(W['x2']-W['x1'],W['y2']-W['y1']);o={'id':s.id('a'),'w':w,'f':round(pos/L,4),'wd':wd,'type':tipo,'flip':0,'ante':1 if tipo=='d' else 2};o.update(k);s.openings.append(o)
    def room(s,nome,x0,y0,x1,y1):
        s.rooms.append({'id':s.id('s'),'name':nome,'pts':[{'x':x0,'y':y0},{'x':x1,'y':y0},{'x':x1,'y':y1},{'x':x0,'y':y1}]})
    def ar(s,k,v,x,y,rot=0,**kw):
        g={'id':s.id('r'),'type':'arr','x':x,'y':y,'name':'','ak':k,'av':v};
        if rot:g['rot']=rot
        g.update(kw);s.devs.append(g)
    def dev(s,t,x,y,nome='',h=None,**k):
        g={'id':s.id('d'),'type':t,'x':x,'y':y,'name':nome};
        if h is not None:g['h']=h
        g.update(k);s.devs.append(g)
    def out(s,nome):
        return {'v':1,'unit':'cm','walls':s.walls,'openings':s.openings,'rooms':s.rooms,'devs':s.devs,
          'floors':[{'id':'p0','name':'Piano terra','num':0,'elev':0,'h':270,'d':None}],'cur':0,
          'site':{'lat':43.77,'lon':11.25,'north':0},'stairs':[],'roofs':[]}

def appartamento(seme=0):
    c=Casa(seme);E=30;I=10
    # muri esterni (linee d'asse) 1000 x 800 cm = 80 m2 circa
    N=c.wall(0,0,1000,0,E);Est=c.wall(1000,0,1000,800,E);S=c.wall(1000,800,0,800,E);O=c.wall(0,800,0,0,E)
    V1=c.wall(600,0,600,800,I);H1=c.wall(0,450,600,450,I);H2=c.wall(600,400,1000,400,I);V2=c.wall(220,450,220,800,I)
    c.room('Soggiorno e cucina',15,15,595,445);c.room('Camera matrimoniale',605,15,985,395);c.room('Camera ospiti',605,405,985,785)
    c.room('Bagno',15,455,215,785);c.room('Ingresso',225,455,595,785)
    # porte (posizione = cm lungo il muro, dall'inizio del muro)
    c.op(S,590,100,'d',dk='e',name='Porta ingresso')
    c.op(H1,420,90,'d');c.op(V1,330,85,'d',flip=2);c.op(V1,560,85,'d',flip=2);c.op(V2,190,75,'d')
    # finestre
    c.op(N,200,140,'f');c.op(N,470,140,'f');c.op(N,800,140,'f')
    c.op(O,550,140,'f');c.op(O,180,60,'f');c.op(Est,200,120,'f');c.op(Est,600,120,'f');c.op(S,200,140,'f')
    # soggiorno e cucina (rot: 0 schiena a nord, 90 a est, 180 a sud, 270 a ovest)
    for k,v,x in(('cucina','r',45),('cucina','b',105),('cucina','s',185),('cucina','n',265),('cucina','b',325)):c.ar(k,v,x,47)
    c.ar('tavolo','r',200,230);[c.ar('sedia','s',x,172,0) for x in(170,230)];[c.ar('sedia','s',x,288,180) for x in(170,230)]
    c.ar('divano',c.r.choice(['3','2']),545,170,90);c.ar('cubi','42',343,170,270);c.ar('tavolo','r',455,170,90,aw=80,ad=50,ah=40);c.ar('sedia','p',470,330,180)
    # camera matrimoniale
    c.ar('letto','d',795,115);c.ar('comodino','2',690,37);c.ar('comodino','2',900,37);c.ar('armadio','3',790,365,180)
    # camera ospiti
    if c.r.random()<.5:
        c.ar('letto','s',680,505);c.ar('letto','s',860,505);c.ar('comodino','1',770,427)
    else:
        c.ar('letto','m',795,505);c.ar('comodino','1',705,427);c.ar('comodino','1',885,427)
    c.ar('armadio','2',635,700,270)
    # bagno
    if c.r.random()<.5:
        c.ar('bagno','d',62,502);c.ar('bagno','l',160,482)
    else:
        c.ar('bagno','v',100,493);c.ar('bagno','l',188,556,90)
    c.ar('bagno','w',50,700,270);c.ar('bagno','b',50,752,270);c.ar('bagno','a',185,755,180)
    # ingresso
    c.ar('cassettiera','3',290,762,180);c.ar('sedia','g',520,762,180)
    # dispositivi di esempio (senza entita: si vedono ma non comandano nulla)
    for nome,x,y in(('Luce soggiorno',300,350),('Luce camera matrimoniale',795,290),('Luce camera ospiti',795,690),('Luce bagno',140,680),('Luce ingresso',500,700)):
        c.dev('plafoniera',x,y,nome,h=270,on=False)
    c.dev('pir',410,520,'Presenza ingresso',h=220)
    c.dev('term',32,410,'Termostato',h=150)
    return c
if __name__=='__main__':
    seme=int(sys.argv[1]) if len(sys.argv)>1 else 0
    c=appartamento(seme);json.dump({'ts':1796947200000,'s':c.out('appartamento')},open('appartamento_esempio.json','w'),indent=1,ensure_ascii=False);print('scritto appartamento_esempio.json (seme %d)'%seme)
