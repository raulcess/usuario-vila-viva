// Parte 320: água com espuma e reflexo. Roda sem navegador.
const {ok,fn,run,fim,html,tela}=require('./lib-29x');
const W=8,H=8, ground=new Uint8Array(W*H).fill(3), obj=new Uint8Array(W*H); for(let y=4;y<8;y++) for(let x=2;x<6;x++) ground[y*W+x]=1; obj[3*W+3]=7; // lago de 4x4 com árvore na margem
let persons=0; const TS47=new Map(); TS47.set(((3*W+3)*8+7)*5+0,{spr:1});
const F=run(['hash2','shore320','mirror320','rfA320','water320'].map(fn).join('\n'),{Math,W,H,T:16,G:{WATER:1},O:{TREE:7,PINE:8,OAK:9},S:{inside:null,ground,obj,weather:'sol',season:0,ents:[{x:3,y:3,fx:3,fy:3,moveP:1}]},DG:null,darkness:()=>0,objCv:{},TS47,
  entPos:e=>[e.x,e.y],hid51:()=>false,drawPerson:()=>{ persons++; }},['shore320','mirror320','rfA320','water320']);
const isW=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&ground[y*W+x]<=1;
ok('canto de cima e esquerda do lago tem margem em cima e à esquerda',F.shore320(isW,2,4)===(1|4));
ok('meio do lago não tem margem',F.shore320(isW,3,5)===0);
ok('terra não é margem de água',F.shore320(isW,0,0)===0);
ok('reflexo: margem de cima da coluna e distância',JSON.stringify(F.mirror320(isW,3,6,2))==='{"top":4,"d":2}');
ok('longe demais da margem não reflete',F.mirror320(isW,3,7,2)===null);
ok('reflexo some com a profundidade',F.rfA320(0)>F.rfA320(1)&&F.rfA320(1)>F.rfA320(2)&&F.rfA320(3)===0);
const T2=()=>{ const t=tela(); t.clip=()=>{}; t.scale=()=>{}; return t; };
const c=T2(); F.water320(c,1.2,0,0,7,7);
const imgs=c.calls.filter(k=>k[0]==='img').length, rects=c.calls.filter(k=>k[0]==='r').length;
ok('desenha reflexo das construções e da árvore da margem',imgs>=13,{imgs});
ok('desenha a espuma na beira',rects>=12,{rects}); ok('pessoa na beira ganha reflexo',persons===1,{persons});
ok('liga no desenho da água do clima (wx179w), só fora do modo leve',/wx179w=function\(c,time,x0,y0,x1,y1\)\{ try\{ water320/.test(html)&&/if\(!liteOn\(\)\) try\{ wx179w\(ctx/.test(html));
fim('água 320');
