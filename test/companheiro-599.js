// Parte 599: companheiro recua, esquiva, faz sequência e não teletransporta. Uso: node test/companheiro-599.js <vila-viva.html>
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  E(`window.__c=S.center; window.__X=__c.x+24, window.__Y=__c.y; for(let y=__Y-10;y<=__Y+10;y++) for(let x=__X-12;x<=__X+12;x++){ const i=idx(x,y); S.ground[i]=G.GRASS; S.obj[i]=O.NONE; if(S.decB) S.decB[i]=0; } for(const b of blds()) if(Math.abs(b.x-__X)<15&&Math.abs(b.y-__Y)<13) delete S.blds[b.id]; S.t=Math.floor(S.t)+0.5; S.animals=[];
     __p.x=__X; __p.y=__Y; __p.fx=__X; __p.fy=__Y; __p.moveP=1; window.__e=S.ents.find(e=>e!==__p&&!PROF[e.prof].child); __e.x=__X-1; __e.y=__Y; __e.fx=__e.x; __e.fy=__e.y; __e.moveP=1; __e.path=[]; S.cp550=S.cp550||{}; S.cp550[__e.id]={on:1,p:__p.id,xp:0,k:0};`);
  ok('companheiro ativo', !!E('cpOf550(__e)'));
  // sequência
  const ds=[]; for(let i=0;i<3;i++) ds.push(E('dmg550(__e,S.cp550[__e.id])')); ok('o terceiro golpe é mais forte', ds[2]>ds[0], ds);
  // recuo com pouca vida
  E(`window.__a=mkAnimal('urso',__X+3,__Y); __a.hx=__a.x; __a.hy=__a.y; __a.hp=999; __a.angry=30; S.animals=[__a]; __e.hp=hpMax(__e)*.2; __e.x=__X+2; __e.y=__Y; __e.fx=__e.x; __e.fy=__e.y;`);
  step(2,()=>E('__p.x=__X; __p.y=__Y; __a.x=__X+3; __a.y=__Y; __a.moveP=1;'));
  ok('com pouca vida ele recua para trás de você', E('__e.rt599')===1&&E('__e.x')<E('__X'), E('[__e.x-__X,__e.y-__Y,__e.rt599]'));
  E(`S.animals=[];`); step(15,()=>E('__p.x=__X; __p.y=__Y;')); ok('recupera e volta', !E('__e.rt599')&&E('__vila.u599.hp599(__e)')>=.69, E('[__e.rt599,__vila.u599.hp599(__e)]'));
  // não teletransporta
  E(`__e.x=__X-11; __e.y=__Y-10; __e.fx=__e.x; __e.fy=__e.y; __e.moveP=1; __p.x=__X+9; __p.y=__Y+8; window.__jump=false; window.__lx=__e.x; window.__ly=__e.y;`);
  step(3,()=>E('if(Math.abs(__e.x-__lx)+Math.abs(__e.y-__ly)>2) __jump=true; __lx=__e.x; __ly=__e.y; __p.x=__X+9; __p.y=__Y+8;'));
  ok('longe, corre pelo caminho em vez de aparecer do lado', !E('__jump')&&E('Math.abs(__e.x-__p.x)+Math.abs(__e.y-__p.y)')<43, E('[__e.x-__p.x,__e.y-__p.y]'));
  // caverna: vai atrás do bicho que te ataca
  E(`(()=>{ const D={ci:{t:'pedra',floors:1,x:0,y:0},floor:1,loot:{},spd:.27,w:20,h:12,t:new Uint8Array(240),obj:new Map(),mon:[],px:10,py:5,fx:10,fy:5,moveP:1,face:[1,0]}; for(let y=1;y<11;y++) for(let x=1;x<19;x++) D.t[y*20+x]=1; DG=D;
    D.cp551={id:__e.id,n:__e.name,prof:'lenhador',x:4,y:5,fx:4,fy:5,moveP:1,cd:0,hc:0,sc:0,wc:0,hp:10,max:10,dmg:1,fl:1,k:0,face:1,lv:1}; D.mon.push({kind:'aranha',x:11,y:5,fx:11,fy:5,moveP:1,speed:.3,cd:5,bite:5,hp:9,dmg:1,face:-1,angry:5}); })()`);
  for(let i=0;i<40;i++){ E('DG.cp551.moveP=1; tick551(__p,.05)'); }
  ok('na caverna vai até o bicho que te ataca', E('Math.abs(DG.cp551.x-11)+Math.abs(DG.cp551.y-5)')<=1, E('[DG.cp551.x,DG.cp551.y]'));
  E('DG.cp551.hp=2; DG.cp551.x=12; DG.cp551.y=5;'); E('DG.cp551.moveP=1; tick551(__p,.05)'); ok('com pouca vida recua na caverna', E('DG.cp551.rt599')===1&&!(E('DG.cp551.x')===12&&E('DG.cp551.y')===5), E('[DG.cp551.x,DG.cp551.y]'));
  E('DG=null');
  ok('versão', Number(E('VER214'))>=599);
});
