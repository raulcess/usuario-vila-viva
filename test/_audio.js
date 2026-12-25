// Ajuda dos testes de som (Partes 506 em diante): um AudioContext de mentira que conta o que foi tocado.
function fakeAudio(){ const log={osc:0,src:0,freqs:[],types:[]}; const param=()=>({value:0,setValueAtTime(v){ this.value=v; return this; },linearRampToValueAtTime(){ return this; },exponentialRampToValueAtTime(){ return this; },setTargetAtTime(){ return this; },cancelScheduledValues(){ return this; }});
  const node=()=>({connect(n){ return n; },disconnect(){},gain:param(),frequency:param(),Q:param(),pan:param(),delayTime:param(),detune:param(),type:'',start(){},stop(){},buffer:null,loop:false});
  const C=function(){ this.currentTime=0; this.sampleRate=8000; this.state='running'; this.destination=node(); };
  C.prototype.createGain=function(){ return node(); }; C.prototype.createBiquadFilter=function(){ return node(); }; C.prototype.createStereoPanner=function(){ return node(); }; C.prototype.createDelay=function(){ return node(); }; C.prototype.createDynamicsCompressor=function(){ return node(); };
  C.prototype.createOscillator=function(){ log.osc++; const n=node(); const f=n.frequency; const s=f.setValueAtTime.bind(f); f.setValueAtTime=(v,t)=>{ log.freqs.push(v); return s(v,t); }; Object.defineProperty(n,'type',{set(v){ log.types.push(v); },get(){ return 'sine'; }}); return n; };
  C.prototype.createBufferSource=function(){ log.src++; return node(); }; C.prototype.createBuffer=function(ch,len){ return {getChannelData:()=>new Float32Array(len)}; }; C.prototype.resume=function(){ return Promise.resolve(); };
  return {C,log}; }
module.exports={fakeAudio};
