// Parte 289: mapa legível. Roda sem navegador: tira as funções do mapa do jogo e testa com uma tela de mentira.
// Uso: node test/mapa-289.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'), vm=require('vm');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'), html=fs.readFileSync(FILE,'utf8');
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const fn=name=>{ const i=html.indexOf('function '+name+'('); if(i<0) throw new Error('sem '+name); let j=html.indexOf('{',i), d=0, k=j; for(;k<html.length;k++){ const ch=html[k]; if(ch==='{') d++; else if(ch==='}'){ d--; if(!d) break; } } return html.slice(i,k+1); };
const line=pre=>{ const i=html.indexOf(pre); if(i<0) throw new Error('sem '+pre); return html.slice(i,html.indexOf('\n',i)); };
const src=[line('const ZL289='),line('const MIC289='),line('const MKEY289='),line('const MSKIP289='),line('var MV289='),...['mview289','mzoom289','mitems289','mlayout289','mhit289','openMap','mlabels289'].map(fn)].join('\n');
// tela de mentira: guarda o que foi desenhado
function tela(){ const calls=[]; return { calls, width:560, height:560, fillStyle:'', strokeStyle:'', lineWidth:1, font:'12px x', textAlign:'', textBaseline:'', imageSmoothingEnabled:true,
  save(){}, restore(){}, setTransform(){}, fillRect(){ calls.push('r'); }, strokeRect(){}, beginPath(){}, arc(){ calls.push('arc'); }, fill(){}, stroke(){}, rect(){}, roundRect(){}, moveTo(){}, lineTo(){}, closePath(){}, setLineDash(){},
  fillText(s,x,y){ calls.push(['t',String(s),x,y]); }, measureText(s){ return {width:String(s).length*6.5}; } }; }
const W=112,H=112, cvEl=Object.assign(tela(),{getContext(){ return this; }}), els={mapCanvas:cvEl,mapTitle123:{},mapLeg123:{},mapwrap:{hidden:true}};
const explored=new Uint8Array(W*H), ground=new Uint8Array(W*H).fill(3), obj=new Uint8Array(W*H); for(let y=30;y<80;y++) for(let x=30;x<80;x++) explored[y*W+x]=1; obj[40*W+40]=23;
const blds=[{id:1,type:'casa',x:50,y:50,w:2,h:2,done:true,own:7},{id:2,type:'casa',x:54,y:50,w:2,h:2,done:true,own:8},{id:3,type:'mercado',x:58,y:50,w:2,h:2,done:true},{id:4,type:'fogueira',x:55,y:55,w:1,h:1,done:true},{id:5,type:'armazem',x:60,y:56,w:2,h:2,done:false},{id:6,type:'poste',x:52,y:58,w:1,h:1,done:true},{id:7,type:'guilda',x:64,y:44,w:3,h:3,done:true},{id:8,type:'tipo_novo',x:70,y:70,w:1,h:1,done:true}];
const ents=[{id:7,name:'Ana Lima',x:51,y:53,face:[0,1]},{id:8,name:'Bento Rocha',x:56,y:53}];
const ctx={ Math, W, H, lobby:false, remoteCtrl:new Map(), O:{TREE:1,OAK:11,PINE:15,ROCK:2,ORE:3,GOLD:12,COPPER:16,TIN:17,COAL:18,MARBLE:19,MITHRIL:20,CRYSTAL:13,CLAY:14,HIVE:22,CAVE:23,BUSH:4,BUSHE:5,FLOWER:8,HERB:21,FENCE:9,FARM:25,BLD:7},
  BD:{casa:{n:'Casa',d:'Abriga 3 moradores. Fumaça na chaminé.'},mercado:{n:'Mercado'},fogueira:{n:'Fogueira'},armazem:{n:'Armazém'},poste:{n:'Poste de luz'},guilda:{n:'Guilda dos Exploradores'},tipo_novo:{n:'Coisa nova'}},
  S:{ground,obj,explored,ents,name:'Vila Teste'}, $:id=>els[id], SE:()=>({grass:['#5a8a3a','#5a8a3a'],path:['#a08060'],leaf:['#2f6a3a']}), hash2:()=>.5, blds:()=>blds, me:()=>ents[0], myHouse:p=>blds.find(b=>b.type==='casa'&&b.own===p.id), entOf:id=>ents.find(e=>e.id===id) };
vm.createContext(ctx); vm.runInContext(src+'\nthis.F={mview289,mzoom289,mitems289,mlayout289,mhit289,openMap,mlabels289,get MV(){return MV289},get MLB(){return MLB289},get G(){return MAPG145},ZL:ZL289};',ctx);
const F=ctx.F;
// 1) janela do mapa
const bd={x0:30,y0:30,x1:79,y1:79}, sz0=Math.min(112,Math.max(24,49+5)), oxOld=Math.max(0,Math.min(W-sz0,Math.round((30+79)/2-sz0/2)));
const v1=F.mview289(bd,W,H,1,null,null); ok('sem zoom mostra a mesma área de antes',v1.sz===sz0&&v1.ox===oxOld&&v1.oy===oxOld,{v1,sz0,oxOld});
ok('tela do mapa não passa de 560 px',v1.sz*v1.Z<=560&&v1.Z>=4,v1);
let prev=v1.sz, dentro=true, cresce=true; for(const z of F.ZL.slice(1)){ const v=F.mview289(bd,W,H,z,60,60); if(v.sz>prev) cresce=false; prev=v.sz; if(v.ox<0||v.oy<0||v.ox+v.sz>W||v.oy+v.sz>H||v.sz<22) dentro=false; }
ok('cada nível de zoom mostra menos casas, sem sair do mundo',cresce&&dentro);
const vb=F.mview289(bd,W,H,3.4,2,110); ok('arrastar até a borda para no limite do mundo',vb.ox===0&&vb.oy===W-vb.sz,vb);
const vc=F.mview289(bd,W,H,2.25,60,60); ok('zoom centraliza onde foi pedido',Math.abs(vc.ox+vc.sz/2-60)<=1&&Math.abs(vc.oy+vc.sz/2-60)<=1,vc);
ok('zoom sobe e desce em passos e respeita os limites',F.mzoom289(1,1)===1.5&&F.mzoom289(1.5,-1)===1&&F.mzoom289(1,-1)===1&&F.mzoom289(3.4,1)===3.4);
// 2) o que ganha ícone e nome
const it=F.mitems289(blds,[[40,40]],1,id=>{ const e=ctx.entOf(id); return e?e.name.split(' ')[0]:''; });
const by=n=>it.find(x=>x.n===n);
ok('sua casa aparece como "Sua casa" e vem primeiro',it[0].n==='Sua casa'&&it[0].pr===3,it[0]);
ok('casa de outro morador leva o nome dele',!!by('Casa de Bento'));
ok('obra ainda não pronta avisa (em obra)',!!by('Armazém (em obra)'));
ok('postes de luz não poluem o mapa',!it.some(x=>x.type==='poste'));
ok('caverna aparece com nome',!!by('Caverna'));
ok('prédio sem ícone próprio ganha um ícone genérico',by('Coisa nova')&&by('Coisa nova').ic==='📍');
// 3) nomes sem um cobrir o outro
const meas=s=>s.length*6.5, over=(a,b)=>a.lx<b.lx+b.lw&&a.lx+a.lw>b.lx&&a.ly<b.ly+b.lh&&a.ly+a.lh>b.ly;
for(const Z of [5,8,10,16,25]){ const L=F.mlayout289(it,Z,meas).filter(x=>x.show); let bad=0; for(let i=0;i<L.length;i++) for(let j=i+1;j<L.length;j++) if(over(L[i],L[j])) bad++;
  ok(`zoom ${Z}: nenhum nome cobre outro`,bad===0,{bad}); }
const L8=F.mlayout289(it,8,meas), sh=n=>(L8.find(x=>x.it.n===n)||{}).show;
ok('afastado: sua casa e lugares importantes têm nome',sh('Sua casa')&&sh('Mercado')&&sh('Guilda dos Exploradores'));
ok('afastado: casas dos outros ficam só no ícone',!sh('Casa de Bento'));
const L16=F.mlayout289(it,16,meas); ok('perto: casas dos outros ganham nome',(L16.find(x=>x.it.n==='Casa de Bento')||{}).show);
const vbx={x0:0,y0:0,x1:60*16,y1:52*16}, LV=F.mlayout289(it,16,meas,vbx).filter(x=>x.show); ok('nomes não saem da borda do mapa',LV.every(L=>L.lx>=0&&L.ly>=0&&L.lx+L.lw<=vbx.x1&&L.ly+L.lh<=vbx.y1),LV.map(L=>[L.it.n,L.lx,L.lw]));
// 4) o que está embaixo do cursor
ok('cursor em cima do mercado acha o mercado',(F.mhit289(it,59.2,50.7)||{}).n==='Mercado');
ok('cursor perto da fogueira (1 casa) acha a fogueira',(F.mhit289(it,55.9,55.2)||{}).n==='Fogueira');
ok('cursor no chão vazio não acha nada',F.mhit289(it,45,70)===null);
// 5) desenho de verdade com a tela de mentira
let err=null; try{ F.openMap(); F.mlabels289(); }catch(e){ err=e.message; }
ok('mapa desenha sem erro',!err,err);
ok('mapa abre e guarda a janela',els.mapwrap.hidden===false&&F.G&&F.G.sz>0,F.G);
const txt=cvEl.calls.filter(c=>Array.isArray(c)).map(c=>c[1]);
ok('nomes aparecem no mapa',txt.includes('Sua casa')&&txt.includes('Mercado')&&txt.includes('Caverna'),txt);
ok('ícones aparecem no mapa',txt.includes('💰')&&txt.includes('🔥')&&txt.includes('🕳️'),txt);
ok('lista para clique e dica fica guardada',F.MLB.length>=7,F.MLB.length);
F.MV.z=3.4; F.MV.cx=55; F.MV.cy=52; cvEl.calls.length=0; try{ F.openMap(); F.mlabels289(); }catch(e){ err=e.message; }
ok('com zoom máximo também desenha sem erro',!err&&F.G.sz<=24&&F.G.Z<=25,{err,G:F.G});
ok('com zoom só entra o que está na tela',!F.MLB.some(x=>x.n==='Caverna'));
console.log(`\n${n}/${t} OK`); process.exit(n===t?0:1);
