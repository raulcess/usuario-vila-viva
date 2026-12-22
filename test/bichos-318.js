// Parte 318: bichos da vila redesenhados. Roda sem navegador.
const {ok,fn,line,run,fim,html}=require('./lib-29x'); const {ptela,npx,same,colors}=require('./px-317');
const F=run(['shade111','fr318','bicho318'].map(fn).join('\n')+'\nvar SHD318=true;\n'+line('const K318='),{Math},['bicho318','fr318','K318']);
const draw=(k,o)=>{ const c=ptela(32,32); F.bicho318(c,k,Object.assign({fr:0,m:false,wool:true,t:.1},o)); return c; };
ok('16 bichos cobertos (ovelha, lobo, cervo, alce e 12 do mato)',F.K318.length===16);
let errs=[], fora=[], vaz=[];
F.K318.forEach(k=>{ for(let fr=0;fr<5;fr++) try{ const c=draw(k,{fr,m:fr<4&&fr>0}); if(c.out()) fora.push(k+fr); if(npx(c)<60) vaz.push(k+fr+':'+npx(c)); }catch(e){ errs.push(k+': '+e.message); } });
ok('todos os quadros desenham sem erro',!errs.length,errs.slice(0,3)); ok('nada sai da área do bicho (32x32)',!fora.length,fora); ok('nenhum bicho sai vazio',!vaz.length,vaz);
['ovelha','lobo','cervo','alce'].forEach(k=>{ const c=draw(k); ok(`${k}: pelo menos 8 cores (brilho, sombra, olho)`,colors(c)>=8,{n:colors(c)}); });
['ovelha','lobo','cervo','alce','cabra','javali'].forEach(k=>{ const q=[0,1,2,3].map(fr=>draw(k,{fr,m:true})); ok(`${k}: andar tem quadros diferentes`,!same(q[0],q[1])&&!same(q[1],q[3])); });
ok('parado pisca (quadro 4 é diferente do 0)',!same(draw('lobo',{fr:0}),draw('lobo',{fr:4})));
ok('ovelha tosada é diferente da com lã',!same(draw('ovelha',{wool:true}),draw('ovelha',{wool:false})));
ok('alce tem galhada maior que o cervo',(()=>{ const n=c=>{ let k=0; for(let i=0;i<c.d.length;i+=4) if(c.d[i]===216&&c.d[i+1]===192&&c.d[i+2]===138) k++; return k; }; return n(draw('alce'))>n(draw('cervo')); })());
ok('quadro andando muda com o tempo e parado fica quase sempre no 0',(()=>{ const s=new Set(); let z=0; for(let i=0;i<100;i++){ s.add(F.fr318({id:3,moveP:.5},i*.05)); if(F.fr318({id:3,moveP:1},i*.05)===0) z++; } return s.size===4&&z>85; })());
ok('a sombra do desenho pode ser desligada (Parte 322)',/var SHD318=true/.test(html)&&/if\(SHD318\)/.test(html));
ok('monstros continuam no desenho deles (não passam pela 318)',/K318\.indexOf\(a\.kind\)<0\|\|MON\[a\.kind\]/.test(html));
fim('bichos 318');
