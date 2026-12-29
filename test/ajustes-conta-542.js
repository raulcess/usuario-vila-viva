// Parte 542: ajustes que seguem a conta. Roda sem navegador e sem servidor. Uso: node test/ajustes-conta-542.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'); const {load,ok,report}=require('./_prog');
const FILE=path.resolve(process.argv[2]||path.join(__dirname,'..','public','vila-viva.html')); // caminho absoluto: com caminho relativo o require do accounts.js falhava
const ROOT=path.join(path.dirname(FILE),'..');
const store={}; const LSt={getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{ store[k]=String(v); }};
const reqs=[]; let srvAj=null; let saved=0;
const C=load(['542'],{localStorage:LSt,PREF:{vol:.3,kb159:{KeyF:'KeyQ'},perf:2,zoom:3},ownSrv64:()=>true,setTimeout:()=>0,clearTimeout(){},addEventListener(){},
  savePref(){ saved++; }, tutEnd(){ store['vila-viva-tut']='1'; }, ap145(){}, sndSetVol(){}, renderSheet(){},
  fetch:async(u,o)=>{ reqs.push([u,o]); if(!o) return {ok:true,json:async()=>({aj:srvAj})}; return {ok:true}; }},FILE);
C.window.claude={account:{guest:false}}; store['vila-tok']='TOK';
const U=C.window.__vila.u542; ok('carregou',!!U);
const pk=U.pack542(C.PREF,LSt.getItem,123); ok('pacote leva teclas e volume, não o que é do aparelho',pk.p.vol===.3&&pk.p.kb159.KeyF==='KeyQ'&&!('perf' in pk.p)&&!('zoom' in pk.p)&&pk.at===123);
ok('pura: conta mais nova vale',U.pick542({at:200},100)==='conta'&&U.pick542({at:50},100)==='aqui'&&U.pick542(null,100)==='aqui'&&U.pick542(null,0)===''&&U.pick542({at:100},100)==='');
// mudou um ajuste aqui: marca e manda
C.savePref(); ok('mudar ajuste marca a hora',+store['vv-aj542-at']>0&&saved===1);
// outro aparelho: conta mais nova traz tudo
srvAj={at:Date.now()+999999,p:{vol:.9,kb159:{KeyF:'KeyE'},txt145:2},ls:{'vila-viva-tut':'1'}}; delete store['vila-viva-tut'];
(async()=>{
await U.pull542(); ok('ajustes da conta chegam',C.PREF.vol===.9&&C.PREF.kb159.KeyF==='KeyE'&&C.PREF.txt145===2&&store['vila-viva-tut']==='1'&&C.PREF.perf===2);
ok('trazer da conta não manda de volta',reqs.filter(r=>r[1]).length===0&&saved===2);
// daqui mais novo: manda para a conta
srvAj={at:1,p:{vol:.1}}; store['vv-aj542-at']=String(Date.now()); reqs.length=0; await U.pull542(); const post=reqs.find(r=>r[1]&&r[1].method==='POST'); ok('daqui mais novo: manda',!!post&&JSON.parse(post[1].body).aj.p.vol===.9&&C.PREF.vol===.9);
// visitante não usa a conta
C.window.claude.account.guest=true; reqs.length=0; await U.pull542(); ok('visitante não manda nem busca',reqs.length===0);
// servidor
const A=require(path.join(ROOT,'accounts.js'))({kvGet:async k=>null,kvSet:async()=>{},secret:'s'});
const r0=await A.register('Ana_01','segredo1','1'); const nick='Ana_01';
ok('conta guarda ajustes',(await A.setAj(nick,{at:5,p:{vol:.4}})).ok&&(await A.getAj(nick)).p.vol===.4);
ok('recusa ajustes grandes demais',(await A.setAj(nick,{x:'a'.repeat(5000)})).code===413);
ok('recusa lista no lugar de objeto',(await A.setAj(nick,[1])).code===400);
const sv=fs.readFileSync(path.join(ROOT,'server.js'),'utf8'); ok('rota da conta no servidor',/u==='\/api\/conta\/ajustes'/.test(sv)&&/ACC\.setAj\(nick,b\.aj\)/.test(sv)&&/ajRate542/.test(sv));
ok('versão',C.VER214==='542');
report('ajustes na conta 542');
})();
