// Parte 457: avisos com formato e cor nas cavernas. Roda sem navegador. Uso: node test/avisos-forma-457.js [caminho/vila-viva.html]
const {load,ok,report}=require('./_prog');
const ops={arc:0,fillRect:0,ellipse:0,lineTo:0};
const ctx=new Proxy({},{get:(t,k)=>k in ops?(()=>{ ops[k]++; }):(typeof k==='string'&&/Style|Width|Alpha/.test(k)?t[k]:()=>{}),set:(t,k,v)=>{ t[k]=v; return true; }});
const C=load(['457'],{ dgFx152:()=>{ C.__old=1; }, ctx, DPR:1, VW:400, VH:300, tilePx:()=>30, lerp:(a,b,t)=>a+(b-a)*t, VER214:'456' },process.argv[2]);
const U=C.window.__vila.u457;
const L=[{x:4,y:5,t:.5,t0:1,k:'area',cx:5,cy:5},{x:6,y:5,t:.5,t0:1,k:'area',cx:5,cy:5},{x:2,y:2,t:1,t0:1.3,k:'chuva',cx:5,cy:5},{x:3,y:3,t:1,t0:1.3,k:'chuva',cx:5,cy:5},{x:1,y:1,t:.2,t0:1}];
const G=U.groups457(L); ok('junta as casas por golpe',G.length===3&&G.find(g=>g.k==='area').c.length===2&&G.find(g=>g.k===null).c.length===1,G.map(g=>g.k));
ok('centro das casas',JSON.stringify(U.mid457([{x:4,y:5},{x:6,y:5}]))==='[5,5]'); ok('fração do aviso',U.frac457(.5,1)===.5&&U.frac457(0,1)===1&&U.frac457(2,1)===0);
ok('cada golpe tem cor',['area','chuva','salto','investida','cone'].every(k=>U.COL457[k]));
C.__me={id:1}; C.DG={fx:5,fy:5,px:5,py:5,moveP:1,tel152:L}; C.dgFx152(1); ok('desenha sem o quadrado antigo',!C.__old&&ops.arc>0&&ops.ellipse>0,ops);
const a0=ops.lineTo; C.DG={fx:5,fy:5,px:5,py:5,moveP:1,tel152:[],slow152:2}; C.dgFx152(1); ok('teia aparece em volta de você',ops.lineTo>a0);
const b0=ops.arc; C.DG={fx:5,fy:5,px:5,py:5,moveP:1,tel152:[],poi152:{n:2,t:1,d:.5}}; C.dgFx152(1); ok('veneno solta bolhas verdes',ops.arc>b0);
const c0=ops.arc+ops.fillRect+ops.ellipse; C.DG={fx:5,fy:5,px:5,py:5,moveP:1,tel152:[]}; C.dgFx152(1); ok('sem golpe não desenha nada',ops.arc+ops.fillRect+ops.ellipse===c0);
ok('versão',C.VER214==='457');
report('avisos com forma 457');
