// Parte 494: visual de elite. Roda sem navegador. Uso: node test/visual-elite-494.js [caminho/vila-viva.html]
const {ok,report}=require('./_prog'); const {mk}=require('./_monstros492');
const drawn=[]; const C=mk(['493','494'],{ SPR202:{javali:{f:[['................','..........e.....','................']]}}, drawMon:(c,a)=>drawn.push(a.kind) },process.argv[2]); const V=C.window.__vila.u494;
ok('olhos do desenho',JSON.stringify(V.eyes494('javali'))==='[[10,1]]');
ok('bicho sem desenho em pixel: sem olhos',V.eyes494('urso').length===0);
ok('olho vira junto com o desenho',V.eyeX494(10,1)===10&&V.eyeX494(10,-1)===5);
ok('quem ganha o visual',V.who494({kind:'javali',elite:1})==='elite'&&V.who494({kind:'javali',elite:1,mboss:1})==='ancestral'&&!V.who494({kind:'javali'})&&!V.who494({kind:'javali',boss:1,elite:1}));
ok('marca para os 8 traços',C.window.__vila.u493.KEYS493.every(k=>V.ICO494[k]&&V.ICO494[k].length===5&&V.ICO494[k].every(r=>r.length===5)));
// desenho num canvas de mentira
const ops=[]; const cv={save(){ops.push('save')},restore(){ops.push('restore')},translate(){},scale(){ops.push('scale')},fillRect(x,y,w,h){ops.push(['rect',this.fillStyle])},set shadowBlur(v){ops.push(['blur',v])},get shadowBlur(){return 0},shadowColor:'',fillStyle:'',globalAlpha:1};
C.drawMon(cv,{kind:'javali',elite:1,id:1,tr493:'veloz'},0,0,false,1); ok('desenha o bicho sem desfoque de sombra (o contorno que brilha é da Parte 517)',drawn.includes('javali')&&!ops.some(o=>o[0]==='blur'&&o[1]>0));
ok('olhos acesos e marca do traço',ops.some(o=>o[0]==='rect'&&o[1]==='#fff6a8')&&ops.some(o=>o[0]==='rect'&&o[1]==='#80e0ff'));
ok('save e restore em par',ops.filter(o=>o==='save').length===ops.filter(o=>o==='restore').length);
ops.length=0; C.DG={mon:[]}; const m={kind:'javali',elite:1,id:2,tr493:'blindado'}; C.DG.mon.push(m); C.drawMon(cv,m,0,0,false,1); ok('na caverna o elite fica maior',ops.includes('scale'));
ops.length=0; drawn.length=0; C.drawMon(cv,{kind:'javali',id:3},0,0,false,1); ok('bicho comum: desenho normal',drawn.length===1&&!ops.length);
ok('versão',C.VER214==='494');
report('visual de elite 494');
