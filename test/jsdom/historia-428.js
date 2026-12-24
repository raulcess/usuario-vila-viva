// Parte 428. Sem navegador: npm i jsdom e depois node test/jsdom/historia-428.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u428, U3=V.u403, S=V.S, p=S.ents.find(e=>e.id===S.ctrl);
 S.hs403=null; S.hs404q=[]; U3.hsTick403(); const Hs=U3.hs403(); const i6=U3.CH403.findIndex(c=>c.id==='c6'); for(let i=0;i<i6;i++) Hs.k[i]=1; Hs.c=i6; Hs.st=1;
 const mk=()=>{ const w0=24,h0=16, t=new Uint8Array(w0*h0); for(let y=2;y<h0-2;y++) for(let x=2;x<w0-2;x++) t[y*w0+x]=1; return {w:w0,h:h0,t,obj:new Map(),mon:[],floor:2,px:3,py:3,face:[1,0],moveP:1,ci:{t:1},loot:{}}; };
 const D=mk(); U.setDG(D); U.c6Place428(D); const o=[...D.obj.entries()].find(([i,o])=>o.c6428==='ac'); T(!!o,'no 2º andar, o acampamento fica desenhado no mapa');
 U.cave(); T(!Hs.f.c6a,'não aparece mais por tempo');
 const go=(e)=>{ const i=e[0]; for(const [a,b] of [[-1,0],[1,0],[0,-1],[0,1]]){ D.px=i%D.w+a; D.py=((i/D.w)|0)+b; D.face=[-a,-b]; const t=U.target(p); if(t&&t.k==='c6428') return t; } return null; };
 T(go(o)&&/fogueira/.test(go(o).label),'perto dele: Examinar a fogueira'); U.action(p); T(Hs.f.c6a===1,'examinar acha o acampamento de Olavo');
 U.setDG(null); await H.sleep(600); U.setDG(D); U.c6Place428(D); const s2=[...D.obj.entries()].find(([i,o])=>o.c6428==='sal'); T(!!s2,'depois aparece o salão do mural'); go(s2); U.action(p); T(Hs.f.c6s===1,'entrar no salão abre o mural'); U.setDG(null);
 // luzes de todos
 let drawn=0; const ctx={save(){},restore(){},beginPath(){},arc(){ drawn++; },fill(){},set globalAlpha(v){},set fillStyle(v){}}; const q=S.ents.find(e=>e.id!==p.id); q.lz409=2; p.lz409=0; U.drawLz428(ctx); T(drawn===4,'as luzes de outra pessoa aparecem para todos'); q.lz409=0;
 // lenda
 T(U.legend428('X voltou mais forte, mas a vila venceu de novo.')==='X voltou mais forte, mas a vila venceu de novo.','antes do capítulo 11, a lenda fica como estava');
 const i11=U3.CH403.findIndex(c=>c.id==='c11'); Hs.k[i11]=5; T(/pesadelo que ela repete/.test(U.legend428('X voltou mais forte, mas a vila venceu de novo.')),'depois do capítulo 11: como um pesadelo que ela repete');
 // Lumiar: Corina
 const L=mk(); L.lm417=1; L.floor=5; L.mon.push({id:1,kind:'lm_corina',x:12,y:8,hp:160,max:160,dmg:1.5,boss:true}); L.px=11; L.py=8; U.setDG(L); U.LM428.push=-1e9; U.lmFight428(p,.1);
 T(L.mon.filter(m=>m.rd428).length===2,'Tibúrcio e os radicais lutam ao lado de Corina'); T(Math.hypot(L.px-12,L.py-8)>1.5,'a onda de Corina empurra');
 const L2=mk(); L2.lm417=1; L2.floor=5; const tb={id:1,kind:'lm_tiburcio',x:12,y:8,hp:60,max:170,dmg:1.8,boss:true,ph417:1}; L2.mon.push(tb,{id:902,kind:'ls_cria',x:14,y:8,hp:10,dmg:1}); U.setDG(L2); U.lmFight428(p,.1); U.lmFight428(p,.1);
 T(L2.mon.find(m=>m.kind==='ls_cria').hp===5&&L2.cr428,'contra Tibúrcio, Corina canta a Cantiga certa e as crias enfraquecem'); U.setDG(null);
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t428: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
