// Parte 506: sons que faltavam e o "plim" separado. Roda sem navegador. Uso: node test/sons-506.js [caminho/vila-viva.html]
const fs=require('fs'), path=require('path'), vm=require('vm'); const {ok,report}=require('./_prog'); const {fakeAudio}=require('./_audio');
const h=fs.readFileSync(process.argv[2]||path.join(__dirname,'..','public','vila-viva.html'),'utf8');
const a=h.indexOf('const SND={'), b=h.indexOf('const MELODY=',a); const src=h.slice(a,b);
const A=fakeAudio(); const C={Math,performance:{now:()=>C.__t},__t:1000,window:{},document:{hidden:false},PREF:{vol:.5},me:()=>null,lobby:true}; vm.createContext(C); vm.runInContext(src+';SND.ctx=new (__AC)(); SND.out=SND.ctx.createGain(); SND.noise={};',Object.assign(C,{__AC:A.C}));
const keys=['step','deny','build','quest','achieve','buy','treasure','craft','magic'];
for(const k of keys){ const o0=A.log.osc+A.log.src; C.__t+=500; C.sfx(k); ok('som '+k+' toca',A.log.osc+A.log.src>o0); }
const fq=k=>{ const n=A.log.freqs.length; C.__t+=500; C.sfx(k); return A.log.freqs.slice(n).join(','); };
ok('os 7 sons de acontecimento são diferentes entre si',new Set(['level','quest','achieve','buy','treasure','craft','magic'].map(fq)).size===7);
const lv=(h.match(/sfx\('level'\)/g)||[]).length; ok('plim de nível usado bem menos (era 76)',lv<25,lv);
['quest','achieve','buy','treasure','craft','magic'].forEach(k=>ok('usa '+k,(h.match(new RegExp("sfx\\('"+k+"'\\)",'g'))||[]).length>=3));
ok('missão cumprida usa o som de missão',/sfx\('quest'\); toast\(`Missão cumprida/.test(h));
ok('versão',/VER214='506'/.test(h));
report('sons 506');
