// Parte 288: personagem mais detalhado. Roda sem navegador: tira as funções de desenho do jogo e desenha numa tela de mentira.
// Uso: node test/personagem-288.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'), vm=require('vm');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'), html=fs.readFileSync(FILE,'utf8');
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const fn=name=>{ const i=html.indexOf('function '+name+'('); if(i<0) throw new Error('sem '+name); let j=html.indexOf('{',i), d=0, k=j; for(;k<html.length;k++){ const ch=html[k]; if(ch==='{') d++; else if(ch==='}'){ d--; if(!d) break; } } return html.slice(i,k+1); };
const src=['shade111','mat122','held122','hstyle125','pants125','hd125','fr288','hd288'].map(fn).join('\n');
const parse=s=>{ s=String(s).trim(); if(s[0]==='#'){ const v=parseInt(s.slice(1),16); return [v>>16,(v>>8)&255,v&255,1]; } const p=s.match(/\(([^)]+)\)/)[1].split(',').map(Number); return [p[0],p[1],p[2],p[3]==null?1:p[3]]; };
function tela(){ const W=48,H=48,d=new Uint8ClampedArray(W*H*4); let M=[1,0,0,1,8,12]; const st=[]; let out=0;
  return { d, out:()=>out, fillStyle:'#000', font:'', save(){st.push(M.slice());}, restore(){M=st.pop();}, translate(x,y){M[4]+=M[0]*x; M[5]+=M[3]*y;}, scale(x,y){M[0]*=x; M[3]*=y;}, fillText(){},
    fillRect(x,y,w,h){ const [r,g,b,a]=parse(this.fillStyle); let x0=M[0]*x+M[4],x1=M[0]*(x+w)+M[4],y0=M[3]*y+M[5],y1=M[3]*(y+h)+M[5]; if(x0>x1)[x0,x1]=[x1,x0]; if(y0>y1)[y0,y1]=[y1,y0];
      for(let yy=Math.round(y0);yy<Math.round(y1);yy++) for(let xx=Math.round(x0);xx<Math.round(x1);xx++){ if(xx<0||yy<0||xx>=W||yy>=H){ out++; continue; } const q=(yy*W+xx)*4; d[q]=r*a+d[q]*(1-a); d[q+1]=g*a+d[q+1]*(1-a); d[q+2]=b*a+d[q+2]*(1-a); d[q+3]=Math.max(d[q+3],a*255); } } }; }
const ctx={ S:{mayor:-1}, MAT111:[[/aco/,'#cdd5de'],[/ferro/,'#98a2ad'],[/couro/,'#8a5a32']], TIERC111:[], Math,
  ITEMS:{armadura_ferro:{slot:'roupa',tier:2},manto_dunas:{slot:'roupa',col:'#d8b070'},chapeu_palha:{slot:'chapeu',col:'#d8b860'},coroa_areia:{slot:'chapeu',col:'#e8c050'},gorro:{slot:'chapeu',col:'#c04040'},
    machado_ferro:{slot:'machado',tier:2},espada_aco:{slot:'arma',tier:3},nucleo_tita:{slot:'arma'},vara:{slot:'vara'},mochila_couro:{slot:'bolsa'},botas_brejo:{slot:'botas',col:'#4a6a3a'},botas_couro:{slot:'botas'},lampiao:{slot:'luz'}},
  PROF:{lenhador:{shirt:'#b8463a'},guarda:{shirt:'#8d9098'},pescador:{shirt:'#3d5a80'},chef:{shirt:'#e8e4d8'},bardo:{shirt:'#8a3a9a'}} };
vm.createContext(ctx); vm.runInContext(src+'\nthis.hd125=hd125; this.hd288=hd288; this.fr288=fr288;',ctx);
const draw=(f,e,time)=>{ const c=tela(); ctx[f](c,e,time||0); return c; };
const px=c=>{ let k=0; for(let i=3;i<c.d.length;i+=4) if(c.d[i]>0) k++; return k; };
const same=(a,b)=>{ for(let i=0;i<a.d.length;i++) if(a.d[i]!==b.d[i]) return false; return true; };
const has=(c,hex)=>{ const [r,g,b]=parse(hex); for(let i=0;i<c.d.length;i+=4) if(c.d[i+3]===255&&c.d[i]===r&&c.d[i+1]===g&&c.d[i+2]===b) return true; return false; };
// 1) todas as combinações desenham sem erro, dentro da tela e diferente do desenho antigo
const EQS=[{},{roupa:'armadura_ferro',bolsa:'mochila_couro',machado:'machado_ferro'},{roupa:'manto_dunas',chapeu:'coroa_areia',arma:'nucleo_tita',botas:'botas_brejo'},{chapeu:'chapeu_palha',arma:'espada_aco',luz:'lampiao'},{chapeu:'gorro',vara:'vara',botas:'botas_couro'}];
const FACES=[[0,1],[0,-1],[1,0],[-1,0]], PROFS=Object.keys(ctx.PROF);
let errs=[], fora=0, iguais=0, vazios=0, tot=0;
for(let hs=0;hs<5;hs++) for(const fem of [0,1]) for(const face of FACES) for(const moveP of [1,.4,.6]) EQS.forEach((equip,qi)=>{ const e={id:tot+1,hs,fem,face,moveP,equip,prof:PROFS[tot%PROFS.length],skin:'#c98e60',hair:'#4a2e1a'}; tot++;
  try{ const a=draw('hd288',e,0.3), b=draw('hd125',e,0.3); if(a.out()) fora++; if(same(a,b)) iguais++; if(px(a)<150) vazios++; }catch(err){ errs.push(err.message); } });
ok(`desenha ${tot} combinações sem erro`,!errs.length,errs.slice(0,3));
ok('nada sai da área do boneco',fora===0,{fora});
ok('todas ficam diferentes do desenho da Parte 125',iguais===0,{iguais});
ok('nenhum boneco sai vazio ou cortado',vazios===0,{vazios});
// 2) respiração e piscar
const P={id:7,hs:0,face:[0,1],moveP:1,prof:'lenhador',skin:'#e0b089',hair:'#4a2e1a'};
const frs=new Set(); for(let k=0;k<200;k++) frs.add(ctx.fr288(P,k*.05)); ok('parado respira e pisca (4 quadros)',frs.size===4,[...frs]);
const W={...P,moveP:.4}; let wb=0; for(let k=0;k<200;k++) if(ctx.fr288(W,k*.05)>>1) wb++; ok('andando não respira (só o passo mexe)',wb===0,{wb});
ok('dormindo não respira',(()=>{ for(let k=0;k<200;k++) if(ctx.fr288({...P,state:'sleep'},k*.05)>>1) return false; return true; })());
ok('mesmo tempo dá o mesmo quadro (cache da Parte 117 continua certo)',ctx.fr288(P,12.34)===ctx.fr288(P,12.34));
let t0=-1,t1=-1; for(let k=0;k<400&&(t0<0||t1<0);k++){ const f=ctx.fr288(P,k*.05); if(f===0&&t0<0) t0=k*.05; if(f===2&&t1<0) t1=k*.05; }
ok('o quadro de respiração muda o desenho',!same(draw('hd288',P,t0),draw('hd288',P,t1)));
// 3) rosto: olho com brilho, sobrancelha, boca visível também com barba
const fr=draw('hd288',P,t0); ok('olho tem brilho branco',has(fr,'#f6f1ea'));
const bd=draw('hd288',{...P,hs:4,hair:'#2a1c12'},t0); ok('barba não cobre a boca',has(bd,'#9a4a3e'));
ok('de costas não mostra olho',!has(draw('hd288',{...P,face:[0,-1]},t0),'#f6f1ea'));
// 4) itens das regiões
ok('Botas do Brejo saem verdes',has(draw('hd288',{...P,equip:{botas:'botas_brejo'}},t0),ctx.shade111('#4a6a3a',.8)));
const pt=draw('hd288',{...P,equip:{arma:'nucleo_tita'}},t0); ok('Punhos do Titã aparecem nas mãos',has(pt,'#c8502a'));
ok('Punhos do Titã não viram espada',!has(pt,'#6a4424'));
ok('espada comum continua com cabo',has(draw('hd288',{...P,equip:{arma:'espada_aco'}},t0),'#6a4424'));
// 5) o jogo liga a parte: troca o desenho e põe o quadro na chave do cache
ok('o jogo usa o desenho novo',/hd125=hd288/.test(html));
ok('a chave do cache leva o quadro de respiração',/pkey117=function\(e\)\{ const k=k0\(e\); return k\?k\+'\|f'\+fr288\(e,T288\)/.test(html));
console.log(`${n}/${t} ${n===t?'OK personagem 288':'FALHOU personagem 288'}`); process.exit(n===t?0:1);
