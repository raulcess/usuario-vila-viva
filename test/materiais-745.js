// Parte 745: materiais e itens do Mundo de Baixo. Uso: node test/materiais-745.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u743', NOVO=`['luzita','pedra_sombra','fibra_cogu','esporo_luz','seda_funda','quitina','osso_antigo','engrenagem','coracao_fundo','barra_luzita','tecido_fundo','caldo_lume']`;
  ok('materiais com nome, peso, valor e ícone',E(`${NOVO}.every(k=>LABEL[k]&&WEIGHT[k]>0&&VALUE[k]>0&&RES.includes(k)&&ICONS[k])`));
  ok('todo custo e toda receita usam o que existe',E(`Object.values(ITEMS).every(i=>!i.cost||Object.keys(i.cost).every(k=>LABEL[k]))&&RECIPES.every(r=>[...Object.keys(r.in),...Object.keys(r.out)].every(k=>LABEL[k]))`));
  ok('nenhuma arma feita em oficina passa do dano de antes',E(`(()=>{ const N=['espada_luzita','martelo_sombra','lanca_quitina','adaga_esporo'], v=Math.max(...Object.keys(ITEMS).filter(k=>ITEMS[k].slot==='arma'&&ITEMS[k].cost&&!N.includes(k)).map(k=>ITEMS[k].b.dmg|0)); return N.every(k=>ITEMS[k].b.dmg<=v); })()`));
  ok('armas com efeito e conjuntos',E(`ITEMS.martelo_sombra.b.cat458==='martelo'&&ITEMS.espada_luzita.b.fx464==='espada_luzita'&&window.__vila.u468.sets468(['manto_lume','capuz_lume','sandalia_lume']).includes('lume')`));
  E(`S.day=31; S.t=30.4; { const p=me(); p.bag={}; p.items=['machado_aco','picareta_aco']; p.equip={machado:'machado_aco',picareta:'picareta_aco'}; } ${U}.down743(me()); window.__go=k=>{ const D=DG; let r=null; D.obj.forEach((o,i)=>{ if(r||o.k!==k.split(':')[0]||(k.includes(':')&&o.m!==k.split(':')[1])) return; for(const [a,b] of DIRS){ const n=i+a+b*D.w; if(D.t[n]&&!D.obj.has(n)){ D.mon=[]; D.px=D.fx=n%D.w; D.py=D.fy=(n/D.w)|0; D.face=[-a,-b]; r=i; return; } } }); return r; };`);
  for(const [k,m] of [['veio745:luzita','luzita'],['veio745:pedra_sombra','pedra_sombra'],['gcog743','fibra_cogu']]) ok('coleta '+m,E(`(()=>{ me().bag={}; const i=__go('${k}'); if(i==null) return false; let n=0; while(DG.obj.has(i)&&n++<12) dgAction(me()); return !DG.obj.has(i)&&me().bag.${m}>=2; })()`),E(`JSON.stringify([me().bag,(dgTarget(me())||{}).label])`));
  ok('cristal se quebra',E(`(()=>{ me().bag={}; const i=__go('cris743'); let n=0; while(DG.obj.has(i)&&n++<12) dgAction(me()); return !!(me().bag.cristal||me().bag.luzita); })()`));
  ok('sem picareta boa não sai pedra-sombra',E(`(()=>{ me().equip.picareta='picareta_cobre'; me().items.push('picareta_cobre'); const i=__go('veio745:pedra_sombra'); for(let n=0;n<8;n++) dgAction(me()); return DG.obj.has(i); })()`));
  ok('o que foi pego não volta no mesmo dia',E(`(()=>{ me().equip.picareta='picareta_aco'; const i=__go('veio745:luzita'); let n=0; while(DG.obj.has(i)&&n++<12) dgAction(me()); dgExit(''); ${U}.down743(me()); const r=!DG.obj.has(i); dgExit(''); return r; })()`));
  ok('lanterna viva ilumina mais',E(`(()=>{ const p=me(); p.equip.luz='lampiao_mineiro'; const a=dgLightR(p); p.equip.luz='lanterna_viva'; return dgLightR(p)>a; })()`));
  ok('enfeites novos desenham',E(`['lume_lampada','cogu_gigante','automato_quebrado'].every(k=>cat136()[k]&&spr730(k,0))`));
  ok('a Fábrica funde luzita',E(`!!window.__vila.u739.batch739('luzita',['forno'])`));
});
