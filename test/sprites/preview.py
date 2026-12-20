import sys; sys.path.insert(0,'/home/claude/work/spr')
from PIL import Image
import importlib, sprites; importlib.reload(sprites)
S=sprites.S
def hexc(h): h=h.lstrip('#'); return tuple(int(h[i:i+2],16) for i in (0,2,4))+(255,)
names=sys.argv[1].split(',') if len(sys.argv)>1 else list(S)
sc=8; cols=len(names); im=Image.new('RGBA',(cols*18*sc, 3*18*sc),(79,122,53,255))
for i,n in enumerate(names):
    sp=S[n]; pal=dict(sp['pal']); pal.update(sp.get('extra',{}))
    for fi,fr in enumerate(sp['f']+[sp['f'][0]]):
        rows=fr.strip('\n').split('\n'); assert len(rows)==16,(n,fi,len(rows))
        p=dict(pal)
        if fi==2 and 'boss' in sp: p.update(sp['boss'])
        for y,r in enumerate(rows):
            assert len(r)==16,(n,fi,y,len(r),r)
            for x,ch in enumerate(r):
                if ch=='.': continue
                col=hexc(p[ch]) if ch in p else (255,0,255,255)
                for yy in range(sc):
                    for xx in range(sc): im.putpixel(((i*18+1+x)*sc+xx,(fi*18+1+y)*sc+yy),col)
im.save('/home/claude/work/spr/prev.png'); print('ok')
