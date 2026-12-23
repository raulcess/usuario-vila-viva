// Parte 327: mais personalização. Roda sem navegador: tira o desenho do boneco e a tela de visual do jogo e desenha numa tela de mentira.
// Uso: node test/visual-327.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'), vm=require('vm');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'), html=fs.readFileSync(FILE,'utf8');
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const fn=name=>{ const i=html.indexOf('function '+name+'('); if(i<0) throw new Error('sem '+name); let j=html.indexOf('{',i), d=0, k=j; for(;k<html.length;k++){ const ch=html[k]; if(ch==='{') d++; else if(ch==='}'){ d--; if(!d) break; } } return html.slice(i,k+1); };
const vr=name=>{ const i=html.indexOf('var '+name+'='); if(i<0) throw new Error('sem '+name); return html.slice(i,html.indexOf(';\n',i)+1); };
const line=re=>{ const m=html.match(re); if(!m) throw new Error('sem '+re); return m[0]; };
const src=['shade111','mat122','held122','hstyle125','pants125','fr288','hd288','hex327','ap327','sh327','lk327','ov327','look327','rand327','clean327','lookTxt327'].map(fn).join('\n')+'\n'+
  ['EYE327','SKIN327','HAIR327','HS327','BD327','RC327','PC327','F327'].map(vr).join('\n')+'\n'+
  line(/const h0=hstyle125; hstyle125=function\(e\)\{[^\n]*?return h0\(e\); \};/)+'\n'+line(/const p0=pants125; pants125=function\(e\)\{ return ap327\(e\)\.pc\|\|p0\(e\); \};/);
const parse=s=>{ s=String(s).trim(); if(s[0]==='#'){ const v=parseInt(s.slice(1),16); return [v>>16,(v>>8)&255,v&255,1]; } const p=s.match(/\(([^)]+)\)/)[1].split(',').map(Number); return [p[0],p[1],p[2],p[3]==null?1:p[3]]; };
function tela(){ const W=48,H=48,d=new Uint8ClampedArray(W*H*4); let M=[1,0,0,1,8,12]; const st=[]; let out=0;
  const box=(x,y,w,h,f)=>{ let x0=M[0]*x+M[4],x1=M[0]*(x+w)+M[4],y0=M[3]*y+M[5],y1=M[3]*(y+h)+M[5]; if(x0>x1)[x0,x1]=[x1,x0]; if(y0>y1)[y0,y1]=[y1,y0]; for(let yy=Math.round(y0);yy<Math.round(y1);yy++) for(let xx=Math.round(x0);xx<Math.round(x1);xx++){ if(xx<0||yy<0||xx>=W||yy>=H){ out++; continue; } f((yy*W+xx)*4); } };
  return { d, out:()=>out, fillStyle:'#000', font:'', save(){st.push(M.slice());}, restore(){M=st.pop();}, translate(x,y){M[4]+=M[0]*x; M[5]+=M[3]*y;}, scale(x,y){M[0]*=x; M[3]*=y;}, fillText(){},
    clearRect(x,y,w,h){ box(x,y,w,h,q=>{ d[q]=d[q+1]=d[q+2]=d[q+3]=0; }); },
    fillRect(x,y,w,h){ const [r,g,b,a]=parse(this.fillStyle); box(x,y,w,h,q=>{ d[q]=r*a+d[q]*(1-a); d[q+1]=g*a+d[q+1]*(1-a); d[q+2]=b*a+d[q+2]*(1-a); d[q+3]=Math.max(d[q+3],a*255); }); } }; }
const ctx={ S:{mayor:-1}, MAT111:[[/couro/,'#8a5a32']], TIERC111:[], Math, JSON, SKIN:['#f1c9a0','#e0b089','#c98e60','#a46a42','#7a4a2c','#5a3520'], HAIR164:()=>['#161616','#2a1c12','#4a2e1a','#7a4a24','#8a3a1e','#c99a52','#e3c27a','#d8d0c0'],
  ITEMS:{gorro:{slot:'chapeu',col:'#c04040'},armadura_ferro:{slot:'roupa',tier:2}}, PROF:{lenhador:{shirt:'#b8463a'},pescador:{shirt:'#3d5a80'},guarda:{shirt:'#8d9098'}} };
vm.createContext(ctx); vm.runInContext(src+'\nObject.assign(this,{hd288,ov327,ap327,look327,rand327,clean327,lookTxt327,hstyle125,pants125,EYE327,HS327,RC327,PC327,SKIN327,HAIR327});',ctx);
const draw=(e,time,noov)=>{ const c=tela(); const sv=ctx.ov327; if(noov) ctx.ov327=undefined; try{ ctx.hd288(c,e,time||0); } finally{ ctx.ov327=sv; } return c; };
const px=c=>{ let k=0; for(let i=3;i<c.d.length;i+=4) if(c.d[i]>0) k++; return k; };
const same=(a,b)=>{ for(let i=0;i<a.d.length;i++) if(a.d[i]!==b.d[i]) return false; return true; };
const cnt=(c,hex)=>{ const [r,g,b]=parse(hex); let k=0; for(let i=0;i<c.d.length;i+=4) if(c.d[i+3]===255&&c.d[i]===r&&c.d[i+1]===g&&c.d[i+2]===b) k++; return k; };
const rowHas=(c,hex,y)=>{ const [r,g,b]=parse(hex); for(let x=0;x<48;x++){ const q=((y+12)*48+x+8)*4; if(c.d[q+3]===255&&c.d[q]===r&&c.d[q+1]===g&&c.d[q+2]===b) return true; } return false; };
// 1) todas as combinações novas desenham sem erro e dentro da área
const FACES=[[0,1],[0,-1],[1,0],[-1,0]]; let errs=[], fora=0, vazios=0, tot=0;
for(let hs=0;hs<10;hs++) for(const fem of [0,1]) for(const face of FACES) for(const moveP of [1,.4]) for(let bd=0;bd<4;bd++) for(const mk of [0,1,2]){ tot++;
  const e={id:tot,hs,fem,face,moveP,bd327:bd,mk327:mk,ey327:'#3a6aa8',rc327:'#5a8a3a',pc327:'#2a2a2a',prof:'lenhador',skin:'#c98e60',hair:'#8a3a1e',equip:tot%7?{}:{chapeu:'gorro'}};
  try{ const c=draw(e,0.3); if(c.out()) fora++; if(px(c)<150) vazios++; }catch(err){ errs.push(err.message); } }
ok(`desenha ${tot} combinações sem erro`,!errs.length,errs.slice(0,3)); ok('nada sai da área do boneco',fora===0,{fora}); ok('nenhum boneco sai vazio',vazios===0,{vazios});
// 2) quem não escolheu nada fica igual a antes
let dif=0; for(let hs=0;hs<5;hs++) for(const face of FACES) for(const fem of [0,1]){ const e={id:5,hs,fem,face,moveP:1,prof:'pescador',skin:'#e0b089',hair:'#2a1c12'}; if(!same(draw(e,.3),draw(e,.3,true))) dif++; }
ok('sem campos novos o boneco sai igual ao da Parte 288',dif===0,{dif});
// 3) cada escolha muda o desenho
const B={id:9,hs:0,fem:0,face:[0,1],moveP:1,prof:'lenhador',skin:'#e0b089',hair:'#4a2e1a'}, t0=0.3;
[5,6,7,8,9].forEach(h=>ok(`penteado ${ctx.HS327.find(x=>x[1]===h)[0]} é diferente do curto`,!same(draw({...B,hs:h},t0),draw(B,t0))));
ok('penteado escolhido acima de 4 vale (antes cortava em 4)',ctx.hstyle125({hs:7})===7&&ctx.hstyle125({hs:4})===4&&ctx.hstyle125({hs:12})===4);
const bald=draw({...B,hs:7},t0); ok('careca não tem cabelo no alto da cabeça',[0,1,2,3,4].every(y=>!rowHas(bald,'#4a2e1a',y))&&[1,2].some(y=>rowHas(draw(B,t0),'#4a2e1a',y)));
ok('moicano tem crista no meio',rowHas(draw({...B,hs:9},t0),'#4a2e1a',0));
ok('olho azul aparece de frente',cnt(draw({...B,ey327:'#3a6aa8'},t0),'#3a6aa8')===2); ok('olho azul aparece de lado',cnt(draw({...B,face:[1,0],ey327:'#3a6aa8'},t0),'#3a6aa8')===1);
ok('de costas não mostra olho',cnt(draw({...B,face:[0,-1],ey327:'#3a6aa8'},t0),'#3a6aa8')===0);
for(let bd=1;bd<4;bd++) ok(`${['','barba','bigode','cavanhaque'][bd]} muda o rosto e a boca continua visível`,!same(draw({...B,bd327:bd},t0),draw(B,t0))&&(bd!==1||cnt(draw({...B,bd327:1},t0),'#9a4a3e')>0));
ok('sardas e pinta mudam o rosto',!same(draw({...B,mk327:1},t0),draw(B,t0))&&!same(draw({...B,mk327:2},t0),draw({...B,mk327:1},t0)));
ok('camisa escolhida aparece no lugar da cor do ofício',cnt(draw({...B,rc327:'#5a8a3a'},t0),'#5a8a3a')>20&&cnt(draw({...B,rc327:'#5a8a3a'},t0),'#b8463a')===0);
ok('armadura continua por cima da camisa escolhida',cnt(draw({...B,rc327:'#5a8a3a',equip:{roupa:'armadura_ferro'}},t0),'#5a8a3a')===0);
ok('calça escolhida aparece',cnt(draw({...B,pc327:'#7a6a50'},t0),'#7a6a50')>8&&ctx.pants125({prof:'lenhador'})==='#4a3a2a');
// 4) tela de visual
const b={fem:false,hs:7,skin:'#3e2416',hair:'#b8562a',ey327:'#3f7a3a',bd327:2,mk327:1,rc327:'',pc327:'#2a2a2a'}, h=ctx.look327(b);
ok('visual em três grupos: rosto, cabelo, roupa',/<h4>Rosto<\/h4>/.test(h)&&/<h4>Cabelo<\/h4>/.test(h)&&/<h4>Roupa<\/h4>/.test(h));
ok('8 tons de pele, 11 cores de cabelo, 6 de olhos',(h.match(/data-b164="skin:/g)||[]).length===8&&(h.match(/data-b164="hair:/g)||[]).length===11&&(h.match(/data-b327="ey:/g)||[]).length===6);
ok('9 penteados, 4 opções de barba, 3 de marcas',(h.match(/data-b164="hs:/g)||[]).length===9&&(h.match(/data-b327="bd:/g)||[]).length===4&&(h.match(/data-b327="mk:/g)||[]).length===3);
ok('camisa e calça com opção "do ofício"',/data-b327="rc:" aria-pressed="true"/.test(h)&&/data-b327="pc:" aria-pressed="false"/.test(h)&&(h.match(/data-b327="rc:#/g)||[]).length===10);
ok('marca o que está escolhido',/data-b164="hs:7" aria-selected="true"/.test(h)&&/data-b327="bd:2" aria-selected="true"/.test(h)&&/data-b327="ey:#3f7a3a" aria-pressed="true"/.test(h)&&/data-b164="skin:#3e2416" aria-pressed="true"/.test(h));
ok('sem barba de penteado (barba virou opção própria)',!/data-b164="hs:4"/.test(h));
ok('resumo final fala do visual novo',/olhos verdes/.test(ctx.lookTxt327(b))&&/careca/.test(ctx.lookTxt327(b))&&/bigode/.test(ctx.lookTxt327(b))&&/sardas/.test(ctx.lookTxt327(b)));
let bad=0; for(let k=0;k<300;k++){ const r=ctx.rand327({fem:k%2===0}); const c=ctx.clean327(JSON.parse(JSON.stringify(r))); if(c.hs!==r.hs||c.bd327!==r.bd327||(r.fem&&r.bd327)||!ctx.SKIN327.includes(r.skin)||!ctx.HAIR327.includes(r.hair)) bad++; }
ok('sortear dá sempre um visual válido (e mulher sem barba)',bad===0,{bad});
// 5) limpeza de dados vindos da rede ou do save
const c=ctx.clean327({hs:'9',ey327:'red',rc327:'#123456',pc327:'',bd327:7,mk327:'1'}); ok('limpa valores estranhos e mantém os bons',c.hs==='9'&&!('ey327' in c)&&c.rc327==='#123456'&&c.pc327===''&&!('bd327' in c)&&c.mk327===1,c);
ok('penteado fora de 0 a 9 é descartado',!('hs' in ctx.clean327({hs:11}))&&!('hs' in ctx.clean327({hs:2.5})));
// 6) ligações no jogo
ok('o boneco chama a camada da Parte 327',html.includes("if(typeof ov327==='function') ov327(c,R,e,{hx,hy,side,back,hair,hD,hL,hs,fem,blink,skin,skD,skL,mouth});"));
ok('camisa do boneco usa a escolhida',html.includes("((typeof sh327==='function'&&sh327(e))||PROF[e.prof].shirt)"));
ok('cache de bonecos e de retratos leva o visual novo',html.includes("return k?k+'|a'+lk327(e):k;")&&html.includes("return t0(e)+'|'+(e?hstyle125(e):'')+'|'+lk327(e);"));
ok('campos novos vão para a rede, o save e são limpos',html.includes("F327.forEach(k=>{ if(!PFIELDS.includes(k)) PFIELDS.push(k); });")&&/snapshot=function\(\)\{ const d=sn0\.apply\(this,arguments\); try\{ \(d\.ents\|\|\[\]\)\.forEach\(x=>\{ const e=S\.ents\.find\(o=>o\.id===x\.id\); if\(!e\) return; if\(e\.hs!=null\) x\.hs=e\.hs;/.test(html)&&html.includes("cleanRec=function(r){ const x=cr0.apply(this,arguments); return x?clean327(x):x; };"));
ok('chegar copia o visual para a pessoa nova',html.includes("const e=bn0.apply(this,arguments); try{ if(e) Object.assign(e,cp); }catch(_){} return e; };"));
ok('rascunho antigo com barba de penteado vira curto com barba',html.includes("if(out.hs===4){ out.hs=0; if(out.bd327==null) out.bd327=1; }"));
console.log(`${n}/${t} ${n===t?'OK visual 327':'FALHOU visual 327'}`); process.exit(n===t?0:1);
