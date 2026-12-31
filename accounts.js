'use strict';
/* Contas da Vila Viva: apelido + senha (scrypt), sessão por token assinado (HMAC) e ligação conta -> personagem por sala. */
const crypto=require('crypto');
const NICK_RE=/^[\p{L}\p{N}_-]{3,16}$/u;
const b64=s=>Buffer.from(s,'utf8').toString('base64url'), unb64=s=>Buffer.from(s,'base64url').toString('utf8');
const scrypt=(pw,salt)=>new Promise((res,rej)=>crypto.scrypt(pw,salt,32,{N:16384,r:8,p:1},(e,k)=>e?rej(e):res(k)));
module.exports=function createAccounts({kvGet,kvSet,secret,ttlDays=30}){
  const key=n=>'vila:acc:'+n.toLowerCase();
  const fails=new Map(), hits=new Map(), REG898=new Set(); // nick->{n,t}, ip->{n,t}
  const cache=new Map();
  const bump=(m,k,win)=>{ const now=Date.now(); if(m.size>5000) for(const [k2,e2] of m) if(now-e2.t>win) m.delete(k2); /* Parte 898: limpa as entradas vencidas */ let e=m.get(k); if(!e||now-e.t>win){ e={n:0,t:now}; m.set(k,e); } e.n++; return e.n; };
  const peek=(m,k,win)=>{ const e=m.get(k); return e&&Date.now()-e.t<=win?e.n:0; };
  function sign(nick){ const exp=Date.now()+ttlDays*864e5, body=b64(nick)+'.'+exp; return body+'.'+crypto.createHmac('sha256',secret).update(body).digest('base64url'); }
  function verify(tok){ if(typeof tok!=='string') return null; const p=tok.split('.'); if(p.length!==3) return null; const body=p[0]+'.'+p[1], good=crypto.createHmac('sha256',secret).update(body).digest('base64url');
    const a=Buffer.from(p[2]), b=Buffer.from(good); if(a.length!==b.length||!crypto.timingSafeEqual(a,b)) return null; if(+p[1]<Date.now()) return null; try{ return unb64(p[0]); }catch(e){ return null; } }
  async function load(nick){ const k=key(nick); if(cache.has(k)) return cache.get(k); const t=await kvGet(k); const a=t?JSON.parse(t):null; if(a) cache.set(k,a); return a; }
  async function save(a){ cache.set(key(a.nick),a); await kvSet(key(a.nick),JSON.stringify(a)); }
  // ---- Parte 377: código de recuperação (só o resumo fica guardado; o código aparece uma vez para o dono) ----
  const CA='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const mkCode=()=>{ let o=''; for(let i=0;i<16;i++) o+=(i&&i%4===0?'-':'')+CA[crypto.randomInt(CA.length)]; return o; };
  const normCode=s=>String(s==null?'':s).slice(0,60).toUpperCase().replace(/[^A-Z0-9]/g,'');
  const pwBad=pw=>typeof pw!=='string'||pw.length<6||pw.length>72;
  async function putPw(a,pw){ const salt=crypto.randomBytes(16); a.hash=(await scrypt(pw,salt)).toString('base64'); a.salt=salt.toString('base64'); }
  async function putCode(a){ const c=mkCode(), salt=crypto.randomBytes(16); a.rs=salt.toString('base64'); a.rh=(await scrypt(normCode(c),salt)).toString('base64'); return c; }
  async function same(v,salt,hash){ if(!salt||!hash) return false; const h=await scrypt(v,Buffer.from(salt,'base64')), g=Buffer.from(hash,'base64'); return h.length===g.length&&crypto.timingSafeEqual(h,g); }
  // sessão válida: assinatura certa, conta existente e emitida depois da última troca de senha
  async function valid(tok){ const nick=verify(tok); if(!nick) return null; const a=await load(nick); if(!a) return null; if(a.since&&+tok.split('.')[1]-ttlDays*864e5<a.since) return null; return a.nick; }
  async function hasCode(nick){ const a=await load(nick); return !!(a&&a.rh); }
  function lim(ip,k){ if(peek(hits,'l'+ip,3e5)>=15||peek(fails,k,6e5)>=8) return {err:'Muitas tentativas. Espere alguns minutos.',code:429}; bump(hits,'l'+ip,3e5); return null; }
  // esqueci a senha: apelido + código -> senha nova, código novo e sessões antigas encerradas
  async function recover(nickIn,code,pw,ip){ const nick=clean(nickIn), k='c:'+nick.toLowerCase(), L=lim(ip,k); if(L) return L; if(pwBad(pw)) return {err:'A senha nova precisa ter de 6 a 72 caracteres.',code:400};
    const a=NICK_RE.test(nick)?await load(nick):null; if(!a||!await same(normCode(code),a.rs,a.rh)){ bump(fails,k,6e5); return {err:'Apelido ou código incorretos. Contas sem código guardado não podem ser recuperadas por aqui.',code:401}; }
    const n=Object.assign({},a); await putPw(n,pw); const rec=await putCode(n); n.since=Date.now(); await save(n); fails.delete(k); fails.delete(nick.toLowerCase()); return {nick:n.nick,tok:sign(n.nick),rec}; }
  // dentro da conta: exige a senha atual. pw nova troca a senha; sem pw, só gera outro código
  async function change(tok,cur,pw,ip){ const nick=await valid(tok); if(!nick) return {err:'Entre na conta de novo.',code:401}; const k=nick.toLowerCase(), L=lim(ip,k); if(L) return L; const a=await load(nick);
    if(typeof cur!=='string'||cur.length>72||!await same(cur,a.salt,a.hash)){ bump(fails,k,6e5); return {err:'A senha atual não confere.',code:401}; }
    if(pw!=null&&pwBad(pw)) return {err:'A senha nova precisa ter de 6 a 72 caracteres.',code:400};
    const n=Object.assign({},a); let rec=null; if(pw!=null){ await putPw(n,pw); n.since=Date.now(); } if(pw==null||!n.rh) rec=await putCode(n); await save(n); return {nick:n.nick,tok:sign(n.nick),rec}; }
  const clean=s=>String(s==null?'':s).normalize('NFC').trim();
  async function register(nickIn,pw,ip){
    if(peek(hits,'r'+ip,36e5)>=8) return {err:'Muitas contas criadas deste lugar. Tente mais tarde.',code:429}; bump(hits,'r'+ip,36e5);
    const nick=clean(nickIn); if(!NICK_RE.test(nick)) return {err:'Apelido: 3 a 16 letras, números, _ ou -.',code:400};
    if(typeof pw!=='string'||pw.length<6||pw.length>72) return {err:'A senha precisa ter de 6 a 72 caracteres.',code:400};
    // Parte 898: dois cadastros do mesmo apelido ao mesmo tempo: o segundo espera a vez e recebe "já existe" (antes os dois passavam e o segundo apagava a senha do primeiro)
    const lk=nick.toLowerCase(); if(REG898.has(lk)) return {err:'Esse apelido já existe. Escolha outro ou entre com ele.',code:409}; REG898.add(lk);
    try{ if(await load(nick)) return {err:'Esse apelido já existe. Escolha outro ou entre com ele.',code:409};
      const salt=crypto.randomBytes(16), hash=await scrypt(pw,salt); const a={nick,salt:salt.toString('base64'),hash:hash.toString('base64'),created:Date.now(),links:{}};
      const rec=await putCode(a); await save(a); return {nick,tok:sign(nick),rec}; } finally{ REG898.delete(lk); } }
  async function login(nickIn,pw,ip){
    // Parte 898: o bloqueio por senha errada vale para o apelido vindo daquele lugar (8 em 10 min); para o apelido inteiro só com muitas tentativas (60), para um estranho não trancar o dono de fora
    const nick=clean(nickIn), fk=nick.toLowerCase(), fki=fk+'|'+ip; if(peek(hits,'l'+ip,3e5)>=15||peek(fails,fki,6e5)>=8||peek(fails,fk,6e5)>=60) return {err:'Muitas tentativas. Espere alguns minutos.',code:429}; bump(hits,'l'+ip,3e5);
    const a=NICK_RE.test(nick)?await load(nick):null; const bad={err:'Apelido ou senha incorretos.',code:401};
    if(!a||typeof pw!=='string'||pw.length>72){ bump(fails,fk,6e5); bump(fails,fki,6e5); return bad; }
    const h=await scrypt(pw,Buffer.from(a.salt,'base64')), g=Buffer.from(a.hash,'base64'); if(h.length!==g.length||!crypto.timingSafeEqual(h,g)){ bump(fails,fk,6e5); bump(fails,fki,6e5); return bad; }
    fails.delete(fki); fails.delete(fk); return {nick:a.nick,tok:sign(a.nick)}; }
  async function getLink(nick,sala){ const a=await load(nick); return a&&a.links&&a.links[sala]||0; }
  async function setLink(nick,sala,ent){ const a=await load(nick); if(!a) return; a.links=a.links||{}; if(a.links[sala]===ent) return; if(Object.keys(a.links).length>=30&&!(sala in a.links)) return; a.links[sala]=ent; await save(a); }
  async function exists(nick){ return !!(await load(nick)); }
  // ---- Parte 542: ajustes da pessoa (teclas, volume, texto, tutorial) guardados na conta ----
  async function getAj(nick){ const a=await load(nick); return a&&a.aj||null; }
  async function setAj(nick,aj){ const a=await load(nick); if(!a) return {err:'Conta não encontrada.',code:404}; if(!aj||typeof aj!=='object'||Array.isArray(aj)) return {err:'Ajustes inválidos.',code:400};
    let j; try{ j=JSON.stringify(aj); }catch(e){ return {err:'Ajustes inválidos.',code:400}; } if(j.length>3800) return {err:'Ajustes grandes demais.',code:413}; a.aj=JSON.parse(j); await save(a); return {ok:true}; }
  return {register,login,recover,change,valid,hasCode,verify,getLink,setLink,exists,getAj,setAj,NICK_RE};
};
