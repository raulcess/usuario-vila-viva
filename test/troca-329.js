// Parte 329: "Propor troca" no menu do botão direito e na aba Sala. Roda sem navegador.
// Uso: node test/troca-329.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'), vm=require('vm');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'), html=fs.readFileSync(FILE,'utf8');
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const fn=name=>{ const i=html.indexOf('function '+name+'('); if(i<0) throw new Error('sem '+name); let j=html.indexOf('{',i), d=0, k=j; for(;k<html.length;k++){ const ch=html[k]; if(ch==='{') d++; else if(ch==='}'){ d--; if(!d) break; } } return html.slice(i,k+1); };
const C={}; vm.createContext(C); vm.runInContext(fn('tr329')+';this.tr329=tr329;',C);
const tr=C.tr329;
ok('sem troca aberta: dá para propor',tr(1,2,[]).ok===true&&tr(1,2,[]).t==='Propor troca');
ok('sem lista (vila antiga): dá para propor',tr(1,2,undefined).ok===true);
ok('eu já troco com a pessoa: avisa',(r=>!r.ok&&/com essa pessoa/.test(r.t))(tr(1,2,[{a:1,b:2,st:'o'}])));
ok('eu já troco com outro: avisa',(r=>!r.ok&&/Você já tem/.test(r.t))(tr(1,2,[{a:3,b:1,st:'o'}])));
ok('a outra pessoa já troca com alguém: avisa',(r=>!r.ok&&/já está trocando/.test(r.t))(tr(1,2,[{a:2,b:3,st:'o'}])));
ok('troca cancelada não atrapalha',tr(1,2,[{a:1,b:2,st:'x'}]).ok===true);
ok('troca concluída e vista pelos dois não atrapalha',tr(1,2,[{a:1,b:2,st:'ok',ap:{a:1,b:1}}]).ok===true);
ok('troca concluída que alguém ainda não viu segura',tr(1,2,[{a:1,b:2,st:'ok',ap:{a:1,b:0}}]).ok===false);
// ligações
const i0=html.indexOf('// ===== Parte 329'), blk=html.slice(i0,html.indexOf('// ===== Parte ',i0+10));
ok('bloco entra antes da releitura final (Parte 284)',blk.length>200&&html.indexOf('// ===== Parte 329')<html.indexOf('// ===== Parte 284: save que falhava'));
ok('menu do botão direito ganha o item só para outro jogador',/hover46\(tx,ty\); if\(h&&h\.kind==='person'&&h\.e&&isPly329\(h\.e\.id\)\) CM329=h\.e\.id/.test(blk)&&/items\.splice\(Math\.min\(1,items\.length\),0,\{t:s\.ok\?'Propor troca':s\.t/.test(blk));
ok('menu volta ao normal depois (finally limpa)',/finally\{ CM329=null; \}/.test(blk));
ok('aba Sala ganha "Propor troca" ao lado de "Ver ficha"',/data-tr329="\$\{x\.e\.id\}"/.test(blk)&&blk.includes('data-pid100="${x.e.id}">Ver ficha</button>'));
ok('o botão da Sala existe no texto original (o encaixe acha o lugar)',html.includes('<button class="small-btn ghost" data-pid100="${e.id}">Ver ficha</button>'));
ok('usa a troca da Parte 139 (tn9), sem caminho novo de itens',/trOp139\('tn9',id\)/.test(blk)&&!/p\.bag\[/.test(blk));
ok('jogador = quem outro aparelho controla (remoteCtrl)',/remoteCtrl\.has\(id\)&&\(!m\|\|m\.id!==id\)/.test(blk));
console.log(`${n}/${t} ${n===t?'OK troca 329':'FALHOU troca 329'}`); process.exit(n===t?0:1);
