// Parte 503: força à vista. Roda sem navegador. Uso: node test/forca-vista-503.js [caminho/vila-viva.html]
const {ok,report}=require('./_prog'); const {mk}=require('./_monstros492');
const C=mk(['503'],{ targetAt:(x,y)=>C.__ta?Object.assign({},C.__ta):null, help177:()=>'x<br>Na forja dá para y', hpOf:p=>p.hp },process.argv[2]); const F=C.window.__vila.u503; const p={id:1,x:5,y:5,face:[1,0],equip:{arma:'espada'},bag:{},hp:10}; C.__me=p; C.S.ctrl=1;
ok('níveis',F.lvl503(1,10)===0&&F.lvl503(5,10)===1&&F.lvl503(9,10)===2&&F.lvl503(1,0)===2);
const t=F.fight503(4,1,.6,12,1,1.3,10); ok('tempos da luta',Math.abs(t.ttk-1.8)<1e-9&&Math.abs(t.ttd-13)<1e-9);
const fraco={id:2,kind:'slime',x:6,y:5,hp:3}, forte={id:3,kind:'golem',x:6,y:5,hp:200,vd:3};
ok('slime: fácil',F.danger503(fraco,p,false)===0); ok('golem enorme: perigoso',F.danger503(forte,p,false)===2);
ok('com pouca vida o mesmo bicho fica mais perigoso',(()=>{ const u={id:4,kind:'urso',hp:10}; const a=F.danger503(u,p,false); p.hp=2; const b=F.danger503(u,p,false); p.hp=10; return b>a; })());
C.__grid.set(5*1000+6,fraco); C.__ta={kind:'hunt',label:'Lutar: Slime'}; const L=C.targetAt(6,5); ok('nome no alvo ganha o nível',L.label==='Lutar: Slime · fácil');
ok('guarda o alvo para a setinha',F.LAST&&F.LAST.a===fraco&&F.LAST.lv===0);
C.DG={px:1,py:1,mon:[]}; const m={kind:'esqueleto',x:2,y:1,hp:50,dmg:3}; C.__t={k:'mon',m,label:'Atacar: Esqueleto'}; ok('caverna também',/ · (cuidado|perigoso)$/.test(C.dgTarget(p).label));
const ops=[]; const cv={save(){},restore(){},fillRect(){ops.push(this.fillStyle)},fillStyle:''}; C.drawMon(cv,m,0,0,false,1); ok('setinha na cor do perigo',ops.some(c=>c==='#f0c040'||c==='#ff5a4a'));
ok('ajuda explica',/fácil/.test(C.help177()));
ok('versão',C.VER214==='503');
report('força à vista 503');
