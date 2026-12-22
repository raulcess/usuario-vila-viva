// Parte 322: sombras que seguem o sol. Roda sem navegador.
const {ok,fn,line,run,fim,html,tela}=require('./lib-29x');
const W=10,H=10, ground=new Uint8Array(W*H).fill(3); let hr=9, dk=0;
const S={inside:null,ground,ents:[{id:1,x:3,y:3,fx:3,fy:3,moveP:1,prof:'lenhador'},{id:2,x:5,y:5,fx:5,fy:5,moveP:1,prof:'crianca'}],animals:[{id:9,kind:'ovelha',x:7,y:7,fx:7,fy:7,moveP:1},{id:10,kind:'lobisomem',x:8,y:8,fx:8,fy:8,moveP:1}]};
const F=run(['sun322','oval322','draw322'].map(fn).join('\n')+'\n'+line('const K318='),{Math,W,H,T:16,S,DG:null,G:{WATER:1},PROF:{lenhador:{},crianca:{child:true}},MON:{lobisomem:{}},GAME:{},CS:.8,
  inb:(x,y)=>x>=0&&y>=0&&x<W&&y<H,idx:(x,y)=>y*W+x,entPos:e=>[e.x,e.y],hid51:()=>false,hour:()=>hr,darkness:()=>dk},['sun322','oval322','draw322']);
const m=F.sun322(8,0), a=F.sun322(18,0), n=F.sun322(13,0), nt=F.sun322(23,.62);
ok('de manhã a sombra vai para a esquerda e à tarde para a direita, igual às árvores e casas',m.dx<0&&a.dx>0,{m,a});
ok('ao meio-dia a sombra fica curta e embaixo',Math.abs(n.dx)<.01&&n.rx<m.rx&&n.rx<a.rx);
ok('de noite fica só uma sombrinha redonda e fraca',nt.dx===0&&nt.a<m.a);
const ov=F.oval322(10,20,5); ok('oval tem 3 linhas, a do meio mais larga',ov.length===3&&ov[1][2]>ov[0][2]&&ov[1][2]>ov[2][2]);
const c=tela(); F.draw322(c,0,0,0,9,9); const rows=c.calls.filter(k=>k[0]==='r');
ok('adulto, criança e ovelha ganham sombra (3 linhas cada); monstro fica com a dele',rows.length===9,{n:rows.length});
ok('sombra da criança é menor que a do adulto',(()=>{ const w=y=>Math.max(...rows.filter(r=>Math.round(r[2])===y).map(r=>r[3])); return w(3*16+15)>w(5*16+15); })());
ok('o desenho das pessoas não tem mais a sombra riscada (sombra vai para o chão)',/if\(!\(typeof SHD322!=='undefined'&&SHD322\)\)\{ R\(10,29,12,2/.test(html)&&/SHD318=false/.test(html));
fim('sombras 322');
