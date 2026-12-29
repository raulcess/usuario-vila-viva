// Parte 662: a vila filha. Uso: node test/vila-filha-662.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u662';
  ok('parte carregada', E(`!!${U}`));
  ok('produção cresce com gente e oficina', E(`${U}.make662('serra',2,0).pedra===6&&${U}.make662('serra',2,2).pedra===12&&${U}.make662('mar',0,0).peixe===undefined`));
  ok('carroça a cada 2 dias', E(`!${U}.cartDay662(5,4)&&${U}.cartDay662(6,4)`));
  ok('depósito aumenta o teto', E(`${U}.cap662(0)===60&&${U}.cap662(2)===180`));
  ok('fechada antes do Vilarejo', E(`(S.era=1, /Vilarejo/.test(${U}.can662()||''))`));
  // vila grande
  E(`S.era=3; while(S.ents.length<18){ const c=S.center; const e=spawnVillager('lenhador',c.x+1,c.y+1,25+S.ents.length%10); }
     // um casal com filho
     window.__a=S.ents.find(e=>e.id!==S.ctrl&&!PROF[e.prof].child&&(e.age|0)>=18&&(e.age|0)<60&&!e.partner);
     window.__b=S.ents.find(e=>e!==__a&&e.id!==S.ctrl&&!PROF[e.prof].child&&(e.age|0)>=18&&(e.age|0)<60&&!e.partner);
     __a.partner=__b.id; __b.partner=__a.id; window.__k=spawnVillager('crianca',S.center.x,S.center.y,5); __k.par=[__a.id,__b.id];
     S.stock.madeira=100; S.stock.pedra=100; S.stock.tabuas=50;`);
  ok('pode fundar', E(`${U}.can662()===null`), E(`${U}.can662()`));
  ok('família fica junta', E(`(()=>{ const h=${U}.house662(__a); return h.includes(__b)&&h.includes(__k); })()`));
  ok('quem você vive nunca vai', E(`!${U}.free662(me())`));
  ok('escolhe de 2 a 6 pessoas sem o jogador', E(`(()=>{ const L=${U}.movers662(); return L.length>=2&&L.length<=6&&!L.includes(me()); })()`), E(`${U}.movers662().map(e=>e.name)`));
  E(`window.__k0=(()=>{ for(const k of ['mata','serra','mar']) if(${U}.spot662(k)) return k; return null; })();`);
  ok('acha um lugar para algum tipo', E(`!!__k0`));
  E(`window.__n0=S.ents.length;`);
  ok('funda e gasta o material', E(`${U}.found662(__k0,me())===null&&!!S.vf662&&S.stock.madeira>=60&&S.stock.pedra>=80&&S.stock.tabuas===40 /* Parte 839: o que foi limpo no lugar vai para o armazém */`), E(`[${U}.found662(__k0,me()),S.stock.madeira]`));
  ok('as famílias saíram da vila', E(`S.vf662.ppl.length>=2&&S.ents.length===__n0-S.vf662.ppl.length&&S.vf662.ppl.every(o=>!S.ents.some(e=>e.id===o.id))`));
  ok('você continua na vila', E(`!!me()&&S.ents.includes(me())`));
  ok('não funda duas', E(`/já tem/.test(${U}.found662('mar',me())||'')`));
  ok('cabanas bloqueiam o caminho', E(`(()=>{ const [x,y]=${U}.huts662(S.vf662)[0]; return !walk(x,y); })()`));
  E(`S.vf662.cd=S.day|0; window.__p0=S.stock.pedra|0, window.__m0=S.stock.madeira|0, window.__f0=S.stock.peixe|0; ${U}.day662();`);
  ok('produz e guarda esperando a carroça', E(`Object.values(S.vf662.st).some(v=>v>0)`), E(`S.vf662.st`));
  E(`S.day=(S.day|0)+2; ${U}.day662();`);
  ok('a carroça trouxe para o armazém', E(`Object.keys(S.vf662.st).length===0&&((S.stock.pedra|0)>__p0||(S.stock.madeira|0)>__m0||(S.stock.peixe|0)>__f0)`), E(`[S.stock.pedra,S.stock.madeira,S.stock.peixe,S.vf662.tot]`));
  ok('painel mostra quem mora lá', E(`/Moram lá/.test(${U}.html662(me()))`));
  ok('governo mostra a vila filha', E(`/Vila filha/.test(governoHTML(me(),true))`));
  ok('salvar e limpar', E(`(()=>{ const d=snapshot(); const a=${U}.clean662(JSON.parse(JSON.stringify(d.vf662))); return a&&a.ppl.length===S.vf662.ppl.length&&a.n===S.vf662.n; })()`));
  ok('lixo no save não passa', E(`${U}.clean662({k:'xx'})===null&&${U}.clean662({k:'mar',ppl:[{id:'a'}],st:{'<b>':5}}).ppl.length===0`));
  E(`${U}.draw662(document.createElement('canvas').getContext('2d'));`);
  step(2);
});
