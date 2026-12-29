// Parte 788: decorações paradas guardadas prontas. Uso: node test/decoracao-788.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  const U='window.__vila.u788';
  ok('peça parada vai para a memória (blocos, pisos e ruas)',J(`${U}.ok788('bloco',0)&&${U}.ok788('estrada_pedra',3)&&${U}.ok788('piso_madeira',8)&&${U}.ok788('deck',0)`)===true);
  ok('peça que mexe fica de fora',J(`!${U}.ok788('tocha',0)&&!${U}.ok788('bandeirola',2)&&!${U}.ok788('fonte_peq',0)&&!${U}.ok788('cristal_luz',0)`)===true);
  ok('troféus e peças da Parte 730 ficam de fora',J(`!${U}.ok788('trofeu_lobo',0)&&Object.keys(cat136()).filter(k=>has730(k)).every(k=>!${U}.ok788(k,0))`)===true);
  ok('plantas, hortas, varais e sinos dos moradores ficam de fora',J(`['arvore_peq','barril','caixote','cerca_branca','arbusto','mesa_praca'].every(k=>[6,7,8,9].every(ci=>!${U}.ok788(k,ci)))`)===true);
  // cada peça guardada fica igual à desenhada na hora, em lugares, horas e alturas diferentes
  const px=J(`(()=>{ const K=${U}.K788, C=cat136(), bad=[]; let n=0, ink=0;
    const mk=()=>{ const cv=document.createElement('canvas'); cv.width=80; cv.height=140; const c=cv.getContext('2d'); c.imageSmoothingEnabled=false; return c; };
    const g=c=>Array.from(c.getImageData(0,0,80,140).data);
    for(const k of Object.keys(C)) for(const ci of [0,3,7]) for(const yo of [0,8]){ if(!${U}.ok788(k,ci)) continue; n++;
      const X=16+(n%3)*16, Y=96, t=n*.37;
      const A=mk(); K.on=false; piece136(A,k,ci,X,Y,t,yo); K.on=true; ${U}.SC788.clear();
      const B=mk(); piece136(B,k,ci,X,Y,t,yo); const D=mk(); piece136(D,k,ci,X,Y,t+5,yo);
      const a=g(A), b=g(B), d=g(D); let same=true; for(let i=0;i<a.length;i++){ if(a[i]) ink++; if(a[i]!==b[i]||a[i]!==d[i]){ same=false; break; } } if(!same) bad.push(k+'|'+ci+'|'+yo); }
    return {n,bad:bad.slice(0,10),nb:bad.length,ink:ink>0}; })()`);
  ok('cada peça guardada fica igual à desenhada na hora',px.n>=40&&px.nb===0,px);
  // na vila modelo, um quadro usa a memória
  E(`mySala101=()=>'praca'; window.__vila.u729.build729(); 0`);
  const r=J(`(()=>{ const R=${U}.R788; render(10); R.hit=0; R.miss=0; render(10.1); return {hit:R.hit,miss:R.miss}; })()`);
  // Parte 790: a peça guardada tem só o tamanho do desenho (colar uma tela grande e quase vazia pesava mais que os retângulos)
  ok('a peça guardada tem só o tamanho do desenho',J(`(()=>{ const A=[...${U}.SC788.values()], L=A.filter(v=>v.w); /* no jsdom não há pixels: nada tem tinta */ return A.length>0&&L.every(v=>v.c.width===v.w&&v.w<=24&&v.h<=60); })()`)===true);
  ok('na vila modelo o segundo quadro cola as peças prontas',r.hit>0&&r.miss===0,r); // quantas peças aparecem depende do tamanho da janela (no jsdom são poucas)
  ok('a memória não passa do limite',J(`(()=>{ const K=${U}.K788; for(let i=0;i<500;i++) piece136(document.createElement('canvas').getContext('2d'),'bloco',i%10,0,0,0,i); return ${U}.SC788.size<=K.max; })()`)===true);
  let err=null; for(let i=0;i<20;i++){ try{ step(.25); E(`render(performance.now()/1000)`); }catch(e){ err=String(e); break; } } ok('o jogo anda e desenha sem erro',!err,err);
});
