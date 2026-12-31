// Parte 883: chefes da noite e Grandes Ameaças da mitologia própria. Uso: node test/mito-883.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('nomes novos dos cinco chefes',J(`BOSS.mapinguari.n==='Gigante de Geada'&&BOSS.iara.n==='Coro Partido'&&BOSS.cuca.n==='Forno Frio'&&BOSS.corpo_seco.n==='Sopra-velas'&&BOSS.boiuna.n==='Arraia da Chuva'&&MON.iara.n==='Coro Partido'`));
  ok('materiais e peças com nome novo',J(`LABEL.pelo_mapinguari==='Gelo do Gigante'&&LABEL.escama_iara==='Lasca do Coro'&&LABEL.erva_cuca==='Brasa fria'&&LABEL.escama_boiuna==='Couro de arraia'&&LABEL.osso_seco==='Pavio apagado'&&ITEMS.pente_iara.n==='Diapasão do Coro'&&ITEMS.luvas_boiuna.n==='Luvas de couro de arraia'`));
  ok('lendas do Bestiário sem folclore',J(`(()=>{ const C=window.__vila.u488.CH488; const t=JSON.stringify(C); return !/Iara|Cuca|Corpo-seco|Boiúna|cobra-grande|Mapinguari|seringueiros|Mãe-d/.test(t)&&C.iara.t==='Estátua que canta'; })()`));
  ok('ameaças com nome novo',J(`(()=>{ const t=document.documentElement.innerHTML; return !t.includes("n:'A Canção da Iara'")&&!t.includes("n:'A Noite do Corpo-seco'")&&!t.includes("n:'A Lua do Lobisomem'")&&!t.includes("n:'A Fúria da Mata'")&&t.includes("n:'O Coro Desafinado'"); })()`));
  ok('textos antigos gravados são trocados',J(`window.__vila.u880.txt880('A vila venceu A Canção da Iara e achou Escama da Boiúna.')==='A vila venceu O Coro Desafinado e achou Couro de arraia.'`));
  ok('desenha os cinco chefes sem erro',J(`(()=>{ const c=document.createElement('canvas').getContext('2d'); try{ ['mapinguari','iara','cuca','corpo_seco','boiuna'].forEach((k,i)=>window.__vila.u488.draw488(c,{kind:k,id:i,angry:1,boss:true},10,10,false,1)); return true; }catch(e){ return String(e); } })()`)===true);
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
