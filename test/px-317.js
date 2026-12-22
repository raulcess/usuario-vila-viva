// Ajudante das Partes 317+: tela de mentira que pinta pixels de verdade (para conferir desenho sem navegador).
const parse=s=>{ s=String(s).trim(); if(s[0]==='#'){ if(s.length===4) s='#'+s[1]+s[1]+s[2]+s[2]+s[3]+s[3]; const v=parseInt(s.slice(1),16); return [v>>16,(v>>8)&255,v&255,1]; } const m=s.match(/\(([^)]+)\)/); if(!m) return [0,0,0,0]; const p=m[1].split(',').map(Number); return [p[0],p[1],p[2],p[3]==null?1:p[3]]; };
function ptela(W,H){ const d=new Uint8ClampedArray(W*H*4); let M=[1,0,0,1,0,0]; const st=[]; let out=0;
  const c={ W,H,d, out:()=>out, fillStyle:'#000', strokeStyle:'#000', font:'', lineWidth:1, globalAlpha:1, globalCompositeOperation:'source-over', imageSmoothingEnabled:false,
    save(){ st.push([M.slice(),c.globalAlpha]); }, restore(){ const s=st.pop(); if(s){ M=s[0]; c.globalAlpha=s[1]; } }, translate(x,y){ M[4]+=M[0]*x; M[5]+=M[3]*y; }, scale(x,y){ M[0]*=x; M[3]*=y; }, setTransform(a,b,cc,dd,e,f){ M=[a,0,0,dd,e,f]; },
    fillText(){}, strokeText(){}, measureText(s){ return {width:String(s).length*6}; }, beginPath(){}, arc(){}, ellipse(){}, fill(){}, stroke(){}, moveTo(){}, lineTo(){}, closePath(){}, strokeRect(){}, clearRect(){}, drawImage(){},
    createRadialGradient(){ return {addColorStop(){}}; }, createLinearGradient(){ return {addColorStop(){}}; },
    fillRect(x,y,w,h){ if(typeof c.fillStyle!=='string') return; const [r,g,b,a0]=parse(c.fillStyle), a=a0*c.globalAlpha; let x0=M[0]*x+M[4],x1=M[0]*(x+w)+M[4],y0=M[3]*y+M[5],y1=M[3]*(y+h)+M[5]; if(x0>x1)[x0,x1]=[x1,x0]; if(y0>y1)[y0,y1]=[y1,y0];
      for(let yy=Math.round(y0);yy<Math.round(y1);yy++) for(let xx=Math.round(x0);xx<Math.round(x1);xx++){ if(xx<0||yy<0||xx>=W||yy>=H){ out++; continue; } const q=(yy*W+xx)*4; d[q]=r*a+d[q]*(1-a); d[q+1]=g*a+d[q+1]*(1-a); d[q+2]=b*a+d[q+2]*(1-a); d[q+3]=Math.min(255,255*a+d[q+3]*(1-a)); } } };
  return c; }
const npx=c=>{ let k=0; for(let i=3;i<c.d.length;i+=4) if(c.d[i]>0) k++; return k; };
const same=(a,b)=>{ for(let i=0;i<a.d.length;i++) if(a.d[i]!==b.d[i]) return false; return true; };
const colors=c=>{ const s=new Set(); for(let i=0;i<c.d.length;i+=4) if(c.d[i+3]>200) s.add(c.d[i]+','+c.d[i+1]+','+c.d[i+2]); return s.size; };
module.exports={parse,ptela,npx,same,colors};
