// Parte 331: espelho e barbeiro (aba Visual no Personagem). Roda sem navegador.
// Uso: node test/visual-331.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'), vm=require('vm');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'), html=fs.readFileSync(FILE,'utf8');
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const fn=name=>{ const i=html.indexOf('function '+name+'('); if(i<0) throw new Error('sem '+name); let j=html.indexOf('{',i), d=0, k=j; for(;k<html.length;k++){ const ch=html[k]; if(ch==='{') d++; else if(ch==='}'){ d--; if(!d) break; } } return html.slice(i,k+1); };
const vr=name=>{ const i=html.indexOf('var '+name+'='); return html.slice(i,html.indexOf(';\n',i)+1); };
const line=re=>{ const m=html.match(re); if(!m) throw new Error('sem '+re); return m[0]; };
let toasts=[]; const C={Math,String,Object,JSON,SKIN:['#f1c9a0','#e0b089','#c98e60','#a46a42','#7a4a2c','#5a3520'],HAIR164:()=>['#161616','#2a1c12','#4a2e1a','#7a4a24','#8a3a1e','#c9a24a','#e0d090','#6a2a6a'],
  esc:s=>String(s), portrait:()=>'data:', toast:m=>toasts.push(m), sfx:()=>{}, cnt:()=>{}, updateHUD:()=>{}, SC117:null, PTC305:null, S:{inside:null,blds:{}}};
vm.createContext(C);
vm.runInContext([...['EYE327','SKIN327','HAIR327','HS327','BD327','RC327','PC327','F327'].map(vr),fn('hex327'),fn('look327'),fn('lookTxt327'),line(/const VF331=[^\n]*;/),'var BV331=null;',...['draft331','diff331','pick331','home331','visHTML331','apply331'].map(fn)].join('\n')+'\nObject.assign(this,{draft331,diff331,pick331,home331,visHTML331,apply331}); Object.defineProperty(this,"BV",{get(){return BV331},set(v){BV331=v}});',C);
const p={id:7,name:'Davi',fem:false,skin:'#e0b089',hair:'#4a2e1a',hs:0,bag:{moedas:12}};
// rascunho e diferenças
const d=C.draft331(p); ok('rascunho começa igual à pessoa',C.diff331(p,d).length===0);
C.pick331(d,'b164','hs:6'); C.pick331(d,'b164','hair:#c9a24a'); C.pick331(d,'b327','bd:2'); C.pick331(d,'b327','rc:#3d5a80');
ok('escolher penteado, cor, bigode e camisa muda o rascunho',d.hs===6&&d.hair==='#c9a24a'&&d.bd327===2&&d.rc327==='#3d5a80');
ok('diferenças listadas',JSON.stringify(C.diff331(p,d).sort())===JSON.stringify(['bd327','hair','hs','rc327']));
C.pick331(d,'b164','hs:44'); C.pick331(d,'b164','hair:#ff00ff'); C.pick331(d,'b327','rc:javascript:x'); C.pick331(d,'b327','bd:9');
ok('valores fora da lista são ignorados',d.hs===6&&d.hair==='#c9a24a'&&d.rc327==='#3d5a80'&&d.bd327===2);
const f=C.draft331({fem:true,hs:1}); C.pick331(f,'b327','bd:1'); ok('mulher não ganha barba',f.bd327===0);
ok('barba antiga (penteado 4) vira curto + barba no rascunho',(x=>x.hs===0&&x.bd327===1)(C.draft331({hs:4})));
// tela
C.BV=Object.assign(C.draft331(p),{id:7}); let h=C.visHTML331(p);
ok('tela mostra os grupos e esconde a troca de pele',h.includes('Penteado')&&h.includes('Barba e bigode')&&h.includes('Camisa')&&!h.includes('<label>Pele</label>'));
ok('sem mudança, botão diz que nada mudou',h.includes('Nada mudou ainda')&&/data-v331="ok" disabled/.test(h));
ok('fora de casa avisa o preço do barbeiro',h.includes('5 moedas'));
C.pick331(C.BV,'b164','hs:7'); h=C.visHTML331(p); ok('com mudança e fora de casa: botão cobra 5',h.includes('Trocar o visual (5 moedas)')&&!/data-v331="ok" disabled/.test(h));
// aplicar fora de casa
ok('aplicar cobra 5 moedas e troca o penteado',C.apply331(p)===true&&p.hs===7&&p.bag.moedas===7&&toasts.pop().includes('5 moedas'));
ok('a pele não muda pelo barbeiro',p.skin==='#e0b089');
// sem moedas
p.bag.moedas=2; C.BV=Object.assign(C.draft331(p),{id:7}); C.pick331(C.BV,'b164','hs:5'); ok('sem moedas não aplica',C.apply331(p)===false&&p.hs===7);
ok('tela avisa quanto falta',C.visHTML331(p).includes('Faltam 3 moedas'));
// em casa é de graça
C.S.inside={id:3}; C.S.blds={3:{type:'casa',own:7}}; ok('em casa: espelho de graça',C.home331(p)&&C.apply331(p)===true&&p.hs===5&&p.bag.moedas===2);
C.S.blds={3:{type:'casa',own:9}}; ok('casa de outra pessoa não conta como espelho de graça',!C.home331(p));
// ligações
const i0=html.indexOf('// ===== Parte 331'), blk=html.slice(i0,html.indexOf('// ===== Parte ',i0+10));
ok('aba Visual entra no Personagem',/sheetOpen==='perso'/.test(blk)&&blk.includes("b.dataset.tab='visual'; b.textContent='Visual'"));
ok('cliques da tela de visual tratados só na aba Visual',/if\(sheetOpen!=='perso'\|\|tab!=='visual'\) return;/.test(blk));
ok('campos do visual já vão para o save e a rede',/const PFIELDS=\[[^\]]*'hair','skin'/.test(html)&&html.includes("F327.forEach(k=>{ if(!PFIELDS.includes(k)) PFIELDS.push(k); });"));
ok('limpa o cache dos bonecos e retratos ao trocar',/SC117&&SC117\.clear\(\)/.test(blk)&&/PTC305&&PTC305\.clear\(\)/.test(blk));
console.log(`${n}/${t} ${n===t?'OK visual 331':'FALHOU visual 331'}`); process.exit(n===t?0:1);
