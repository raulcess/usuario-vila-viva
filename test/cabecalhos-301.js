// Parte 301: separadores e cabeçalhos. Uso: node test/cabecalhos-301.js [caminho/vila-viva.html]
const {html,ok,run,fim}=require('./lib-29x.js');
const a=html.indexOf('const CSS301='), b=html.indexOf("(function(){ try{ const st=document.createElement('style'); st.id='css301'");
const C=run(html.slice(a,b),{},['CSS301']).CSS301;
ok('CSS bem formado',(C.match(/\{/g)||[]).length===(C.match(/\}/g)||[]).length);
ok('título de seção em dourado com sombra',C.includes('color:#f0c040!important;text-shadow:0 2px 0 #2a1606'));
ok('linha vira corda trançada',C.includes('background:repeating-linear-gradient(135deg,#d2aa66 0 3px,#7a5428 3px 6px)!important'));
ok('nó de latão antes do título',C.includes('.sec::before{content:"";flex:none;width:6px;height:6px;transform:rotate(45deg)'));
ok('vale no painel, nas configurações e nas janelas de aviso',C.includes('.sheet .sec,#cfg86 .sec,.ov160 .sec{'));
ok('grupos do menu Vila ganham a corda embaixo',C.includes('.sheet .grp94::after'));
ok('estilo entra no jogo',html.includes("st.id='css301'; st.textContent=CSS301;"));
fim('cabeçalhos 301');
