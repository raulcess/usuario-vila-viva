// Parte 766: troféu da ameaça vencida na praça. Uso: node test/trofeu-766.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`)), V='window.__vila.u766';
  ok('toda ameaça tem troféu',J(`GA738.every(g=>${V}.PC766[g.k])`),J('GA738.map(g=>g.k)'));
  const fight=(k,res)=>J(`(()=>{ S.ga738={id:9,k:'${k}',ph:'luta',d:S.day,tr:0,pr:{bar:0,com:0,rem:0,arm:0},co:{},fr:[],w:0,s:0,bl:0,res:'',win:0,lose:0,nx:0,bf:0}; try{ end738('${res}'); }catch(e){ return 'erro '+e.message; } return true; })()`);
  ok('luta 1 termina',fight('mare','venceu')===true);
  ok('vitória põe o troféu perto da fogueira',J(`(()=>{ const x=S.tr766.L[0]; const r=S.dec136[x.i]; const d=Math.max(Math.abs(x.i%W-S.center.x),Math.abs(((x.i/W)|0)-S.center.y)); return x.k==='mare'&&x.n===1&&r.s.some(p=>p[0]==='ancora'&&p[2]===-766)&&d>=4&&d<=13; })()`),J('S.tr766'));
  ok('derrota não dá troféu',fight('serra','perdeu')===true&&J(`S.tr766.L.length===1`));
  fight('mare','venceu'); fight('mare','venceu');
  ok('terceira vitória vira estátua de ouro',J(`(()=>{ const x=S.tr766.L[0]; return x.n===3&&S.dec136[x.i].s.filter(p=>p[2]===-766).length===1&&S.dec136[x.i].s.some(p=>p[0]==='estatua_ouro'); })()`));
  fight('iara','venceu');
  ok('outra ameaça ganha outro lugar',J(`S.tr766.L.length===2&&S.tr766.L[0].i!==S.tr766.L[1].i&&S.dec136[S.tr766.L[1].i].s.some(p=>p[0]==='fonte_peq')`));
  ok('quadro da ameaça lista os troféus',J(`(()=>{ const h=${V}.list766(); return /Troféus na praça/.test(h)&&/Maré Negra/.test(h)&&/3 vitórias/.test(h); })()`));
  ok('peça tirada volta no dia seguinte',J(`(()=>{ const x=S.tr766.L[1]; delete S.dec136[x.i]; ${V}.fix766(); return S.dec136[x.i]&&S.dec136[x.i].s.some(p=>p[2]===-766); })()`));
  ok('convidado não põe troféu',J(`(()=>{ const r0=role; role='guest'; const v=${V}.win766('gelo','O Inverno'); role=r0; return v===null; })()`));
  ok('salva e carrega',J(`(()=>{ const d=JSON.parse(JSON.stringify(snapshot())); const c=${V}.clean766({L:d.tr766.L.concat([{k:'mare',i:1},{k:'<x>',i:2}])}); return c.L.length===2&&c.L[0].n===3; })()`));
  step(2); ok('jogo segue rodando',J('!!S&&S.ents.length>0'));
});
