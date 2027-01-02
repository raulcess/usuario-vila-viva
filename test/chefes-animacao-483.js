// Parte 483: animação dos chefes. Roda sem navegador. Uso: node test/chefes-animacao-483.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const drawn=[], bursts=[]; let fx=true;
const C=load(['483'],{ drawMon:(c,a,X,Y)=>drawn.push([a.kind,X,Y,c.filter||'']), monMax:a=>a.max||20, fxOn63:()=>fx, burst63:(x,y,cols)=>bursts.push(cols[0]), VER214:'482', pf902:(c,f,X,Y,fn)=>{ c.filter=f; fn(c,X,Y); c.filter=''; } },process.argv[2]);
const U=C.window.__vila.u483;
ok('quem anima: chefe, dragão e os grandes do mundo',U.big483({boss:true})&&U.big483({dragon:1})&&U.big483({kind:'grifo'})&&!U.big483({kind:'javali'}));
ok('preparando golpe',U.prep483({pend481:{}},false)&&U.prep483({pend456:{}},false)&&U.prep483({boss:true},true)&&!U.prep483({boss:true},false));
ok('furioso',U.fury483({fu455:1})&&U.fury483({hp:4,max:10},10)&&!U.fury483({hp:6},10));
const p0=U.pose483(0,null,false,false), p1=U.pose483(1,.1,false,false), p2=U.pose483(1,null,true,false), p3=U.pose483(.2,null,false,true);
ok('respira e surge pequeno',p0.sy===1&&p1.sx<.8&&p1.al<1&&U.pose483(1,1,false,false).sx===1);
ok('antes do golpe encolhe e alarga',p2.sx>1&&p2.sy<1);
ok('tonto balança',p3.rot!==0&&p0.rot===0);
const ops=[]; const c={save(){},restore(){},translate:(x,y)=>ops.push(['t',x,y]),rotate(){},scale:(x,y)=>ops.push(['s',x,y]),filter:'',globalAlpha:1};
C.__now=5000; C.drawMon(c,{kind:'troll',boss:true,hp:20,max:20,x:3,y:3},10,20,false,1); ok('desenha o chefe no lugar certo',drawn[0][0]==='troll'&&ops[0][1]===18&&ops[0][2]===35);
C.__now=9000; C.drawMon(c,{kind:'troll',boss:true,hp:5,max:20,x:3,y:3,ap483:0},0,0,false,1); ok('furioso: brilho vermelho e faíscas da cor dele',/drop-shadow/.test(drawn[1][3])&&bursts[0]==='#d8ecff');
fx=false; c.filter=''; C.__now=12000; C.drawMon(c,{kind:'troll',boss:true,hp:5,max:20,x:3,y:3,ap483:0},0,0,false,1); ok('sem efeitos: sem faísca nem brilho',bursts.length===1&&!/drop-shadow/.test(drawn[2][3]));
C.drawMon(c,{kind:'javali',x:1,y:1},4,4,false,1); ok('bicho comum não muda',drawn[3][1]===4&&drawn[3][2]===4);
ok('versão',C.VER214==='483');
report('chefes animação 483');
