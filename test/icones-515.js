// Parte 515: ícones por tipo de arma e armadura, desenhos no lugar dos emojis. Roda sem navegador. Uso: node test/icones-515.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'); const {load,ok,report}=require('./_prog');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'); const h=fs.readFileSync(FILE,'utf8');
const cat=k=>/lanca/.test(k)?'lanca':/martelo/.test(k)?'martelo':/adaga/.test(k)?'adaga':/arco/.test(k)?'arco':/punho/.test(k)?'punhos':'espada';
const ops=[]; const g={fillRect:(...a)=>ops.push(a),set fillStyle(v){ ops.push(v); }};
const C=load(['515'],{window:{__vila:{u458:{catOf458:cat}}},SLOTPIX111:{arma:['h'],roupa:['m'],bolsa:['m']},ITEMS:{lanca_ferro:{slot:'arma',tier:3},espada_aco:{slot:'arma',tier:4},colete:{slot:'roupa',b:{def:2}},placas:{slot:'roupa',b:{def:5}},tunica:{slot:'roupa',b:{def:1}},chapeu:{slot:'chapeu'}},itIcon111:k=>'velho:'+k,MAT111:[],TIERC111:['#888'],ICC111:{},shade111:x=>x,document:{createElement:()=>({getContext:()=>g,toDataURL:()=>'data:novo'})}},FILE);
const U=C.window.__vila.u515; ok('carregou',!!U);
ok('lança tem ícone próprio',U.slotKey515('lanca_ferro',C.ITEMS.lanca_ferro)==='w_lanca');
ok('espada continua com a espada',U.slotKey515('espada_aco',C.ITEMS.espada_aco)==='arma');
ok('armadura leve, média e pesada',U.slotKey515('tunica',C.ITEMS.tunica)==='roupa'&&U.slotKey515('colete',C.ITEMS.colete)==='roupa_media'&&U.slotKey515('placas',C.ITEMS.placas)==='roupa_pesada');
ok('outros itens usam o ícone de antes',C.itIcon111('chapeu')==='velho:chapeu');
ok('arma usa o desenho novo',C.itIcon111('lanca_ferro')==='data:novo');
ok('desenhos novos de arma com 10×10',['w_lanca','w_martelo','w_adaga','w_punhos','w_arco','roupa_media','roupa_pesada'].every(k=>C.SLOTPIX111[k].length===10&&C.SLOTPIX111[k].every(r=>r.length===10)));
ok('desenhos do mundo com linhas do mesmo tamanho',Object.values(U.PX515).every(D=>D.p.every(r=>r.length===D.p[0].length)));
ok('um balão para cada reação',['acenar','coracao','risada','uau','triste','festa'].every(k=>U.PX515['emo_'+k]));
const o2=[]; const cv={fillRect:(...a)=>o2.push(a),set fillStyle(v){}}; ok('desenha sem drawImage',U.px515(cv,'pin',10,20,9)&&o2.length>10);
ok('emojis saíram do desenho do mundo',!/fillText\('(📍|✨|❌|🐟)'/.test(h)&&!/fillText\(EMO\[/.test(h));
ok('versão',C.VER214==='515');
report('ícones 515');
