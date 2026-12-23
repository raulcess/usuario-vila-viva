// Parte 337: temas por caverna. Roda sem navegador.
// Uso: node test/masmorra-337.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'), vm=require('vm');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'), html=fs.readFileSync(FILE,'utf8');
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const fn=name=>{ const i=html.indexOf('function '+name+'('); if(i<0) throw new Error('sem '+name); let j=html.indexOf('{',i), d=0, k=j; for(;k<html.length;k++){ const ch=html[k]; if(ch==='{') d++; else if(ch==='}'){ d--; if(!d) break; } } return html.slice(i,k+1); };
const blockOf=(pre,end)=>{ const i=html.indexOf(pre); return html.slice(i,html.indexOf(end,i)); };
const sc=html.slice(html.lastIndexOf('<script>')+8,html.lastIndexOf('</script>')); try{ new vm.Script(sc); ok('script do jogo compila',true); }catch(e){ ok('script do jogo compila',false,e.message); }
let calls=0; const C={Math,T:16,R:()=>{ calls++; }}; vm.createContext(C);
vm.runInContext([fn('hash2'),fn('cave335'),blockOf('const TH337=','\nvar DEC337'),'var DEC337=[];',fn('theme337'),fn('pal337'),blockOf('const hk337=','\n'),fn('deco337'),blockOf('const GL337=','\n'),fn('glow337'),fn('draw337'),
  'this.th=theme337;this.pal=pal337;this.deco=deco337;this.glow=glow337;this.draw=draw337;this.TH=TH337;this.hk=hk337;'].join('\n'),C);
const M={'Caverna Gelada':'gelo','Gruta do Cristal':'cristal','Toca das Aranhas':'aranha','Fenda dos Ossos':'ossos','Furna Escura':'musgo','Gruta Esquecida':'ruinas','Caverna Funda':'agua','Mina abandonada do Eco':'mina','Mina abandonada Gelada':'gelo','Gruta do Vento':'pedra','Toca do Eco':'pedra'};
ok('cada nome vira o tema certo (e os outros ficam de pedra)',Object.entries(M).every(([k,v])=>C.th(k)===v),Object.keys(M).map(k=>C.th(k)));
ok('todo tema tem cores de chão, parede e escuridão',Object.values(C.TH).every(p=>p.floor.length===2&&p.wall&&p.face&&p.bg&&/^\d+,\d+,\d+$/.test(p.dk)));
ok('tema de pedra mantém as cores de antes',C.TH.pedra.floor[0]==='#4a423b'&&C.TH.pedra.wall==='#1c1815'&&C.TH.pedra.bg==='#07060a');
ok('caverna comum usa a paleta do tema; expedição não',C.pal({ci:{n:'x',t:1},th337:'gelo'})===C.TH.gelo&&C.pal({ci:{xp:'a'},exp:'a',th337:'gelo'})===null);
// andar de teste
const w=20,h=12,T0=new Uint8Array(w*h); for(let y=2;y<10;y++) for(let x=2;x<18;x++) T0[y*w+x]=1;
const mk=th=>({ci:{t:2},floor:2,w,h,t:T0,obj:new Map(),th337:th});
ok('cristal e musgo trazem luz própria; pedra não',C.glow(mk('cristal')).length>0&&C.glow(mk('musgo')).length>0&&C.glow(mk('pedra')).length===0);
ok('luzes do tema saem iguais para todos (mesmo andar)',JSON.stringify(C.glow(mk('cristal')))===JSON.stringify(C.glow(mk('cristal'))));
let err=null, kinds=new Set(); for(const th of Object.keys(C.TH)){ const D=mk(th); for(let y=0;y<h;y++) for(let x=0;x<w;x++){ const i=y*w+x, fl=!!T0[i], fc=!fl&&y+1<h&&!!T0[i+w]; const k=C.deco(th,C.hk(D,x,y),fl,fc); if(k) kinds.add(k); try{ C.draw({},D,i,x,y,x*16,y*16,fl,null,1.5); }catch(e){ err=th+': '+e.message; } } }
ok('desenha todos os temas sem erro',!err,err);
ok('usa todos os enfeites (neve, cristal, teia, ovos, osso, crânio, musgo, laje, coluna, tijolo, poça, carrinho…)',['neve','estal','crist_g','teia','ovos','osso','cranio','nicho','musgo','musgo_g','laje','coluna','tijolo','poca','escorre','carrinho','tabuas'].every(k=>kinds.has(k)),[...kinds]);
ok('enfeites realmente desenham',calls>200,calls);
const c0=calls; C.draw({},mk('gelo'),3*w+3,3,3,48,48,true,{k:'chest'},1); ok('não desenha enfeite de chão em cima de baú',calls===c0);
// ligações no desenho da caverna
ok('dgRender usa a paleta do tema para fundo, chão e parede',html.includes("try{ PAL=pal337(D)||PAL; }catch(e){}")&&html.includes('ctx.fillStyle=PAL.bg;')&&html.includes('R(c,X,Y,T,T,a<.5?PAL.floor[0]:PAL.floor[1])')&&html.includes('R(c,X,Y,T,T,PAL.wall); if(face){ R(c,X,Y+8,T,8,PAL.face)'));
ok('enfeites desenhados no chão e na parede, antes dos objetos',(html.match(/if\(PAL\.decs\) for\(const f of PAL\.decs\)\{ try\{ f\(c,D,i,x,y,X,Y,(true|false),o,time\); \}catch\(e\)\{\} \}/g)||[]).length===2);
ok('mina troca tocha por lampião',html.includes("if(o&&o.k==='torch'){ if(PAL.lamp){"));
const blk=blockOf('// ===== Parte 337','// ===== Parte 284: save');
ok('tema decidido ao gerar o andar e luz do tema somada ao entrar no andar',/F\.th337=ci&&!ci\.xp\?theme337\(ci\.n\):null/.test(blk)&&/DG\.lt335=\(DG\.lt335\|\|\[\]\)\.concat\(glow337\(DG\)\)/.test(blk));
ok('mapa do lugar pinta com as cores do tema',/plan332=function\(D,o\)/.test(blk));
ok('sem eval no código',!/\beval\(/.test(blk));
console.log(`${n}/${t} ${n===t?'OK masmorra 337':'FALHOU masmorra 337'}`); process.exit(n===t?0:1);
