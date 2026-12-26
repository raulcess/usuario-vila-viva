// Revisor automático do texto da história (Parte 653): lê todas as cenas e páginas da Crônica e aponta problemas.
// Uso: node test/revisor-historia.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok)=>{
  // estado que costuma expor números soltos: nenhum toco perto da vila
  E(`try{ for(let i=0;i<S.obj.length;i++) if(S.obj[i]===O.STUMP) S.obj[i]=O.NONE; }catch(e){} S.hs403=null; hs403();`);
  const R=JSON.parse(E(`JSON.stringify((()=>{ const out={long:[],ph:[],zero:[],spk:[],ins:[],dup:[],pg:[],empty:[]}; const seenT={};
    const SPKOK=w=>w==='narr'||typeof w==='number'||!!SPK404[w];
    for(const id in SC404){ let L; try{ L=scLines404(id,'Ana'); }catch(e){ out.empty.push(id+' (erro: '+e.message+')'); continue; } if(!L.length){ out.empty.push(id); continue; }
      const t=SC404[id].t||''; if(t){ if(seenT[t]&&!/^Cordel do Bardo/.test(t)) out.dup.push(t+' ('+seenT[t]+', '+id+')'); seenT[t]=seenT[t]||id; }
      L.forEach(([w,x],i)=>{ const k=id+'#'+i; x=String(x);
        if(x.length>180) out.long.push(k+' ('+x.length+')');
        if(/\\{[a-z]+\\}|undefined|NaN|\\[object/.test(x)) out.ph.push(k+': '+x.slice(0,60));
        if(/\\b(São|Faltam|Restam|Sobram) 0\\b|\\b0 (tocos|pessoas|moradores|vezes|perto)/.test(x)) out.zero.push(k+': '+x.slice(0,60));
        if(!SPKOK(w)) out.spk.push(k+': '+w);
        if(/no painel|Vila ›|Construir ›|toque em|Toque em|aperte |clique /.test(x)) out.ins.push(k+': '+x.slice(0,70)); }); }
    for(const k in PG403){ const x=String(PG403[k]); if(/\\{[a-z]+\\}|undefined|NaN/.test(x)) out.pg.push(k); }
    return out; })())`));
  ok('nenhuma fala com mais de 180 letras', !R.long.length, R.long);
  ok('nenhum {vila}, undefined ou NaN nas falas', !R.ph.length, R.ph);
  ok('nenhum número zero solto (“São 0”)', !R.zero.length, R.zero);
  ok('toda fala tem quem fala', !R.spk.length, R.spk);
  ok('nenhuma instrução de botão dentro das cenas', !R.ins.length, R.ins);
  ok('nenhum título de cena repetido', !R.dup.length, R.dup);
  ok('nenhuma cena vazia', !R.empty.length, R.empty);
  ok('páginas da Crônica sem {vila}, undefined ou NaN', !R.pg.length, R.pg);
  E(`const H=hs403(); H.c=6; for(let j=0;j<6;j++) H.k[j]=3; ['p1','c1a','c1b','c2a'].forEach(id=>{ H.f['sc_'+id]=3; });`);
  ok('a Crônica não repete as listas', E(`(()=>{ const h=hsHTML403(); return (h.match(/Cordéis do Bardo/g)||[]).length===1&&!/Cenas para rever/.test(h)&&/Rever a história/.test(h); })()`), E(`(hsHTML403().match(/Cordéis do Bardo|Cenas para rever|Rever a história/g)||[])`));
  ok('fala longa vira pedaços curtos, sem perder letra', E(`(()=>{ const t='A'.repeat(100)+'. '+'B'.repeat(120)+'. Fim.'; const L=window.__vila.u653.split653(t); return L.length>=2&&L.every(x=>x.length<=180)&&L.join(' ').replace(/\\s+/g,'')===t.replace(/\\s+/g,''); })()`));
});
