// Parte 304: moldura que muda com a estação. Uso: node test/estacao-304.js [caminho/vila-viva.html]
const {html,ok,fn,line,run,fim}=require('./lib-29x.js');
const sl=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b));
const F=run([line('const DPAL304='),sl('const DEC304=','function decPx304('),fn('decPx304'),fn('decState304')].join('\n'),{Math,Uint8ClampedArray,parseInt,Object},['DEC304','DPAL304','decPx304','decState304']);
const bad=[]; Object.entries(F.DEC304).forEach(([k,A])=>{ const w=A[0].length; A.forEach((r,i)=>{ if(r.length!==w) bad.push(k+':'+i); for(const ch of r) if(ch!=='.'&&!F.DPAL304[ch]) bad.push(k+':'+ch); }); });
ok('desenhos com linhas do mesmo tamanho e só cores da paleta',bad.length===0,bad);
ok('tem enfeite para as 4 estações e a lanterna',[0,1,2,3,'lamp'].every(k=>F.decPx304(k)));
const cnt=k=>{ const P=F.decPx304(k); let n=0; for(let i=3;i<P.d.length;i+=4) if(P.d[i]) n++; return n; };
ok('nenhum enfeite vazio',[0,1,2,3,'lamp'].every(k=>cnt(k)>8));
const neve=F.decPx304(3); let branco=0; for(let x=0;x<neve.w;x++){ const o=x*4; if(neve.d[o]>240&&neve.d[o+1]>240) branco++; } ok('inverno: neve cobre a borda de cima',branco===neve.w,branco);
ok('estação fora da faixa vira primavera',F.decState304(9,0).s===0&&F.decState304(2,0).s===2);
ok('lanterna acende quando escurece',F.decState304(1,.62).lamp&&!F.decState304(1,.1).lamp);
ok('enfeite não bloqueia cliques e respeita menos movimento',html.includes("'.deco304{position:absolute;left:-12px;right:-12px;top:-12px;height:60px;pointer-events:none")&&html.includes('@media (prefers-reduced-motion:reduce){.deco304 .lamp304'));
ok('atualiza sozinho com o painel aberto',html.includes("setInterval(()=>{ try{ if(!$('sheet').hidden) deco304(); }catch(e){} },1000);"));
fim('estação 304');
