// Parte 835: quem hospeda confere o que o convidado manda. Uso: node test/convidado-835.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u835', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('armazém: corta no limite por minuto',J(`(()=>{ const u={}; const a=${V}.clampStock835({madeira:250,pedra:-500},u,300), b=${V}.clampStock835({madeira:250,pedra:-500},u,300); return a.madeira===250&&a.pedra===-300&&b.madeira===50&&!('pedra' in b); })()`));
  ok('terreno: perto ou longe',J(`${V}.nearTile835(10*W+10,12,14,24)&&!${V}.nearTile835(10*W+10,60,60,24)`));
  // simula quem hospeda recebendo de um convidado
  E(`role='host'; S.stock.madeira=100; window.__g835=S.ents.find(e=>e.id!==S.ctrl&&!PROF[e.prof].child)||S.ents[0]; remoteCtrl.set(__g835.id,'pg835'); ${V}.G835.clear(); 0`);
  ok('convidado que tira 500 do armazém só tira 300 por minuto',J(`(()=>{ S.stock.madeira=1000; onGuestDiff({peer:'pg835',data:{s:{madeira:-500}}}); onGuestDiff({peer:'pg835',data:{s:{madeira:-500}}}); return S.stock.madeira===700; })()`),J('S.stock.madeira'));
  ok('convidado que põe 500 no armazém só põe 300 por minuto',J(`(()=>{ S.stock.ouro=0; for(let i=0;i<5;i++) onGuestDiff({peer:'pg835',data:{s:{ouro:500}}}); return S.stock.ouro===300; })()`),J('S.stock.ouro'));
  ok('terreno longe do convidado não muda',J(`(()=>{ const g=__g835, far=((Math.round(g.y)+40)%H)*W+((Math.round(g.x)+40)%W), o=S.obj[far]; onGuestDiff({peer:'pg835',data:{ti:[[far,S.ground[far],O.NONE,0]]}}); return S.obj[far]===o||o===O.NONE; })()`));
  ok('terreno perto do convidado muda',J(`(()=>{ const g=__g835; let i=-1; for(let dy=-3;dy<=3&&i<0;dy++) for(let dx=-3;dx<=3&&i<0;dx++){ const j=(Math.round(g.y)+dy)*W+Math.round(g.x)+dx; if(S.obj[j]===O.NONE&&S.ground[j]===G.GRASS) i=j; } if(i<0) return 'sem grama'; onGuestDiff({peer:'pg835',data:{ti:[[i,G.GRASS,O.TREE,5]]}}); return S.obj[i]===O.TREE; })()`));
  ok('convidado sem personagem não muda terreno',J(`(()=>{ ${V}.G835.clear(); const i=(Math.round(__g835.y)+1)*W+Math.round(__g835.x)+2, o=S.obj[i]; onGuestDiff({peer:'outro835',data:{ti:[[i,G.GRASS,O.TREE,5]]}}); return S.obj[i]===o; })()`));
  // fala
  E(`window.__bal835=[]; window.__se835=showEmote; showEmote=(e,k)=>__bal835.push([e.id,k]); NET=NET||{}; NET.room=NET.room||{}; NET.room.peers=()=>[{peer:'pg835',presence:{c:__g835.id}},{peer:'pmal',presence:{c:999999}}]; 0`);
  ok('emote em cima do próprio personagem aparece',J(`(()=>{ onChatMsg({peer:'pg835',data:{e:__g835.id,em:Object.keys(EMO)[0]}}); return __bal835.length===1; })()`));
  ok('emote em nome de outro não aparece',J(`(()=>{ onChatMsg({peer:'pmal',data:{e:__g835.id,em:Object.keys(EMO)[0]}}); return __bal835.length===1; })()`));
  ok('narrador de quem não hospeda não aparece',J(`(()=>{ onChatMsg({peer:'pmal',data:{e:__g835.id,em:Object.keys(EMO)[0],n:1}}); return __bal835.length===1; })()`));
  E(`showEmote=__se835; remoteCtrl.delete(__g835.id); role='solo'; 0`);
});
