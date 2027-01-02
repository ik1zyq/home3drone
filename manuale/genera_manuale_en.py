# -*- coding: utf-8 -*-
"""Genera il manuale PDF in inglese dallo stesso sorgente italiano (genera_manuale.py),
sostituendo i testi con il dizionario manuale_en.json (chiave = testo italiano).
Uso: python3 genera_manuale_en.py cartella_uscita
Se cambi un testo in genera_manuale.py aggiungi la traduzione in manuale_en.json (senza, resta in italiano)."""
# Genera il manuale PDF inglese dallo stesso sorgente italiano, sostituendo i testi con il dizionario.
import ast,sys,os,json,importlib.util,glob
HERE=os.path.dirname(os.path.abspath(__file__)); SRC=os.path.join(HERE,'genera_manuale.py')
OUTDIR=sys.argv[1]; os.makedirs(OUTDIR,exist_ok=True)
D=json.load(open(os.path.join(HERE,'manuale_en.json'),encoding='utf-8'))
src=open(SRC,encoding='utf-8').read()
tree=ast.parse(src); miss=[]
MESI={'gennaio':'January','febbraio':'February','marzo':'March','aprile':'April','maggio':'May','giugno':'June','luglio':'July','agosto':'August','settembre':'September','ottobre':'October','novembre':'November','dicembre':'December'}
import re
class T(ast.NodeTransformer):
    def visit_Constant(self,n):
        if isinstance(n.value,str) and n.lineno>=447 and n.value in D:
            return ast.copy_location(ast.Constant(D[n.value]),n)
        if isinstance(n.value,str) and n.lineno<30:
            m=re.fullmatch(r'(\d+) (\w+) (\d{4})',n.value)
            if m and m.group(2) in MESI: return ast.copy_location(ast.Constant('%s %s %s'%(m.group(1),MESI[m.group(2)],m.group(3))),n)
        return n
tree=T().visit(tree); ast.fix_missing_locations(tree)
sys.argv=['genera_manuale.py',os.path.join(OUTDIR,'Home3Drone_User_Manual.pdf')]
g={'__name__':'__main__','__file__':SRC}
exec(compile(tree,SRC,'exec'),g)
