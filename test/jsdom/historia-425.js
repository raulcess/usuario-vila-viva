// Parte 425. Sem navegador: npm i jsdom e depois node test/jsdom/historia-425.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u425, U3=V.u403, S=V.S, p=S.ents.find(e=>e.id===S.ctrl);
 S.hs403=null; S.era=6; U3.hsTick403(); const Hs=U3.hs403(); const i19=U3.CH403.findIndex(c=>c.id==='c19'); for(let i=0;i<i19;i++) Hs.k[i]=1; Hs.c=i19; Hs.st=1; Hs.f.el6=1; S.farol152=0;
 S.joy=80; T(!U.agit425(),'ilha calma'); let F=U.gen('vulcao'); T([...F.obj.values()].some(o=>o.boi)&&!F.mon.some(m=>m.boi425),'com a ilha calma, a câmara tem a conversa');
 S.joy=5; await H.sleep(1100); T(U.agit425(),'ilha agitada'); F=U.gen('vulcao'); const b=F.mon.find(m=>m.boi425); T(!!b&&![...F.obj.values()].some(o=>o.boi),'com a ilha agitada, o Boitatá ataca antes de conversar');
 const D=Object.assign({reg:'vulcao',ci:{t:1},floor:1,loot:{}},F,{px:F.bx-1,py:F.by,face:[1,0],moveP:1}); U.setDG(D); b.hp=0; U.kill(b,p);
 T(Hs.f.boiW===(S.day|0),'vencer faz ele recuar'); T([...D.obj.values()].some(o=>o.boi),'e a conversa volta na câmara'); T(!Hs.f.ofo,'sem dar o Olho de Fogo'); U.setDG(null);
 F=U.gen('vulcao'); T(!F.mon.some(m=>m.boi425),'no mesmo dia, ele não ataca de novo');
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t425: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
