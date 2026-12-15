#!/usr/bin/env python3
"""Costruisce aiuto.json dai file .md di questa cartella (un solo testo per aiuto nell'app e per il manuale).
Formato: '## Titolo', righe '@m: voce | voce' (testo del pulsante/etichetta, o #id), '@p: pannello' (opzionale), '@v: versione' (opzionale), poi il testo."""
import glob,json,os,sys,re
d=os.path.dirname(os.path.abspath(__file__));V=[];cur=None;dflt={}
for f in sorted(glob.glob(os.path.join(d,'*.md'))):
    dflt={}
    for ln in open(f,encoding='utf8').read().splitlines():
        if ln.startswith('@@c:'):dflt['c']=ln[4:].strip()
        elif ln.startswith('## '):
            cur={'t':ln[3:].strip(),'m':[],'x':''};cur.update(dflt);V.append(cur)
        elif cur is None:continue
        elif not ln.strip():
            if cur['x'] and not cur['x'].endswith('\n\n'):cur['x']+='\n\n'
        elif ln.startswith('@m:'):cur['m']=[m.strip().lower() if not m.strip().startswith('#') else m.strip() for m in ln[3:].split('|') if m.strip()]
        elif ln.startswith('@p:'):cur['p']=ln[3:].strip().lower()
        elif ln.startswith('@s:'):cur['s']=ln[3:].strip()
        elif ln.startswith('@c:'):cur['c']=ln[3:].strip()
        elif ln.startswith('@a:'):cur['a']=1
        elif ln.startswith('@v:'):cur['v']=ln[3:].strip()
        else:
            l=ln.strip();x=cur['x']
            cur['x']=x+l if not x or x.endswith('\n') else x+('\n' if re.match(r'(- |\d+\. )',l) else ' ')+l
import re
for h in V:
    if 's' not in h and h['x']:
        f=re.split(r'(?<=[.!?])\s',h['x'].replace('\n',' '))[0]
        h['s']=f if len(f)<=110 else f[:107].rstrip()+'…'
out=sys.argv[1] if len(sys.argv)>1 else os.path.join(d,'aiuto.json')
json.dump({'v':V},open(out,'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
print(out,len(V),'voci',os.path.getsize(out),'byte')
