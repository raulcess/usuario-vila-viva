// Parte 306: ícones de comida e moeda redesenhados. Uso: node test/icones-306.js [caminho/vila-viva.html]
const {html,ok,line,run,fim}=require('./lib-29x.js');
const sl=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b));
const src=[line('const PAL302='),sl('const ICP302=','const EMO302=')].join('\n');
const F=run(src,{},['PAL302','ICP302']);
const A=n=>F.ICP302[n], cnt=(n,f)=>A(n).join('').split('').filter(f).length;
const caixa=n=>{ let x0=12,x1=-1,y0=12,y1=-1; A(n).forEach((r,y)=>[...r].forEach((c,x)=>{ if(c!=='.'){ x0=Math.min(x0,x); x1=Math.max(x1,x); y0=Math.min(y0,y); y1=Math.max(y1,y); } })); return [x1-x0+1,y1-y0+1]; };
for(const n of ['comida','moeda']){
  const r=A(n); ok(n+': 12×12 só com cores da paleta',r.length===12&&r.every(l=>l.length===12&&[...l].every(c=>c==='.'||F.PAL302[c])),r);
  const [w,h]=caixa(n); ok(n+': ocupa o quadro (pelo menos 11×11)',w>=11&&h>=11,[w,h]);
}
ok('comida: carne maior (40+ pontos de carne; antes eram 23)',cnt('comida',c=>'oyn'.includes(c))>=40,cnt('comida',c=>'oyn'.includes(c)));
ok('comida: osso branco aparece',cnt('comida',c=>c==='w'||c==='p')>=6);
// "1" na moeda antiga: traço escuro (k) no meio. A nova não tem contorno dentro do disco.
const dentro=A('moeda').slice(2,10).map(r=>r.slice(2,10)).join('');
ok('moeda: sem traço escuro no meio (não lembra um 1)',!dentro.includes('k'),dentro);
ok('moeda: anel interno mais escuro e brilho',dentro.split('o').length-1>=10&&A('moeda').join('').includes('w'));
const m=A('moeda'); ok('moeda: redonda (simétrica no contorno)',m.every(r=>{ const a=r.indexOf('k'), b=r.lastIndexOf('k'); return a===11-b; }),m);
fim('ícones 306');
