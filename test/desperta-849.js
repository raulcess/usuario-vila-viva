// Parte 849: peças despertas do Abismo. Uso: node test/desperta-849.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`)), U='window.__vila.u849';
  ok('são as sete peças dos chefes novos',J(`${U}.ids849().length===7`));
  ok('cada peça ganha dois bônus',J(`${U}.ids849().every(k=>Object.keys(${U}.up849(ITEMS[k])).length===2)`));
  ok('sem material não desperta',J(`(()=>{ const p=me(), k=${U}.ids849()[0]; giveItem(p,k); p.bag={}; return ${U}.wake849(p,k)===false&&!(p.dsp849&&p.dsp849[k]); })()`));
  ok('com material desperta e gasta',J(`(()=>{ const p=me(), k=${U}.ids849()[0]; p.bag={estilhaco_abismo:7,brasa_eterna:2,moedas:40}; const r=${U}.wake849(p,k); return r&&p.dsp849[k]===1&&p.bag.estilhaco_abismo===1&&p.bag.moedas===10; })()`));
  ok('não desperta duas vezes',J(`(()=>{ const p=me(), k=${U}.ids849()[0]; p.bag={estilhaco_abismo:9,brasa_eterna:9,moedas:90}; return ${U}.wake849(p,k)===false; })()`));
  ok('equipada desperta dá mais bônus',J(`(()=>{ const p=me(), k=${U}.ids849()[0], it=ITEMS[k], s=Object.keys(${U}.up849(it))[0]; p.equip[it.slot]=k; const a=bonus(p,s); delete p.dsp849[k]; const b=bonus(p,s); p.dsp849[k]=1; return a>b; })()`));
  ok('a peça desperta vai no save do personagem',J(`PFIELDS.includes('dsp849')&&OWN.includes('dsp849')&&!!entRec(me()).dsp849`));
  ok('aparece na forja',J(`(()=>{ const h=enchHTML(me())||''; return h.includes('Despertar peça do Abismo'); })()`));
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
