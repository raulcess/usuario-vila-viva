// Parte 290: trilha até o destino. Uso: node test/trilha-290.js [caminho/vila-viva.html]
const {html,ok,fn,tela,run,fim}=require('./lib-29x.js');
const c=tela(); const ctx={Math,performance:{now:()=>1000},lobby:false,S:{inside:null},DG:null,cw46:null,PREF:{},VW:800,VH:600,ctx:c};
const F=run(['trail290','drawTrail290'].map(fn).join('\n'),ctx,['trail290','drawTrail290']);
const p=[[5,5],[6,5],[7,5],[7,6],[7,7]];
const T=F.trail290(p); ok('trilha tem um ponto por casa do caminho',T.n===5&&T.dots.length===5);
ok('bandeira fica na última casa',T.end[0]===7&&T.end[1]===7);
ok('caminho vazio ou ruim não quebra',F.trail290(null).n===0&&F.trail290([[1],null,'x']).n===0);
ok('caminho muito longo é cortado',F.trail290(Array.from({length:500},(_,i)=>[i%100,i/100|0])).n===160);
F.drawTrail290(16,0,0); ok('sem caminho não desenha nada',c.calls.length===0);
ctx.cw46={path:p}; F.drawTrail290(16,0,0);
ok('com caminho desenha os pontinhos',c.calls.filter(x=>x[0]==='arc').length===8,c.calls.filter(x=>x[0]==='arc').length);
ok('com caminho desenha a bandeira (mastro e pano vermelho)',c.calls.some(x=>x[0]==='r'&&x[5]==='#5a3a1e')&&c.calls.some(x=>x[0]==='m'));
c.calls.length=0; ctx.S.inside={id:1}; F.drawTrail290(16,0,0); ok('dentro de prédio não desenha',c.calls.length===0); ctx.S.inside=null;
c.calls.length=0; ctx.DG={}; F.drawTrail290(16,0,0); ok('em caverna ou região não desenha',c.calls.length===0); ctx.DG=null;
c.calls.length=0; ctx.PREF.tr290=0; F.drawTrail290(16,0,0); ok('opção Esconder desliga a trilha',c.calls.length===0); ctx.PREF.tr290=1;
ok('trilha entra no desenho do mundo junto com as anotações',/drawNotes160=function\(tp,ox,oy\)\{ try\{ drawTrail290\(tp,ox,oy\)/.test(html));
ok('opção aparece nas configurações (aba Geral, antes do Minimapa)',/data-tr290="1"/.test(html)&&html.includes("h.indexOf('<div class=\"sec\">Minimapa</div>')"));
fim('trilha 290');
