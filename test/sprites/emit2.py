import sys,json; sys.path.insert(0,'.'); import sprites2 as sprites
out={}
for k,sp in sprites.S.items():
    pal=dict(sp['pal']); pal.update(sp.get('extra',{}))
    out[k]={'p':pal,'f':[fr.strip('\n').split('\n') for fr in sp['f']]}
    for fr in out[k]['f']: assert len(fr)==16 and all(len(r)==16 for r in fr),k
    for o in ('boss','crown','alpha'):
        if o in sp: out[k][o]=sp[o]
js="// ===== Parte 203: 12 monstros novos (pântano, floresta à noite, neve e montanha, cavernas e baús) =====\nObject.assign(SPR202,"+json.dumps(out,separators=(',',':'))+");\n"
js+=open('/home/claude/work/spr/p203_logic.js').read()
open('/home/claude/work/p203.js','w').write(js); print(len(js))
