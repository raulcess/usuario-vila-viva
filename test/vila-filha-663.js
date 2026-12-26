// Parte 663: você cuida da vila filha. Uso: node test/vila-filha-663.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u663', V='window.__vila.u662';
  ok('parte carregada', E(`!!${U}`));
  ok('cabanas dão lugar', E(`${U}.room663(0)===6&&${U}.room663(2)===10&&${U}.room663(9)===16`));
  ok('obra pede material e tem teto', E(`${U}.canOb663('dep',{dep:0},{pedra:30,tabuas:10})===null&&!!${U}.canOb663('dep',{dep:3},{pedra:99,tabuas:99})&&!!${U}.canOb663('dep',{},{pedra:1})`));
  E(`S.era=3; while(S.ents.length<20){ const c=S.center; spawnVillager('lenhador',c.x+1,c.y+1,25+S.ents.length%10); } S.stock.madeira=300; S.stock.pedra=300; S.stock.tabuas=300; S.stock.ferramentas=10;
     window.__k0=(()=>{ for(const k of ['mata','serra','mar']) if(${V}.spot662(k)) return k; return null; })(); ${V}.found662(__k0,me());`);
  ok('vila filha fundada', E(`!!S.vf662&&S.vf662.ppl.length>=2`));
  E(`window.__n0=S.vf662.ppl.length; window.__e0=S.ents.length;`);
  E(`window.__c=${U}.candidates663().find(hh=>hh.length<=6-__n0+0||true);`);
  ok('há famílias para mandar', E(`${U}.candidates663().length>0`));
  E(`S.vf662.ob.cab=3; window.__fam=${U}.candidates663().find(hh=>hh.length+S.vf662.ppl.length<=${U}.room663(3));`);
  ok('manda uma família', E(`${U}.send663(__fam[0].id,me())===null&&S.vf662.ppl.length===__n0+__fam.length&&S.ents.length===__e0-__fam.length`), E(`[${U}.send663(__fam[0].id,me()),S.vf662.ppl.length]`));
  ok('não manda quem você vive', E(`!!${U}.send663(me().id,me())`));
  E(`window.__id=__fam[0].id; window.__e1=S.ents.length;`);
  ok('traz a família de volta', E(`${U}.back663(__id,me())===null&&S.ents.some(e=>e.id===__id)&&S.ents.length===__e1+__fam.length&&!S.vf662.ppl.some(o=>o.id===__id)`), E(`[S.ents.length,__e1,__fam.length]`));
  ok('quem voltou anda pela vila', E(`(()=>{ const e=S.ents.find(o=>o.id===__id); return walk(e.x,e.y)&&e.state==='idle'&&Array.isArray(e.path); })()`));
  E(`S.vf662.ob.cab=0; window.__p0=S.stock.pedra;`);
  ok('constrói depósito e gasta pedra', E(`${U}.build663('dep',me())===null&&S.vf662.ob.dep===1&&S.stock.pedra===__p0-30`));
  ok('constrói oficina e o povoado rende mais', E(`(()=>{ const a=${V}.make662(S.vf662.k,2,0); ${U}.build663('ofi',me()); const b=${V}.make662(S.vf662.k,2,S.vf662.ob.ofi); return S.vf662.ob.ofi===1&&Object.values(b)[0]>Object.values(a)[0]; })()`));
  E(`window.__h0=${V}.huts662(S.vf662).length; window.__r=${U}.build663('cab',me());`);
  ok('cabana nova aparece ou devolve o material', E(`(__r===null&&${V}.huts662(S.vf662).length===__h0+1)||(/espaço/.test(__r||'')&&S.vf662.ob.cab===0)`), E(`[__r,__h0]`));
  ok('painel tem obras e famílias', E(`(()=>{ const h=bldPanel({id:-662,type:'vf662',x:S.vf662.x,y:S.vf662.y,w:1,h:1,done:true,owner:'vila'},me()); return /Obras em/.test(h)&&/Quem mora lá/.test(h)&&/Mandar uma família/.test(h); })()`));
  ok('governo leva ao painel', E(`/vf663open/.test(governoHTML(me(),true))`));
  ok('lugares para ir mostram a vila filha', E(`(()=>{ S.explored[idx(S.vf662.x,S.vf662.y)]=1; return places218(me()).some(l=>l.n===S.vf662.n); })()`));
  ok('terreno não mexe nas cabanas', E(`(()=>{ const [x,y]=${V}.huts662(S.vf662)[0]; return prot559(x,y); })()`));
  step(2);
});
