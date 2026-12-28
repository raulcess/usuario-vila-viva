// Parte 775: materiais e itens do Abismo. Uso: node test/materiais-775.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u775', A='window.__vila.u761', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('os materiais e o aço de brasa existem',J(`['cinza_coracao','osso_guarda','vidro_lago','brasa_eterna','aco_brasa'].every(k=>LABEL[k]&&RES.includes(k)&&WEIGHT[k]>0)`));
  ok('a receita do aço está na fornalha',J(`RECIPES.some(r=>r.id==='aco_brasa'&&r.st==='fornalha'&&r.in.cinza_coracao===3)`));
  ok('os oito itens existem e nenhuma arma passa de 6 de dano',J(`(()=>{ const L=['espada_brasa','escudo_osso','elmo_guarda','couraca_brasa','botas_cinza','luvas_brasa','lente_lago','amuleto_brasa']; return L.every(k=>ITEMS[k]&&ITEMS[k].cost&&Object.keys(ITEMS[k].cost).every(c=>LABEL[c]))&&L.every(k=>!(ITEMS[k].b.dmg>6)); })()`));
  ok('a espada queima e o conjunto existe',J(`!!(window.__vila.u464.FX464.espada_brasa&&window.__vila.u468.SET468.guardiao775)`));
  ok('em várias ilhas o Abismo tem veios, ossos e cacos',J(`[3,17,91,404,7777,12345].every(s=>{ S.seed=s; const F=dgGen(${A}.ci761(),1), v=[...F.obj.values()]; return v.filter(o=>o.k==='veio775').length>=3&&v.filter(o=>o.k==='ossos775').length>=2&&v.filter(o=>o.k==='vidro775').length>=2; })`));
  ok('os ossos não ficam na saída nem em cima de bicho',J(`[3,17,91].every(s=>{ S.seed=s; const F=dgGen(${A}.ci761(),1); return [...F.obj.entries()].filter(([i,o])=>o.k==='ossos775'||o.k==='vidro775').every(([i])=>i!==F.sy*F.w+F.sx&&!F.mon.some(m=>m.y*F.w+m.x===i)); })`));
  E(`S.era=4; while(pop()<24) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); me().bag={}; DG=null; down743(me()); ${A}.down761(); 0`);
  const near=k=>E(`{ let at=-1; DG.obj.forEach((o,i)=>{ if(o.k==='${k}'&&at<0){ const w=DG.w; if(DIRS.some(([a,b])=>DG.t[i+a+b*w]&&!DG.obj.has(i+a+b*w))) at=i; } }); const w=DG.w, s=DIRS.map(([a,b])=>[at%w+a,((at/w)|0)+b]).find(([x,y])=>DG.t[y*w+x]&&!DG.obj.has(y*w+x)); DG.px=DG.fx=s[0]; DG.py=DG.fy=s[1]; DG.face=[at%w-s[0],((at/w)|0)-s[1]]; DG.mon=[]; 0 }`);
  near('ossos775'); ok('a ação diz recolher os ossos',J(`dgTarget(me()).label`)==='Recolher os ossos');
  ok('recolher dá osso de guarda',J(`(()=>{ dgAction(me()); dgAction(me()); return (me().bag.osso_guarda|0)>=2; })()`));
  near('veio775'); ok('sem picareta forte, a cinza não sai',J(`(()=>{ const p=me(); p.equip=p.equip||{}; delete p.equip.picareta; dgAction(p); return !(p.bag.cinza_coracao>0); })()`));
  ok('com picareta de aço, a cinza sai',J(`(()=>{ const p=me(); const id=Object.keys(ITEMS).find(k=>ITEMS[k].slot==='picareta'&&(ITEMS[k].tier|0)===5); giveItem(p,id); p.equip.picareta=id; for(let i=0;i<6;i++) dgAction(p); return (p.bag.cinza_coracao|0)>=2; })()`));
  near('vidro775'); ok('juntar os cacos dá vidro do lago',J(`(()=>{ dgAction(me()); dgAction(me()); return (me().bag.vidro_lago|0)>=1; })()`));
  ok('o Titã deixa brasa eterna',J(`(()=>{ const p=me(), m={kind:'r_tita',boss:true,x:DG.px,y:DG.py,hp:0,max:9}; const b=p.bag.brasa_eterna|0; ${V}.drop775(m,p); return (p.bag.brasa_eterna|0)>b; })()`));
  ok('o chefe da semana não deixa brasa',J(`(()=>{ const p=me(), b=p.bag.brasa_eterna|0; ${V}.drop775({kind:'r_tita',boss:true,w770:1,x:DG.px,y:DG.py},p); return (p.bag.brasa_eterna|0)===b; })()`));
  E(`DG.mon.forEach(m=>{ m.dmg=0; }); 0`); let err=null; for(let i=0;i<40;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('anda no Abismo sem erro',!err,err);
  E('DG=null; 0');
});
