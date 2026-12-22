// Parte 298: moldura única. Uso: node test/moldura-298.js [caminho/vila-viva.html]
const {html,ok,fn,line,run,fim}=require('./lib-29x.js');
const F=run([line('const FRS298='),fn('frame298px')].join('\n'),{Math,Uint8ClampedArray,parseInt},['frame298px','FRS298','FRB298']);
const d=F.frame298px(), S=F.FRS298, B=F.FRB298, px=(x,y)=>{ const o=(y*S+x)*4; return [d[o],d[o+1],d[o+2],d[o+3]]; };
ok('moldura tem 48×48 pontos',d.length===S*S*4);
ok('miolo fica transparente (o fundo de cada janela aparece)',px(S/2,S/2)[3]===0&&px(B,B)[3]===0&&px(S-B-1,S-B-1)[3]===0);
let borda=0; for(let i=0;i<S;i++) for(const [x,y] of [[i,0],[i,S-1],[0,i],[S-1,i]]) if(px(x,y)[3]===255) borda++; ok('a borda inteira é desenhada',borda===S*4);
const ferro=px(2,2); ok('cantos são de ferro (cinza)',Math.abs(ferro[0]-ferro[2])<20&&ferro[0]>100,ferro);
const rebite=px(4,4); ok('canto tem rebite claro',rebite[0]>200);
const prego=px(S/2-1,4); ok('prego dourado no meio de cada lado',prego[0]>200&&prego[2]<190,prego);
const mad=px(S/2+6,6); ok('lados são de madeira (marrom)',mad[0]>mad[2]&&mad[3]===255,mad);
ok('vale para todas as janelas: painel, avisos, calendário, jornal, viagens, arquipélago, configurações e minijogos',html.includes("const FRW298='.sheet,.ov160,#cal159,#th160,#jn171,#vg277,#arq176,#cfg86,.mg-box';"));
ok('título vira estandarte de pano',html.includes("'.sheet-head h2,.ov160 .hd159 b,#cal159 .hd159 b{background:linear-gradient(180deg,#c24a38"));
ok('configurações deixam o verde e ficam de madeira',html.includes("'#cfg86{background:linear-gradient(180deg,#2c1b0f,#22150b 140px,#1d120a)!important"));
ok('no celular a moldura fica mais fina',html.includes('border-image:var(--frame298) 12 / 9px round'));
fim('moldura 298');
