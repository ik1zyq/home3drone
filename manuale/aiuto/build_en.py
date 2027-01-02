#!/usr/bin/env python3
"""Costruisce aiuto-en.json (aiuti in inglese) da aiuto.json (italiano) + aiuto_en.json (traduzioni, nello stesso ordine).
Per ogni voce sostituisce titolo (t), frase breve (s) e, se presente, testo completo (x). Le chiavi di riconoscimento (m, p, c, v) restano italiane:
il programma riconosce le voci dal testo italiano originale. Uso: python3 build_en.py aiuto.json aiuto-en.json"""
import json,sys
it=json.load(open(sys.argv[1],encoding='utf8'))['v'];en=json.load(open(__file__.replace('build_en.py','aiuto_en.json'),encoding='utf8'))
assert len(it)==len(en),(len(it),len(en))
out=[]
for h,e in zip(it,en):
    assert h['t']==e['it'],(h['t'],e['it'])
    g=dict(h);g['t']=e['t'] or h['t'];g['s']=e['s'] or h['s']
    if e.get('x'):g['x']=e['x']
    out.append(g)
json.dump({'v':out},open(sys.argv[2],'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
print(sys.argv[2],len(out),'voci,',sum(1 for e in en if e.get('x')),'con testo completo tradotto')
