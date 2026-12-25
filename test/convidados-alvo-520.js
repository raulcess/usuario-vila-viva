// Parte 520: monstros lutam contra qualquer jogador. Roda sem navegador. Uso: node test/convidados-alvo-520.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'); const {load,ok,report}=require('./_prog');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'); const h=fs.readFileSync(FILE,'utf8');
const host={id:1,x:0,y:0}, guest={id:7,x:30,y:30}; const steps=[]; const sent=[];
const C=load(['520'],{role:'host',remoteCtrl:new Map([[7,1]]),hitQ:[],MON:{javali:{}},DG:null,
  NET:{room:{peers:()=>[{presence:{c:7}}]},hostPeer:'H'},monStep:function(a){ steps.push(C.me()&&C.me().id); if(a.bite) C.applyHit(2,a); if(a.poison) C.me().poisT=C.__now+5000; if(a.shove){ C.me().x+=1; } },
  netEmit:(t,m)=>sent.push([t,m]),onSt(){},pres410(){},inb:()=>true,walk:()=>true,bldAt:()=>null,setPos:(p,x,y)=>{ p.x=x; p.y=y; },applyHit:(d)=>C.__hostHits.push(d),__hostHits:[],me:()=>C.S.ents.find(e=>e.id===C.S.ctrl)},FILE);
C.S.ents=[host,guest]; C.S.ctrl=1; C.S.inside=null; const U=C.window.__vila.u520; ok('carregou',!!U);
ok('mais perto',U.near520({x:0,y:0},[{id:1,x:5,y:0},{id:2,x:2,y:2}],16).id===2&&U.near520({x:0,y:0},[{id:1,x:50,y:0}],16)===null);
ok('convidado no mundo conta',U.guests520().length===1);
C.monStep({kind:'javali',x:29,y:30}); ok('monstro perto do convidado age contra ele',steps[0]===7&&C.S.ctrl===1);
C.monStep({kind:'javali',x:1,y:0}); ok('perto de quem hospeda, contra quem hospeda',steps[1]===1);
C.monStep({kind:'javali',x:29,y:30,bite:1,elite:1,id:55}); ok('golpe vira mensagem com a origem',C.hitQ.length===1&&C.hitQ[0][0]===7&&C.hitQ[0][1]===2&&C.hitQ[0][2]===29&&C.hitQ[0][5]===1&&C.__hostHits.length===0,C.hitQ);
C.monStep({kind:'javali',x:29,y:30,poison:1}); ok('veneno vai para o convidado',U.FXQ520.some(f=>f[0]===7&&f[1]==='p'));
C.monStep({kind:'javali',x:29,y:30,shove:1}); ok('empurrão vai para o convidado',U.FXQ520.some(f=>f[0]===7&&f[1]==='k'&&f[3]===31));
ok('tudo volta ao normal depois',C.S.ctrl===1&&C.lobby===false&&typeof C.applyHit==='function'&&C.me()===host);
C.netEmit('st',{t:1}); ok('efeitos seguem junto das posições',sent.length&&Array.isArray(sent[0][1].fx520)&&sent[0][1].fx520.length>=2);
// convidado recebendo
C.role='guest'; C.S.ctrl=7; const gp=guest; gp.x=10; gp.y=10; C.onSt({peer:'H',data:{fx520:[[7,'p',4000],[7,'s',3000],[7,'k',0,11,10],[1,'p',9000]]}});
ok('convidado fica envenenado, lento e empurrado',gp.poisT>C.__now&&gp.slowT>C.__now&&gp.x===11);
ok('mordida em convidado leva a origem',/hitQ\.push\(\[t\.id,Math\.round\(dmg\*10\)\/10,a\.x,a\.y,a\.kind/.test(h));
ok('convidado aplica o golpe com a origem',/applyHit\(\+n,hx!=null&&hy!=null\?\{x:\+hx/.test(h));
ok('golpe avisado no convidado roda o golpe no lugar dele',/window\.__vila\.u520h\(q,e\)/.test(h));
ok('versão',C.VER214==='520');
report('convidados como alvo 520');
