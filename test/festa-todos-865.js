// Parte 865: a lembrança da festa cai para todos, convidado também. Uso: node test/festa-todos-865.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`)), U='window.__vila.u865';
  ok('convidado ganha quando vê a festa começar',J(`(()=>{ const r0=role; const p=me(); p.bag={}; p.fz865=[]; role='guest'; S.fest={k:'arraial',n:'Arraial',day:9,st:'on',grand:true,need:{},got:{}}; let n=0; try{ n=${U}.tick865(); } finally{ role=r0; } return n===2&&p.bag.fita_arraial===2; })()`));
  ok('não ganha duas vezes na mesma festa',J(`(()=>{ const p=me(); const n=${U}.tick865(); return n===0&&p.bag.fita_arraial===2; })()`));
  ok('festa modesta dá 1',J(`(()=>{ const p=me(); p.bag={}; S.fest={k:'colheita',n:'Colheita',day:13,st:'on',grand:false,need:{},got:{}}; return ${U}.tick865()===1&&p.bag.palha_colheita===1; })()`));
  ok('antes de começar não dá',J(`(()=>{ const p=me(); p.bag={}; S.fest={k:'flores',n:'Flores',day:17,st:'prep',need:{},got:{}}; return ${U}.tick865()===0&&!(p.bag.flor_festa>0); })()`));
  ok('quem hospeda ganha uma vez só',J(`(()=>{ const p=me(); p.bag={}; p.fz865=[]; S.season=0; S.day=Math.max(S.day,5); S.fest=null; festAnnounce(); if(!S.fest) return 'sem festa'; for(const k in S.fest.need) S.stock[k]=999; ['frutas','pao','peixe','carne','madeira'].forEach(k=>S.stock[k]=999); festResolve(); const a=p.bag.flor_festa|0; ${U}.tick865(); return a>=1&&(p.bag.flor_festa|0)===a; })()`)===true);
  ok('a marca vai no save do personagem e fica curta',J(`(()=>{ const p=me(); for(let i=0;i<20;i++) ${U}.mark865(p,'x:'+i); return PFIELDS.includes('fz865')&&OWN.includes('fz865')&&p.fz865.length<=8&&!!entRec(p).fz865; })()`));
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
