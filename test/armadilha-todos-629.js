// Parte 629: armadilha à vista para todos. Uso: node test/armadilha-todos-629.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`typeof P629!=='undefined'&&!!window.__vila.u629`));
  const U='window.__vila.u629';
  ok('empacota armada e fechada', JSON.stringify(E(`${U}.pack629([{x:3,y:4,armed:true,until:10000},{x:5,y:6,armed:false,until:2000}],1000)`))==='[[3,4,1,9],[5,6,0,1.9]]', E(`${U}.pack629([{x:3,y:4,armed:true,until:10000},{x:5,y:6,armed:false,until:2000}],1000)`));
  ok('limpa o que chega', E(`(()=>{ const L=${U}.clean629([[1,2,1,5],['x'],[1e9,1,0,3],[4,4,0,999],[5,5,1,1],[6,6,1,1]]); return L.length===3&&L[1][3]===120; })()`), E(`${U}.clean629([[1,2,1,5],['x'],[1e9,1,0,3],[4,4,0,999],[5,5,1,1],[6,6,1,1]])`));
  ok('lixo vira nada', E(`${U}.clean629('oi').length===0&&${U}.clean629(null).length===0`));
  E(`window.__vila.u625.list.length=0; window.__vila.u625.add625(__p,__p.x+1,__p.y,null); const pr={c:__p.id}; pres410(pr,__p); window.__pr=pr;`);
  ok('minha armadilha vai junto com a presença', E(`Array.isArray(__pr.tr629)&&__pr.tr629.length===1&&__pr.tr629[0][2]===1`), E(`__pr`));
  E(`window.__q=S.ents.find(e=>e!==__p&&!PROF[e.prof].child); window.__N0=NET; NET={room:{peers:()=>[{presence:{c:__q.id,tr629:[[__p.x+2,__p.y,1,20]]}}],presence(){}}}; window.__vila.u629.read629(); NET=__N0;`);
  ok('armadilha do outro jogador é lida', E(`${U}.RT629.has(__q.id)`));
  E(`window.__d=0; const R0=R; R=function(c,x,y,w,h,col){ if(col==='#76767e') __d++; return R0.apply(this,arguments); }; drawGraves(ctx);`);
  ok('e desenhada', E(`__d`)===1, E(`__d`));
  E(`window.__vila.u629.RT629.get(__q.id).at-=4000; NET={room:{peers:()=>[{presence:{c:__q.id}}],presence(){}}}; window.__vila.u629.read629(); NET=__N0;`); step(.5);
  ok('some quando o outro não manda mais', E(`!${U}.RT629.has(__q.id)`));
});
