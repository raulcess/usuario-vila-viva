// Parte 516: variedades com detalhe próprio e cor sem filtro. Roda sem navegador. Uso: node test/variedades-516.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'); const {load,ok,report}=require('./_prog');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html');
const mk=(supports)=>{ const ops=[]; const C=load(['516'],{document:{createElement:()=>({getContext:()=>{ const o={}; if(supports!==null) Object.defineProperty(o,'filter',{get(){ return this._f||'none'; },set(v){ if(supports) this._f=v; }}); return o; }})},filt157:()=>ops.push('filtro'),drawMon:()=>ops.push('base'),FC157:null,FX157:null},FILE); return {C,ops}; };
const A=mk(true), B=mk(false); const U=A.C.window.__vila.u516, UB=B.C.window.__vila.u516; ok('carregou',!!U&&!!UB);
ok('com suporte usa o filtro do navegador',U.FOK===true&&A.C.filt157.toString().includes('ops.push'));
ok('sem suporte troca pelo próprio',UB.FOK===false&&!B.C.filt157.toString().includes('ops.push'));
const near=(a,b)=>a.every((v,i)=>Math.abs(v-b[i])<=2);
ok('brilho',near(U.px516(U.mat516('brightness(.5)'),200,100,50),[100,50,25]));
ok('preto e branco',(()=>{ const q=U.px516(U.mat516('grayscale(1)'),255,0,0); return q[0]===q[1]&&q[1]===q[2]; })());
ok('giro de cor 120° leva vermelho para verde',(()=>{ const q=U.px516(U.mat516('hue-rotate(120deg)'),255,0,0); return q[1]>q[0]&&q[1]>q[2]; })());
ok('filtros combinados',(()=>{ const q=U.px516(U.mat516('hue-rotate(-70deg) brightness(1.5) saturate(2)'),120,200,90); return q.every(v=>v>=0&&v<=255); })());
const vars=['slime:azul','slime:vermelho','slime:roxo','slime:amarelo','slime:dourado','aranha:venenosa','aranha:gigante','aranha:albina','esqueleto:guerreiro','esqueleto:sombrio','morcego:sangue','morcego:gelo','golem:gelo','golem:magma','golem:cristal','javali:bravo','urso:negro','cobra:coral','cobra:albina','onca:negra','jacare:albino','zumbi:podre','zumbi:corredor','escorpiao:negro','escorpiao:dourado','ogro:pedra','ogro:bravo','lobo_neve:cinza','lobo_neve:branco'];
ok('todas as 29 variedades têm detalhe',vars.every(k=>typeof U.DET516[k]==='function'),vars.filter(k=>!U.DET516[k]));
const R=[]; const cv={fillRect:(...a)=>R.push(a)}; A.ops.length=0; A.C.drawMon(cv,{kind:'golem',v:'cristal'},100,50,0,1); ok('desenha o detalhe por cima do bicho',A.ops[0]==='base'&&R.length>=4&&R.every(r=>r[0]>=100&&r[0]<116&&r[1]>=50&&r[1]<66));
const L=[]; A.C.drawMon({fillRect:(...a)=>L.push(a)},{kind:'golem',v:'cristal'},100,50,0,-1); ok('vira junto com o bicho',L[0][0]!==R[0][0]);
ok('versão',A.C.VER214==='516');
report('variedades 516');
