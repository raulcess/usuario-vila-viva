// Partes 354 a 368: lontra, polvo, tubarão, pinguim, mamute, grifo, fênix, lesma, formigueiro, cogumelo andante, curupira, boto, mula-sem-cabeça, pombo-correio, porco-espinho. Roda sem navegador.
// Uso: node test/criaturas-354-368.js [caminho/vila-viva.html]
const {load,checkCosts,inGame,report}=require('./_criaturas');
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const P=[]; for(let i=347;i<=368;i++) P.push(String(i)); const C=load(P,process.argv[2]);
const at=(k,x,y)=>C.SPOT203[k](x,y,y*C.W+x,Math.hypot(x-C.S.center.x,y-C.S.center.y)); const SP=C.window.__vila.u346.SP346, G346=C.window.__vila.u346.gift346;
const K=['polvo','tubarao','mamute','grifo','fenix','lesma','formigueiro','formiga','cogumelo_and','curupira','boto','mula_sc','porco_espinho'], PET=['lontra','pinguim','pombo'];
ok('as 13 criaturas entram no jogo e no bestiário',K.every(k=>C.MON[k]&&C.MONK.includes(k)&&C.SPR202[k]&&C.H225[k]),K.filter(k=>!(C.MON[k]&&C.SPR202[k]&&C.H225[k])));
ok('cada uma tem raridade e dificuldade',K.every(k=>C.MON[k].rar!=null&&C.MON[k].dif>=1&&C.MON[k].dif<=5));
ok('os 3 bichos de estimação existem, com desenho e comida',PET.every(k=>C.BICHO[k]&&C.SPR202[k]&&typeof C.CRIT[k]==='function'&&C.BICHO[k].food&&C.QTAME[k]));
ok('todo material solto tem nome',K.every(k=>Object.keys(C.MON[k].loot).every(x=>C.LABEL[x]||C.PROD[x]||inGame(C.html,x))));
const bad=checkCosts(C,Object.keys(C.ITEMS)); ok('receitas e itens só pedem materiais que existem',!bad.length,bad);
ok('nenhum efeito desconhecido (só veneno, lento ou roubo de vida)',K.every(k=>!C.MON[k].fx||['poison','slow','vamp'].includes(C.MON[k].fx)));
const dif=k=>C.MON[k].dif; ok('dificuldades combinadas',dif('polvo')===3&&dif('tubarao')===3&&dif('mamute')===4&&dif('grifo')===5&&dif('fenix')===5&&dif('lesma')===1&&dif('formigueiro')===3&&dif('cogumelo_and')===1&&dif('curupira')===4&&dif('mula_sc')===4&&dif('porco_espinho')===2);
ok('raridades combinadas',C.MON.fenix.rar===4&&C.MON.grifo.rar===3&&C.MON.mamute.rar===3&&C.MON.mula_sc.rar===3&&C.MON.polvo.rar===2&&C.MON.curupira.rar===2&&C.MON.boto.rar===2&&C.MON.lesma.rar===0);
// 354 lontra
C.__h=12; C.setG(10,10,C.G.WATER); ok('lontra: na beira da água, de dia',C.wildKinds({x:8,y:10}).includes('lontra')&&!C.wildKinds({x:30,y:30}).includes('lontra'));
const pl={pet:{k:'lontra',n:'Lili'},bag:{}}; ok('lontra traz peixe quase todo dia e às vezes pelo',G346(pl,1,()=>.5).peixe===1&&G346(pl,2,()=>.1).pelo_lontra===1&&G346(pl,3,()=>.9)===null);
// 355 polvo / 356 tubarão
C.setG(30,5,C.G.SAND); C.setG(31,5,C.G.DEEP); ok('polvo e tubarão: praia junto do mar fundo, longe da vila',at('polvo',30,5)&&at('tubarao',30,5));
C.setG(5,30,C.G.SAND); C.setG(5,31,C.G.WATER); ok('em água rasa, não',!at('polvo',5,30)&&!at('tubarao',5,30));
C.shoot62({kind:'polvo'},{}); ok('polvo cospe tinta escura',C.arrows[C.arrows.length-1].col==='#2a1830'&&C.MON.polvo.rng>0);
C.shoot62({kind:'sapo'},{}); ok('outros tiros não mudam de cor',C.arrows[C.arrows.length-1].col==='#fff');
ok('comidas novas valem como comida',C.NUT62.polvo_grelhado[0]>0&&C.NUT62.sopa_barbatana[0]>0);
ok('tubarão não aparece no inverno',SP.tubarao.season.indexOf(3)<0);
// 357 pinguim
C.S.season=3; C.setG(8,30,C.G.SAND); C.setG(8,31,C.G.WATER); ok('pinguim: praia no inverno',C.wildKinds({x:8,y:30}).includes('pinguim')); C.S.season=0; ok('fora do inverno não',!C.wildKinds({x:8,y:30}).includes('pinguim'));
ok('pinguim pesca para você',G346({pet:{k:'pinguim',n:'P'},bag:{}},1,()=>.5).peixe===1);
// 358 mamute
ok('mamute só reage se provocado e é do inverno',C.MON.mamute.aggro===0&&SP.mamute.season.join()==='3'&&C.MON.mamute.winter);
C.S.animals=[{kind:'mamute'}]; C.S.season=1; C.monDaily(); ok('acabou o inverno, o mamute vai embora',!C.S.animals.some(a=>a.kind==='mamute'));
// 359 grifo
C.setG(35,3,C.G.MOUNT); C.S.center={x:2,y:38}; ok('grifo: perto dos picos, bem longe',at('grifo',35,4)&&!at('grifo',4,36)); C.S.center={x:20,y:20};
const k1={id:1,name:'Ana',items:[],bag:{}}; C.__r=.1; C.monDie({kind:'grifo'},k1); ok('grifo às vezes deixa ovo',k1.bag.ovo_grifo===1);
const k2={id:1,name:'Bia',items:[],bag:{}}; C.__r=.9; C.monDie({kind:'grifo'},k2); ok('nem sempre',!k2.bag.ovo_grifo); C.__r=0;
ok('Bichos mostra o botão de chocar',/data-gr359/.test(C.bichosHTML0({bag:{ovo_grifo:1}}))&&!/data-gr359/.test(C.bichosHTML0({bag:{}})));
const H=C.window.__vila.u359.hatch359, pp={bag:{ovo_grifo:1},mount:{k:'cavalo',n:'Trovão'}}; const hr=H(pp,'Céu');
ok('chocar gasta o ovo e o grifo vira a montaria',hr&&hr.old.n==='Trovão'&&pp.mount.k==='grifo'&&pp.bag.ovo_grifo===0&&H(pp,'X')===null);
ok('grifo é a montaria mais rápida',C.BICHO.grifo.m===1&&C.BICHO.grifo.b.speed>1.1);
// 360 fênix
C.__rg={mon:[{kind:'v_brasa'},{kind:'golem'}]}; C.__dgr=.01; let F=C.rgGen279('vulcao'); ok('vulcão às vezes tem fênix (1 em 12)',F.fenix360===1&&F.mon.some(m=>m.kind==='fenix'));
C.__rg={mon:[{kind:'v_brasa'}]}; C.__dgr=.5; F=C.rgGen279('vulcao'); ok('quase sempre não tem',!F.fenix360);
C.__rg={mon:[{kind:'cobra'}]}; C.__dgr=.01; F=C.rgGen279('pantano'); ok('outras regiões nunca',!F.fenix360);
const vil={id:7,name:'Zé',falls:[1,2]}; C.S.ents=[vil]; C.S.stock={pena_fenix:1}; ok('pena no armazém salva o morador',C.npcDie(vil,'lobo')===false&&C.S.stock.pena_fenix===0&&!vil.falls.length&&C.__logs.some(m=>/salvou Zé/.test(m)));
ok('sem pena, morre como antes',C.npcDie(vil,'lobo')===true&&C.__dead.includes('Zé'));
const eu={id:1,name:'Ana',falls:[],bag:{pena_fenix:1}}; C.S.ents=[eu]; C.__me=eu; ok('a pena da sua mochila salva você',C.npcDie(eu,'urso')===false&&eu.bag.pena_fenix===0);
const outro={id:2,name:'Rui',falls:[]}; C.S.ents=[outro,eu]; eu.bag.pena_fenix=1; ok('a pena da sua mochila não salva outro',C.npcDie(outro,'urso')===true&&eu.bag.pena_fenix===1);
// 361 lesma
C.__dg={th337:'agua',mon:[{kind:'esqueleto'}]}; C.__dgr=0; ok('lesma nas cavernas Fundas',C.dgGen({t:1},1).mon[0].kind==='lesma');
C.__dg={th337:'mina',mon:[{kind:'esqueleto'}]}; ok('na Mina abandonada não',C.dgGen({t:1},1).mon[0].kind==='esqueleto');
// 362 formigueiro
C.S.animals=[]; C.S.season=0; C.S.day=20; C.__r=0; C.monDaily(); ok('formigueiro nasce com formigas de guarda',C.S.animals.some(a=>a.kind==='formigueiro')&&C.S.animals.some(a=>a.kind==='formiga'));
ok('formigueiro não anda; ácido vira pedra lapidada; terra vira adubo',C.MON.formigueiro.spd>=9&&C.RECIPES.some(r=>r.in.acido&&r.out.pedra_lapidada)&&C.RECIPES.some(r=>r.in.terra_fertil&&r.out.adubo));
// 363 cogumelo
ok('cogumelo se disfarça e usa o desenho de disfarce',C.MON.cogumelo_and.disg&&C.MONX.cogumelo_and===C.draw203);
C.S.animals=[]; C.S.weather='chuva'; C.monDaily(); ok('depois de chuva, mais cogumelos',C.S.animals.filter(a=>a.kind==='cogumelo_and').length>=4,C.S.animals.map(a=>a.kind)); C.S.weather='sol';
// 364 curupira
const ST=C.window.__vila.u364.stumps364; ok('conta os tocos',ST([1,6,6,0,6],6)===3);
C.S.animals=[]; for(let i=0;i<30;i++) C.S.obj[i]=6; C.O.STUMP=6; C.S.day=20; C.__r=0; C.monDaily(); ok('com muitos tocos, o curupira aparece',C.S.animals.some(a=>a.kind==='curupira')&&C.__logs.some(m=>/Geada Rasteira|curupira veio cobrar/.test(m)));
for(let i=0;i<30;i++) C.S.obj[i]=0; C.monDaily(); ok('a mata cresceu: o curupira some',!C.S.animals.some(a=>a.kind==='curupira'));
// 365 boto
const T=C.window.__vila.u365.trade365, pb={x:5,y:5,bag:{peixe:4}}; ok('boto troca 3 peixes por pérola, uma vez por noite',T(pb,{x:5,y:6},9)&&pb.bag.peixe===1&&pb.bag.perola===1&&!T(Object.assign(pb,{bag:{peixe:9,perola:1}}),{x:5,y:6},9));
ok('longe ou sem peixe, não troca',!T({x:0,y:0,bag:{peixe:9}},{x:5,y:5},1)&&!T({x:5,y:5,bag:{peixe:2}},{x:5,y:5},1));
ok('boto não briga',C.MON.boto.neutral&&!C.MON.boto.dmg&&SP.boto.night);
// 366 mula
const okm=SP.mula_sc.ok; C.S.day=24; const a24=okm(); C.S.day=25; const a25=okm(); ok('mula só em noite de lua cheia (dia múltiplo de 8)',a24&&!a25&&SP.mula_sc.night&&SP.mula_sc.day>=16);
ok('ferradura vira botas que deixam mais rápido',C.ITEMS.botas_brasa.slot==='botas'&&C.ITEMS.botas_brasa.b.speed>0);
// 367 pombo
C.__h=12; ok('pombo perto da vila, de dia',C.wildKinds({x:21,y:21}).includes('pombo')&&!C.wildKinds({x:2,y:2}).includes('pombo'));
const mor={id:30,name:'Dona Rosa',x:2,y:2}, eu2={id:1,name:'Ana',x:30,y:30,bag:{trigo:5},pet:{k:'pombo',n:'Recado'}}; C.S.ents=[mor,eu2]; C.S.reqs=[{eid:30,res:'trigo',n:3}]; C.__me=eu2; C.S.day=9;
ok('Caderno mostra a entrega pelo pombo',/data-pb367="30"/.test(C.cadReqHTML_old(eu2)));
const S367=C.window.__vila.u367.send367; ok('pombo entrega de longe e o morador continua no lugar',S367(eu2,mor)&&eu2.bag.trigo===2&&!C.S.reqs.length&&mor.x===2&&mor.y===2);
C.S.reqs=[{eid:30,res:'trigo',n:1}]; ok('só um pedido por dia',!S367(eu2,mor)&&/já levou um pedido hoje/.test(C.cadReqHTML_old(eu2)));
C.S.day=10; ok('no outro dia leva de novo',S367(eu2,mor));
ok('sem pombo, Caderno igual',C.cadReqHTML_old({bag:{}})==='<pedidos>');
// 368 porco-espinho
ok('porco-espinho só reage se atacado e espinho vira flecha',C.MON.porco_espinho.aggro===0&&C.RECIPES.some(r=>r.in.espinho&&r.out.flecha));
report('criaturas 354-368',n,t);
