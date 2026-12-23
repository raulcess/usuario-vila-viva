// Parte 336: tochas nas salas. Roda sem navegador.
// Uso: node test/masmorra-336.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'), vm=require('vm');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'), html=fs.readFileSync(FILE,'utf8');
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const fn=name=>{ const i=html.indexOf('function '+name+'('); if(i<0) throw new Error('sem '+name); let j=html.indexOf('{',i), d=0, k=j; for(;k<html.length;k++){ const ch=html[k]; if(ch==='{') d++; else if(ch==='}'){ d--; if(!d) break; } } return html.slice(i,k+1); };
const sc=html.slice(html.lastIndexOf('<script>')+8,html.lastIndexOf('</script>')); try{ new vm.Script(sc); ok('script do jogo compila',true); }catch(e){ ok('script do jogo compila',false,e.message); }
const C={Math,S:{seed:3,day:4}}; vm.createContext(C); vm.runInContext([fn('hash2'),fn('torches336'),fn('key336'),'this.torches336=torches336;this.key336=key336;'].join('\n'),C);
// sala 12x4 com parede de frente em cima (linha 1), chão nas linhas 2-5
const w=14,h=7,T0=new Uint8Array(w*h); for(let y=2;y<6;y++) for(let x=1;x<13;x++) T0[y*w+x]=1;
const F={w,h,t:T0,obj:new Map([[1*w+7,{k:'ore'}]])};
const L=C.torches336(F,5), xs=L.map(i=>i%w).sort((a,b)=>a-b);
ok('parede de cima da sala ganha tochas a cada 5 casas',JSON.stringify(xs)===JSON.stringify([2,12])||JSON.stringify(xs)===JSON.stringify([2,7,12]),xs);
ok('não põe tocha em cima de minério',!L.includes(1*w+7));
ok('só em parede com chão embaixo',L.every(i=>!T0[i]&&T0[i+w]));
ok('mesma caverna, mesmo dia e andar dão as mesmas tochas (grupo vê igual)',JSON.stringify(C.torches336(F,C.key336({x:3,y:4},2)))===JSON.stringify(C.torches336(F,C.key336({x:3,y:4},2))));
const big={w:30,h:3,t:new Uint8Array(90),obj:new Map()}; for(let x=0;x<30;x++) big.t[2*30+x]=1; const Lb=C.torches336(big,1);
ok('parede longa de 28 casas tem 6 tochas (antes, em média menos de 1)',Lb.length===6,Lb.length);
const i0=html.indexOf('// ===== Parte 336'), blk=html.slice(i0,html.indexOf('// ===== Parte ',i0+10));
ok('expedições continuam com as tochas delas',/if\(F&&ci&&!ci\.xp\) torches336\(F,key336\(ci,floor\)\)\.forEach\(i=>F\.obj\.set\(i,\{k:'torch'\}\)\)/.test(blk));
ok('cogumelos, fonte e altar iluminam mais',/mush:\[2\.4,/.test(blk)&&/fonte:\[2\.2,/.test(blk)&&/altar:\[2,/.test(blk));
ok('sem eval no código',!/\beval\(/.test(blk));
console.log(`${n}/${t} ${n===t?'OK masmorra 336':'FALHOU masmorra 336'}`); process.exit(n===t?0:1);
