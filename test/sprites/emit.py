import sys,json; sys.path.insert(0,'.'); import sprites
out={}
for k,sp in sprites.S.items():
    pal=dict(sp['pal']); pal.update(sp.get('extra',{}))
    out[k]={'p':pal,'f':[fr.strip('\n').split('\n') for fr in sp['f']]}
    for o in ('boss','crown','alpha'):
        if o in sp: out[k][o]=sp[o]
js="// ===== Parte 202: monstros redesenhados (sprites em pixel, com quadros de andar) =====\nconst SPR202="+json.dumps(out,separators=(',',':'))+";\n"
js+=r"""const SPC202=new Map();
function spr202(k,fi,hurt,boss){ const key=k+'|'+fi+'|'+(hurt?1:0)+'|'+(boss?1:0); let cv=SPC202.get(key); if(cv) return cv; const D=SPR202[k], fr=D.f[fi%D.f.length]; const pal=Object.assign({},D.p,boss&&D.boss||{}); if(hurt) pal.e='#ff3a2a';
  cv=document.createElement('canvas'); cv.width=16; cv.height=18; const c=cv.getContext('2d');
  for(let y=0;y<16;y++){ const r=fr[y]; for(let x=0;x<16;x++){ const ch=r[x]; if(ch==='.') continue; const col=pal[ch]; if(!col) continue; c.fillStyle=col; c.fillRect(x,y+2,1,1); } }
  if(boss&&D.crown){ const [cx,cy]=D.crown; c.fillStyle='#e8c040'; c.fillRect(cx,cy,5,2); c.fillRect(cx,cy-1,1,1); c.fillRect(cx+2,cy-1,1,1); c.fillRect(cx+4,cy-1,1,1); c.fillStyle='#a87820'; c.fillRect(cx,cy+1,5,1); c.fillStyle='#d83a4a'; c.fillRect(cx+2,cy,1,1); }
  SPC202.set(key,cv); return cv; }
const FLY202={morcego:1,vampiro:1,espectro:1,slime:1};
function draw202(c,a,X,Y,m,f){ const k=a.kind, t=performance.now()/1000; let fi=m?1:0; if(FLY202[k]) fi=((t*(k==='slime'||k==='espectro'?3:7)+(a.id||0)*.37)|0)%2;
  const cv=spr202(k,fi,a.angry>0,!!a.boss), D=SPR202[k]; const al=D.alpha;
  c.save(); if(al) c.globalAlpha*=al; if(f>0) c.drawImage(cv,X,Y-2); else { c.translate(X+16,Y-2); c.scale(-1,1); c.drawImage(cv,0,0); } c.restore(); }
Object.keys(SPR202).forEach(k=>{ MONX[k]=draw202; });
"""
open('/home/claude/work/p202.js','w').write(js); print(len(js))
