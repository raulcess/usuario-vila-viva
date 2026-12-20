const K203=['sapo','enguia','mosquitos','lobisomem','coruja','arvore_viva','yeti','lobo_neve','aguia','mimico','toupeira','mineiro'];
Object.assign(MON,{
 sapo:{n:'Sapo-boi venenoso',g:'o',hp:5,dmg:1,aggro:4,terr:8,spd:.4,run:.28,bite:1.6,xp:8,fx:'poison',rng:3,loot:{veneno:1,carne:1},sc:.8,max:5},
 enguia:{n:'Enguia-elétrica',g:'a',hp:6,dmg:1.5,aggro:3,terr:4,spd:.4,run:.25,bite:1.4,xp:12,fx:'slow',loot:{peixe:2},sc:.9,max:3},
 mosquitos:{n:'Nuvem de mosquitos',g:'a',hp:2,dmg:.5,aggro:5,terr:10,spd:.3,run:.2,bite:1,xp:3,loot:{},sc:.8,max:4},
 lobisomem:{n:'Lobisomem',g:'o',hp:16,dmg:2.4,aggro:7,terr:20,spd:.35,run:.2,bite:1.3,xp:30,night:true,loot:{carne:3,pele_lobo:2,garra:2},sc:1.15,max:0},
 coruja:{n:'Coruja sombria',g:'a',hp:4,dmg:1.1,aggro:7,terr:14,spd:.3,run:.2,bite:1.2,xp:9,night:true,dive:1,loot:{pena:2},sc:.8,max:0},
 arvore_viva:{n:'Árvore viva',g:'a',hp:18,dmg:2.2,aggro:2.5,terr:6,spd:.8,run:.55,bite:1.8,xp:24,disg:1,loot:{madeira:6,resina:1},sc:1.1,max:2},
 yeti:{n:'Yeti',g:'o',hp:22,dmg:3,aggro:4,terr:12,spd:.6,run:.38,bite:1.7,xp:32,winter:true,fx:'slow',loot:{carne:4,pele_urso:1},sc:1.25,max:2},
 lobo_neve:{n:'Lobo das neves',g:'o',hp:6,dmg:1.3,aggro:6,terr:14,spd:.35,run:.22,bite:1.2,xp:10,winter:true,loot:{carne:2,pele_lobo:1},sc:.9,max:6},
 aguia:{n:'Águia gigante',g:'a',hp:7,dmg:1.5,aggro:6,terr:14,spd:.3,run:.22,bite:1.3,xp:14,dive:1,loot:{pena:3,carne:1},sc:.95,max:2},
 mimico:{n:'Mímico',g:'o',hp:10,dmg:1.8,aggro:6,terr:6,spd:.5,run:.35,bite:1.3,xp:20,loot:{moedas:12,gema:1},sc:.95,max:0},
 toupeira:{n:'Toupeira gigante',g:'a',hp:6,dmg:1.2,aggro:2.5,terr:6,spd:.5,run:.32,bite:1.3,xp:9,disg:1,loot:{couro:1,minerio:1},sc:.9,max:4},
 mineiro:{n:'Fantasma de mineiro',g:'o',hp:7,dmg:1.3,aggro:6,terr:12,spd:.45,run:.3,bite:1.3,xp:13,night:true,fx:'slow',loot:{minerio:2,moedas:3},sc:.95,max:0}
});
K203.forEach(k=>{ if(!MONK.includes(k)) MONK.push(k); MON[k].hp=Math.round(MON[k].hp*MON_HPX); });
['lobisomem','coruja','mineiro'].forEach(k=>NIGHT62.add(k));
try{ DGMON_T[2].push('mineiro'); DGMON_T[3].push('mineiro'); DGMON_T[1].push('toupeira'); }catch(e){}
// lugares de cada um
const nbAny203=(x,y,f,r)=>{ r=r||1; for(let dy=-r;dy<=r;dy++) for(let dx=-r;dx<=r;dx++){ if(!dx&&!dy) continue; const xx=x+dx,yy=y+dy; if(inb(xx,yy)&&f(idx(xx,yy))) return true; } return false; };
const isTree203=j=>S.obj[j]===O.TREE||S.obj[j]===O.PINE||S.obj[j]===O.OAK, isWater203=j=>S.ground[j]<=G.WATER, isMount203=j=>S.ground[j]>=G.MOUNT;
const SPOT203={
 sapo:(x,y,i,d)=>d>12&&S.ground[i]===G.GRASS&&nbAny203(x,y,isWater203),
 enguia:(x,y,i,d)=>d>14&&S.ground[i]===G.SAND&&nbAny203(x,y,isWater203),
 mosquitos:(x,y,i,d)=>d>10&&nbAny203(x,y,isWater203,2),
 lobisomem:(x,y,i,d)=>d>18&&nbAny203(x,y,isTree203),
 coruja:(x,y,i,d)=>d>14&&nbAny203(x,y,isTree203),
 arvore_viva:(x,y,i,d)=>d>16&&S.ground[i]===G.GRASS&&nbAny203(x,y,isTree203),
 yeti:(x,y,i,d)=>d>20&&nbAny203(x,y,isMount203),
 lobo_neve:(x,y,i,d)=>d>16&&S.ground[i]===G.GRASS,
 aguia:(x,y,i,d)=>d>18&&nbAny203(x,y,isMount203,2),
 toupeira:(x,y,i,d)=>d>14&&S.ground[i]===G.GRASS&&!nbAny203(x,y,j=>S.obj[j]!==O.NONE),
 mineiro:(x,y,i,d)=>d>12&&(nbAny203(x,y,j=>S.obj[j]===O.CAVE,3)||nbAny203(x,y,isMount203)),
 mimico:()=>false };
(function(){ try{ const s0=monSpot; monSpot=function(kind){ const f=SPOT203[kind]; if(!f) return s0(kind); const c=S.center;
  for(let k=0;k<700;k++){ const x=(Math.random()*W)|0, y=(Math.random()*H)|0, i=idx(x,y), d=Math.hypot(x-c.x,y-c.y); if(!walk(x,y)||bldAt(x,y)||animalGrid.get(i)||S.obj[i]!==O.NONE) continue; if(f(x,y,i,d)) return {x,y}; } return null; }; }catch(e){} })();
function pack203(a){ let n=0; for(const [dx,dy] of NB8){ if(n>=2) break; const x=a.x+dx*2,y=a.y+dy; if(!inb(x,y)||!walk(x,y)||bldAt(x,y)||animalGrid.get(idx(x,y))||S.animals.some(o=>o.x===x&&o.y===y)) continue; const b=mkAnimal(a.kind,x,y); b.hx=a.hx; b.hy=a.hy; b.mode='wild'; S.animals.push(b); n++; } }
// de dia: aparecem com o tempo; os de inverno vão embora quando o inverno acaba
(function(){ try{ const m0=monDaily; monDaily=function(){ m0(); try{
  if(S.season!==3) S.animals.filter(a=>(a.kind==='yeti'||a.kind==='lobo_neve')).forEach(a=>killAnimal(a));
  if(S.day<2) return; const grow=Math.min(1,.35+S.day/14), R={sapo:5,enguia:8,mosquitos:3,arvore_viva:12,yeti:15,lobo_neve:6,aguia:9,toupeira:4};
  for(const k in R){ const M=MON[k]; if(S.day<R[k]) continue; if(M.winter&&S.season!==3) continue; if(k==='mosquitos'&&S.season>1) continue; const want=Math.max(1,Math.round(M.max*grow*1.3));
    for(let n=0;n<4&&monCount(k)<want;n++){ const a=spawnMon(k); if(!a) break; if(k==='lobo_neve') pack203(a); } } }catch(e){} }; }catch(e){} })();
// à noite: lobisomem, corujas e fantasmas de mineiro
(function(){ try{ const n0=monNight; monNight=function(){ n0(); try{ if(S.day<6) return;
  for(let i=0;i<3&&monCount('coruja')<Math.min(3,1+Math.floor(S.day/10));i++) if(Math.random()<.6) spawnMon('coruja');
  if(S.day>=8) for(let i=0;i<2&&monCount('mineiro')<2;i++) if(Math.random()<.5) spawnMon('mineiro');
  if(S.day>=14&&monCount('lobisomem')<1&&Math.random()<.3){ const a=spawnMon('lobisomem'); if(a) addLog(`Um uivo longo corta a noite ${dirName(a.x-S.center.x,a.y-S.center.y)} da vila. Dizem que é um lobisomem.`); } }catch(e){} }; }catch(e){} })();
// comportamento: mergulho (coruja, águia) e disfarce (árvore viva, toupeira)
function near203(a,r){ return S.ents.some(e=>!e.inHome&&e.state!=='sleep'&&Math.abs(e.x-a.x)<=r&&Math.abs(e.y-a.y)<=r); }
function disg203(a){ const M=MON[a.kind]; return !!(M&&M.disg&&!(a.angry>0)&&!near203(a,2)); }
(function(){ try{ const st0=monStep; monStep=function(a,dt){ const M=MON[a.kind]; if(!M||(!M.dive&&!M.disg)) return st0(a,dt);
  if(M.disg){ if(disg203(a)){ a.woke203=0; a.path=[]; a.bite=(a.bite||0)-dt; return; } if(!a.woke203){ a.woke203=1; floatText(a.kind==='arvore_viva'?'A árvore se mexe!':'Algo sai da terra!',a.x,a.y-1,{col:'255,220,140'}); try{ sfx('hit',a.x,a.y); }catch(e){} } }
  if(M.dive){ const t=nearFoe(a,M.aggro); if(t&&Math.abs(t.x-a.x)+Math.abs(t.y-a.y)>=2){ const r0=M.run; M.run=r0*.45; try{ return st0(a,dt); }finally{ M.run=r0; } } }
  return st0(a,dt); }; }catch(e){} })();
// cuspe verde do sapo
(function(){ try{ const sh0=shoot62; shoot62=function(a,t){ sh0(a,t); if(a&&a.kind==='sapo'){ const ar=arrows[arrows.length-1]; if(ar) ar.col='#7ad84a'; } }; }catch(e){} })();
// mímico: às vezes o baú morde
function mimic203(p,t){ if(role==='guest'||S.day<6||Math.random()>=.12) return false; const i=idx(t.x,t.y); S.obj[i]=O.NONE; redrawArea(t.x,t.y,t.x,t.y);
  const a=mkAnimal('mimico',t.x,t.y); a.hx=t.x; a.hy=t.y; a.mode='wild'; a.angry=6; S.animals.push(a); toast('O baú tinha dentes! É um Mímico!'); floatText('Nhac!',t.x,t.y-1,{col:'255,120,120',big:1}); try{ sfx('hurt',t.x,t.y); }catch(e){} addLog(`${p.name} abriu um baú que era um Mímico!`); return true; }
// desenho
Object.assign(FLY202,{mosquitos:1,coruja:1,aguia:1,mimico:1,mineiro:1});
function draw203(c,a,X,Y,m,f){ if(disg203(a)){ const cv=spr202(a.kind,2,false,false); if(f>0) c.drawImage(cv,X,Y-2); else { c.save(); c.translate(X+16,Y-2); c.scale(-1,1); c.drawImage(cv,0,0); c.restore(); } return; } draw202(c,a,X,Y,m,f); }
K203.forEach(k=>{ MONX[k]=draw203; });
