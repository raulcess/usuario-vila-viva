// Parte 317: crianças com o desenho novo. Roda sem navegador.
const {ok,fn,line,run,fim}=require('./lib-29x'); const {ptela,npx,same,colors}=require('./px-317');
const src=['shade111','mat122','held122','hstyle125','pants125','hd125','fr288','hd288','ksh317','kid317','ptKid317','drawPersonAt'].map(fn).join('\n')+'\n'+line('const KSH317=');
const PROF={crianca:{shirt:'#e09ab8',child:true},lenhador:{shirt:'#b8463a'}};
const {html}=require('./lib-29x'); const i0=html.indexOf('(function(){ try{ const d0=drawPersonAt;'), hook=html.slice(i0,html.indexOf('} })();',html.indexOf("console.warn('Parte 317'",i0))+7);
const F=run(src+'\nhd125=hd288;\nvar portrait=function(){ return "old"; }, PTC305=new Map(), SC117=new Map(); function ptKey305(e){ return e.prof; }\n'+hook,{S:{mayor:-1},MAT111:[],TIERC111:[],Math,ITEMS:{},PROF,HD125:1,window:{__vila:{}},document:{createElement:()=>({getContext:()=>({translate(){},fillRect(){},save(){},restore(){},scale(){}}),toDataURL:()=>'data:k'})},console},['kid317','ksh317','drawPersonAt','ptKid317','KSH317','portrait']);
const kid=(e,t)=>{ const c=ptela(32,32); F.kid317(c,Object.assign({id:5,prof:'crianca',moveP:1,face:[0,1],skin:'#e0b089',hair:'#5a3a22'},e),t||0); return c; };
let errs=[], fora=0, vazios=0, tot=0;
for(let hs=0;hs<5;hs++) for(const fem of [0,1]) for(const face of [[0,1],[0,-1],[1,0],[-1,0]]) for(const moveP of [1,.3,.6]) for(const carry of [null,{type:'madeira',n:1}]){ tot++;
  try{ const c=kid({id:tot,hs,fem,face,moveP,carry},.3); if(c.out()) fora++; if(npx(c)<120) vazios++; }catch(err){ errs.push(err.message); } }
ok(`desenha ${tot} combinações sem erro`,!errs.length,errs.slice(0,3));
ok('nada sai da área do boneco (32x32)',fora===0,{fora});
ok('nenhuma criança sai vazia',vazios===0,{vazios});
// o boneco antigo tinha 36 pixels (4x9) em uma cor por parte; o novo tem bem mais detalhe e cores
const k0=kid({});
ok('criança nova tem pelo menos 4x mais pixels que a antiga (36 na grade de 16)',npx(k0)>=4*36*1,{px:npx(k0)});
ok('usa pelo menos 10 cores (sombra, brilho, olhos, bochecha)',colors(k0)>=10,{cores:colors(k0)});
ok('altura de criança: cerca de 70-80% do adulto (Parte 325)',(()=>{ let top=99; for(let y=0;y<32;y++) for(let x=0;x<32;x++) if(k0.d[(y*32+x)*4+3]>0&&y<top) top=y; return top>=7; })());
// respira e pisca
const P={id:7,moveP:1};
const fr=t=>{ const c1=kid(P,t); return c1; };
let a=null, diff=0; for(let k=0;k<200;k++){ const c1=fr(k*.05); if(a&&!same(a,c1)) diff++; a=c1; }
ok('parada, a criança respira e pisca (o desenho muda com o tempo)',diff>0,{diff});
ok('frente, lado e costas são desenhos diferentes',!same(kid({face:[0,1]}),kid({face:[1,0]}))&&!same(kid({face:[0,1]}),kid({face:[0,-1]})));
ok('olhando para a esquerda é o espelho do lado direito',(()=>{ const r=kid({face:[1,0]}), l=kid({face:[-1,0]}); for(let y=0;y<32;y++) for(let x=0;x<32;x++){ const i=(y*32+x)*4, j=(y*32+31-x)*4; if(r.d[i+3]!==l.d[j+3]) return false; } return true; })());
ok('menina com maria-chiquinha tem fita vermelha',(()=>{ const c=kid({fem:1,hs:1}); for(let i=0;i<c.d.length;i+=4) if(c.d[i]===224&&c.d[i+1]===64&&c.d[i+2]===90) return true; return false; })());
const cols=new Set(); for(let id=1;id<60;id++) cols.add(F.ksh317({id})); ok('camisas variam entre as crianças (pelo menos 5 cores)',cols.size>=5,{n:cols.size});
ok('a mesma criança tem sempre a mesma camisa',F.ksh317({id:9})===F.ksh317({id:9}));
// ligação: drawPersonAt manda criança para o desenho novo e adulto continua igual
const viaD=e=>{ const c=ptela(64,64); c.scale(2,2); F.drawPersonAt(c,Object.assign({id:3,moveP:1,face:[0,1],equip:{},skin:'#e0b089',hair:'#5a3a22'},e),0,8,12); return c; };
ok('drawPersonAt desenha criança com o desenho novo',npx(viaD({prof:'crianca'}))>36*4*1.5,{px:npx(viaD({prof:'crianca'}))});
ok('drawPersonAt desenha adulto como antes (Parte 288)',npx(viaD({prof:'lenhador'}))>300);
const pt=ptela(20,20); F.ptKid317(pt,{id:4,prof:'crianca',skin:'#c98e60',hair:'#2a1a12',fem:1,hs:1}); ok('retrato da criança tem rosto (olho e pele) no quadro de 20x20',npx(pt)>150,{px:npx(pt)});
ok('retrato de criança sai do desenho novo; adulto continua no retrato da Parte 305',F.portrait({id:2,prof:'crianca'})==='data:k'&&F.portrait({id:2,prof:'lenhador'})==='old');
fim('crianças 317');
