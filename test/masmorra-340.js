// Parte 340: andar com surpresa. Roda sem navegador.
// Uso: node test/masmorra-340.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'), vm=require('vm');
const FILE=process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'), html=fs.readFileSync(FILE,'utf8');
let n=0,t=0; const ok=(m,v,x)=>{ t++; if(v) n++; console.log((v?'OK ':'FALHOU ')+m+(v?'':' '+JSON.stringify(x))); };
const fn=name=>{ const i=html.indexOf('function '+name+'('); if(i<0) throw new Error('sem '+name); let j=html.indexOf('{',i), d=0, k=j; for(;k<html.length;k++){ const ch=html[k]; if(ch==='{') d++; else if(ch==='}'){ d--; if(!d) break; } } return html.slice(i,k+1); };
const line=pre=>{ const i=html.indexOf(pre); return html.slice(i,html.indexOf('\n',i)); };
const blockOf=(pre,end)=>{ const i=html.indexOf(pre); return html.slice(i,html.indexOf(end,i)); };
const sc=html.slice(html.lastIndexOf('<script>')+8,html.lastIndexOf('</script>')); try{ new vm.Script(sc); ok('script do jogo compila',true); }catch(e){ ok('script do jogo compila',false,e.message); }
const C={Math,Map,Uint8Array,Int16Array,T:16,R(){},O:{COPPER:1,COAL:2,TIN:3,ORE:4,GOLD:5,MARBLE:6,CRYSTAL:7,MITHRIL:8},MON:new Proxy({},{get:()=>({hp:4,run:.3,dmg:1})}),BOSS:new Proxy({},{get:()=>({hp:20,dmg:2})}),S:{seed:99,day:3},CAD:{},varApply(){}}; vm.createContext(C);
vm.runInContext([line('const DIRS='),line('const DGMON_T='),line('const DG_ORES='),line('const DGB_POOL='),blockOf('const EV340=','\n// pura: surpresa'),fn('hash2'),fn('rng32'),fn('dgBossK'),fn('dgGen'),fn('ev340'),fn('name340'),fn('free340'),fn('apply340'),fn('draw340'),
  'this.dgGen=dgGen;this.ev=ev340;this.apply=apply340;this.name=name340;this.free=free340;this.EV=EV340;this.draw=draw340;'].join('\n'),C);
const ks=Object.keys(C.EV); let cnt={}, tot=0, any=0;
for(let s=0;s<40;s++) for(let d=0;d<10;d++){ const ci={x:5+s*3,y:9+s,t:2,floors:5,key:'k'}; for(let f=2;f<5;f++){ tot++; const e=C.ev(ci,f,d,s+1); if(e){ any++; cnt[e]=(cnt[e]||0)+1; } } }
ok('quase metade dos andares tem surpresa',any/tot>.35&&any/tot<.55,any/tot);
ok('as 6 surpresas aparecem',ks.every(k=>cnt[k]>0),cnt);
ok('1º andar, andar do chefe e expedição não têm surpresa',[1,2,3,4,5,6,7,8].every(d=>C.ev({x:3,y:4,floors:4},1,d,1)===null&&C.ev({x:3,y:4,floors:4},4,d,1)===null&&C.ev({x:3,y:4,floors:4,xp:'a'},2,d,1)===null));
ok('mesma caverna, dia e andar: mesma surpresa para todos',C.ev({x:8,y:2,floors:5},3,7,11)===C.ev({x:8,y:2,floors:5},3,7,11));
const reach=F=>{ const w=F.w, d=new Int16Array(F.w*F.h).fill(-1), q=[F.sy*w+F.sx]; d[q[0]]=0; while(q.length){ const c=q.shift(), x=c%w, y=(c/w)|0; for(const [dx,dy] of [[0,1],[1,0],[0,-1],[-1,0]]){ const j=(y+dy)*w+x+dx; if(x+dx<0||y+dy<0||x+dx>=w||y+dy>=F.h||!F.t[j]||d[j]>=0) continue; d[j]=d[c]+1; q.push(j); } } return d; };
const gen=()=>C.dgGen({x:11,y:22,t:3,floors:5,key:'z'},2), count=(F,k)=>[...F.obj.values()].filter(o=>o.k===k).length;
{ const a=gen(), F=C.apply(gen(),'escuro',77,3); ok('andar escuro: 2 baús a mais e penumbra mais forte',count(F,'chest')===count(a,'chest')+2&&F.mem340===.8); }
{ const F=C.apply(gen(),'cristais',77,3); ok('cristais acesos: penumbra bem leve',F.mem340===.3&&F.ev340==='cristais'); }
{ const F=C.apply(gen(),'alagado',77,3); ok('andar alagado: tem fonte e poças',count(F,'fonte')>=1&&F.ag340===true); }
{ const a=gen(), F=C.apply(gen(),'atalho',77,3), d=reach(F); const downs=[...F.obj.entries()].filter(([i,o])=>o.k==='down'); ok('desabamento: segunda descida perto da entrada e alcançável',downs.length===count(a,'down')+1&&downs.some(([i])=>{ const x=i%F.w,y=(i/F.w)|0; return Math.abs(x-F.sx)+Math.abs(y-F.sy)<=7&&d[i]>=0; })); }
{ const a=gen(), F=C.apply(gen(),'ninho',77,3); const ids=F.mon.map(m=>m.id); ok('ninho: 3 bichos a mais (ids únicos, longe da entrada) e 1 baú',F.mon.length===a.mon.length+3&&new Set(ids).size===ids.length&&F.mon.slice(-3).every(m=>Math.abs(m.x-F.sx)+Math.abs(m.y-F.sy)>=6&&F.t[m.y*F.w+m.x])&&count(F,'chest')===count(a,'chest')+1); }
{ const a=gen(), F=C.apply(gen(),'veio',77,3); ok('veio rico: bem mais minério, só em parede',count(F,'ore')>count(a,'ore')*1.8&&[...F.obj.entries()].filter(([i,o])=>o.k==='ore').every(([i])=>!F.t[i])); }
{ const F=C.apply(gen(),'escuro',77,3), G=C.apply(gen(),'escuro',77,3); ok('baús extras nas mesmas casas para todos',JSON.stringify([...F.obj.keys()])===JSON.stringify([...G.keys?G.keys():G.obj.keys()])); }
ok('nome da surpresa aparece junto do nome da caverna',C.name({ev340:'veio'})===' · Veio rico'&&C.name({})===''&&html.includes("${typeof name340==='function'?name340(D):''}"));
let err=null; try{ for(let k=0;k<20;k++) C.draw({},{ag340:true,floor:2},k,k,1,k*16,16,true,null,1); }catch(e){ err=e.message; } ok('poças do andar alagado desenham',!err,err);
const i0=html.indexOf('// ===== Parte 340'), blk=html.slice(i0,html.indexOf('// ===== Parte ',i0+10));
ok('sorteio ligado ao gerar o andar e limpo nos outros andares',/F\.ev340=null; F\.mem340=null; F\.ag340=false; if\(ci&&!ci\.xp\) apply340\(F,ev340\(ci,floor,S\.day,S\.seed\|\|1\),key336\(ci,floor\)\+340,ci\.t\)/.test(blk));
ok('andar escuro diminui a luz (nunca abaixo da de antes da 335)',/DG\.ev340==='escuro'\?Math\.max\(1\.6,r-\.8\):r/.test(blk));
ok('cristais mostram o andar inteiro e o aviso aparece ao chegar',/D\.ev340==='cristais'&&D\.seen\) D\.seen\.fill\(1\)/.test(blk)&&/toast\(m\)/.test(blk));
ok('alagado deixa o passo 25% mais lento',/D\.ev340==='alagado'&&D\.moveP===0&&\(D\.px!==a\|\|D\.py!==b\)\) D\.spd\*=1\.25/.test(blk));
ok('sem eval no código',!/\beval\(/.test(blk));
console.log(`${n}/${t} ${n===t?'OK masmorra 340':'FALHOU masmorra 340'}`); process.exit(n===t?0:1);
