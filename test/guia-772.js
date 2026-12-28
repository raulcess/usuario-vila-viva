// Parte 772: Guia das novidades atualizado. Uso: node test/guia-772.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`));
  ok('o Guia tem a parte nova depois das primeiras novidades',J(`(()=>{ const h=guiaHTML(me()); const a=h.indexOf('Mundo de Baixo'), b=h.indexOf('O que entrou depois'); return a>=0&&b>a; })()`));
  ok('onze assuntos novos',J(`(window.__vila.u772.help772().match(/<summary/g)||[]).length===11`));
  E(`openSheet('vila'); tab='guia'; renderSheet(); 0`);
  ok('aparece na aba Guia',J(`/O que entrou depois/.test(document.getElementById('sheetBody').textContent)&&/chefe da semana/.test(document.getElementById('sheetBody').textContent)`));
  ok('sem número de parte no texto para o jogador',J(`!/Parte \\d/.test(window.__vila.u772.help772())`));
  ok('lugares citados existem no jogo',J(`['Vila › Eventos','Vila › Memorial','Configurações (⚙) › Imagem › Desempenho'].every(t=>window.__vila.u772.help772().includes(t))`));
  E(`closeSheet(); 0`);
  ok('aviso do modo leve aponta Configurações',J(`(()=>{ const t0=toast; let msg=''; toast=m=>{ msg=m; }; PREF.perf=0; LITE=false; window.__vila.u763.R().said=0; while(pop()<62) spawnVillager(pickProf(),S.center.x,S.center.y+2,24); const r=auto763(); toast=t0; return r===true&&/Configurações/.test(msg)&&!/Opções/.test(msg); })()`));
});
