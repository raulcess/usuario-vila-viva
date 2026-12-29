// Parte 797: aviso de força na Escada do Abismo. Uso: node test/forca-797.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const V='window.__vila.u797', J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('pick: um terço dos bichos decide',J(`[${V}.pick797([0,0,2]),${V}.pick797([0,1,2,2,2,0]),${V}.pick797([0,0,0,0]),${V}.pick797([])]`).join()==='2,2,0,');
  E(`S.era=5; while(pop()<38) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); me().bag={}; me().equip={}; CAD.fd798={w:1}; 0`);
  ok('há bichos do Abismo para comparar',J(`${V}.mons797().length`)>5);
  E(`down743(me()); 0`);
  const near=k=>E(`{ let at=-1; DG.obj.forEach((o,i)=>{ if(o.k==='${k}') at=i; }); const w=DG.w, s=DIRS.map(([a,b])=>[at%w+a,((at/w)|0)+b]).find(([x,y])=>DG.t[y*w+x]&&!DG.obj.has(y*w+x)); DG.px=DG.fx=s[0]; DG.py=DG.fy=s[1]; DG.face=[at%w-s[0],((at/w)|0)-s[1]]; DG.mon=DG.mon.filter(m=>Math.abs(m.x-s[0])+Math.abs(m.y-s[1])>3); 0 }`);
  near('desce761');
  ok('sem arma, o botão diz perigoso',J(`dgTarget(me()).label`)==='Descer ao Abismo · perigoso',J(`dgTarget(me()).label`));
  ok('o que levar fala de remédio, comida e carvão',J(`${V}.tips797(me()).join('|')`).match(/remédio.*comida.*carvão/)!=null);
  ok('o primeiro toque só avisa',J(`(()=>{ dgAction(me()); return !!DG.mb743&&!window.__vila.u761.in761(); })()`));
  ok('o segundo toque desce',J(`(()=>{ dgAction(me()); return window.__vila.u761.in761(); })()`));
  E(`window.__vila.u761.upTo743(); 0`); near('desce761');
  E(`window.__pd797=playerDmg0; playerDmg0=()=>500; me().bag.remedio=5; 0`);
  ok('forte, o botão diz fácil',J(`dgTarget(me()).label`)==='Descer ao Abismo · fácil',J(`dgTarget(me()).label`));
  ok('fácil desce no primeiro toque',J(`(()=>{ dgAction(me()); return window.__vila.u761.in761(); })()`));
  E(`playerDmg0=window.__pd797; DG=null; 0`);
});
