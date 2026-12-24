// Parte 450: golpe com peso. Roda sem navegador. Uso: node test/golpe-peso-450.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const calls=[];
const C=load(['450'],{ last:0, stepFrame:(now)=>{ calls.push(now-C.last); C.last=now; }, fxOn63:()=>C.__fx, __fx:true, hit63:()=>{}, dgAction:p=>{ if(C.__tm) C.__tm.hp-=C.__dmg; }, dgTarget:()=>C.__tm?{k:'mon',m:C.__tm}:null, playerDmg:()=>2,
  drawMon:(c,a)=>{ c.n=(c.n||0)+1; }, VER214:'449' },process.argv[2]);
const U=C.window.__vila.u450;
ok('parada curta no golpe comum',U.stop450(false,false,false)===45); ok('crítico para mais',U.stop450(true,false,false)>45); ok('derrubar chefe para mais ainda',U.stop450(false,true,true)>U.stop450(false,true,false));
ok('recua para longe de quem bateu (direita)',JSON.stringify(U.push450(5,5,4,5))==='[1,0]'); ok('recua só na reta',JSON.stringify(U.push450(6,5,4,4))==='[1,0]'&&JSON.stringify(U.push450(5,7,4,4))==='[0,1]');
ok('recuo começa e termina em zero',U.kbOff450(0,false)===0&&U.kbOff450(1,false)===0&&U.kbOff450(.5,false)>6); ok('chefe recua menos',U.kbOff450(.5,true)<U.kbOff450(.5,false));
// golpe no mundo marca o bicho e para o relógio
C.S.ctrl=1; const a={x:5,y:5,hp:3}; C.__now=1000; C.hit63(a,{id:1,x:4,y:5},false);
ok('bicho pisca e recua',a.fl450>1000&&a.kb450&&a.kb450.dx===1,a); ok('relógio parado',U.HS450.until===1045);
C.__now=1020; C.last=1000; C.stepFrame(1020); ok('durante a parada o tempo do jogo não anda',calls[calls.length-1]===0,calls);
C.__now=1100; C.last=1080; C.stepFrame(1100); ok('depois anda normal',calls[calls.length-1]===20,calls);
const b={x:5,y:5,hp:3}; C.hit63(b,{id:2,x:4,y:5},false); ok('golpe de outro jogador não mexe no meu relógio',!b.fl450);
C.__fx=false; U.HS450.until=0; C.hit63({x:1,y:1,hp:1},{id:1,x:0,y:1},false); ok('com efeitos desligados não para',U.HS450.until===0); C.__fx=true;
// câmera lenta
U.slow450(500,.3); C.__now=1200; C.last=1180; C.stepFrame(1200); ok('câmera lenta anda a 30%',Math.abs(calls[calls.length-1]-6)<.01,calls);
// caverna
U.HS450.slowUntil=0; C.DG={px:3,py:3}; C.__tm={x:4,y:3,hp:10}; C.__dmg=2; C.__now=2000; C.dgAction({});
ok('caverna: bicho pisca e recua',C.__tm.fl450>2000&&C.__tm.kb450.dx===1); ok('caverna: relógio para',U.HS450.until>2000);
C.__tm={x:4,y:3,hp:10}; C.__dmg=0; C.__tm.fl450=0; C.dgAction({}); ok('caverna: sem acerto nada muda',!C.__tm.fl450);
// desenho: pisca desenha mais vezes
const cx={save(){},restore(){},translate(){},n:0}; C.__now=3000; C.drawMon(cx,{fl450:3050},0,0); ok('pisca desenha o bicho de novo por cima',cx.n===3,cx.n);
const cy={save(){},restore(){},translate(){ cy.tr=1; },n:0}; C.drawMon(cy,{kb450:{dx:1,dy:0,t0:2950,big:false}},0,0); ok('recuo desloca o desenho',cy.tr===1&&cy.n===1);
ok('versão',C.VER214==='450');
report('golpe com peso 450');
