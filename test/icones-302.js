// Parte 302: ícones pixel no lugar dos emojis. Uso: node test/icones-302.js [caminho/vila-viva.html]
const {html,ok,fn,line,run,fim}=require('./lib-29x.js');
const sl=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b));
const src=[line('const PAL302='),sl('const ICP302=','const EMO302='),line('const EMO302='),fn('icPx302'),fn('emo302')].join('\n');
const F=run(src,{Math,Uint8ClampedArray,parseInt,Object,ic302:n=>`<img data-ic="${n}">`},['PAL302','ICP302','EMO302','icPx302','emo302']);
const names=Object.keys(F.ICP302);
ok('20 ícones desenhados',names.length===20,names.length);
const ruins=[]; names.forEach(n=>{ const A=F.ICP302[n]; if(A.length!==12) ruins.push(n+':linhas'); A.forEach((r,i)=>{ if(r.length!==12) ruins.push(`${n}:${i}`); for(const ch of r) if(ch!=='.'&&!F.PAL302[ch]) ruins.push(`${n}:${ch}`); }); });
ok('cada ícone tem 12×12 pontos e só cores da paleta',ruins.length===0,ruins);
const cheio=names.map(n=>{ const d=F.icPx302(n); let k=0; for(let i=3;i<d.length;i+=4) if(d[i]) k++; return [n,k]; });
ok('nenhum ícone vazio ou cheio demais',cheio.every(([n,k])=>k>=12&&k<=144),cheio);
ok('todo emoji trocado tem ícone',F.EMO302.every(([e,n])=>F.ICP302[n]));
ok('troca emoji por ícone no texto',F.emo302('<b>📌 Ana</b><i>🗺️</i>')==='<b><img data-ic="alfinete"> Ana</b><i><img data-ic="mapa"></i>');
ok('emoji com variação (❤️, 🗺️) troca inteiro, sem sobra',!/\uFE0F/.test(F.emo302('❤️ 🗺️ ⚙️')));
ok('texto sem emoji fica igual',F.emo302('Casa de Ana')==='Casa de Ana');
ok('menu ☰, mapa, lista, medidores e histórico usam os ícones',html.includes("emoEl302(document.getElementById('menu144'))")&&html.includes('trkHTML291=function(){ return emo302(')&&html.includes('metersHTML296=function(){ return emo302('));
ok('avisos coloridos trocam o emoji pelo ícone',html.includes('#toast[data-k295="${k}"]::before{content:""!important'));
fim('ícones 302');
