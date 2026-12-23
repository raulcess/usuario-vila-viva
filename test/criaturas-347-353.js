// Partes 347 a 353: caranguejo-gigante, papagaio, mariposa-lua, vespa-de-fogo e ninho, besouro-joia, urso-polar e foca, serpente do mar. Roda sem navegador.
// Uso: node test/criaturas-347-353.js [caminho/vila-viva.html]
const {load,checkCosts,report}=require('./_criaturas');
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const C=load(['347','348','349','350','351','352','353'],process.argv[2]);
const at=(k,x,y)=>C.SPOT203[k](x,y,y*C.W+x,Math.hypot(x-20,y-20));
// todos
const K=['caranguejo','mariposa','vespa','ninho_vespa','besouro','urso_polar','foca','serpente'];
ok('as 8 criaturas entram no jogo e no bestiário',K.every(k=>C.MON[k]&&C.MONK.includes(k)&&C.SPR202[k]&&C.H225[k]),K.filter(k=>!(C.MON[k]&&C.SPR202[k]&&C.H225[k])));
ok('cada uma tem raridade e dificuldade',K.every(k=>C.MON[k].rar!=null&&C.MON[k].dif>=1&&C.MON[k].dif<=5));
ok('desenhos 16×16 com cores na paleta',K.concat(['papagaio']).every(k=>{ const D=C.SPR202[k]; return D.f.length>=2&&D.f.every(fr=>fr.length===16&&fr.every(r=>r.length===16&&[...r].every(ch=>ch==='.'||D.p[ch]))); }));
ok('todo material solto tem nome e ícone',K.every(k=>Object.keys(C.MON[k].loot).every(x=>C.LABEL[x]||C.PROD[x])));
const bad=checkCosts(C,Object.keys(C.ITEMS)); ok('receitas e itens só pedem materiais que existem',!bad.length,bad);
ok('bestiário mostra raridade e estrelas',C.risk225(C.MON.serpente)[0]==='médio ★★★★★ · épica'&&C.risk225(C.MON.caranguejo)[0]==='médio ★☆☆☆☆ · comum');
// 347 caranguejo
C.setG(10,10,C.G.SAND); C.setG(10,11,C.G.WATER); ok('caranguejo: praia com água do lado, longe da vila',at('caranguejo',10,10)&&!at('caranguejo',30,30));
C.setG(19,19,C.G.SAND); C.setG(19,18,C.G.WATER); ok('caranguejo: perto da vila não',!at('caranguejo',19,19));
ok('caranguejo também nas ilhas tropicais e de recifes',C.BIO176.tropical.mon.includes('caranguejo')&&C.BIO176.recife.mon.includes('caranguejo')&&!C.BIO176.floresta.mon.includes('caranguejo'));
ok('cozido de caranguejo é comida na padaria',C.NUT62.cozido_carang[0]>0&&C.RECIPES.some(r=>r.id==='cozido_carang'&&r.bld==='padaria'));
ok('colete de carapaça na alfaiataria',C.ITEMS.colete_carapaca.cost.carapaca>0&&C.ITEMS.colete_carapaca.at==='alfaiataria');
// 348 papagaio
const p={x:20,y:20,bag:{},items:[]}; C.__h=12; C.S.season=0;
C.setO(5,4,C.O.TREE); ok('papagaio: solto na mata, de dia, longe da vila',C.wildKinds({x:5,y:5,bag:{}}).includes('papagaio'));
C.S.season=3; ok('papagaio: no inverno não',!C.wildKinds({x:5,y:5}).includes('papagaio')); C.S.season=0;
C.__h=22; ok('papagaio: à noite não',!C.wildKinds({x:5,y:5}).includes('papagaio')); C.__h=12;
C.__r=.9; ok('papagaio: incomum (sorteio alto não aparece)',!C.wildKinds({x:5,y:5}).includes('papagaio')); C.__r=0;
ok('papagaio domável com frutas, e missão aceita',C.BICHO.papagaio.food==='frutas'&&C.QTAME.papagaio&&typeof C.CRIT.papagaio==='function');
const W=C.window.__vila.u348.warn348, seen={}, list=[{id:1,kind:'urso_polar',x:23,y:20},{id:2,kind:'foca',x:21,y:20},{id:3,kind:'caranguejo',x:40,y:40}];
ok('papagaio avisa do monstro bravo perto, não da foca nem do longe',W(p,list,1000,seen)&&W(p,list,1000,seen).id===1);
seen[1]=1000; ok('papagaio não repete o aviso em 20 s',W(p,list,5000,seen)===null&&W(p,list,22000,seen).id===1);
C.__me={pet:{k:'papagaio',n:'Loro'},x:20,y:20,bag:{}}; C.S.animals=[{id:9,kind:'serpente',x:22,y:20}]; C.__iv.forEach(f=>{ try{ f(); }catch(e){} });
ok('papagaio fala o aviso na tela',C.__toasts.some(m=>/Loro: Cuidado! Um serpente do mar/.test(m)),C.__toasts);
// 349 mariposa
C.setO(12,13,C.O.TREE); ok('mariposa: borda da vila perto de árvore',at('mariposa',12,12)&&!at('mariposa',2,2));
ok('mariposa não ataca, voa e é da noite',C.MON.mariposa.neutral&&C.FLY202.mariposa&&C.NIGHT62.has('mariposa')&&C.window.__vila.u346.SP346.mariposa.night);
ok('casulo vira seda fina; seda vira roupa; pó lunar vira amuleto',C.RECIPES.some(r=>r.in.casulo&&r.out.seda_fina)&&C.ITEMS.roupa_seda.cost.seda_fina&&C.ITEMS.amuleto_lua.cost.po_lunar);
// 350 vespa
const SP=C.window.__vila.u346.SP346; ok('ninho só no verão',SP.ninho_vespa.season.join()==='1');
C.S.animals=[]; C.S.season=1; C.S.day=20; C.__r=0; C.monDaily(); ok('no verão nasce ninho com vespas de guarda',C.S.animals.some(a=>a.kind==='ninho_vespa')&&C.S.animals.filter(a=>a.kind==='vespa').length>=1&&C.__logs.some(m=>/ninho/.test(m)),C.S.animals.map(a=>a.kind));
C.S.season=2; C.monDaily(); ok('acabou o verão, vespas e ninhos somem',!C.S.animals.some(a=>a.kind==='vespa'||a.kind==='ninho_vespa'));
ok('ninho não anda',C.MON.ninho_vespa.spd>=9&&!C.MON.ninho_vespa.dmg);
const J=C.window.__vila.u350.jelly350; ok('geleia real dobra o mel do dia, até o limite',J({gr350:5},5,2,4,20)===6&&J({gr350:5},6,2,4,20)===4&&J({gr350:9},5,0,15,20)===20);
const bee={type:'apiario',own:1,an:[{k:'colmeia'}],out:{mel:0}}; const pl={id:1,bag:{geleia_real:1}}; C.S.day=10;
ok('apiário mostra o botão de geleia real',/data-b="farm:geleia350"/.test(C.farmHTML(bee,pl))&&!/disabled>Dar/.test(C.farmHTML(bee,pl)));
C.penCmd(pl,bee,'geleia350'); ok('dar geleia: gasta 1 e vale por 3 dias',pl.bag.geleia_real===0&&bee.gr350===12);
C.penCmd(pl,bee,'geleia350'); ok('não dá para dar de novo com ela ativa',pl.bag.geleia_real===0);
C.penCmd(pl,bee,'feed'); ok('outros comandos do apiário seguem iguais',C.__pen.includes('feed'));
C.__blds=[bee]; C.farmDaily(); ok('com geleia, a colmeia rende o dobro',bee.out.mel===4,bee.out); C.S.day=13; bee.out.mel=0; C.farmDaily(); ok('acabou a geleia, rende o normal',bee.out.mel===2); C.__blds=[];
// 351 besouro
const S351=C.window.__vila.u351.swap351; const mons=[{kind:'golem',hp:1},{kind:'golem',hp:1},{kind:'esqueleto',hp:1,boss:true}];
ok('caverna do Cristal: troca monstros por besouro, nunca o chefe',S351(mons,true,()=>0,'besouro',1)===2&&mons[0].kind==='besouro'&&mons[2].kind==='esqueleto'&&mons[0].hp===C.MON.besouro.hp);
ok('outras cavernas não trocam',S351([{kind:'golem'}],false,()=>0,'besouro',1)===0);
C.__dg={th337:'cristal',mon:[{kind:'golem'}]}; C.__dgr=0; ok('gerador de caverna do Cristal põe besouro',C.dgGen({t:3},1).mon[0].kind==='besouro');
C.__dg={th337:'pedra',mon:[{kind:'golem'}]}; ok('caverna de pedra continua igual',C.dgGen({t:3},1).mon[0].kind==='golem');
C.__h=22; C.setO(30,29,C.O.CAVE); ok('besouro domável perto da entrada da caverna, à noite',C.wildKinds({x:30,y:30}).includes('besouro')&&C.BICHO.besouro.food==='cristal'); C.__h=12;
const G346=C.window.__vila.u346.gift346; const pb={pet:{k:'besouro',n:'Safira'},bag:{}};
ok('besouro traz minério de manhã às vezes, gema mais raro',G346(pb,1,()=>.3).minerio===1&&G346(pb,2,()=>.05).gema===1&&G346(pb,3,()=>.9)===null);
// 352 urso-polar e foca
C.setG(35,35,C.G.MOUNT); ok('urso-polar perto das montanhas, longe da vila',at('urso_polar',35,34)&&!at('urso_polar',8,8));
ok('urso-polar e foca só no inverno',SP.urso_polar.season.join()==='3'&&SP.foca.season.join()==='3'&&C.MON.foca.neutral);
C.S.animals=[{kind:'urso_polar'},{kind:'foca'},{kind:'caranguejo'}]; C.S.season=0; C.monDaily(); ok('acabou o inverno, urso-polar e foca vão embora',C.S.animals.every(a=>a.kind!=='urso_polar'&&a.kind!=='foca')&&C.S.animals.some(a=>a.kind==='caranguejo'));
C.__dg={th337:'gelo',mon:[{kind:'golem'}]}; ok('caverna Gelada ★★ tem urso-polar; ★ não',C.dgGen({t:2},1).mon[0].kind==='urso_polar'&&(C.__dg={th337:'gelo',mon:[{kind:'golem'}]},C.dgGen({t:1},1).mon[0].kind==='golem'));
const ice=C.window.__vila.u352.ice352; ok('cada caixa de gelo tira 15%, até 4',ice(0)===1&&ice(2)===.7&&Math.abs(ice(9)-.4)<1e-9);
C.S.stock={caixa_gelo:2}; C.stockDaily62(); ok('com caixa de gelo, a comida estraga menos naquele dia',Math.abs(C.__spoil.carne-.07)<1e-9&&C.SPOIL62.carne===.1,C.__spoil);
C.S.stock={}; C.stockDaily62(); ok('sem caixa, estraga como antes',C.__spoil.carne===.1);
ok('caixa de gelo na serraria; óleo de foca na cabana; casaco polar',C.RECIPES.some(r=>r.id==='caixa_gelo'&&r.bld==='serraria')&&C.RECIPES.some(r=>r.out.oleo)&&C.ITEMS.casaco_polar.b.warm>=5);
// 353 serpente
const R=C.window.__vila.u353.rise353; ok('serpente: só em tempestade, do dia 15, uma por dia',R('tempestade',15,false,null,0,1)&&!R('chuva',15,false,null,0,1)&&!R('tempestade',14,false,null,0,1)&&!R('tempestade',20,true,null,0,1)&&!R('tempestade',20,false,20,0,1));
C.S.animals=[]; C.S.weather='tempestade'; C.S.day=20; C.S.sp353=null; C.__r=0; C.__iv.forEach(f=>{ try{ f(); }catch(e){} }); ok('na tempestade a serpente sobe na praia',C.S.animals.some(a=>a.kind==='serpente')&&C.__logs.some(m=>/serpente do mar subiu/.test(m)));
C.S.weather='sol'; C.__iv.forEach(f=>{ try{ f(); }catch(e){} }); ok('passou a tempestade, ela volta para o fundo',!C.S.animals.some(a=>a.kind==='serpente'));
const killer={id:1,name:'Ana',items:[],bag:{}}; C.__r=.1; C.monDie({kind:'serpente'},killer); ok('derrotar pode dar o Arpão da Serpente',killer.items.includes('arpao_serpente')&&C.ITEMS.arpao_serpente.boss);
const k2={id:1,name:'Bia',items:[]}; C.__r=.9; C.monDie({kind:'serpente'},k2); ok('nem sempre dá',!k2.items.includes('arpao_serpente'));
ok('outras mortes seguem pelo caminho de antes',(C.monDie({kind:'javali'},killer),C.__died.includes('javali')));
report('criaturas 347-353',n,t);
