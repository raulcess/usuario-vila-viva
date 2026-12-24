// Parte 455: chefes das cavernas com segundo golpe e fúria. Roda sem navegador. Uso: node test/chefes-furia-455.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const fl=[]; let b0calls=[];
const C=load(['455'],{ PAT152:{aranha:'teia',javali:'area',dragao:'chuva',x_ferreiro:'chuva'}, BOSS:{aranha:{n:'Mãe-aranha'},javali:{n:'Rei Javali'},dragao:{n:'Dragão'}},
  boss152:(m,p,dt)=>{ b0calls.push(C.PAT152[m.kind]); m.sp152=(m.sp152==null?4:m.sp152)-dt; if(m.sp152<=0){ m.sp152=6; C.DG.tel152=(C.DG.tel152||[]).concat([{x:m.x+1,y:m.y,t:1,t0:1,dmg:1}]); } },
  dg152Tick(){}, dgAction:p=>{ const t=C.dgTarget(p); if(t) t.m.hp-=2; }, dgTarget:()=>C.__tm?{k:'mon',m:C.__tm}:null, dgKill:m=>{ C.DG.mon.splice(C.DG.mon.indexOf(m),1); C.__killed=1; }, dgWalk:(x,y)=>x>=0&&y>=0&&x<12&&y<12,
  drawMon(){}, floatText:t=>fl.push(t), shake63(){}, burst63(){}, playerDmg:()=>2, r155:x=>Math.round(x*2)/2, VER214:'454' },process.argv[2]);
const U=C.window.__vila.u455;
ok('alterna o golpe dele com o novo',U.pick455(0,'teia','veneno')==='teia'&&U.pick455(1,'teia','veneno')==='veneno'&&U.pick455(2,'teia','veneno')==='teia'); ok('sem golpe novo usa o dele',U.pick455(1,'chuva',undefined)==='chuva');
ok('todo chefe da caverna tem golpe novo',['slime','cobra','aranha','jacare','esqueleto','onca','vampiro','golem','colosso','troll','javali','dragao'].every(k=>U.PAT2_455[k]));
ok('direção reta',JSON.stringify(U.dir455(2,2,6,3))==='[1,0]'&&JSON.stringify(U.dir455(2,2,3,0))==='[0,-1]');
ok('investida para na parede',U.line455(9,2,[1,0],5,(x,y)=>x<12).length===2); ok('cone abre',U.cone455(5,5,[1,0],()=>true).length===1+3+3+5);
ok('fúria na metade',U.fury455(10,20)&&!U.fury455(11,20));
C.DG={px:2,py:5,mon:[],tel152:[]}; const m={kind:'aranha',boss:1,x:5,y:5,hp:20,max:20,dmg:2,sp152:.01}; C.DG.mon.push(m); C.__now=1000;
C.boss152(m,{},.1); ok('primeiro golpe é o dele (teia)',b0calls[0]==='teia'&&m.n455===1,b0calls); ok('aviso marcado com o golpe',C.DG.tel152[0].k==='teia');
m.sp152=.01; C.boss152(m,{},.1); ok('segundo golpe é o novo (veneno)',b0calls[1]==='veneno'&&C.PAT152.aranha==='teia'&&m.n455===2,b0calls);
ok('sem fúria não fica tonto',!m.st273);
m.hp=9; m.sp152=3; C.boss152(m,{},.1); ok('fúria na metade da vida',m.fu455===1&&fl.includes('Fúria!')&&m.sp152<=1.5);
m.sp152=.01; C.__now=2000; C.boss152(m,{},.1); ok('na fúria ataca mais rápido',m.sp152<6&&m.sp152>3.5,m.sp152); ok('na fúria fica tonto depois do golpe',m.wkFrom455>2000&&m.st273===m.wkFrom455+2000,m);
C.__tm=m; C.__now=m.wkFrom455+100; const hp=m.hp; C.dgAction({}); ok('ponto fraco dá +50%',m.hp===hp-2-1,m.hp);
C.__now=m.st273+10; const hp2=m.hp; C.dgAction({}); ok('fora do ponto fraco é normal',m.hp===hp2-2);
// investida do javali
const j={kind:'javali',boss:1,x:6,y:5,hp:30,max:30,dmg:2,sp152:.01,n455:1}; C.DG={px:2,py:5,mon:[j],tel152:[]};
C.boss152(j,{},.1); ok('investida avisa a faixa até o jogador',C.DG.tel152.length>=3&&C.DG.tel152.every(q=>q.k==='investida'&&q.y===5),C.DG.tel152); ok('investida guardada para correr',!!C.DG.dash455);
C.dg152Tick({},1.1); ok('no fim corre e para antes do jogador',j.x===3&&j.y===5&&!C.DG.dash455,j);
// cone do dragão
const d={kind:'dragao',boss:1,x:5,y:5,hp:50,max:50,dmg:3,sp152:.01,n455:1}; C.DG={px:2,py:5,mon:[d],tel152:[]}; C.boss152(d,{},.1);
ok('dragão cospe fogo em cone',C.DG.tel152.length>5&&C.DG.tel152.every(q=>q.k==='cone'&&q.x<5),C.DG.tel152.length);
ok('chefe sem golpe novo continua com o dele',(()=>{ b0calls=[]; const f={kind:'x_ferreiro',boss:1,x:5,y:5,hp:9,max:40,dmg:2,sp152:.01,n455:1}; C.DG={px:2,py:5,mon:[f],tel152:[]}; C.boss152(f,{},.1); return b0calls[0]==='chuva'; })());
ok('versão',C.VER214==='455');
report('fúria dos chefes 455');
