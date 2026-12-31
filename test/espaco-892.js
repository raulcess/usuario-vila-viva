// Parte 892: save com o aparelho quase cheio. Uso: node test/espaco-892.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  // limite falso de espaço: setItem falha se o total passar de LIM892
  E(`window.used892=()=>{ let n=0; for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); n+=k.length+(localStorage.getItem(k)||'').length; } return n; };
     window.LIM892=1e12; const si=Storage.prototype.setItem; Storage.prototype.setItem=function(k,v){ const cur=this.getItem(k); const n=used892()-(cur==null?0:k.length+cur.length)+k.length+String(v).length; if(n>LIM892){ const e=new Error('cheio'); e.name='QuotaExceededError'; throw e; } return si.call(this,k,v); }; 0`);
  E(`save(); 0`);
  ok('num dia novo com pouco espaço, o save principal acontece mesmo sem caber a reserva',J(`(()=>{ localStorage.removeItem(KEY+'-bak'); localStorage.removeItem(KEY+'-ant'); bakDay=-1; S.bag=S.bag||{}; const w0=S.day; LIM892=used892()+5000; const mark=Math.random().toString(36).slice(2); S.marcos=(S.marcos||[]).concat([mark]); const r=save(); const d=checkSave(localStorage.getItem(KEY)); LIM892=1e12; return r===true&&!!d&&localStorage.getItem(KEY).includes(mark)&&!localStorage.getItem(KEY+'-bak'); })()`));
  ok('para liberar espaço, apaga o save com defeito antes da cópia de outra vila',J(`(()=>{ const big='x'.repeat(30000); localStorage.setItem(KEY+'-resgate',big); localStorage.setItem(KEY+'-ant',big); bakDay=S.day; S.marcos=(S.marcos||[]).concat(['y'.repeat(20000)]); LIM892=used892()+5000; const r=save(); LIM892=1e12; S.marcos.pop(); return r===true&&!localStorage.getItem(KEY+'-resgate')&&localStorage.getItem(KEY+'-ant')===big; })()`));
  ok('o Espaço do save mostra o ponto de volta e a outra vila',J(`(()=>{ localStorage.setItem(KEY+'-ckpt','z'.repeat(4000)); const h=cfgHTML86(); localStorage.removeItem(KEY+'-ckpt'); localStorage.removeItem(KEY+'-ant'); return h.includes('ponto de volta')&&h.includes('outra vila'); })()`));
});
