// Parte 771: Festa dos Luminos na superfície. Uso: node test/festa-luminos-771.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u771', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  E(`S.lm760=null; S.lf771=null; S.day=SEASON_DAYS*5+1+${'2'}; 0`);
  ok('sem Lumino amigo não tem festa',J(`${V}.start771(false)===null`));
  E(`S.lm760={s:[3,0,3,0,0],d:[-9,-9,-9,-9,-9]}; 0`);
  ok('no dia errado da estação não tem festa',J(`(()=>{ const d=S.day; S.day=SEASON_DAYS*5+1; const r=${V}.start771(false); S.day=d; return r===null; })()`));
  const s=J(`(()=>{ const c=S.stock.cristal|0, e=S.stock.ervas|0; const Q=${V}.start771(false); return {ok:!!Q,f:Q&&Q.f,dc:(S.stock.cristal|0)-c,de:(S.stock.ervas|0)-e,party:partyOn(),i:Q&&Q.i}; })()`);
  ok('festa começa com os amigos e presentes no armazém',s.ok&&s.f.join()==='0,2'&&s.dc===2&&s.de===8&&s.party,s);
  ok('deixa um cristal que brilha perto da fogueira',s.i>=0&&J(`S.dec136[${s.i}].s.some(p=>p[0]==='cristal_luz'&&p[2]===-771)`));
  ok('o diário conta a festa',J(`S.log.slice(0,4).some(l=>/Festa dos Luminos/.test(typeof l==='string'?l:(l.txt||l.t||'')))`));
  ok('só uma vez por estação',J(`${V}.start771(false)===null`));
  ok('desenho de noite não quebra',J(`(()=>{ const d0=darkness; darkness=()=>.9; try{ ${V}.draw771(ctx,3.2); }catch(e){ darkness=d0; return e.message; } darkness=d0; return ${V}.on771(); })()`)===true);
  ok('na estação seguinte tem de novo, sem outro cristal',J(`(()=>{ S.day+=SEASON_DAYS; const n=Object.values(S.dec136).filter(r=>(r.s||[]).some(p=>p[2]===-771)).length; const Q=${V}.start771(false); return !!Q&&Q.n===2&&Object.values(S.dec136).filter(r=>(r.s||[]).some(p=>p[2]===-771)).length===n; })()`));
  ok('convidado não começa',J(`(()=>{ const r0=role; role='guest'; const v=${V}.start771(true); role=r0; return v===null; })()`));
  ok('salva e carrega',J(`(()=>{ const d=JSON.parse(JSON.stringify(snapshot())); const c=${V}.clean771(d.lf771); return c.n===2&&c.f.join()==='0,2'; })()`));
  step(2); ok('jogo segue rodando',J('!!S&&S.ents.length>0'));
});
