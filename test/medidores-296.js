// Parte 296: vida, fome, sede e frio em destaque. Uso: node test/medidores-296.js [caminho/vila-viva.html]
const {html,ok,fn,run,fim}=require('./lib-29x.js');
const F=run(['meters296','metersHTML296'].map(fn).join('\n'),{Math,String,fmt155:v=>String(v)},['meters296','metersHTML296']);
const R=F.meters296(8,8,80,70,55); ok('tudo bem: 4 medidores, nada piscando',R.M.length===4&&!R.M.some(m=>m.low)&&!R.crit,R.M);
ok('vida mostra pontos atuais e máximos',R.M[0].v==='8/8'&&R.M[0].pct===100);
const R2=F.meters296(2.5,8,60,60,50); ok('vida baixa pisca',R2.M[0].low&&!R2.M[0].crit);
const R3=F.meters296(1,8,60,60,50); ok('vida por um fio acende a borda da tela',R3.M[0].crit&&R3.crit);
ok('fome e sede baixas piscam',F.meters296(8,8,20,22,50).M.filter(m=>m.low).length===2);
const C=F.meters296(8,8,60,60,10).M[3]; ok('frio troca ícone e nome',C.ic==='❄️'&&C.n==='Frio'&&C.crit);
const Q=F.meters296(8,8,60,60,92).M[3]; ok('calor troca ícone e nome',Q.ic==='🔥'&&Q.n==='Calor'&&Q.low);
ok('valores fora da faixa não quebram a barra',F.meters296(-3,8,140,-5,'x').M.every(m=>m.pct>=0&&m.pct<=100));
const h=F.metersHTML296(R2); ok('HTML tem ícone, nome e número',h.includes('❤️')&&h.replace(/<\/?u>/g,'').includes('Vida 2.5/8')&&h.includes('class="m296 low"'),h.slice(0,200));
ok('o aviso de vida antigo some (agora está no medidor)',html.includes('#bag .tag.hpt{display:none}'));
ok('o botão Comer/Beber continua igual',(()=>{ const i=html.indexOf('bars62=function(force){'); return i>0&&html.slice(i,i+1400).includes("const eb=$('eatBtn'); if(eb){ const show=h<75||t<75;"); })());
fim('medidores 296');
