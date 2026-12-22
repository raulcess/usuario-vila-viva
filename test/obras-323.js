// Parte 323: obras em etapas. Roda sem navegador.
const {ok,fn,run,fim,html}=require('./lib-29x'); const {ptela,npx,same}=require('./px-317');
const F=run(['R','stage323','posts323','obra323'].map(fn).join('\n'),{Math,T:16},['stage323','posts323','obra323']);
ok('etapas na ordem: fundação, estrutura, paredes, telhado',[0,.3,.6,.9].map(p=>F.stage323(p).s).join()==='0,1,2,3');
ok('progresso fora de 0-1 não quebra',F.stage323(-1).s===0&&F.stage323(2).s===3&&F.stage323(2).k===1);
ok('pilares cobrem a largura (primeiro e último perto das pontas)',(()=>{ const p=F.posts323(48); return p[0]===2&&p[p.length-1]===43&&p.length>=4; })());
const draw=(p,w,h)=>{ const c=ptela(w*16+16,h*16+24); c.setTransform(1,0,0,1,8-5*16,16-5*16); F.obra323(c,{x:5,y:5,w,h,prog:p,need:1}); return c; };
let errs=[],fora=0; for(const [w,h] of [[1,1],[2,2],[3,2],[3,3],[4,3]]) for(let p=0;p<=1;p+=.05){ try{ const c=draw(p,w,h); fora+=c.out(); }catch(e){ errs.push(e.message); } }
ok('desenha todos os tamanhos e progressos sem erro',!errs.length,errs.slice(0,2)); ok('nada sai da área da obra',fora===0,{fora});
ok('cada etapa tem desenho diferente',(()=>{ const a=[.1,.4,.7,.95].map(p=>draw(p,2,2)); return !same(a[0],a[1])&&!same(a[1],a[2])&&!same(a[2],a[3]); })());
ok('a obra fica mais cheia conforme avança',npx(draw(.1,3,2))<npx(draw(.5,3,2))&&npx(draw(.5,3,2))<npx(draw(.95,3,2)));
ok('telhado (vermelho) só aparece na última etapa',(()=>{ const red=c=>{ for(let i=0;i<c.d.length;i+=4) if(c.d[i]===194&&c.d[i+1]===90&&c.d[i+2]===54) return true; return false; }; return !red(draw(.7,2,2))&&red(draw(.9,2,2)); })());
ok('só troca o desenho de obra; construção pronta continua igual',/drawBld0=function\(c,b\)\{ if\(b&&!b\.done&&b\.need>0\) return obra323/.test(html));
fim('obras 323');
