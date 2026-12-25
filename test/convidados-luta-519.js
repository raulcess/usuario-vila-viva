// Parte 519: convidados na luta nova. Roda sem navegador. Uso: node test/convidados-luta-519.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'); const {load,ok,report}=require('./_prog');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html');
const TEL=[]; const sent=[]; const hitQ=[];
const C=load(['519'],{window:{__vila:{u492:{TEL492:TEL,alive492:()=>true,inTiles492:(T,x,y)=>(T||[]).some(t=>t[0]===x&&t[1]===y)}}},MON:{javali:{},urso:{}},sendSt(){ C.netEmit('st',{t:1,a:[]}); },netEmit:(t,m)=>sent.push([t,m]),onSt(){},online:()=>true,role:'host',remoteCtrl:new Map([[7,1]]),monDmg:a=>4,bonus:()=>0,hitQ,NET:{hostPeer:'H'}},FILE);
vm=require('vm'); vm.runInContext(fs.readFileSync(FILE,'utf8').match(/function def508\(d,def\)\{[^\n]*/)[0],C);
const U=C.window.__vila.u519; ok('carregou',!!U);
const a={id:1,kind:'javali',elite:1,tr493:'veloz',ld499:1,nem497:{nick:'Dente-Torto'},vh:1.9,vd:1.35}; const f=U.flags519(a); ok('marcas do elite',/^e\|tveloz\|L\|nDente-Torto\|h1\.90\|d1\.35$/.test(f),f);
ok('bicho comum não manda nada',U.flags519({id:2,kind:'urso'})==='');
const b={id:1,kind:'javali'}; U.apply519(b,f); ok('convidado vê elite, traço, líder e apelido',b.elite===1&&b.tr493==='veloz'&&b.ld499===1&&b.nem497.nick==='Dente-Torto'&&b.vh===1.9);
U.apply519(b,''); ok('marca some quando o host tira',!b.elite&&!b.ld499&&!b.nem497);
C.S.animals=[a,{id:2,kind:'urso'}]; C.S.ents=[{id:7,x:5,y:5},{id:1,x:9,y:9}]; C.S.ctrl=1;
const q={tiles:[[5,5],[6,5]],src:a,at:C.__now+800,dg:false}; C.window.__vila.u492.TEL492.push(q); ok('golpe avisado vai para a fila dos convidados',U.TQ519.length===1&&U.TQ519[0].ti.length===2);
C.sendSt(); const m=sent[sent.length-1][1]; ok('posições levam marcas e avisos',m.fl519&&m.fl519[1]===f&&!m.fl519[2]&&m.tl519&&m.tl519.length===1);
q.done(true); ok('convidado nas casas marcadas apanha',hitQ.length===1&&hitQ[0][0]===7&&hitQ[0][1]>0,hitQ);
// convidado recebendo
C.role='guest'; const g={id:1,kind:'javali'}; C.S.animals=[g]; TEL.length=0; C.onSt({peer:'H',data:{fl519:{1:f},tl519:[{ti:[[3,3]],co:'240,60,40',ms:600}]}});
ok('convidado aplica as marcas recebidas',g.elite===1&&g.tr493==='veloz');
ok('convidado vê o aviso no chão',TEL.length===1&&TEL[0].r519===1&&TEL[0].tiles[0][0]===3);
const h=fs.readFileSync(FILE,'utf8'); ok('golpe forte chega ao convidado (até 20)',/n>0&&n<20\) applyHit/.test(h));
ok('versão',C.VER214==='519');
report('convidados na luta 519');
