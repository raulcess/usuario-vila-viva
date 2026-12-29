// Parte 856: pedra-trovão nas serras depois da tempestade. Uso: node test/trovao-856.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`)), U='window.__vila.u856';
  ok('o material e as peças existem',J(`!!LABEL.pedra_trovao&&RES.includes('pedra_trovao')&&${U}.K856.ids.every(k=>ITEMS[k]&&Object.keys(ITEMS[k].cost).every(c=>LABEL[c]))&&META.includes('trov856')`));
  const prep=`(()=>{ let n=0; for(let i=0;i<N&&n<4;i++){ if(S.ground[i]===G.MOUNT&&!S.obj[i]){ S.obj[i]=O.ROCK; S.amt[i]=NODE_AMT[O.ROCK]; n++; } } S.trov856=[]; return n; })()`;
  ok('há rochas na serra para o teste',J(prep)>0);
  ok('depois da tempestade nascem cristais-trovão na serra',J(`(()=>{ S.weather='tempestade'; try{ newDay(); }catch(e){} return (S.trov856||[]).length>=1&&S.trov856.every(i=>S.obj[i]===O.CRYSTAL&&${U}.serra856(i)); })()`));
  ok('sem tempestade não nasce',J(`(()=>{ S.trov856=[]; S.weather='sol'; try{ newDay(); }catch(e){} return (S.trov856||[]).length===0||S.weather==='tempestade'; })()`));
  ok('minerar o cristal-trovão dá pedra-trovão',J(`(()=>{ ${prep}; const n=${U}.place856(1), i=S.trov856[S.trov856.length-1]; const R=Math.random; Math.random=()=>.01; let r; try{ r=harvest(i%W,(i/W)|0,1,1); } finally{ Math.random=R; } return n===1&&!!r&&r.extra&&r.extra.pedra_trovao===1; })()`));
  ok('o martelo treme o chão e é martelo',J(`ITEMS.martelo_trovao.b.cat458==='martelo'&&ITEMS.martelo_trovao.b.fx464==='martelo_trovao'&&ITEMS.martelo_trovao.b.dmg<=6`));
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
