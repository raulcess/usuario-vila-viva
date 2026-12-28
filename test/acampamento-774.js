// Parte 774: acampamento e atalho do Abismo. Uso: node test/acampamento-774.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u774', A='window.__vila.u761', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  E(`S.era=4; while(pop()<24) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); me().bag={}; CAD.cav={}; delete CAD.ab774; 0`);
  ok('sem vencer o Titã, não há acampamento',J(`(()=>{ const F=${A}.gen761(); dgGen(${A}.ci761(),1); return !${V}.won774()&&![...dgGen(${A}.ci761(),1).obj.values()].some(o=>o.k==='fogo774'); })()`));
  ok('save antigo que já venceu um chefe no Abismo ganha o acampamento',J(`(()=>{ CAD.cav={abismo:{bossDay:3}}; const r=${V}.won774(); CAD.cav={}; return r; })()`));
  ok('em várias ilhas cabem a fogueira e o baú perto da escada',J(`[3,17,91,404,7777,12345].every(s=>{ S.seed=s; CAD.ab774={w:1}; const F=dgGen(${A}.ci761(),1), o=[...F.obj.entries()].filter(([i,q])=>q.k==='fogo774'||q.k==='bau774'), bo=F.ab761.C[0]; return o.length===2&&o.every(([i])=>Math.hypot(i%F.w-bo.x,((i/F.w)|0)-bo.y)<=6)&&!F.obj.has(F.sy*F.w+F.sx); })`));
  E(`delete CAD.ab774; CAD.cav={}; 0`);
  // vencer o Titã no Abismo
  E(`down743(me()); ${A}.down761(); 0`);
  ok('entrou no Abismo',J(`${A}.in761()`));
  ok('vencer o Titã libera o acampamento',J(`(()=>{ const m=DG.mon.find(q=>(q.kind==='r_tita'||q.kind==='tita_coracao')&&!q.w770); if(!m) return 'sem tita'; m.hp=0; dgKill(m,me()); return ${V}.won774()&&CAD.ab774.w===1; })()`)===true);
  ok('vencer o chefe da semana não libera sozinho',J(`(()=>{ const s=CAD.ab774; delete CAD.ab774; CAD.cav={}; const m={kind:'r_tita',boss:true,w770:1,x:1,y:1,hp:0,max:9}; try{ dgKill(m,me()); }catch(e){} const r=!(CAD.ab774&&CAD.ab774.w); CAD.ab774=s; return r; })()`));
  E(`DG=null; ${A}.down761||0; down743(me()); ${A}.down761(); 0`);
  const near=k=>E(`{ let at=-1; DG.obj.forEach((o,i)=>{ if(o.k==='${k}') at=i; }); const w=DG.w, s=DIRS.map(([a,b])=>[at%w+a,((at/w)|0)+b]).find(([x,y])=>DG.t[y*w+x]&&!DG.obj.has(y*w+x)); DG.px=DG.fx=s[0]; DG.py=DG.fy=s[1]; DG.face=[at%w-s[0],((at/w)|0)-s[1]]; DG.mon=DG.mon.filter(m=>Math.abs(m.x-s[0])+Math.abs(m.y-s[1])>3); 0 }`);
  ok('o acampamento aparece ao descer de novo',J(`[...DG.obj.values()].filter(o=>o.k==='fogo774'||o.k==='bau774').length`)===2);
  near('fogo774'); ok('a ação diz descansar',J(`dgTarget(me()).label`)==='Descansar na fogueira');
  ok('a fogueira cura toda a vida',J(`(()=>{ me().hp=1; dgAction(me()); return me().hp==null; })()`));
  ok('e só de novo depois de 2 minutos',J(`(()=>{ me().hp=1; dgAction(me()); return me().hp===1; })()`));
  near('bau774'); ok('a ação diz guardar',J(`dgTarget(me()).label`)==='Guardar o que achou');
  ok('o baú guarda e o desmaio não leva o guardado',J(`(()=>{ const p=me(); p.bag.cristal=10; DG.loot={cristal:10}; dgAction(p); p.bag.ouro=4; DG.loot.ouro=4; dgFaint(p); return p.bag.cristal===10&&p.bag.ouro===2; })()`));
  ok('o guardado acompanha a escada',J(`(()=>{ down743(me()); DG.loot={mithril:2}; DG.safe774={mithril:2}; down761(); return DG.safe774&&DG.safe774.mithril===2; })()`));
  E(`DG.mon.forEach(m=>{ m.dmg=0; }); 0`); let err=null; for(let i=0;i<40;i++){ try{ step(.25); }catch(e){ err=String(e); break; } } ok('anda no Abismo com o acampamento sem erro',!err,err);
  E('DG=null; 0');
  ok('o Elevador mostra o atalho e desce direto ao Abismo',J(`(()=>{ const b={type:'eb_elevador',done:true,x:S.center.x,y:S.center.y}; let h=''; try{ h=bldPanel(b,me()); }catch(e){ h=String(e); } if(typeof h==='string'&&!h.includes('data-ab774')) return 'sem botão'; return ${V}.down774(me())&&${A}.in761()&&!DG.mb743; })()`)===true);
  ok('sem vencer, o atalho não desce',J(`(()=>{ DG=null; delete CAD.ab774; CAD.cav={}; return ${V}.down774(me())===false&&DG===null; })()`));
});
