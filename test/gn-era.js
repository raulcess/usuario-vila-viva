// Guardião que cresce por era (Partes 575 a 580) no jsdom. Uso: node gn-era.js <vila-viva.html>
require('./_gn')(process.argv[2]||'public/vila-viva.html',(E,ok,tick,w)=>{
  E(`lobby=false; auto=false; window.__p=S.ents.find(e=>!PROF[e.prof].child); S.ctrl=__p.id; __p.tr566={s:99,old:1}; S.inside=null; DG=null; window.__f=blds().find(b=>b.type==='fogueira');`);
  const U=E('window.__vila.u575');
  ok('8 formas, uma por era', U.FORM575.length===8&&E('ERAS.length')>=8);
  ok('era 0 é Faísca', U.form575(0)===0&&/Faísca/.test(U.html575(0)));
  ok('próxima forma aparece na seção', /Brotinho/.test(U.html575(0)));
  ok('fogueira mostra a forma', /Forma: <b>Faísca/.test(E('bldPanel(__f,__p)')));
  ok('o que eu faço agora? na fogueira', /O que eu faço agora/.test(E('bldPanel(__f,__p)')));
  // subir de era
  tick(2); E('S.era=3'); tick(2); ok('ao mudar de era ele fala', /Chama Viva/.test(E('window.__vila.u566.G566.say')||''), E('window.__vila.u566.G566.say'));
  // desenho das 8 formas e retrato
  const D=E('window.__vila.u576'); let okd=true; for(let f=0;f<8;f++){ try{ E(`window.__vila.u576.drawForm576(document.createElement('canvas').getContext('2d'),50,50,1.2,${f},3,${f%2?'true':'false'})`); }catch(e){ okd=false; } } ok('desenha as 8 formas sem erro', okd);
  ok('brilho maior com mais força', D.glowR576(3,5,false)>D.glowR576(3,0,false)&&D.glowR576(3,5,true)<D.glowR576(3,5,false));
  ok('retrato na caixa de fala', E(`(window.__vila.u566.talk566('t',['Oi']), !!document.querySelector('#dlg404 img.g576'))`)); E('dlgClose404()');
  // Lanterninha: praça à noite
  E(`S.era=2; S.t=Math.floor(S.t)+.6; window.__a=mkAnimal('slime',__f.x+3,__f.y); __a.hx=__a.x; __a.hy=__a.y; __a.moveP=1; __a.cd=0; S.animals.push(__a); animalGrid.set(idx(__a.x,__a.y),__a);`);
  ok('é noite no teste', E('night66()'));
  const d0=E('Math.hypot(__a.x-home566()[0],__a.y-home566()[1])'); for(let i=0;i<6;i++){ E('__a.moveP=1; monStep(__a,.6)'); } const d1=E('Math.hypot(__a.x-home566()[0],__a.y-home566()[1])'); ok('bicho bravo se afasta da praça à noite', d1>d0, [d0,d1]);
  E('S.era=1'); E('__a.x=__f.x+3; __a.y=__f.y; __a.moveP=1;'); ok('antes da Lanterninha não afasta', E('window.__vila.u575.can575(S.era,2)')===false);
  // Chama Viva: aviso
  E(`S.era=3; S.t=Math.floor(S.t)+.3; __p.x=S.center.x; __p.y=S.center.y; __a.x=S.center.x+10; __a.y=S.center.y; window.__ts=[]; const t0=toast; toast=function(m){ window.__ts.push(String(m)); return t0.apply(this,arguments); };`);
  tick(40); ok('Chama Viva avisa bicho perto da vila e o lado', E('window.__ts.some(m=>/O Guardião avisa/.test(m)&&/a leste/.test(m))'), E('window.__ts'));
  // Manto de Aurora: levar para casa
  E('S.era=3'); ok('levar para casa ainda não', /Pequena cidade/.test(E('window.__vila.u578.home578(__p)')));
  E(`S.era=4; __p.x=__f.x+30; __p.y=__f.y+30;`); const w1=E('window.__vila.u578.home578(__p)'); ok('levar para casa leva para a fogueira sem casa', w1==null&&Math.hypot(E('__p.x')-E('__f.x'),E('__p.y')-E('__f.y'))<3, [w1,E('__p.x'),E('__f.x')]);
  ok('só uma vez por dia', /hoje/.test(E('window.__vila.u578.home578(__p)')||''));
  E(`__p.hp=2; __p.x=__f.x+1; __p.y=__f.y;`); tick(130); ok('cura devagar na praça', E('hpOf(__p)')>2, E('hpOf(__p)'));
  // Cajado: raio de luz
  E(`S.era=5; S.t=Math.floor(S.t)+.3; __a.hp=50; __a.x=__f.x+4; __a.y=__f.y; if(!S.animals.includes(__a)) S.animals.push(__a);`); const h0=E('__a.hp'); tick(30); ok('Cajado lança raio no monstro perto', E('__a.hp')<h0, [h0,E('__a.hp')]);
  // Alado: bênção
  E('S.era=6'); const b0=E("bonus(__p,'dmg')"); w.document.body.insertAdjacentHTML('beforeend','<button id="b579" data-g579="1"></button>'); w.document.getElementById('b579').click(); ok('Alado abençoa: +1 de dano hoje', E("bonus(__p,'dmg')")===b0+1&&E("bonus(__p,'wood')")>=1, [b0,E("bonus(__p,'dmg')")]);
  E('S.day+=1'); ok('a bênção acaba no dia seguinte', E("bonus(__p,'dmg')")===b0);
  // Ancião: caverna
  E('S.era=7'); w.document.body.insertAdjacentHTML('beforeend','<button id="b580" data-g580="1"></button>'); w.document.getElementById('b580').click(); ok('Ancião combinado para hoje', E('__p.cv580===S.day'));
  ok('luz maior na caverna com ele', E(`(()=>{ const r0=dgLightR(__p); DG={px:5,py:5,mon:[],t:[],w:10,h:10}; const r1=dgLightR(__p); DG=null; return r1>r0; })()`));
  ok('Guia lista as formas', /O Guardião cresce com a vila/.test(E('guiaHTML(__p)'))&&/Ancião da Ilha/.test(E('guiaHTML(__p)')));
  ok('seção do santuário tem as funções da era', (()=>{ const h=E(`(()=>{ const id=newBid(); const b={id,type:'mon_guardiao',x:__f.x+6,y:__f.y+6,w:2,h:2,done:true,prog:1,need:16}; S.blds[id]=b; sheetBld=b; return monHTML(b,__p); })()`); return /Forma: <b>Ancião da Ilha/.test(h)&&/Descer comigo/.test(h)&&/Abençoar arma/.test(h)&&/Levar para casa/.test(h); })());
});
