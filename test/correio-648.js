// Parte 648: correio. Uso: node test/correio-648.js public/vila-viva.html
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  ok('parte carregada', E(`!!window.__vila.u648`));
  const U='window.__vila.u648';
  ok('limpa carta: texto curto, pacote com teto, sem <>', E(`(()=>{ const c=${U}.clean648({id:'a',f:1,fn:'<b>Ana</b>',t:'x'.repeat(500),it:{madeira:99},d:3}); return c.t.length===200&&c.it.madeira===20&&!/[<>]/.test(c.fn); })()`));
  ok('caixa guarda as 30 mais novas', E(`(()=>{ let L=[]; for(let i=0;i<40;i++) L=${U}.push648(L,{id:'m'+i}); return L.length===30&&L[0].id==='m39'; })()`));
  E(`window.__p=me(); window.__q=S.ents.find(e=>e!==__p&&!PROF[e.prof].child); __p.bag.madeira=10;`);
  E(`window.__w=${U}.send648(__p,__q.id,'Oi! Toma umas madeiras.','madeira',4)`);
  ok('carta enviada', E(`__w===null`), E(`__w`));
  ok('pacote saiu da mochila', E(`__p.bag.madeira===6`));
  ok('chegou na caixa do outro', E(`${U}.box648(__q.id).length===1&&${U}.box648(__q.id)[0].it.madeira===4&&${U}.box648(__q.id)[0].fn===__p.name`));
  ok('carta vazia é recusada', E(`!!${U}.send648(__p,__q.id,'','',0)`));
  ok('não manda mais do que tem', E(`!!${U}.send648(__p,__q.id,'oi','madeira',50)`));
  // o outro pega o pacote
  E(`window.__id=${U}.box648(__q.id)[0].id; window.__m0=__q.bag.madeira|0; ${U}.take648(__q,__id);`);
  ok('pegar põe na mochila e esvazia o pacote', E(`(__q.bag.madeira|0)===__m0+4&&!Object.keys(${U}.box648(__q.id)[0].it).length`));
  E(`${U}.del648(__q,__id)`); ok('apagar tira da caixa', E(`${U}.box648(__q.id).length===0`));
  // carta de morador amigo
  E(`(()=>{ const f=S.ents.find(e=>e!==__p&&!PROF[e.prof].child&&e!==__q)||__q; relAdd(__p,f,40); window.__f=f; S.mp648={pl:[__p.id]}; })()`);
  E(`window.__by=${U}.npcLetter648(__p.id,()=>0)`);
  ok('morador amigo escreve', E(`!!__by&&${U}.box648(__p.id).length>=1&&${U}.box648(__p.id)[0].npc===1`), E(`[__by,${U}.box648(__p.id)]`));
  ok('carta nova conta como não lida', E(`${U}.unread648(__p.id)>=1`));
  // aba no Personagem
  E(`openSheet('perso','correio')`);
  ok('aba Correio aparece e mostra a carta', E(`!!document.querySelector('#tabs [data-tab="correio"]')&&/Caixa de correio/.test($('sheetBody').innerHTML)`));
  ok('ler marca como lida (carta sem pacote)', E(`${U}.box648(__p.id).filter(m=>!Object.keys(m.it||{}).length).every(m=>m.r)`));
  // escrever pela tela
  E(`$('ml648to').value=String(__q.id); $('ml648tx').value='Bom dia'; $('ml648k').value=''; document.querySelector('[data-ml648="send"]').click();`);
  ok('enviar pela tela funciona', E(`${U}.box648(__q.id).some(m=>m.t==='Bom dia')`));
  // morador responde no dia seguinte
  E(`S.mp648.q=[[__q.id,__p.id,S.day]]; ${U}.daily648();`);
  ok('morador respondeu', E(`${U}.box648(__p.id).some(m=>m.f===__q.id)`));
  // convidado: pedido ao anfitrião
  E(`reqApply(['ml648','send',__q.id,{id:'g1',t:'do convidado',it:{}}],__p.id)`);
  ok('pedido do convidado entrega', E(`${U}.box648(__q.id).some(m=>m.id==='g1'&&m.f===__p.id)`));
  E(`closeSheet()`);
  step(1);
});
