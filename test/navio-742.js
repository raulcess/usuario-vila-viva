// Parte 742: navio de verdade. Uso: node test/navio-742.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  const U='window.__vila.u742';
  E(`S.t=10.3; S.day=11; window.__I=isles176()[0]; __I.d=1; me().bag={};`);
  ok('o mar sai igual da mesma semente, com começo tranquilo',E(`(()=>{ const a=${U}.sea742(55,2), b=${U}.sea742(55,2); return JSON.stringify(a)===JSON.stringify(b)&&a.o.length>15&&a.o.filter(o=>o.x<28).every(o=>o.k==='barrel'||o.k==='rock'); })()`));
  ok('todo posto do convés tem onde ficar em pé',E(`(()=>{ const D=${U}.deck742(); let r=true; D.obj.forEach((o,i)=>{ const x=i%D.w, y=(i/D.w)|0; if(!DIRS.some(([a,b])=>D.t[(y+b)*D.w+x+a]&&!D.obj.has((y+b)*D.w+x+a))) r=false; }); return r&&D.obj.size===7; })()`));
  ok('embarca',E(`${U}.begin742(me(),__I,null)&&!!DG&&!!DG.nv`));
  E(`DG.nv.o=[{id:1,k:'barrel',x:14,y:2},{id:2,k:'rock',x:30,y:0},{id:3,k:'wreck',x:52,y:3},{id:4,k:'sp',x:200,y:0}]; DG.nv.L=400; DG.nv.wind=0;`);
  ok('velas dão velocidade',E(`(()=>{ ${U}.op742('sail'); ${U}.op742('sail'); for(let i=0;i<60;i++) ${U}.tick742(.1); return DG.nv.sail===3&&DG.nv.v>1.8&&DG.nv.x>6; })()`),E(`JSON.stringify([DG.nv.sail,DG.nv.v,DG.nv.x])`));
  ok('barril dá achado',E(`(()=>{ for(let i=0;i<60&&!DG.nv.gone[1];i++) ${U}.tick742(.1); return !!DG.nv.gone[1]&&Object.keys(DG.loot).length>0; })()`));
  ok('pedra fura o casco e a água sobe',E(`(()=>{ for(let i=0;i<160&&!DG.nv.gone[2];i++) ${U}.tick742(.1); for(let i=0;i<30;i++) ${U}.tick742(.1); return DG.nv.holes.length===1&&DG.nv.water>1; })()`),E(`JSON.stringify([DG.nv.holes,DG.nv.water,DG.nv.x])`));
  ok('tapar o furo e bombear',E(`(()=>{ const i=DG.nv.holes[0]; ${U}.op742('fix',i); const w=DG.nv.water; ${U}.op742('pump'); return !DG.nv.holes.length&&!DG.obj.has(i)&&DG.nv.water<w; })()`));
  ok('o leme vira o navio',E(`(()=>{ const h=DG.nv.h; ${U}.op742('turn',1); for(let i=0;i<10;i++) ${U}.tick742(.1); ${U}.op742('turn',0); const r=DG.nv.h>h+.1; DG.nv.h=0; DG.nv.y=0; return r; })()`));
  ok('naufrágio só com o navio devagar',E(`(()=>{ DG.nv.x=44; DG.nv.v=3; ${U}.tick742(.1); const a=!DG.nv.gone[3]; DG.nv.sail=0; DG.nv.v=0; for(let i=0;i<50;i++) ${U}.tick742(.1); return a&&!!DG.nv.gone[3]; })()`));
  ok('canhão acerta a serpente do lado certo',E(`(()=>{ DG.nv.en=[{id:9,x:DG.nv.x,y:DG.nv.y+7,hp:20,cd:99,s:1}]; ${U}.op742('fire',-1); const a=DG.nv.en[0].hp===20; ${U}.op742('fire',1); return a&&DG.nv.en[0].hp===6; })()`));
  ok('bichos sobem a bordo e dá para vencer',E(`(()=>{ ${U}.board742(DG.nv,1); const n=DG.mon.length; DG.mon.slice().forEach(m=>dgKill(m,me())); return n>=1&&!DG.mon.length; })()`));
  ok('quem segue recebe o mesmo mar',E(`(()=>{ ${U}.hole742(DG.nv,''); ${U}.board742(DG.nv,1); const s=JSON.parse(JSON.stringify(${U}.pack742())), n=DG.mon.length, f=DG.nv.holes.length; const J={key:DG.ci.key,seed:DG.nv.seed,n:'Ana',s}; DG=null; ${U}.begin742(me(),__I,J); return DG.mon.length===n&&DG.nv.holes.length===f&&Math.abs(DG.nv.x-s.x)<.01; })()`));
  ok('mensagem estranha não quebra',E(`(()=>{ ${U}.recv742({x:'a',g:[null],f:[99999,'x'],e:[1,null],m:[['x']]}); ${U}.recv742(null); return DG.nv.holes.length===0; })()`));
  ok('usa os postos pela ação do jogo',E(`(()=>{ const D=DG; D.mon=[]; D.px=D.fx=21; D.py=D.fy=15; D.face=[0,-1]; const t=dgTarget(me()); const s=D.nv.sail; if(t&&t.k==='nv') dgAction(me()); return !!t&&t.st==='vela'&&D.nv.sail===(s+1)%4; })()`),E(`JSON.stringify(dgTarget(me()))`));
  step(2); ok('roda no jogo de verdade',E(`!!DG&&!!DG.nv&&DG.nv.t>1`));
  ok('afundar custa só metade do achado da viagem',E(`(()=>{ const p=me(); p.bag={moedas:100}; DG.loot={}; dgGive(p,{madeira:10}); DG.nv.o=[]; DG.nv.water=101; ${U}.tick742(.05); return !DG&&p.bag.moedas===100&&p.bag.madeira===5; })()`),E(`JSON.stringify(me().bag)`));
  ok('chegar leva à ilha',E(`(()=>{ let c=blds().find(b=>b.type==='cais')||addBld('cais',2,2,true,'vila',true); c.done=true; c.arq176={ship:1,f:{},po:{}}; ${U}.begin742(me(),isles176()[0],null); DG.nv.o=[]; DG.nv.x=DG.nv.L-5; DG.nv.y=0; ${U}.tick742(.05); return !!DG&&!!DG.isl; })()`));
});
