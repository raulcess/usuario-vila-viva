// Parte 305: retratos dos moradores. Uso: node test/retratos-305.js [caminho/vila-viva.html]
const {html,ok,fn,run,fim}=require('./lib-29x.js');
const parse=s=>{ s=String(s).trim(); if(s[0]==='#'){ const v=parseInt(s.slice(1),16); return [v>>16,(v>>8)&255,v&255,1]; } const p=s.match(/\(([^)]+)\)/)[1].split(',').map(Number); return [p[0],p[1],p[2],p[3]==null?1:p[3]]; };
function tela(W,H){ const d=new Uint8ClampedArray(W*H*4); let M=[1,0,0,1,0,0]; const st=[]; let out=0;
  return { d, W, H, out:()=>out, fillStyle:'#000', font:'', imageSmoothingEnabled:true, save(){st.push(M.slice());}, restore(){M=st.pop();}, translate(x,y){M[4]+=M[0]*x; M[5]+=M[3]*y;}, scale(x,y){M[0]*=x; M[3]*=y;}, fillText(){}, beginPath(){}, arc(){}, fill(){}, drawImage(){},
    fillRect(x,y,w,h){ const [r,g,b,a]=parse(this.fillStyle); let x0=M[0]*x+M[4],x1=M[0]*(x+w)+M[4],y0=M[3]*y+M[5],y1=M[3]*(y+h)+M[5]; if(x0>x1)[x0,x1]=[x1,x0]; if(y0>y1)[y0,y1]=[y1,y0];
      for(let yy=Math.round(y0);yy<Math.round(y1);yy++) for(let xx=Math.round(x0);xx<Math.round(x1);xx++){ if(xx<0||yy<0||xx>=W||yy>=H){ out++; continue; } const q=(yy*W+xx)*4; d[q]=r*a+d[q]*(1-a); d[q+1]=g*a+d[q+1]*(1-a); d[q+2]=b*a+d[q+2]*(1-a); d[q+3]=Math.min(255,d[q+3]+a*255); } } }; }
const ctx={S:{mayor:-1},MAT111:[],TIERC111:[],Math,Object,ITEMS:{},PROF:{lenhador:{shirt:'#b8463a'},guarda:{shirt:'#8d9098'}}};
const F=run(['shade111','mat122','held122','hstyle125','pants125','hd125','fr288','hd288','ptKey305','ptDraw305'].map(fn).join('\n')+'\nhd125=hd288;',ctx,['ptKey305','ptDraw305']);
const E=(o)=>Object.assign({id:1,hs:0,fem:0,face:[0,1],moveP:1,equip:{},prof:'lenhador',skin:'#c98e60',hair:'#4a2e1a'},o);
const draw=e=>{ const c=tela(20,20); F.ptDraw305(c,e); return c; };
const px=c=>{ let k=0; for(let i=3;i<c.d.length;i+=4) if(c.d[i]>0) k++; return k; };
const has=(c,hex)=>{ const [r,g,b]=parse(hex); for(let i=0;i<c.d.length;i+=4) if(c.d[i+3]>=250&&Math.abs(c.d[i]-r)<3&&Math.abs(c.d[i+1]-g)<3&&Math.abs(c.d[i+2]-b)<3) return true; return false; };
const a=draw(E({})); ok('retrato desenha o rosto (cor da pele aparece)',px(a)>120&&has(a,'#c98e60'),px(a));
let errs=[]; for(let hs=0;hs<5;hs++) for(const fem of [0,1]) for(const prof of ['lenhador','guarda']){ try{ draw(E({hs,fem,prof})); }catch(e){ errs.push(e.message); } } ok('todos os penteados, os dois sexos e profissões desenham sem erro',!errs.length,errs.slice(0,2));
const b=draw(E({hair:'#e0d050'})); ok('cabelo diferente muda o retrato',has(b,'#e0d050')&&!has(a,'#e0d050'));
ok('chave muda com a aparência e não com a posição',F.ptKey305(E({x:3}))===F.ptKey305(E({x:9}))&&F.ptKey305(E({hair:'#fff'}))!==F.ptKey305(E({})));
ok('lista de Moradores mostra o retrato no lugar da letra',html.includes('h+=`<div class="row"><img class="portrait" src="${portrait(e)}" alt=""><div class="grow"><b>${e.name}</b>'));
ok('ficha da pessoa ganha retrato grande no topo',html.includes('<div class="pthead305"><img class="portrait bigp" src="${portrait(e)}"'));
ok('criança continua com o desenho próprio',html.includes('if(!e||!PROF[e.prof]||PROF[e.prof].child||typeof hd125!==\'function\') return pt0(e);'));
fim('retratos 305');
