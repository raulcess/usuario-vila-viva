// Carrega o jogo no jsdom (precisa de: npm i jsdom). Usado pelos testes desta pasta.
// Carrega o jogo no jsdom (modo solo, file://). Uso: const H=require('./harness'); const w=await H.load(path)
const {JSDOM,VirtualConsole}=require('jsdom'); const fs=require('fs'); const path=require('path');
function ctx2d(){ const noop=()=>{}; const grad={addColorStop:noop};
  return new Proxy({canvas:null},{get(t,k){ if(k in t) return t[k]; if(k==='measureText') return s=>({width:String(s).length*6}); if(k==='getImageData') return (x,y,w,h)=>({data:new Uint8ClampedArray(Math.max(1,w*h*4)),width:w,height:h}); if(k==='createImageData') return (w,h)=>({data:new Uint8ClampedArray(Math.max(1,(w.width||w)*(h||w.height||1)*4)),width:w,height:h}); if(/^create.*Gradient$/.test(k)) return ()=>grad; if(k==='createPattern') return ()=>({}); if(k==='isPointInPath') return ()=>false; if(k==='getTransform') return ()=>({a:1,b:0,c:0,d:1,e:0,f:0}); if(k==='getLineDash') return ()=>[]; return noop; }, set(t,k,v){ t[k]=v; return true; }}); }
async function load(file,opts={}){ const errs=[]; const vc=new VirtualConsole(); vc.on('jsdomError',e=>errs.push(String(e&&e.message||e).slice(0,300))); vc.on('error',(...a)=>errs.push('console.error '+a.map(x=>String(x&&x.stack||x)).join(' ').slice(0,400))); if(opts.log) vc.on('warn',e=>errs.push('warn '+String(e).slice(0,200)));
  const html=fs.readFileSync(file,'utf8');
  const dom=new JSDOM(html,{url:'http://localhost/vila-viva.html',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){
    w.HTMLCanvasElement.prototype.getContext=function(){ const c=ctx2d(); c.canvas=this; return c; }; w.HTMLCanvasElement.prototype.toDataURL=()=>'data:image/png;base64,'; w.HTMLCanvasElement.prototype.toBlob=function(cb){ cb&&cb(null); };
    w.AudioContext=w.webkitAudioContext=function(){ const n=()=>({connect(){return this},disconnect(){},start(){},stop(){},gain:{value:0,setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){},setTargetAtTime(){},cancelScheduledValues(){}},frequency:{value:0,setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){},setTargetAtTime(){}},Q:{value:0},type:'',buffer:null,loop:false,playbackRate:{value:1}}); return {currentTime:0,sampleRate:44100,destination:{},state:'running',resume(){return Promise.resolve()},createGain:n,createOscillator:n,createBiquadFilter:n,createBufferSource:n,createDynamicsCompressor:n,createStereoPanner:n,createBuffer:(c,l)=>({getChannelData:()=>new Float32Array(l)})}; };
    w.ImageData=w.ImageData||function(d,wd,h){ if(typeof d==='number'){ h=wd; wd=d; d=new Uint8ClampedArray(wd*h*4); } this.data=d; this.width=wd; this.height=h||d.length/4/wd; }; w.matchMedia=w.matchMedia||(q=>({matches:false,addListener(){},removeListener(){},addEventListener(){},removeEventListener(){}}));
    w.speechSynthesis={speak(){},cancel(){},getVoices:()=>[]};
    w.FontFace=function(){ return {load:()=>Promise.resolve(this)}; }; try{ w.document.fonts={add(){},load:()=>Promise.resolve([]),ready:Promise.resolve(),check:()=>true}; }catch(e){}
    if(opts.ls) for(const k in opts.ls) w.localStorage.setItem(k,opts.ls[k]);
    w.localStorage.setItem('vila-viva-tut','1');
  }});
  const w=dom.window; const t0=Date.now(); while(!(w.__vila&&w.__vila.born)&&Date.now()-t0<20000) await new Promise(r=>setTimeout(r,200));
  return {w,errs,dom,close:()=>{ try{ w.close(); }catch(e){} }}; }
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function T0(){ let n=0,ok=0; const T=(c,l,x)=>{ n++; if(c) ok++; console.log((c?'ok  ':'FALHA ')+l+(c?'':' '+JSON.stringify(x===undefined?'':x).slice(0,400))); }; T.res=()=>({n,ok}); return T; }
module.exports={load,sleep,T0};
