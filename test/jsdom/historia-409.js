// Parte 409. Sem navegador: npm i jsdom e depois node test/jsdom/historia-409.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u409, U3=V.u403, U6=V.u406, S=V.S, p=S.ents.find(e=>e.id===S.ctrl), ids=()=>(S.hs404q||[]).map(x=>x.id);
 const setHour=h=>{ S.t=Math.floor(S.t)+(((h-6+24)%24)/24); };
 T(U.goal409()===3,'sozinho, a meta da Lua da história é a onda 3');
 // santuário para as cenas e as entregas
 if(!Object.values(S.blds).some(b=>b&&b.type==='mon_guardiao'&&b.done)){ const id=Math.max(0,...Object.keys(S.blds).map(Number))+1; S.blds[id]={id,type:'mon_guardiao',x:S.center.x+4,y:S.center.y+4,w:2,h:2,done:true}; }
 const sant=Object.values(S.blds).find(b=>b&&b.type==='mon_guardiao'&&b.done);
 // pula até o capítulo 11, no caminho de estender a mão
 S.hs403=null; S.hs404q=[]; S.era=3; U3.hsTick403(); const Hs=U3.hs403(); const i11=U3.CH403.findIndex(c=>c.id==='c11'); T(i11>0,'o capítulo 11 existe');
 Hs.c=i11; Hs.st=0; Hs.d={}; for(let i=0;i<i11;i++) Hs.k[i]=S.day||1; Hs.f.e2='mao'; S.farol152=S.day; S.ls186=null;
 S.era=4; U3.hsTick403(); T(!Hs.st,'na Pequena cidade, o ato III espera 10 dias');
 S.era=5; U3.hsTick403(); U.tick409(); T(Hs.st&&ids().includes('narr3')&&ids().includes('c11a'),'na Cidade abre o ato III: narrador e o Guardião falando do olho');
 T(!S.farol152&&Hs.f.c11off===1&&ids().includes('c11p'),'estendendo a mão, um radical apaga o farol na véspera');
 const f=U6.farol406(); if(!f){ Hs.f.fpx=S.center.x+8; Hs.f.fpy=S.center.y; } const ff=U6.farol406();
 p.x=ff.x; p.y=ff.y; p.bag.madeira=10; p.bag.barras=2; T(U.near409(p)&&U.near409(p).k==='rf2','perto do farol aparece Reacender'); U.act409('rf2'); T(Hs.f.c11f===1&&S.farol152>0,'reacender gasta 10 madeiras e 2 barras');
 T(/Logo: a Lua de Olhos Vermelhos/.test(U.dir409()),'a Crônica avisa da Lua que vem',U.dir409());
 // a vila marca a Lua de Sangue: vira a noite da história
 S.ls186={id:123,ph:'aviso',w:0,mw:999,u:Date.now()+120000,ang:0,st:[],df:{},res:null,q:[],k:0,sp:{},d:S.day,t0:Date.now(),ws:0,by:''};
 U.tick409(); T(Hs.f.ls11===123&&Hs.f.lsg===3&&U.storyLs409(),'a primeira Lua de Sangue do capítulo é a noite da história');
 const q2=U.plan(2), q3=U.plan(3); T(!q2.includes('ls_rei')&&q3.includes('ls_rei'),'o Rei da Lua Rubra entra na onda da meta',{q3});
 const rei=V.u406.mk('ls_rei',p.x+3,p.y); U.tick409(); T(Hs.f.reiS===1&&Hs.f.pup===1,'quando o Rei aparece, a lua ganha a pupila');
 U6.die(rei,p); T(Hs.f.reiK===1&&!Hs.f.pup,'o Rei cai e a pupila some');
 S.ls186.ph='respiro'; S.ls186.w=3; U.tick409(); T(Hs.f.olho===1,'chegar à onda da meta vence a noite');
 U.end('sino'); await H.sleep(1200); S.ls186=null; await H.sleep(1200); T(ids().includes('c11b'),'de madrugada, Tainá entende que era um olho');
 U3.hsTick403(); T(Hs.c===i11+1&&Hs.pg.some(x=>x[0]==='carta5')&&Hs.pg.some(x=>x[0]==='olho'),'o capítulo 11 fecha com a Carta nº 5',{c:Hs.c});
 await H.sleep(2300); T((p.tt||[]).some(x=>x.t==='Encarou o Olho'),'quem lutou vira Encarou o Olho',p.tt);
 // capítulo 12
 U3.hsTick403(); T(Hs.st,'capítulo 12 começa');
 const DG0={exp:'ninho',ci:{t:'pedra'},floor:3,w:40,h:15,px:20,py:7,obj:new Map([[7*40+15,{k:'sel277',p:5}],[7*40+16,{k:'sel277',p:5}]]),mon:[],sh277:{L:[7*40+15,7*40+16],b:{},hp:10,end:0},sq277:{},xd:{}};
 U.setDG(DG0); let err=null; try{ U.prog(7*40+15,6,true); U.prog(7*40+16,6,false); }catch(e){ err=String(e); } U.setDG(null);
 T(!err&&p.lz409===1,'quebrar um ovo solta uma luz que segue quem quebrou; o ovo de outra pessoa não',err||p.lz409);
 U.lzHost409(p,'rq',0); T(Hs.f.rq===1,'a Rainha vencida conta para a vila');
 p.lz409=4; p.lzT409=S.t; setHour(22); U.hit(.1); T(p.lz409===3&&Hs.f.lzp===1,'um golpe à noite apaga uma luz, que volta para o ninho',{lz:p.lz409,pool:Hs.f.lzp});
 p.lz409=2; p.x=sant.x; p.y=sant.y; T(U.near409(p)&&U.near409(p).k==='dlv','no santuário aparece Entregar as luzes'); U.act409('dlv'); T(Hs.f.lzd===2&&p.lz409===0,'2 luzes entregues');
 const g=Object.values(S.blds).find(b=>b&&b.type==='guilda'&&b.done)||V.u405.fire405(); p.x=g.x; p.y=g.y; T(U.near409(p)&&U.near409(p).k==='pool','a luz perdida pode ser pega na Guilda'); U.act409('pool'); await H.sleep(2300); T(p.lz409===1&&!Hs.f.lzp,'a luz que voltou segue você de novo',p.lz409);
 S.t=Math.floor(S.t)+1.01; U.lzTick409(); T(p.lz409===0&&Hs.f.lzp===1,'ao amanhecer, a luz não entregue volta para o ninho');
 p.x=g.x; p.y=g.y; U.act409('pool'); await H.sleep(2300); p.x=sant.x; p.y=sant.y; U.act409('dlv'); T(Hs.f.lzd===3,'a 3ª luz chega ao santuário');
 U3.hsTick403(); T(Hs.c===i11+2&&Hs.f.elo2===1&&Hs.pg.some(x=>x[0]==='carta6')&&Hs.pg.some(x=>x[0]==='corrente')&&ids().includes('c12a')&&ids().includes('c12d'),'o capítulo 12 fecha: 2º Elo, Carta nº 6 e o recado de Dita',{c:Hs.c});
 T(Hs.rw.some(r=>r.k==='luz409:'+p.id&&r.f===6),'fama extra para quem levou luzes');
 // a Lua que sai antes da meta não conta
 { const H3=U3.hs403(); const sv=H3.c; H3.c=i11; H3.st=1; const ol=H3.f.olho; delete H3.f.olho; delete H3.f.ls11; S.ls186={id:9,ph:'onda',w:1,mw:999,u:Date.now()+9e5,ang:0,st:[],df:{},q:[],k:0,sp:{},d:S.day,t0:Date.now(),ws:0}; U.tick409(); U.end('sino'); T(!H3.f.olho&&!H3.f.ls11,'sair com honra antes da meta: a história espera outra Lua'); S.ls186={id:10,ph:'onda',w:1,mw:999,u:Date.now()+9e5,ang:0,st:[],df:{},q:[],k:0,sp:{},d:S.day,t0:Date.now(),ws:0}; U.tick409(); U.end('caiu'); T(H3.f.olho===2,'o estandarte cai: a história segue mesmo assim'); H3.c=sv; H3.f.olho=ol; S.ls186=null; }
 const d=JSON.stringify(U3.snap()); T(/"elo2"/.test(d),'o progresso do ato III vai para o save');
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t409: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
