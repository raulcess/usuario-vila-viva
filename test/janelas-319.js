// Parte 319: noite com janelas acesas. Roda sem navegador (desenha a construção de verdade numa tela de mentira).
const {ok,fn,line,run,fim,html}=require('./lib-29x'); const {ptela}=require('./px-317');
const gi=html.indexOf('function drawBld0('); const gableSrc=(()=>{ try{ return fn('gable'); }catch(e){ return ''; } })();
const src=['R','hash2','winRects319','lit319','drawBld0','drawBldBody56','drawCasaLv'].map(fn).join('\n')+'\n'+gableSrc;
let vilaCalls=0;
const F=run(src+'\nfunction drawVilaBld(){ vilaCalls++; }',{Math,T:16,S:{season:0,era:0},SE:()=>({snow:false,grass:['#5a8a40','#6a9a48','#4a7a38']}),BD:new Proxy({},{get:()=>({n:'x'})}),HOUSE_LV:[],GEN_LV:[]},['winRects319','lit319','drawBld0']);
// janelas sintéticas
const w=20,h=10,d=new Uint8ClampedArray(w*h*4); const put=(x,y)=>{ const q=(y*w+x)*4; d[q]=242; d[q+1]=210; d[q+2]=122; d[q+3]=255; };
for(let y=2;y<6;y++) for(let x=2;x<6;x++) if(x!==4) put(x,y); for(let y=2;y<5;y++) for(let x=12;x<16;x++) put(x,y); put(18,8);
const r=F.winRects319(d,w,h);
ok('acha 2 janelas e junta a janela cortada pela travessa',r.length===2&&r[0].w===4&&r[0].h===4,r);
ok('ignora pontinho solto da mesma cor',!r.some(q=>q.x===18));
// casa de verdade
let rc=[]; try{ const c=ptela(80,96); c.setTransform(1,0,0,1,8-5*16,64-5*16); F.drawBld0(c,{x:5,y:5,w:2,h:2,type:'casa',done:true,id:3,prog:1,need:1}); rc=F.winRects319(c.d,80,96); }catch(e){ rc=['erro '+e.message]; }
ok('na casa de verdade acha pelo menos 1 janela',rc.length>=1&&typeof rc[0]==='object',rc.slice(0,3));
// horários
ok('casa acesa às 19h',F.lit319('casa',19,1)); ok('casa apagada ao meio-dia',!F.lit319('casa',12,1));
let mad=0, cedo=0; for(let id=0;id<200;id++){ if(F.lit319('casa',2.5,id)) mad++; if(F.lit319('casa',23.5,id)) cedo++; }
ok('de madrugada poucas casas ficam acesas (menos de 1 em 4)',mad<50,{mad}); ok('perto da meia-noite mais da metade ainda acesa',cedo>100,{cedo});
ok('a mesma casa fica igual de um quadro para o outro',F.lit319('casa',0.4,7)===F.lit319('casa',0.4,7));
ok('taverna fica acesa até as 3h',F.lit319('taverna',2,5)&&!F.lit319('taverna',4,5)); ok('oficinas apagam às 21h30',F.lit319('ferraria',20,1)&&!F.lit319('ferraria',22,1));
ok('fogueira e postes ganham luz que tremula (raio muda com o tempo)',/fogueira'\)\{ const fl=Math\.sin\(tt\*11/.test(html)&&/poste'\)\{ const fl=Math\.sin\(tt\*9/.test(html));
ok('janelas acesas só de noite (escuridão acima de 0,12) e fora de casa ou caverna',/dk>\.12&&!S\.inside&&!DG/.test(html));
fim('janelas 319');
