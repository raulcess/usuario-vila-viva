// Parte 399. Sem navegador: npm i jsdom e depois node test/jsdom/capitulos-399.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000); const U=V.u390, p=U.me(), S=V.S;
 T(U.FALA399.length===U.CAP390.length,'uma fala por capítulo');
 let ok=true, bad=[]; for(let i=0;i<U.CAP390.length;i++){ const e=U.spk399(i,p); if(!e||e.id===p.id||e.prof==='crianca'){ ok=false; bad.push(i); } } T(ok,'todo capítulo acha quem fale, nunca você nem criança',bad);
 const l=U.line399(7,p,'f'); T(/inteira/.test(l)&&!/[{}]/.test(l),'troca {o} pelo gênero e não sobra chave',l);
 T(/Lima/.test(U.line399(5,p,'o')),'cita o nome da família');
 const q=S.ents.find(e=>e.id!==p.id&&e.age>=18&&!e.partner&&e.prof!=='crianca'); p.partner=q.id; q.partner=p.id; T(U.spk399(5,p).id===q.id,'em Uma família fala quem você ama'); p.partner=0; q.partner=0;
 const h=U.capHTML390(p); T(/class="fl399"/.test(h)&&/Gente nova\?/.test(h),'cartão mostra a fala de abertura');
 const c=U.cap390(p); c.d={doar:10,pedidos:1}; U.capAdd390('comer',1); const b=w.document.getElementById('cap390b'); T(b&&/estranha aqui/.test(b.textContent)&&b.querySelector('.fl399 img'),'faixa mostra fala de fechamento com retrato',b&&b.textContent);
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t399: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
