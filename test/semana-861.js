// Parte 861: peça rara da semana no mercado. Uso: node test/semana-861.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`)), U='window.__vila.u861';
  ok('as quatro peças do mercador existem e são raras',J(`${U}.K861.ids.every(k=>ITEMS[k]&&ITEMS[k].rare&&ITEMS[k].slot)`));
  ok('a peça é a mesma a semana toda e muda de semana',J(`(()=>{ S.day=14; const a=${U}.pick861(${U}.week861()); S.day=20; const b=${U}.pick861(${U}.week861()); let diff=false; for(let w=0;w<12;w++) if(${U}.pick861(w)!==a) diff=true; return !!a&&a===b&&diff; })()`));
  ok('nunca vende peça da Lua',J(`Array.from({length:40},(_,w)=>${U}.pick861(w)).every(k=>!ITEMS[k].ls188)`));
  ok('aparece nas raridades',J(`rar138HTML(me()).includes('Peça rara da semana')`));
  ok('sem moedas não compra',J(`(()=>{ const p=me(); p.bag.moedas=10; return ${U}.buy861(p)===false; })()`));
  ok('com moedas compra uma vez',J(`(()=>{ const p=me(); const k=${U}.pick861(${U}.week861()); p.items=p.items.filter(x=>x!==k); p.bag.moedas=5000; const a=${U}.buy861(p), m=p.bag.moedas, b=${U}.buy861(p); return a&&!b&&p.items.includes(k)&&m===5000-${U}.price861(); })()`));
  ok('o botão do mercado compra',J(`(()=>{ const p=me(); const k=${U}.pick861(${U}.week861()); p.items=p.items.filter(x=>x!==k); p.bag.moedas=5000; bldAction('rs861',p); return p.items.includes(k); })()`));
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
