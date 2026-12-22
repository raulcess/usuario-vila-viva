// Parte 294: legenda do mapa que filtra. Uso: node test/legenda-294.js [caminho/vila-viva.html]
const {html,ok,fn,line,tela,run,fim}=require('./lib-29x.js');
const W=112,H=112, cv=Object.assign(tela(),{width:560,height:560,getContext(){ return this; }}), els={mapCanvas:cv,mapTitle123:{},mapLeg123:{},mapwrap:{hidden:true}};
const explored=new Uint8Array(W*H), ground=new Uint8Array(W*H).fill(3), obj=new Uint8Array(W*H); for(let y=30;y<80;y++) for(let x=30;x<80;x++) explored[y*W+x]=1; obj[40*W+40]=23; for(let i=0;i<30;i++) obj[(35+i)*W+33]=1;
const blds=[{id:1,type:'casa',x:50,y:50,w:2,h:2,done:true,own:7},{id:2,type:'casa',x:54,y:50,w:2,h:2,done:true,own:8},{id:3,type:'mercado',x:58,y:50,w:3,h:2,done:true},{id:4,type:'horta',x:60,y:60,w:3,h:3,done:true},{id:5,type:'fogueira',x:55,y:55,w:1,h:1,done:true}];
const ents=[{id:7,name:'Ana Lima',x:51,y:53,face:[0,1]},{id:8,name:'Bento Rocha',x:56,y:53},{id:9,name:'Caio',x:57,y:57}];
const ctx={Math,Set,Object,W,H,lobby:false,remoteCtrl:new Map([[9,{}]]),PREF:{},savePref(){},O:{TREE:1,OAK:11,PINE:15,ROCK:2,ORE:3,GOLD:12,COPPER:16,TIN:17,COAL:18,MARBLE:19,MITHRIL:20,CRYSTAL:13,CLAY:14,HIVE:22,CAVE:23,BUSH:4,BUSHE:5,FLOWER:8,HERB:21,FENCE:9,FARM:25,BLD:7},
  BD:{casa:{n:'Casa'},mercado:{n:'Mercado'},horta:{n:'Horta'},fogueira:{n:'Fogueira'}},S:{ground,obj,explored,ents,name:'Vila'},$:i=>els[i],SE:()=>({grass:['#5a8a3a','#5a8a3a'],path:['#a08060'],leaf:['#2f6a3a']}),hash2:()=>.5,blds:()=>blds,me:()=>ents[0],myHouse:p=>blds.find(b=>b.type==='casa'&&b.own===p.id),entOf:id=>ents.find(e=>e.id===id)};
const src=[line('const ZL289='),line('const MIC289='),line('const MKEY289='),line('const MSKIP289='),line('var MV289='),line('const MFC294='),line('const MFL294='),line('var MF294='),...['mview289','mzoom289','mitems289','mlayout289','mhit289','openMap','mlabels289','mfOn294','mfB294','mfE294','mfToggle294'].map(fn)].join('\n');
const F=run(src,ctx,['openMap','mlabels289','mfOn294','mfB294','mfE294','mfToggle294','get MLB(){return MLB289}','get MF(){return MF294}']);
const draw=()=>{ cv.calls.length=0; F.openMap(); F.mlabels289(); return cv.calls; };
const cnt=(calls,col)=>calls.filter(c=>c[0]==='r'&&c[5]===col).length, txt=calls=>calls.filter(c=>c[0]==='t').map(c=>c[1]);
let c0=draw(); const casas0=cnt(c0,'#c0773e'), arv0=cnt(c0,'#2f6a3a'), mor0=c0.filter(c=>c[0]==='r'&&c[5]==='rgba(244,232,207,.85)').length;
ok('tudo ligado: casas, árvores e moradores aparecem',casas0>0&&arv0>0&&mor0===1,{casas0,arv0,mor0});
F.mfToggle294('casas'); let c1=draw(); ok('desligar Casas tira as casas do mapa',cnt(c1,'#c0773e')===0&&!txt(c1).includes('Sua casa'),txt(c1));
ok('e as casas não respondem ao clique',!F.MLB.some(x=>x.type==='casa'));
ok('o resto continua',txt(c1).includes('Mercado'));
F.mfToggle294('casas'); F.mfToggle294('natureza'); let c2=draw(); ok('desligar Árvores e pedras esconde as árvores',cnt(c2,'#2f6a3a')===0&&cnt(c2,'#c0773e')>0);
F.mfToggle294('natureza'); F.mfToggle294('moradores'); let c3=draw(); ok('desligar Moradores some com os moradores, jogadores ficam',c3.filter(c=>c[0]==='r'&&c[5]==='rgba(244,232,207,.85)').length===0&&c3.some(c=>c[0]==='r'&&c[5]==='#6ab0ff'));
F.mfToggle294('moradores'); F.mfToggle294('nomes'); let c4=draw(); ok('desligar Nomes deixa só os ícones',!txt(c4).includes('Mercado')&&txt(c4).includes('💰'),txt(c4));
F.mfToggle294('comercio'); let c5=draw(); ok('desligar Comércio tira o mercado',!txt(c5).includes('💰')&&cnt(c5,'#e0b84a')===0);
ok('escolha fica guardada nas preferências',ctx.PREF.mf294&&ctx.PREF.mf294.nomes===0&&ctx.PREF.mf294.comercio===0,ctx.PREF.mf294);
F.mfToggle294('nomes'); F.mfToggle294('comercio'); ok('ligar de novo volta ao normal',Object.keys(F.MF).length===0&&txt(draw()).includes('Mercado'));
F.mfToggle294('xyz'); ok('nome de filtro desconhecido não quebra',Object.keys(F.MF).length===0);
ok('legenda vira botões (clique e teclado)',html.includes("leg.addEventListener('click',ev=>{ ev.stopPropagation(); act(ev.target); });")&&html.includes("sp.setAttribute('role','button')"));
fim('legenda 294');
