// Parte 297: esconder a interface. Uso: node test/esconder-297.js [caminho/vila-viva.html]
const {html,ok,fn,line,run,fim}=require('./lib-29x.js');
const cls=new Set(), els={}; const mk=id=>({id,hidden:false,textContent:'',classList:{add(){},remove(){}},addEventListener(){},setAttribute(){},remove(){ delete els[id]; }});
const document={body:{classList:{toggle:(c,on)=>on?cls.add(c):cls.delete(c)},appendChild:e=>{ els[e.id]=e; }},getElementById:id=>els[id]||null,createElement:()=>mk(''),addEventListener(){}};
const ctx={document,fine:()=>true,setTimeout:()=>0,clearTimeout(){},HUD297:false};
const F=run([line('var HUD297='),line('const SEL297='),fn('hud297')].join('\n'),ctx,['hud297','get HUD(){return HUD297}','SEL297']);
F.hud297(true); ok('esconder liga a classe que some com o HUD',cls.has('hud297')&&F.HUD===true);
ok('aparece o olhinho para voltar (com o atalho no PC)',Object.values(els).some(e=>/Mostrar interface \(F2\)/.test(e.textContent)));
F.hud297(false); ok('mostrar de novo tira a classe e esconde o olhinho',!cls.has('hud297')&&F.HUD===false&&Object.values(els).every(e=>e.hidden));
F.hud297(false); ok('pedir o que já está não muda nada',!cls.has('hud297'));
ok('esconde barras, botões, minimapa, lista, chat e avisos',['.hud','.controls','#mm160','#trk291','#hb160','.chat','#toast'].every(s=>F.SEL297.includes(s)));
ok('não esconde o mapa, os menus nem as perguntas',!F.SEL297.some(s=>/mapwrap|sheet|ask134|cfg86|o74|jr71/.test(s)));
ok('F2 liga e desliga (fora de campos de texto)',html.includes("if(ev.key!=='F2'||ev.repeat||typing(ev)||lobby||!S||!me()) return;"));
ok('abrir menu, mapa, chat ou uma pergunta traz a interface de volta',html.includes("if(lobby||!S||sheetOpen||!$('mapwrap').hidden||chatOpen||placing||document.getElementById('cfg86')||document.getElementById('ask134')"));
ok('botão nas configurações (aba Imagem)',html.includes('data-hud297="1">Esconder agora'));
fim('esconder 297');
