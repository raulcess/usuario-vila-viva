// Parte 326: entrada em etapas. Roda sem navegador: tira a tela de entrada do jogo e monta cada etapa com dados de mentira.
// Uso: node test/entrada-326.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'), vm=require('vm');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'), html=fs.readFileSync(FILE,'utf8');
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const fn=name=>{ const i=html.indexOf('function '+name+'('); if(i<0) throw new Error('sem '+name); let j=html.indexOf('{',i), d=0, k=j; for(;k<html.length;k++){ const ch=html[k]; if(ch==='{') d++; else if(ch==='}'){ d--; if(!d) break; } } return html.slice(i,k+1); };
const src=['renderEntry','step326','trail326','nav326','go326','lookTxt326','final326'].map(fn).join('\n');
const card={innerHTML:'',scrollTop:5,querySelector:()=>null};
const ctx={ console, window:{}, card, $:id=>card, etop143:()=>'<TOPO>', esc:s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),
  S:{name:'Vila Teste',era:0,day:4,praca:0,ents:[{id:1,name:'Ana',sn:'Lima',prof:'lenhador',age:30,fem:true},{id:2,name:'Bia',prof:'crianca',age:6,fem:true},{id:3,name:'Caio',prof:'pescador',age:40}]},
  ERAS:[{n:'Acampamento'}], pop:()=>3, SE:()=>({n:'Primavera'}), ownSrv64:()=>false, NET:null, netStatus:'', role:'solo', onlineCount:()=>1, remoteCtrl:new Set(), entryMsg:'', lm:null,
  fullName74:e=>e.name+(e.sn?' '+e.sn:''), profLabel:e=>e.prof, PROF:{lenhador:{m:'Lenhador',f:'Lenhadora'},pescador:{m:'Pescador',f:'Pescadora'},crianca:{child:1}}, lvlOf:()=>3, traitOf:()=>({n:'Calmo'}), entryState:()=>'pensando',
  portrait:()=>'data:x', born:null, newBorn:()=>({name:'Rui',sn:'Prado',fem:false,hair:'#161616',skin:'#f1c9a0',hs:0,prof:'lenhador'}), look164:()=>'<LOOK>', famPick254:()=>'<FAM>', FAM254:{}, famOf254:p=>p==='lenhador'?'lenhador':null, famName254:(k,f)=>f?'Lenhadora':'Lenhador',
  SKILLS:['lenhador','pescador'], pdHTML247:()=>'', cleanName:s=>String(s||'').trim(), SKIN:['#f1c9a0','#e0b089'], HAIR164:()=>['#161616','#2a1c12'], HS164:()=>[['Curto',0],['Longo',1]], tutDone:()=>false, PREF:{}, ST326:'como', renderEntry:null };
ctx.lastMe=()=>ctx.lm;
vm.createContext(ctx); vm.runInContext(src+'\nthis.renderEntry=renderEntry; this.step326=step326; this.go326=go326; this.final326=final326; this.setSt=v=>{ ST326=v; }; this.getSt=()=>ST326;',ctx);
const ver=st=>{ ctx.setSt(st); ctx.renderEntry(); return card.innerHTML; };
// 1) primeira etapa: só a escolha de como entrar
ctx.lm=ctx.S.ents[0]; let h=ver('como');
ok('Entrada mostra o nome da vila e Continuar como',/<h1>Vila Teste<\/h1>/.test(h)&&/data-cont="1"/.test(h));
ok('Entrada tem as duas escolhas em cartões',/class="ch326" data-etab="assumir"/.test(h)&&/class="ch326" data-etab="nascer"/.test(h));
ok('Entrada tem o atalho Entrar já',/data-quick223="1"/.test(h));
ok('Entrada não mistura nome, ofício nem botão de chegar',!/bornName|<FAM>|<LOOK>|data-born/.test(h),h.slice(0,200));
ok('trilha marca Vila como feita e Entrada como atual',/class="st326 done"><span class="n326">✓<\/span>Vila/.test(h)&&/class="st326 on" aria-current="step"><span class="n326">2<\/span>Entrada/.test(h));
ok('na Entrada as etapas seguintes ainda não são botões',!/data-step326="final"/.test(h));
ctx.S.praca=1; h=ver('como'); ok('na praça só dá para chegar (sem escolher morador)',!/data-etab="assumir"/.test(h)&&/data-etab="nascer"/.test(h)); ctx.setSt('lista'); ok('na praça a lista de moradores volta para a Entrada',ctx.step326()==='como'); ctx.S.praca=0;
// 2) escolher morador
h=ver('lista'); ok('lista mostra só adultos com Assumir',/data-as="1"/.test(h)&&/data-as="3"/.test(h)&&!/data-as="2"/.test(h));
ok('lista tem Voltar para a Entrada e trilha Morador',/data-step326="como">‹ Voltar/.test(h)&&/Morador/.test(h)&&!/Aparência e nome/.test(h));
// 3) aparência e nome
ctx.born=null; h=ver('visual'); ok('Aparência cria o rascunho se faltar',!!ctx.born&&/value="Rui"/.test(h));
ok('Aparência tem nome, sobrenome, sexo e visual',/id="bornName"/.test(h)&&/id="bornSn"/.test(h)&&/data-bsex="1"/.test(h)&&/<LOOK>/.test(h));
ok('Aparência tem Sortear e Tudo aleatório',/data-blook="1"/.test(h)&&/data-ball223="1"/.test(h));
ok('Aparência não mostra ofício nem o botão de chegar',!/<FAM>|data-born/.test(h));
ok('Aparência leva para Ofício e volta para Entrada',/data-step326="oficio">Próximo: Ofício ›/.test(h)&&/data-step326="como">‹ Voltar/.test(h));
ok('na Aparência dá para pular pela trilha',/<button type="button" class="st326" data-step326="final">/.test(h)&&/class="st326 done" data-step326="como"/.test(h));
// 4) ofício
h=ver('oficio'); ok('Ofício mostra as famílias e nada de nome',/<FAM>/.test(h)&&!/bornName|data-born/.test(h));
ok('Ofício leva para Ajustes e volta para Aparência',/data-step326="final">Próximo: Ajustes e entrar ›/.test(h)&&/data-step326="visual">‹ Voltar/.test(h));
// 5) ajustes finais
h=ver('final'); ok('Ajustes tem o botão de chegar com a família',/data-born="1">Chegar como Lenhador</.test(h));
ok('Ajustes mostra o resumo com retrato e nome completo',/class="row fin326"><img class="portrait bigp"/.test(h)&&/<b>Rui Prado<\/b>/.test(h));
ok('Ajustes deixa voltar para mudar aparência ou ofício',/data-step326="visual">Mudar aparência/.test(h)&&/data-step326="oficio">Mudar ofício/.test(h));
ok('Ajustes tem dicas, trilha e sobrenomes',/data-f326="tut:1"/.test(h)&&/data-f326="tr:0"/.test(h)&&/data-f326="ab:1"/.test(h));
ok('dicas começam ligadas para quem nunca viu',/data-f326="tut:1" aria-selected="true"/.test(h));
ctx.tutDone=()=>true; h=ver('final'); ok('dicas começam em Pular para quem já viu',/data-f326="tut:0" aria-selected="true"/.test(h)); ctx.tutDone=()=>false;
ctx.born.tut326=0; ctx.PREF.tr290=0; ctx.PREF.ab164=1; h=ver('final'); ok('Ajustes mostram as escolhas feitas',/data-f326="tut:0" aria-selected="true"/.test(h)&&/data-f326="tr:0" aria-selected="true"/.test(h)&&/data-f326="ab:1" aria-selected="true"/.test(h));
ok('Ajustes não repetem formulário nem famílias',!/bornName|<FAM>|<LOOK>/.test(h));
// 6) navegação
ctx.setSt('xyz'); ok('etapa estranha vira Entrada',ctx.step326()==='como');
card.scrollTop=9; ctx.go326('oficio'); ok('Próximo troca a etapa e volta o cartão ao topo',ctx.getSt()==='oficio'&&card.scrollTop===0&&/<FAM>/.test(card.innerHTML));
ctx.window.claude={account:{switchRoom(){}}}; h=ver('visual'); ok('com conta, Vila na trilha leva de volta à escolha de vila',/data-lobby143="1"><span class="n326">✓<\/span>Vila/.test(h)); ctx.window={};
// 7) ligações no jogo
ok('abrir a entrada sempre começa pela Entrada',/if\(!born\) born=newBorn\(\); ST326='como';/.test(html));
ok('Chegar como alguém novo abre a Aparência; Escolher um morador abre a lista',html.includes("ST326=entryTab==='assumir'?'lista':'visual'"));
ok('Enter no nome vai para o Ofício (não entra sem querer)',html.includes("ev.key==='Enter'){ ev.preventDefault(); syncBorn(); go326('oficio'); }"));
ok('sem sobrenome, Chegar volta para a Aparência',html.includes("toast('Escolha um sobrenome para a sua família.'); ST326='visual'; renderEntry(); return;"));
ok('escolha das dicas vale ao chegar',/if\(tut===0\) localStorage.setItem\(TUT_KEY,'1'\); else if\(tut===1\) localStorage.removeItem\(TUT_KEY\)/.test(html));
ok('lista de vilas guardadas só na Entrada e sem sortear tudo na última etapa',html.includes("if(st!=='como'){ const sv=c.querySelector('#sv287'); if(sv) sv.remove(); }")&&html.includes("if(st==='final'){ const b=c.querySelector('[data-ball223]')"));
console.log(`${n}/${t} ${n===t?'OK entrada 326':'FALHOU entrada 326'}`); process.exit(n===t?0:1);
