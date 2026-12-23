// Parte 335: luz melhor nas cavernas. Roda sem navegador.
// Uso: node test/masmorra-335.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'), vm=require('vm');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'), html=fs.readFileSync(FILE,'utf8');
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const fn=name=>{ const i=html.indexOf('function '+name+'('); if(i<0) throw new Error('sem '+name); let j=html.indexOf('{',i), d=0, k=j; for(;k<html.length;k++){ const ch=html[k]; if(ch==='{') d++; else if(ch==='}'){ d--; if(!d) break; } } return html.slice(i,k+1); };
const line=pre=>{ const i=html.indexOf(pre); return html.slice(i,html.indexOf('\n',i)); };
// script inteiro compila
const sc=html.slice(html.lastIndexOf('<script>')+8,html.lastIndexOf('</script>')); try{ new vm.Script(sc); ok('script do jogo compila',true); }catch(e){ ok('script do jogo compila',false,e.message); }
const C={O:{CRYSTAL:30,MITHRIL:31,GOLD:32,ORE:5},VW:800,VH:600,Math}; vm.createContext(C);
vm.runInContext([line('const L335='),line('const LT335='),'var DK335=null;',fn('cave335'),fn('lights335'),fn('dark335'),'this.cave335=cave335;this.lights335=lights335;this.dark335=dark335;this.L335=L335;'].join('\n'),C);
const cave={ci:{n:'Gruta Funda',t:1,x:1,y:1}}, exp={ci:{xp:'a'},exp:'a'}, isl={ci:{n:'Ilha'},isl:1}, reg={ci:{n:'x'},reg:0};
ok('caverna comum recebe a luz nova',C.cave335(cave));
ok('ilha, região e expedição ficam como estão',!C.cave335(exp)&&!C.cave335(isl)&&!C.cave335(reg)&&!C.cave335(null));
ok('sem tocha a luz vai a 2,8 casas (1,6 + 1,2)',Math.abs(1.6+C.L335.base-2.8)<1e-9);
ok('o que já foi visto fica na penumbra (antes 88% escuro)',C.L335.mem<=.6);
const seen=new Uint8Array(25).fill(0); seen[6]=1; seen[12]=1; seen[18]=1;
const obj=new Map([[6,{k:'torch'}],[7,{k:'torch'}],[12,{k:'ore',o:30}],[18,{k:'portal'}],[13,{k:'chest'}]]);
const L=C.lights335({w:5,obj,seen,lt335:[[3,3,2,'1,2,3',.1],[4,4,2,'1,2,3',.1]]});
ok('tocha vista ilumina, tocha não vista não',L.some(q=>q[0]===1&&q[1]===1&&q[2]===3.4)&&!L.some(q=>q[0]===2&&q[1]===1));
ok('cristal na parede brilha um pouco',L.some(q=>q[0]===2&&q[1]===2&&q[2]===1.3));
ok('portal ilumina e baú não',L.some(q=>q[0]===3&&q[1]===3&&q[2]===2.6)&&L.length===4);
ok('luzes extras de outras partes só onde já foi visto',L.some(q=>q[3]==='1,2,3'&&q[0]===3)&&!L.some(q=>q[0]===4&&q[1]===4));
// desenho com canvas de mentira
let fills=0, drawn=0; const g2d={setTransform(){},clearRect(){},fillRect(){ fills++; },createRadialGradient(){ return {addColorStop(){}}; },set fillStyle(v){},set globalCompositeOperation(v){}};
C.document={createElement:()=>({width:0,height:0,getContext:()=>g2d})}; C.ctx={drawImage(){ drawn++; }};
const D={ci:{n:'Gruta',t:1},w:5,obj,seen,lt335:[]};
ok('desenha a escuridão nova numa camada só',C.dark335(D,{},50,400,300,40,0,0)===true&&drawn===1&&fills>=4);
ok('fora da caverna devolve false e deixa o desenho antigo',C.dark335(exp,{},50,400,300,40,0,0)===false&&drawn===1);
// ligações
ok('dgRender usa a escuridão nova com o desenho antigo de reserva',/dk335=dark335\(D,p,R0,cx,cy,tp,ox,oy\); \}catch\(e\)\{\} if\(!dk335\)\{ const g=ctx\.createRadialGradient/.test(html));
const i0=html.indexOf('// ===== Parte 335'), blk=html.slice(i0,html.indexOf('// ===== Parte ',i0+10));
ok('raio de luz maior só na caverna comum',/dgLightR=function\(p\)\{ const r=l0\(p\); return cave335\(DG\)\?r\+L335\.base:r; \}/.test(blk));
ok('cada andar começa sem luzes extras velhas',/F\.lt335=\[\]/.test(blk));
ok('aviso da tocha reescrito',html.includes('Uma tocha ilumina bem mais longe'));
ok('sem eval no código',!/\beval\(/.test(blk));
console.log(`${n}/${t} ${n===t?'OK masmorra 335':'FALHOU masmorra 335'}`); process.exit(n===t?0:1);
