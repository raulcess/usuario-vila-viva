// Partes 869 e 870. Uso: node test/golpes-870.js public/vila-viva.html
require('./_ia586')(process.argv[2],(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  E(`lobby=false; auto=false; for(const t of ['ferraria','alfaiataria']) if(!blds().some(b=>b.type===t)) addBld(t,S.center.x+(t==='ferraria'?4:-6),S.center.y+4,true,'vila',true); 0`);
  for(const t of ['ferraria','alfaiataria']) ok(t+': o painel de fora respeita o nível da oficina',J(`(()=>{ const b=blds().find(b=>b.type==='${t}'), q=me(); for(const k in ITEMS) for(const c in ITEMS[k].cost||{}) q.bag[c]=99; b.lvl=1; const n=()=>{ openSheet('bld',null,b); return [...$('sheetBody').querySelectorAll('[data-b^="craft:"]')].filter(e=>e.disabled).length; }; const a=n(); b.lvl=4; const c=n(); closeSheet(); return [a>0,c]; })()`).join()==='true,0');
  ok('bigorna tem a lista curta',J(`(()=>{ openSheet('bld','st:bigorna',blds().find(b=>b.type==='ferraria')); const r=!!$('sheetBody').querySelector('.bx867'); closeSheet(); return r; })()`));
  E(`window.P9=[{f:1}]; party177=()=>P9; window.EM=[]; netEmit=(k,d)=>EM.push(d); dgKill=m=>{ DG.mon.splice(DG.mon.indexOf(m),1); window.KL=1; }; window.mk=(hp,mx)=>({ci:{key:'k',t:1},floor:1,w:9,h:9,px:4,py:4,t:new Uint8Array(81),obj:new Map(),loot:{},mon:[{id:1,kind:'x',boss:true,x:1,y:1,hp:hp,max:mx}]}); DG=mk(100,100); window.__vila.u870.keep870(); 0`);
  ok('dois golpes ao mesmo tempo contam os dois',J(`(()=>{ const m=DG.mon[0]; dgHurt273(me(),m,10); const e=EM[EM.length-1]; onDgp177({peer:'z',data:{k:'h',key:'k',f:1,id:1,hp:92,dl:.08}}); return [e.hp,e.dl,m.hp]; })()`).join()==='90,0.1,82');
  ok('golpe meu depois do dele avisa só o meu',J(`(()=>{ dgHurt273(me(),DG.mon[0],2); const e=EM[EM.length-1]; return [e.hp,e.dl]; })()`).join()==='80,0.02');
  ok('aviso antigo (sem o tirado) ainda vale',J(`(()=>{ onDgp177({peer:'z',data:{k:'h',key:'k',f:1,id:1,hp:50}}); onDgp177({peer:'z',data:{k:'h',key:'k',f:1,id:1,hp:70}}); return DG.mon[0].hp; })()`)===50);
  ok('valor maluco não passa',J(`(()=>{ for(const dl of [-1,5,NaN,'x']) onDgp177({peer:'z',data:{k:'h',key:'k',f:1,id:1,hp:60,dl}}); return DG.mon[0].hp; })()`)===50);
  ok('a soma derruba o chefe em todos',J(`(()=>{ EM.length=0; onDgp177({peer:'z',data:{k:'h',key:'k',f:1,id:1,hp:40,dl:.5}}); return [DG.mon.length,window.KL|0,EM.length&&EM[EM.length-1].hp]; })()`).join()==='0,1,0');
  ok('quem chega recebe os feridos',J(`(()=>{ DG=mk(30,100); P9=[]; const T=window.__vila.u869; T.tick869(); P9=[{f:1}]; T.K869.wait=0; EM.length=0; T.tick869(); return [EM.length,EM[0]&&EM[0].hp,T.hurt869([{hp:5,max:5},{hp:1,max:5},{hp:0,max:5}]).length]; })()`).join()==='1,30,1');
  E(`DG=null; 0`); ok('jardins acham lugar mesmo com o centro cheio',J(`(()=>{ S.explored.fill(1); const u=window.__vila.u766, g=u.spot766; u.spot766=()=>-1; S.lx868={L:{jardim:1},d:0,k:'',off:0,b:0,f:0}; const n=garden868(); u.spot766=g; return n; })()`)===2); step(3);
});
