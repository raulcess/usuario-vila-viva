// Parte 858: lasca rubra e peças da Lua temperadas. Uso: node test/lasca-858.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`)), U='window.__vila.u858';
  ok('o material existe',J(`!!LABEL.lasca_rubra&&RES.includes('lasca_rubra')`));
  ok('são as seis peças da Lua',J(`${U}.ids858().length===6`));
  ok('criatura rubra deixa às vezes, bicho comum nunca',J(`${U}.amt858({kind:'ls_javali'},.1)===1&&${U}.amt858({kind:'ls_javali'},.9)===0&&${U}.amt858({kind:'javali'},.01)===0`));
  ok('matar uma criatura rubra dá lasca',J(`(()=>{ const p=me(); p.bag={}; const a=mkAnimal('ls_javali',p.x+1,p.y); S.animals.push(a); const R=Math.random; Math.random=()=>.01; try{ monDie(a,p); } finally{ Math.random=R; } return (p.bag.lasca_rubra|0)>=1; })()`));
  ok('temperar gasta lascas e sobe o bônus',J(`(()=>{ const p=me(), k='lamina_rubra'; giveItem(p,k); p.equip.arma=k; const d0=bonus(p,'dmg'); p.bag={lasca_rubra:20,moedas:200}; const a=${U}.temper858(p,k), b=${U}.temper858(p,k); return a&&b&&${U}.lv858(p,k)===2&&bonus(p,'dmg')===d0+2&&p.bag.lasca_rubra===20-4-6; })()`));
  ok('não passa de 3',J(`(()=>{ const p=me(), k='lamina_rubra'; p.bag={lasca_rubra:99,moedas:999}; ${U}.temper858(p,k); return ${U}.temper858(p,k)===false&&${U}.lv858(p,k)===3; })()`));
  ok('vai no save do personagem',J(`PFIELDS.includes('lun858')&&!!entRec(me()).lun858`));
  ok('aparece na forja',J(`(enchHTML(me())||'').includes('Temperar peça da Lua')`));
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('o jogo anda sem erro',!err,err);
});
