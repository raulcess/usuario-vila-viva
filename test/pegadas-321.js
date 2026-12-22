// Parte 321: pegadas e poeira. Roda sem navegador.
const {ok,fn,line,run,fim,html,tela}=require('./lib-29x');
let now=0; const W=10,H=10, ground=new Uint8Array(W*H).fill(3); ground[5*W+5]=2; ground[5*W+6]=2; ground[2*W+2]=4; ground[2*W+3]=4;
const ent={id:1,x:5,y:5,speed:.36}, S={inside:null,ground,ents:[ent],animals:[]};
const T2=()=>{ const t=tela(); t.ellipse=()=>{}; return t; };
const F=run(['mark321','life321','step321','draw321'].map(fn).join('\n')+'\n'+line('var FP321=')+'\nthis.FP=()=>FP321;',{Math,W,H,T:16,S,DG:null,inb:(x,y)=>x>=0&&y>=0&&x<W&&y<H,idx:(x,y)=>y*W+x,SE:()=>({snow:false}),isWet:()=>false,performance:{now:()=>now*1000}},['mark321','life321','draw321']);
ok('neve deixa pegada (chão de neve e grama coberta no inverno)',F.mark321(6)==='neve'&&F.mark321(3,{snow:true})==='neve');
ok('areia deixa pegada',F.mark321(2)==='areia'); ok('estrada seca levanta poeira',F.mark321(4)==='poeira');
ok('grama só levanta poeira correndo',F.mark321(3)===null&&F.mark321(3,{fast:true})==='poeira');
ok('com chuva, estrada e grama viram barro (pegada, sem poeira)',F.mark321(4,{wet:true})==='barro'&&F.mark321(3,{wet:true})==='barro');
ok('na água fica um anel (barco)',F.mark321(1)==='onda'&&F.mark321(0)==='onda');
ok('pegada na neve dura mais que na areia; poeira some rápido',F.life321('neve')>F.life321('areia')&&F.life321('poeira')<1);
const c=T2(); F.draw321(c,0,0,0,9,9); ent.x=6; now=.1; F.draw321(c,0,0,0,9,9); // andou da areia para a areia
const n1=c.calls.filter(k=>k[0]==='r').length; ok('a pegada aparece desenhada',n1>=2,{n1});
now=30; const c2=T2(); F.draw321(c2,0,0,0,9,9); ok('depois de um tempo a pegada some',c2.calls.filter(k=>k[0]==='r').length===0);
ok('teleporte (pulo de mais de 1 casa) não deixa rastro',(()=>{ ent.x=1; ent.y=1; now=31; const c3=T2(); F.draw321(c3,0,0,0,9,9); return c3.calls.filter(k=>k[0]==='r').length===0; })());
ok('liga no desenho do chão, por baixo dos bonecos',/wx179w=function\(c,time,x0,y0,x1,y1\)\{ try\{ draw321/.test(html));
fim('pegadas 321');
