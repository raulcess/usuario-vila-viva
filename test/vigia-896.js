// Parte 896: vigia do anfitrião no convidado. Uso: node test/vigia-896.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('convidado sem receber a vila há mais de 12 s marca quem hospeda como calado e refaz a escolha',J(`(()=>{ const U=window.__vila.u896, r0=role, n0=NET; let res=false; try{ role='guest'; NET={ready:true,hostPeer:'xhost',canHost:true,room:{peers:()=>[]}}; U.setLast(Date.now()-20000); U.tick896(); res=U.stale()==='xhost'; } finally{ role=r0; NET=n0; } return res; })()`));
  ok('na escolha, quem ficou calado não conta',J(`(()=>{ const ps=[{peer:'xhost',presence:{h:1,s:1,q:1,ha:1}},{peer:'outro',presence:{h:0,s:5,q:1}}]; const b=elect109(ps); return !!b&&b.peer==='outro'; })()`));
  ok('quando a vila volta a chegar de quem hospeda, ele deixa de ser calado',J(`(()=>{ const U=window.__vila.u896, r0=role, n0=NET; let res=false; try{ role='solo'; NET={ready:true,hostPeer:'xhost'}; try{ onSt({peer:'xhost',data:{}}); }catch(e){} res=U.stale()===null; } finally{ role=r0; NET=n0; } return res; })()`));
});
