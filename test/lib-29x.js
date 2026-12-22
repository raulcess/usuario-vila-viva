// Ajudantes dos testes das Partes 290+: tiram funções do jogo e rodam sem navegador.
const fs=require('fs'), path=require('path'), vm=require('vm');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'), html=fs.readFileSync(FILE,'utf8');
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const fn=name=>{ const i=html.indexOf('function '+name+'('); if(i<0) throw new Error('sem '+name); let j=html.indexOf('{',i), d=0, k=j; for(;k<html.length;k++){ const ch=html[k]; if(ch==='{') d++; else if(ch==='}'){ d--; if(!d) break; } } return html.slice(i,k+1); };
const line=pre=>{ const i=html.indexOf(pre); if(i<0) throw new Error('sem '+pre); return html.slice(i,html.indexOf('\n',i)); };
function tela(){ const calls=[]; const c={ calls, fillStyle:'', strokeStyle:'', lineWidth:1, font:'12px x', textAlign:'', textBaseline:'', globalAlpha:1,
  save(){}, restore(){}, setTransform(){}, translate(){}, fillRect(...a){ calls.push(['r',...a,c.fillStyle]); }, strokeRect(){}, beginPath(){}, arc(...a){ calls.push(['arc',...a,c.fillStyle]); }, ellipse(){ calls.push(['ell']); },
  fill(){}, stroke(){}, rect(){}, roundRect(){}, moveTo(...a){ calls.push(['m',...a]); }, lineTo(){}, closePath(){}, setLineDash(){}, drawImage(){ calls.push(['img']); },
  fillText(s,x,y){ calls.push(['t',String(s),x,y]); }, strokeText(){}, measureText(s){ return {width:String(s).length*6.5}; } }; return c; }
function run(src,ctx,exportNames){ vm.createContext(ctx); vm.runInContext(src+'\nthis.F={'+exportNames.join(',')+'};',ctx); return ctx.F; }
function fim(nome){ console.log(`\n${n}/${t} OK ${nome}`); process.exit(n===t?0:1); }
module.exports={html,ok,fn,line,tela,run,fim};
