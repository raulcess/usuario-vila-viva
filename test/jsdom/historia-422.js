// Parte 422. Sem navegador: npm i jsdom e depois node test/jsdom/historia-422.js public/vila-viva.html
const H=require('./harness'); (async()=>{ const T=H.T0(); const {w,errs,close}=await H.load(process.argv[2]); const V=w.__vila; V.born({name:'Ana',fem:true,hair:'#222',skin:'#c68642',prof:'lenhador',sn:'Lima'}); await H.sleep(3000);
 const U=V.u422, U3=V.u403, S=V.S;
 T(U.cantPlan422({cnt:0},1).length===0,'antes do capítulo 8 a vila não sabe a Cantiga');
 T(U.cantPlan422({cnt:2},1).length===2,'com duas frases, toca duas'); T(U.cantPlan422({cnt:3},1).length===3,'três frases dos antigos');
 T(U.cantPlan422({cnt:3,fr4:1},1).length===4,'depois do capítulo 24, a 4ª frase da vila fecha a melodia');
 // um contexto de áudio de mentira para ver as notas
 let notes=0; const node=()=>({connect(){},gain:{value:0,setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}},frequency:{value:0},start(){},stop(){},type:''});
 const ctx={currentTime:10,createOscillator(){ notes++; return node(); },createGain(){ return node(); },createBiquadFilter(){ return Object.assign(node(),{Q:{value:0},frequency:{value:0,setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}}}); }}; U.setCtx(ctx,node());
 S.hs403=null; U3.hsTick403(); const Hs=U3.hs403(); Hs.f.cnt=3; Hs.f.fr4=2; const M=U.M(); w.document.hidden;
 let tries=0; const r0=Math.random; w.Math.random=()=>0.1; while(U.CANT422.n===0&&tries<4000){ ctx.currentTime+=.25; U.mus(.25); tries++; }
 w.Math.random=r0; T(U.CANT422.n===1,'numa pausa da música, a Cantiga toca',tries); T(M.rest>=3,'a pausa estica para a Cantiga caber');
 const n1=U.CANT422.n; for(let k=0;k<2000;k++){ ctx.currentTime+=.25; U.mus(.25); } T(U.CANT422.n===n1,'não repete antes de 4 minutos');
 T(!errs.length,'sem erros',errs.slice(0,3)); const r=T.res(); console.log(`t422: ${r.ok}/${r.n}`); close(); process.exit(r.ok===r.n?0:1); })();
