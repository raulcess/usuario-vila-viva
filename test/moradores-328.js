// Parte 328: moradores com aparência variada. Roda sem navegador: desenha moradores numa tela de mentira e conta quantos saem diferentes.
// Uso: node test/moradores-328.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'), vm=require('vm');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'), html=fs.readFileSync(FILE,'utf8');
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const fn=name=>{ const i=html.indexOf('function '+name+'('); if(i<0) throw new Error('sem '+name); let j=html.indexOf('{',i), d=0, k=j; for(;k<html.length;k++){ const ch=html[k]; if(ch==='{') d++; else if(ch==='}'){ d--; if(!d) break; } } return html.slice(i,k+1); };
const vr=name=>{ const i=html.indexOf('var '+name+'='); return html.slice(i,html.indexOf(';\n',i)+1); };
const line=re=>{ const m=html.match(re); if(!m) throw new Error('sem '+re); return m[0]; };
const base=['shade111','mat122','held122','hstyle125','pants125','fr288','hd288','hex327','ap327','sh327','lk327','ov327'].map(fn).join('\n')+'\n'+['EYE327','SKIN327','HAIR327','PC327','F327'].map(vr).join('\n')+'\n'+
  line(/const h0=hstyle125; hstyle125=function\(e\)\{[^\n]*?return h0\(e\); \};/)+'\n'+line(/const p0=pants125; pants125=function\(e\)\{ return ap327\(e\)\.pc\|\|p0\(e\); \};/);
const v328=['hh328','wpick328','npc328','var328','mix328','hc328'].map(fn).join('\n')+'\n'+line(/const a0=ap327; ap327=function\(e\)\{[^\n]*\};/)+'\n'+line(/const h1=hstyle125; hstyle125=function\(e\)\{ return npc328\(e\)\?var328\(e\)\.hs:h1\(e\); \};/);
const parse=s=>{ s=String(s).trim(); if(s[0]==='#'){ const v=parseInt(s.slice(1),16); return [v>>16,(v>>8)&255,v&255,1]; } const p=s.match(/\(([^)]+)\)/)[1].split(',').map(Number); return [p[0],p[1],p[2],p[3]==null?1:p[3]]; };
function tela(){ const W=48,H=48,d=new Uint8ClampedArray(W*H*4); let M=[1,0,0,1,8,12]; const st=[];
  const box=(x,y,w,h,f)=>{ let x0=M[0]*x+M[4],x1=M[0]*(x+w)+M[4],y0=M[3]*y+M[5],y1=M[3]*(y+h)+M[5]; if(x0>x1)[x0,x1]=[x1,x0]; if(y0>y1)[y0,y1]=[y1,y0]; for(let yy=Math.round(y0);yy<Math.round(y1);yy++) for(let xx=Math.round(x0);xx<Math.round(x1);xx++){ if(xx>=0&&yy>=0&&xx<W&&yy<H) f((yy*W+xx)*4); } };
  return { d, fillStyle:'#000', font:'', save(){st.push(M.slice());}, restore(){M=st.pop();}, translate(x,y){M[4]+=M[0]*x; M[5]+=M[3]*y;}, scale(x,y){M[0]*=x; M[3]*=y;}, fillText(){},
    clearRect(x,y,w,h){ box(x,y,w,h,q=>{ d[q]=d[q+1]=d[q+2]=d[q+3]=0; }); }, fillRect(x,y,w,h){ const [r,g,b,a]=parse(this.fillStyle); box(x,y,w,h,q=>{ d[q]=r*a+d[q]*(1-a); d[q+1]=g*a+d[q+1]*(1-a); d[q+2]=b*a+d[q+2]*(1-a); d[q+3]=Math.max(d[q+3],a*255); }); } }; }
const mk=with328=>{ const ctx={ S:{mayor:-1}, MAT111:[], TIERC111:[], Math, ITEMS:{}, SKIN:['#f1c9a0','#e0b089','#c98e60','#a46a42','#7a4a2c','#5a3520'], HAIR164:()=>['#161616','#2a1c12','#4a2e1a','#7a4a24','#8a3a1e','#c99a52','#e3c27a','#d8d0c0'],
  PROF:{lenhador:{shirt:'#b8463a'},pescador:{shirt:'#3d5a80'},crianca:{child:1,shirt:'#c0a060'}} }; vm.createContext(ctx); vm.runInContext(base+'\n'+(with328?v328:'')+'\nObject.assign(this,{hd288,ap327,hstyle125,pants125'+(with328?',var328,npc328,hc328,mix328':'')+'});',ctx); return ctx; };
const A=mk(false), B=mk(true);
const img=(C,e)=>{ const c=tela(); C.hd288(c,e,0); return Buffer.from(c.d).toString('base64'); };
// 1) quarenta lenhadores com o mesmo cabelo e a mesma pele (o pior caso)
const lenh=Array.from({length:40},(_,i)=>({id:100+i*7,fem:i%2===1,age:20+(i*3)%30,prof:'lenhador',face:[0,1],moveP:1,skin:'#e0b089',hair:'#4a2e1a'}));
const uA=new Set(lenh.map(e=>img(A,e))).size, uB=new Set(lenh.map(e=>img(B,e))).size;
ok(`40 lenhadores parecidos: antes ${uA} desenhos diferentes, agora ${uB}`,uB>=32&&uB>=uA*2,{uA,uB});
// 2) distribuição em 3000 moradores
const many=Array.from({length:3000},(_,i)=>({id:i+1,fem:i%2===0,age:18+(i*7)%55,prof:i%3?'lenhador':'pescador'}));
const V=many.map(e=>B.var328(e)), men=many.map((e,i)=>[e,V[i]]).filter(([e])=>!e.fem), wom=many.map((e,i)=>[e,V[i]]).filter(([e])=>e.fem);
ok('homens usam 7 penteados e mulheres 6',new Set(men.map(x=>x[1].hs)).size===7&&new Set(wom.map(x=>x[1].hs)).size===6);
ok('ninguém sai com a barba de penteado antiga',!V.some(v=>v.hs===4));
const bd=men.filter(x=>x[1].bd).length/men.length; ok(`barba, bigode ou cavanhaque em parte dos homens (${Math.round(bd*100)}%)`,bd>.3&&bd<.55);
ok('mulher sem barba',!wom.some(x=>x[1].bd));
ok('6 cores de olho aparecem, castanho é o mais comum',new Set(V.map(v=>v.ey||'c')).size===6&&V.filter(v=>!v.ey).length>V.length*.35);
const mkr=V.filter(v=>v.mk).length/V.length; ok(`sardas ou pinta em alguns (${Math.round(mkr*100)}%)`,mkr>.12&&mkr<.3);
ok('mesma profissão ganha 5 tons de camisa',new Set(many.filter(e=>e.prof==='lenhador').map(e=>B.ap327(e).rc||'base')).size===5);
ok('metade usa calça própria',(()=>{ const k=V.filter(v=>v.pc).length/V.length; return k>.4&&k<.6; })());
ok('careca é mais comum entre os mais velhos',(()=>{ const o=men.filter(x=>x[0].age>=50), y=men.filter(x=>x[0].age<50); return o.filter(x=>x[1].hs===7).length/o.length>y.filter(x=>x[1].hs===7).length/y.length*1.8; })());
// 3) mesmo número, mesmo visual (igual em todos os aparelhos)
ok('mesmo morador sai sempre igual',JSON.stringify(B.var328({id:77,fem:false,age:40,prof:'lenhador'}))===JSON.stringify(B.var328({id:77,fem:false,age:40,prof:'lenhador'})));
// 4) quem escolheu o visual não muda; criança não muda
const pl={id:5,fem:false,age:30,prof:'lenhador',face:[0,1],moveP:1,skin:'#e0b089',hair:'#4a2e1a',hs:2};
ok('personagem com penteado escolhido sai igual a antes',img(A,pl)===img(B,pl));
const pl2={...pl,hs:6,ey327:'#4a3424',bd327:0,mk327:0,rc327:'',pc327:''}; ok('personagem criado na tela nova sai igual a antes',img(A,pl2)===img(B,pl2));
ok('criança não entra na variedade',!B.npc328({id:3,prof:'crianca',age:8}));
// 5) grisalho com a idade
const g=a=>B.hc328({id:9,fem:false,age:a,prof:'lenhador',hair:'#2a1c12'});
ok('cabelo fica grisalho aos poucos (55, 62, 68 anos)',g(40)===null&&g(55)&&g(62)&&g(68)&&g(55)!==g(62)&&g(62)!==g(68));
ok('grisalho clareia em direção ao cinza',parseInt(g(68).slice(1,3),16)>parseInt(g(55).slice(1,3),16)&&parseInt(g(55).slice(1,3),16)>0x2a);
ok('quem escolheu o cabelo não fica grisalho sozinho',B.hc328({...pl,age:70})===null);
// 6) ligações no jogo
ok('o boneco usa o grisalho',html.includes("hair=(typeof hc328==='function'&&hc328(e))||e.hair||'#3a2a1a'"));
ok('cache de bonecos e retratos leva o grisalho',html.includes("return k&&npc328(e)?k+'|g'+(hc328(e)||''):k;")&&html.includes("return t1(e)+'|'+(npc328(e)?(hc328(e)||''):'');"));
ok('moradores novos nascem com os tons novos de pele e cabelo',html.includes("e.skin=SKIN327[Math.floor(Math.random()*SKIN327.length)]; e.hair=HAIR327[Math.floor(Math.random()*(HAIR327.length-1))];"));
ok('nada novo vai para o save (visual sai do número)',!/PFIELDS\.push\('[a-z]*328'\)/.test(html));
console.log(`${n}/${t} ${n===t?'OK moradores 328':'FALHOU moradores 328'}`); process.exit(n===t?0:1);
