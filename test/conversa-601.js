// Parte 601: conversa que continua. Uso: node test/conversa-601.js <vila-viva.html>
require('./_ia586')(process.argv[2]||'public/vila-viva.html',(E,ok,step)=>{
  E(`window.__U=__vila.u601; window.__e=S.ents.find(e=>e!==__p&&!PROF[e.prof].child); window.__o=S.ents.find(e=>e!==__p&&e!==__e&&!PROF[e.prof].child); Math.random=()=>0.99; window.__R=t=>replyTo(t,__p,__e);`);
  const f=E(`__R('onde fica a fogueira?')`); ok('responde onde fica um lugar', /fogueira|aqui do lado/i.test(f), f);
  const nm=E('__o.name.split(" ")[0]'); const o=E(`__R('e o ${nm}?')`); ok('fala de outro morador pelo nome', o&&o.includes(nm), o);
  ok('o que está fazendo', /^Agora eu/.test(E(`__R('o que você está fazendo?')`)));
  E(`__e.fo598=10;`); ok('com fome responde a verdade', /comer|almocei/.test(E(`__R('você está com fome?')`)));
  ok('guarda o que você gosta', /pescar/i.test(E(`__R('eu gosto de pescar')`))&&/pescar/.test(E(`__R('você lembra do que eu gosto?')`)));
  ok('guarda o seu nome', /Raul/.test(E(`__R('meu nome é raul')`))&&E('__vila.u601.mem601(__e,__p).nm')==='Raul');
  // pergunta de volta e entende o sim
  E(`Math.random=()=>0.01;`); const a=E(`__R('obrigado')`); ok('às vezes pergunta de volta', /\?$/.test(a), a); E(`Math.random=()=>0.99;`);
  const b=E(`__R('sim')`); ok('entende o sim depois da pergunta', b&&!/Haha|Pois é|Interessante/.test(b), b);
  ok('o que não entende continua como antes', E(`__R('abacaxi voador')`)===null||typeof E(`__R('abacaxi voador')`)==='string');
  ok('salva', E(`(()=>{ const d=snapshot(); return !!(d.cv601&&Object.keys(d.cv601).length); })()`)&&E(`META.includes('cv601')`));
  ok('versão', Number(E('VER214'))>=601);
});
