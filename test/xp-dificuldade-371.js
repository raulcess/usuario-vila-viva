// Parte 371: XP pela dificuldade. Roda sem navegador. Uso: node test/xp-dificuldade-371.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const O={NONE:0,TREE:1,ROCK:2,ORE:3,BUSH:4,BUSHE:5,OAK:11,GOLD:12,CRYSTAL:13,CLAY:14,PINE:15,COPPER:16,TIN:17,COAL:18,MARBLE:19,MITHRIL:20,HERB:21,HIVE:22};
const obj=[]; obj[0]=O.GOLD; obj[1]=O.ROCK; obj[2]=O.MITHRIL; obj[3]=O.TREE;
const C=load(['371'],{O,NODE_SKILL:{[O.GOLD]:'mineiro',[O.ROCK]:'pedreiro',[O.MITHRIL]:'mineiro',[O.TREE]:'lenhador'},HARV_N:new Set([O.BUSH]),idx:(x,y)=>x,harvest:()=>({n:1}),S:{ctrl:1,obj}},process.argv[2]);
const U=C.window.__vila.u371;
ok('nível até 10 não muda',U.lvMul371(1)===1&&U.lvMul371(10)===1);
ok('nível 20 = 1,5x, 30 = 2x, 40 em diante = 2,5x',U.lvMul371(20)===1.5&&U.lvMul371(30)===2&&U.lvMul371(40)===2.5&&U.lvMul371(50)===2.5);
ok('caverna: andar 1 igual, andar 3 = 1,3x, teto 1,6x',U.dgMul371(1)===1&&Math.abs(U.dgMul371(3)-1.3)<1e-9&&U.dgMul371(9)===1.6);
ok('tabela: pedra 2, ouro 6, carvalho negro 7, cristal 8, mithril 10',U.nodeXP371(O.ROCK,2)===2&&U.nodeXP371(O.GOLD,4)===6&&U.nodeXP371(O.OAK,4)===7&&U.nodeXP371(O.CRYSTAL,4)===8&&U.nodeXP371(O.MITHRIL,4)===10);
const p={id:1,sk:{}};
C.__xp.length=0; C.harvest(0,0); C.gainXP(p,'mineiro',4); ok('colher ouro dá 6 em vez de 4',C.__xp[0][1]===6,C.__xp);
C.__xp.length=0; C.harvest(1,0); C.gainXP(p,'pedreiro',2); ok('pedra comum continua 2',C.__xp[0][1]===2,C.__xp);
C.__xp.length=0; C.harvest(2,0); C.gainXP(p,'mineiro',30); ok('outra experiência logo depois (missão) não vira mithril',C.__xp[0][1]===30,C.__xp);
C.__xp.length=0; C.harvest(2,0); C.__now=500; C.gainXP(p,'mineiro',4); ok('coleta velha não conta',C.__xp[0][1]===4,C.__xp); C.__now=0;
C.__xp.length=0; C.harvest(3,0); C.gainXP(p,'mineiro',2); ok('ofício diferente do recurso não usa a tabela',C.__xp[0][1]===2,C.__xp);
const npc={id:7,sk:{lenhador:4*29*29}}; C.__xp.length=0; C.harvest(3,0); C.gainXP(npc,'lenhador',2); ok('morador não muda',C.__xp[0][1]===2,C.__xp);
const hi={id:1,sk:{lenhador:4*29*29}}; C.__xp.length=0; C.gainXP(hi,'lenhador',2); ok('jogador nível 30 ganha o dobro',C.__xp[0][1]===4,C.__xp);
C.DG={floor:3}; C.__xp.length=0; C.gainXP({id:1,sk:{}},'mineiro',10); ok('andar 3 da caverna: +30%',Math.abs(C.__xp[0][1]-13)<1e-9,C.__xp);
C.DG={floor:3,exp:'ruinas'}; C.__xp.length=0; C.gainXP({id:1,sk:{}},'mineiro',10); ok('expedição não usa o bônus de andar',C.__xp[0][1]===10,C.__xp); C.DG=null;
// estimativa do ganho: coletas comuns para ir do 20 ao 30 no ofício principal
let raw=4*19*19, k=0; while(raw<4*29*29){ raw+=2*U.lvMul371(C.lvlOf({sk:{a:raw}},'a'))*1.5*.42; k++; } ok('20 -> 30 cai de ~1.524 para menos de 950 coletas',k<950,k); console.log('   coletas 20->30:',k);
report('xp 371');
