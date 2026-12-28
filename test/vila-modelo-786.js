// Parte 786: o save é lido uma vez por leitura e a vila modelo desenha o mapa uma vez. Uso: node test/vila-modelo-786.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  // os bichinhos soltos (animals) são sorteados de novo a cada leitura, com ou sem esta parte: ficam fora da comparação
  const strip=`(s=>{ const d=JSON.parse(s); delete d.at; delete d.rev; delete d.savedAt; delete d.animals; return JSON.stringify(d); })`;
  step(3);
  // leitura de uma vila comum
  ok('a vila comum abre lendo o save uma vez só',J(`(()=>{ const raw=JSON.stringify(snapshot()); R786.parse=0; R786.hit=0; const ok=loadFrom(raw); return ok&&R786.parse===1&&R786.hit>20; })()`)===true);
  ok('a vila aberta fica igual à de antes da Parte 786',J(`(()=>{ const raw=JSON.stringify(snapshot()); K786.on=false; loadFrom(raw); const a=${strip}(JSON.stringify(snapshot())); K786.on=true; loadFrom(raw); const b=${strip}(JSON.stringify(snapshot())); return a===b||[a.length,b.length]; })()`)===true);
  ok('fora de uma leitura o save é lido normalmente',J(`(()=>{ const raw=JSON.stringify(snapshot()); R786.parse=0; const d1=checkSave(raw), d2=checkSave(raw); return R786.parse===2&&d1!==d2; })()`)===true);
  ok('save que não vale continua recusado',J(`loadFrom('{"v":4}')===false&&loadFrom('nada')===false&&CS786===null`)===true);
  // vila modelo
  E(`mySala101=()=>'praca'; 0`);
  const b=J(`(()=>{ R786.skip=0; const n0=nd394n; const ok=window.__vila.u729.build729(); return {ok,draws:nd394n-n0,skip:R786.skip,praca:S.praca,pop:pop(),blds:blds().length,cs:CS786===null,d:D786}; })()`);
  ok('a vila modelo monta',b.ok===true&&b.praca===3,b);
  ok('a vila modelo tem os moradores e prédios de sempre',b.pop>=90&&b.blds>=300,b);
  ok('montar a vila modelo desenha o mapa uma vez só',b.draws===1&&b.skip>=2,b);
  ok('depois da montagem não sobra leitura aberta',b.cs&&b.d===0,b);
  { const v=J(`(()=>{ const raw=JSON.stringify(snapshot()); K786.on=false; loadFrom(raw); const a=${strip}(JSON.stringify(snapshot())); K786.on=true; loadFrom(raw); const b=${strip}(JSON.stringify(snapshot())); if(a===b) return true; let i=0; while(a[i]===b[i]) i++; return [a.slice(Math.max(0,i-120),i+60),b.slice(Math.max(0,i-120),i+60)]; })()`); ok('a vila modelo aberta fica igual à de antes da Parte 786',v===true,v); }
  // vila modelo aberta por quem chega (convidado recebe a vila inteira)
  ok('a vila modelo abre de novo lendo o save uma vez',J(`(()=>{ const raw=JSON.stringify(snapshot()); R786.parse=0; const ok=loadFrom(raw); return ok&&R786.parse===1&&S.praca===3; })()`)===true);
  ok('fora da montagem o mapa é desenhado normalmente',J(`(()=>{ const n0=nd394n; drawAll(); return nd394n-n0; })()`)===1);
  // se a montagem der errado, volta a vila de antes e desenha o mapa
  const f=J(`(()=>{ S.mv729=0; const l=loadFrom, w=console.warn; loadFrom=function(){ return false; }; console.warn=()=>{}; const n0=nd394n, nm=S.name; let ok; try{ ok=window.__vila.u729.build729(); } finally{ loadFrom=l; console.warn=w; } const r={ok,draws:nd394n-n0,same:S.name===nm,d:D786}; window.__vila.u729.K729.fail=0; return r; })()`);
  ok('se a montagem falhar, a vila volta e o mapa é desenhado',f.ok===false&&f.draws>=1&&f.same&&f.d===0,f);
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda depois disso sem erro',!err,err);
});
