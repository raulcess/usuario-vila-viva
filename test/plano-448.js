// Parte 448: plano da vila e mudar prédio de lugar. Roda sem navegador. Uso: node test/plano-448.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const W=40,H=40,N=W*H, O={NONE:0,BLD:2,TREE:1};
const idx=(x,y)=>y*W+x, inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H;
const S={day:5,center:{x:20,y:20},obj:new Uint8Array(N),bmap:new Int32Array(N),stock:{madeira:100,tabuas:10},blds:{},ents:[]};
const fits=(x,y,w,h)=>{ for(let yy=y;yy<y+h;yy++)for(let xx=x;xx<x+w;xx++){ if(!inb(xx,yy)||S.obj[idx(xx,yy)]!==O.NONE) return false; } return true; };
const SPOT443=[], WIDE443=[], reqQ=[], draws=[], redraw=[]; let sel=0;
const C=load(['448'],{ W,H,N,O,S,idx,inb,fits,T:16,gctx:{}, R:(c,x,y,w,h,col)=>draws.push(col), redrawArea:(a,b)=>redraw.push([a,b]), SPOT443, WIDE443, reqQ,
  BD:{serraria:{n:'Serraria',cost:{madeira:20,tabuas:6}},casa:{n:'Casa',cost:{madeira:10}},fogueira:{n:'Fogueira'},capela:{n:'Capela',cost:{madeira:200}}},
  blds:()=>Object.values(S.blds), has:(b,c)=>Object.entries(c).every(([k,n])=>(b[k]||0)>=n), pay:(b,c)=>{ for(const k in c) b[k]-=c[k]; }, clear282(){}, HC282:{t:0}, link443:()=>0,
  dirName:(dx,dy)=>dx>0?'a leste':'a oeste', permOf89:id=>id===7?2:1, entOf:id=>({7:{id:7,name:'Gestora',x:5,y:5},8:{id:8,name:'Morador',x:5,y:5}})[id], opRate89:()=>true,
  $:id=>id==='mv448sel'?{value:String(sel)}:null, drawGround(){}, governoHTML:()=>'<p>governo</p>', bldAction:()=>{ C.__b=1; }, reqApply:()=>{ C.__r=1; },
  applyBld:raw=>{ const cur=S.blds[raw.id]; Object.assign(cur,raw); }, setInterval(){}, META:[], snapshot:()=>({}), loadFrom:()=>true, checkSave:r=>JSON.parse(r), VER214:'447' },process.argv[2]);
const U=C.window.__vila.u448;
ok('tipo de área',U.cat448('casa')==='casas'&&U.cat448('fazenda')==='campo'&&U.cat448('serraria')==='oficinas'&&U.cat448('capela')===null);
const Z=[{x:10,y:10,k:'casas'},{x:30,y:30,k:'campo'}];
ok('casa dentro da área de casas ganha',U.zscore448(Z,11,10,'casa')===8); ok('casa dentro do campo perde',U.zscore448(Z,30,31,'casa')===-6);
ok('casa fora: perde um pouco (há área de casas)',U.zscore448(Z,20,20,'casa')===-2); ok('oficina sem área marcada: neutro',U.zscore448(Z,20,20,'serraria')===0);
ok('prédio público evita o campo',U.zscore448(Z,30,30,'capela')===-4); ok('sem plano, nada muda',U.zscore448([],1,1,'casa')===0);
ok('ganchos no planejador',SPOT443.length===1&&WIDE443.length===1);
C.S.zn448=Z; ok('procura larga só se há área do tipo',WIDE443[0]('casa')&&!WIDE443[0]('serraria'));
C.S.zn448=[]; const host={id:1,name:'Ana',x:12,y:12};
ok('marcar área',U.addZone448('oficinas',12,12,'Ana')&&C.S.zn448.length===1&&C.__logs.some(m=>/Ana marcou uma área de oficinas/.test(m)));
U.addZone448('campo',13,12,'Ana'); ok('área colada troca a antiga',C.S.zn448.length===1&&C.S.zn448[0].k==='campo');
for(let k=0;k<12;k++) U.addZone448('casas',k*4%40,30,'Ana'); ok('limite de áreas',C.S.zn448.length===9);
ok('tirar área',U.delZone448(0)&&C.S.zn448.length===8);
ok('limpeza',U.clean448([{x:1,y:1,k:'casas'},{x:1,y:1,k:'x'},{x:99,y:1,k:'campo'},null]).length===1);
draws.length=0; C.S.zn448=[{x:12,y:12,k:'casas'}]; C.drawGround(12,12); ok('bandeira no centro da área',draws.includes('#d67848'));
draws.length=0; C.drawGround(19,12); ok('estaca na borda',draws.length===2); draws.length=0; C.drawGround(15,15); ok('dentro da área sem estaca',draws.length===0);
// mudar prédio
const b={id:3,type:'serraria',x:2,y:2,w:2,h:2,done:true}; S.blds[3]=b; for(let yy=2;yy<4;yy++)for(let xx=2;xx<4;xx++){ S.obj[idx(xx,yy)]=O.BLD; S.bmap[idx(xx,yy)]=3; }
ok('custo: 1/4 do material',JSON.stringify(U.mvCost448('serraria'))==='{"madeira":5,"tabuas":2}');
ok('quem pode mudar',U.movable448(b)&&!U.movable448({type:'fogueira',done:true})&&!U.movable448({type:'casa',done:true,own:5})&&!U.movable448({type:'serraria',done:true,upg:{}}));
const r=U.move448(b,20,20,'Ana'); ok('muda para perto do jogador',r===true&&Math.hypot(b.x-20,b.y-20)<4&&!(20>=b.x&&20<b.x+2&&20>=b.y&&20<b.y+2),[r,b.x,b.y]);
ok('tiles antigos livres e novos ocupados',S.obj[idx(2,2)]===O.NONE&&S.bmap[idx(2,2)]===0&&S.obj[idx(b.x,b.y)]===O.BLD&&S.bmap[idx(b.x,b.y)]===3);
ok('armazém pagou',S.stock.madeira===95&&S.stock.tabuas===8); ok('diário',C.__logs.some(m=>/Ana mudou serraria de lugar/.test(m)));
S.stock.madeira=0; const bx=b.x; ok('sem material não muda',U.move448(b,5,5,'Ana')!==true&&b.x===bx&&S.bmap[idx(b.x,b.y)]===3); S.stock.madeira=100;
for(let y=0;y<H;y++)for(let x=0;x<W;x++) if(S.bmap[idx(x,y)]!==3) S.obj[idx(x,y)]=O.TREE; ok('sem lugar livre: volta como estava',U.move448(b,30,30,'Ana')!==true&&S.obj[idx(b.x,b.y)]===O.BLD&&S.bmap[idx(b.x,b.y)]===3); S.obj.fill(0); for(let yy=b.y;yy<b.y+2;yy++)for(let xx=b.x;xx<b.x+2;xx++) S.obj[idx(xx,yy)]=O.BLD;
// tela e permissões
C.S.mayor=0; let H1=C.governoHTML(host,false); ok('governo mostra o plano para quem hospeda',/Plano da vila/.test(H1)&&/data-b="z448:casas"/.test(H1)&&/Mudar prédio de lugar/.test(H1));
C.S.inside={id:3}; ok('dentro de prédio pede para sair',/Saia do prédio/.test(C.governoHTML(host,true))); C.S.inside=null;
C.bldAction('z448:oficinas',host); ok('botão marca área onde a pessoa está',C.S.zn448.some(z=>z.k==='oficinas'&&z.x===12));
sel=3; const ox=b.x; C.bldAction('mv448',{id:1,name:'Ana',x:30,y:8}); ok('botão muda o prédio escolhido',b.x!==ox&&Math.hypot(b.x-30,b.y-8)<5);
C.bldAction('outro',host); ok('outros botões seguem',C.__b===1);
C.role='guest'; ok('convidado morador não vê os botões',!/data-b="z448/.test(C.governoHTML({id:8},false)));
C.bldAction('z448:casas',{id:8}); ok('convidado morador não pede',!reqQ.length);
C.bldAction('z448:casas',{id:7}); ok('gestor convidado pede ao anfitrião',reqQ.length===1&&reqQ[0][0]==='z448'); C.role='host';
C.S.zn448=[]; C.reqApply(['z448','campo'],7); ok('anfitrião marca na posição do gestor',C.S.zn448.length===1&&C.S.zn448[0].x===5);
C.reqApply(['z448','casas'],8); ok('morador não marca',C.S.zn448.length===1);
C.reqApply(['x'],7); ok('outros pedidos seguem',C.__r===1);
// convidado recebe o prédio mudado
S.bmap[idx(b.x,b.y)]=3; const was=[b.x,b.y]; C.applyBld({id:3,x:1,y:30}); ok('convidado limpa o lugar antigo',S.bmap[idx(was[0],was[1])]===0);
ok('sincroniza e salva',C.META.includes('zn448')&&C.snapshot().zn448.length===1);
C.loadFrom(JSON.stringify({zn448:[{x:3,y:3,k:'casas'},{x:3,y:3,k:'bobagem'}]})); ok('save volta limpo',C.S.zn448.length===1);
ok('versão',C.VER214==='448');
report('plano 448');
