// Parte 309: tela de entrar no mundo. Uso: node test/entrada-309.js [caminho/vila-viva.html]
const {html,ok,fn,line,run,fim}=require('./lib-29x.js');
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const F=run(fn('cont309HTML'),{esc,fullName74:e=>e.name+' '+e.sn,profLabel:e=>'Ferreira',lvlOf:(e,p)=>7},['cont309HTML']);
const h=F.cont309HTML({name:'Ana',sn:'Souza',prof:'ferreiro',age:23},'data:img');
ok('cartão de continuar mostra o retrato',h.includes('<img class="pt309" src="data:img"'));
ok('mostra o nome com sobrenome em destaque',h.includes('<b>Ana Souza</b>'));
ok('mostra profissão, nível e idade',h.includes('Ferreira · nv 7 · 23 anos'));
ok('nome estranho não quebra a tela',F.cont309HTML({name:'<i>x',sn:'"y',age:20},'').includes('&lt;i&gt;x &quot;y'));
ok('cartão de entrada ganha a moldura de madeira',html.includes("'.ecard{border:12px solid transparent!important;border-image:var(--frame298) 12 round!important"));
ok('nome da vila vira estandarte vermelho',html.includes("'.ecard>h1{align-self:center")&&html.includes('#c24a38 0,#a8382a 55%'));
ok('o botão continua com o mesmo data-cont (clique e foco seguem funcionando)',html.includes("const b=$('ecard').querySelector('[data-cont]')")&&!/cont309[^\n]*removeAttribute\('data-cont'\)/.test(html));
ok('leitor de tela ouve "Continuar como" e o nome',html.includes("b.setAttribute('aria-label','Continuar como '+fullName74(e))"));
fim('entrada 309');
