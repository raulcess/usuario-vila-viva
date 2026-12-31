// Parte 891: revisão final da mitologia própria. Uso: node test/mito-891.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  const OLD='/Tainá|Caetano|Naiá|Matinta|Saci\\b|Curupira|Boitatá|Boto\\b|Lumiar|Filhos da Maré|Dormente|Boiúna|\\bIara\\b|Mãe-do-Ouro|Mãe-d.Água|Fulozinha|Mapinguari|\\bCuca\\b|Corpo-seco|Lobisomem|Iraci|Olavo|Pisadeira|Alamoa|Comadre|Sopro da Mãe|Olho de Fogo|Sete Elos|Cauda e boca/';
  const BAD=J(`(()=>{ const R=${OLD}, out=[]; const chk=(w,t)=>{ if(typeof t==='string'){ const m=t.match(R); if(m) out.push(w+': '+m[0]); } };
    const H=S.hs403||(S.hs403=hsClean403({})); Object.assign(H.f,{e2:'mao',cae15:1,cf_dia:1,fin:null});
    for(const id in SC404){ try{ chk('cena '+id+' título',SC404[id].t); scLines404(id,'Ana').forEach(l=>chk('cena '+id,l[1])); }catch(e){} }
    for(const k in PG403) chk('página '+k,PG403[k]);
    CH403.forEach(c=>{ chk('cap '+c.id,c.t); chk('cap '+c.id,c.x); (c.g||[]).forEach(g=>{ chk('meta '+c.id,g.t); chk('meta '+c.id,g.h); }); });
    for(const k in CORD404) chk('cordel '+k,CORD404[k]); for(const k in HD404) chk('manchete '+k,HD404[k]);
    for(const k in SPK404){ try{ const v=SPK404[k](); chk('quem fala '+k,v&&v.name); }catch(e){} }
    for(const k in ITEMS) chk('item '+k,ITEMS[k]&&ITEMS[k].n); for(const k in LABEL) chk('nome '+k,LABEL[k]);
    for(const k in BOSS) chk('chefe '+k,BOSS[k]&&BOSS[k].n); for(const k in MON) chk('bicho '+k,MON[k]&&MON[k].n);
    try{ window.__vila.u657.L657.forEach(x=>chk('fala '+x[0],x[2])); }catch(e){}
    try{ window.__vila.u418.CT418.forEach(c=>{ chk('conto '+c.id,c.n); chk('conto '+c.id,c.boato); chk('conto '+c.id,c.fim); }); }catch(e){}
    try{ for(const f of ['A','B','C','D']){ H.f.fin=f; finLines420().forEach(l=>chk('final '+f,l[1])); } H.f.fin=null; visits420().forEach(l=>chk('vigília',l[1])); }catch(e){}
    try{ chk('crônica',hsHTML403()); }catch(e){}
    try{ const C4=window.__vila.u480.CH480; for(const k in C4){ const o=C4[k]; for(const f of ['t','w','i','f','o','l']) chk('lenda '+k,o[f]); } }catch(e){}
    return out; })()`);
  ok('nenhum nome do folclore nos textos que aparecem no jogo',BAD.length===0,BAD.slice(0,30));
  ok('lendas dos chefes sem folclore',J(`(()=>{ const R=${OLD}, out=[]; const C4=window.__vila.u480.CH480; for(const k in C4){ const o=C4[k]; for(const f of ['t','w','i','f','o','l']) if(typeof o[f]==='string'&&R.test(o[f])) out.push(k+'.'+f); } return out; })()`).length===0);
  ok('o Guia das novidades fala da história nova',J(`(()=>{ const h=window.__vila.u891.help(); return /A Estrela de Baixo/.test(h)&&/Ninguém Canta/.test(h); })()`));
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
