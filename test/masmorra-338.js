// Parte 338: salas diferentes (bordas irregulares e salas especiais). Roda sem navegador.
// Uso: node test/masmorra-338.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'), vm=require('vm');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'), html=fs.readFileSync(FILE,'utf8');
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const fn=name=>{ const i=html.indexOf('function '+name+'('); if(i<0) throw new Error('sem '+name); let j=html.indexOf('{',i), d=0, k=j; for(;k<html.length;k++){ const ch=html[k]; if(ch==='{') d++; else if(ch==='}'){ d--; if(!d) break; } } return html.slice(i,k+1); };
const line=pre=>{ const i=html.indexOf(pre); return html.slice(i,html.indexOf('\n',i)); };
const sc=html.slice(html.lastIndexOf('<script>')+8,html.lastIndexOf('</script>')); try{ new vm.Script(sc); ok('script do jogo compila',true); }catch(e){ ok('script do jogo compila',false,e.message); }
let calls=0; const C={Math,Map,Uint8Array,Int16Array,T:16,R:()=>{ calls++; },O:{COPPER:1,COAL:2,TIN:3,ORE:4,GOLD:5,MARBLE:6,CRYSTAL:7,MITHRIL:8},MON:new Proxy({},{get:()=>({hp:4,run:.3,dmg:1})}),BOSS:new Proxy({},{get:()=>({hp:20,dmg:2})}),S:{seed:99,day:3},CAD:{},varApply(){}}; vm.createContext(C);
vm.runInContext([line('const DIRS='),line('const DGMON_T='),line('const DG_ORES='),line('const DGB_POOL='),line('const SP338='),fn('hash2'),fn('rng32'),fn('dgBossK'),fn('dgGen'),fn('rough338'),fn('special338'),fn('draw338'),'this.dgGen=dgGen;this.rough=rough338;this.special=special338;this.draw=draw338;this.SP=SP338;'].join('\n'),C);
const reach=F=>{ const w=F.w, d=new Int16Array(F.w*F.h).fill(-1), q=[F.sy*w+F.sx]; d[q[0]]=0; while(q.length){ const c=q.shift(), x=c%w, y=(c/w)|0; for(const [dx,dy] of [[0,1],[1,0],[0,-1],[-1,0]]){ const j=(y+dy)*w+x+dx; if(x+dx<0||y+dy<0||x+dx>=w||y+dy>=F.h||!F.t[j]||d[j]>=0) continue; d[j]=d[c]+1; q.push(j); } } return d; };
let allOk=true, borderOk=true, objOk=true, grew=0, kinds={}, chestOk=true, specials=0, total=0;
for(let k=0;k<60;k++){ const ci={x:10+k*3,y:20+k,t:1+(k%4),floors:3+(k%4),key:'c'+k}; const F=C.dgGen(ci,1+(k%3)); total++;
  const before=Uint8Array.from(F.t), d0=reach(F), objs=new Map(F.obj); const nCut=C.rough(F,1000+k); grew+=nCut; const d1=reach(F);
  for(let i=0;i<before.length;i++){ if(before[i]&&d0[i]>=0&&d1[i]<0) allOk=false; if(before[i]&&!F.t[i]) allOk=false; const x=i%F.w, y=(i/F.w)|0; if((x<1||y<1||x>=F.w-1||y>=F.h-1)&&F.t[i]) borderOk=false; }
  objs.forEach((o,i)=>{ if(o.k==='ore'||o.k==='torch'){ if(F.t[i]) objOk=false; } });
  const sp=C.special(F,2000+k); if(sp){ specials++; kinds[sp.k]=(kinds[sp.k]||0)+1; if(Math.abs(sp.x-F.sx)+Math.abs(sp.y-F.sy)<7) chestOk=false; F.dec338.forEach((v,i)=>{ if(!F.t[i]) chestOk=false; }); }
  const d2=reach(F); for(let i=0;i<before.length;i++) if(d1[i]>=0&&d2[i]<0) allOk=false; }
ok('cavar nunca fecha caminho: tudo que dava para alcançar continua alcançável',allOk);
ok('borda do mapa continua parede',borderOk);
ok('não cava minério nem tocha',objOk);
ok('as salas ficam irregulares (cavou casas de verdade)',grew>60*20,grew);
ok('a maioria dos andares tem sala especial (cerca de 3 em 4)',specials>=35&&specials<=55,specials);
ok('os 4 tipos aparecem: lago, cogumelos, acampamento e colunas',['lago','cogumelos','acampamento','colunas'].every(k=>kinds[k]>0),kinds);
ok('sala especial longe da entrada e só sobre chão',chestOk);
// determinismo (o grupo vê a mesma sala)
const mkF=()=>{ const F=C.dgGen({x:7,y:9,t:2,floors:4,key:'z'},2); C.rough(F,555); const sp=C.special(F,555); return JSON.stringify([Array.from(F.t),sp,[...F.dec338],[...F.obj.keys()]]); };
ok('mesma caverna, dia e andar dão a mesma sala para todos',mkF()===mkF());
// acampamento tem baú e fogo; cogumelos dão para colher
let camp=null, cog=null; for(let k=0;k<400&&(!camp||!cog);k++){ const F=C.dgGen({x:k,y:k*2,t:2,floors:4,key:'q'+k},1); const sp=C.special(F,k*13); if(sp&&sp.k==='acampamento'&&!camp) camp=F; if(sp&&sp.k==='cogumelos'&&!cog) cog=F; }
ok('acampamento tem fogueira acesa (luz) e um baú',!!camp&&[...camp.dec338.values()].includes('fogueira')&&camp.lt335&&camp.lt335.length>0&&[...camp.obj.values()].some(o=>o.k==='chest'));
ok('sala de cogumelos tem cogumelos para colher',!!cog&&[...cog.dec338.values()].includes('cogu_g'));
let err=null; ['agua','cogu_g','cogu_m','fogueira','saco','caixote','coluna','mosaico'].forEach((k,j)=>{ try{ C.draw({},{w:5,dec338:new Map([[6,k]])},6,1,1,16,16,true,null,1); }catch(e){ err=k+e.message; } });
ok('desenha todas as peças das salas especiais',!err&&calls>=8,err);
const i0=html.indexOf('// ===== Parte 338'), blk=html.slice(i0,html.indexOf('// ===== Parte ',i0+10));
ok('só nas cavernas comuns e sempre limpa a sala do andar anterior',/F\.dec338=new Map\(\); F\.sp338=null; if\(ci&&!ci\.xp\)/.test(blk));
ok('avisa quando você vê a sala especial',/if\(q&&!q\.told&&D\.seen\[q\.y\*D\.w\+q\.x\]\)\{ q\.told=1; toast\(SP338\[q\.k\]\); \}/.test(blk));
ok('sem eval no código',!/\beval\(/.test(blk));
console.log(`${n}/${t} ${n===t?'OK masmorra 338':'FALHOU masmorra 338'}`); process.exit(n===t?0:1);
