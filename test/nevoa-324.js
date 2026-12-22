// Parte 324: inexplorado como névoa. Roda sem navegador.
const {ok,fn,run,fim,html}=require('./lib-29x');
const W=12,H=12, explored=new Uint8Array(W*H); for(let y=0;y<6;y++) for(let x=0;x<6;x++) explored[y*W+x]=1;
let put=null; const fctx={ createImageData:(w,h)=>({width:w,height:h,data:new Uint8ClampedArray(w*h*4)}), putImageData:(img)=>{ put=img; } };
const F=run(['hash2','vn47','fogCol324','fogA324','fogRegion324'].map(fn).join('\n'),{Math,W,H,FS47:8,S:{explored,seed:5},fctx},['fogCol324','fogA324','fogRegion324']);
F.fogRegion324(0,0,W-1,H-1); const d=put.data, w=put.width; const at=(x,y)=>(y*w+x)*4;
ok('área explorada fica limpa',d[at(10,10)+3]===0);
ok('longe da borda, inexplorado fica fechado',d[at(80,80)+3]===255);
const alphas=new Set(); for(let x=30;x<70;x++) alphas.add(d[at(x,20)+3]); ok('borda macia: muitos tons de transparência (antes eram só 3)',alphas.size>=8,{n:alphas.size});
const cols=new Set(); for(let y=60;y<96;y+=2) for(let x=60;x<96;x+=2) cols.add(d[at(x,y)]+','+d[at(x,y)+1]+','+d[at(x,y)+2]); ok('nuvem tem volume (várias cores, não um verde liso)',cols.size>=12,{n:cols.size});
ok('tom azul-acinzentado (azul maior que verde e vermelho)',d[at(80,80)+2]>d[at(80,80)]&&d[at(80,80)+2]>=d[at(80,80)+1]);
ok('borda não é reta: a linha onde fica opaco muda ao longo da borda',(()=>{ const s=new Set(); for(let y=0;y<40;y+=3){ let x=40; while(x<96&&d[at(x,y)+3]<200) x++; s.add(x); } return s.size>=3; })());
ok('mesmo mapa dá a mesma névoa',(()=>{ const a=put.data.slice(); F.fogRegion324(0,0,W-1,H-1); for(let i=0;i<a.length;i++) if(a[i]!==put.data[i]) return false; return true; })());
ok('substitui a névoa antiga e redesenha ao carregar',/fogRegion47=fogRegion324;/.test(html)&&/S\.explored\) drawFog\(\)/.test(html));
ok('faixas de nuvem passam só por cima do inexplorado e somem de noite',/if\(S\.explored\[ty\*W\+tx\]/.test(html)&&/al=\.16\*\(1-dk\*\.8\)/.test(html));
fim('névoa 324');
