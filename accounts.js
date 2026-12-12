'use strict';
/* Contas da Vila Viva: apelido + senha (scrypt), sessão por token assinado (HMAC) e ligação conta -> personagem por sala. */
const crypto=require('crypto');
const NICK_RE=/^[\p{L}\p{N}_-]{3,16}$/u;
const b64=s=>Buffer.from(s,'utf8').toString('base64url'), unb64=s=>Buffer.from(s,'base64url').toString('utf8');
const scrypt=(pw,salt)=>new Promise((res,rej)=>crypto.scrypt(pw,salt,32,{N:16384,r:8,p:1},(e,k)=>e?rej(e):res(k)));
module.exports=function createAccounts({kvGet,kvSet,secret,ttlDays=30}){
  const key=n=>'vila:acc:'+n.toLowerCase();
  const fails=new Map(), hits=new Map(); // nick->{n,t}, ip->{n,t}
  const cache=new Map();
  const bump=(m,k,win)=>{ const now=Date.now(); let e=m.get(k); if(!e||now-e.t>win){ e={n:0,t:now}; m.set(k,e); } e.n++; return e.n; };
  const peek=(m,k,win)=>{ const e=m.get(k); return e&&Date.now()-e.t<=win?e.n:0; };
  function sign(nick){ const exp=Date.now()+ttlDays*864e5, body=b64(nick)+'.'+exp; return body+'.'+crypto.createHmac('sha256',secret).update(body).digest('base64url'); }
  function verify(tok){ if(typeof tok!=='string') return null; const p=tok.split('.'); if(p.length!==3) return null; const body=p[0]+'.'+p[1], good=crypto.createHmac('sha256',secret).update(body).digest('base64url');
    const a=Buffer.from(p[2]), b=Buffer.from(good); if(a.length!==b.length||!crypto.timingSafeEqual(a,b)) return null; if(+p[1]<Date.now()) return null; try{ return unb64(p[0]); }catch(e){ return null; } }
  async function load(nick){ const k=key(nick); if(cache.has(k)) return cache.get(k); const t=await kvGet(k); const a=t?JSON.parse(t):null; if(a) cache.set(k,a); return a; }
  async function save(a){ cache.set(key(a.nick),a); await kvSet(key(a.nick),JSON.stringify(a)); }
  const clean=s=>String(s==null?'':s).normalize('NFC').trim();
  async function register(nickIn,pw,ip){
    if(peek(hits,'r'+ip,36e5)>=8) return {err:'Muitas contas criadas deste lugar. Tente mais tarde.',code:429}; bump(hits,'r'+ip,36e5);
    const nick=clean(nickIn); if(!NICK_RE.test(nick)) return {err:'Apelido: 3 a 16 letras, números, _ ou -.',code:400};
    if(typeof pw!=='string'||pw.length<6||pw.length>72) return {err:'A senha precisa ter de 6 a 72 caracteres.',code:400};
    if(await load(nick)) return {err:'Esse apelido já existe. Escolha outro ou entre com ele.',code:409};
    const salt=crypto.randomBytes(16), hash=await scrypt(pw,salt); const a={nick,salt:salt.toString('base64'),hash:hash.toString('base64'),created:Date.now(),links:{}};
    await save(a); return {nick,tok:sign(nick)}; }
  async function login(nickIn,pw,ip){
    const nick=clean(nickIn); if(peek(hits,'l'+ip,3e5)>=15||peek(fails,nick.toLowerCase(),6e5)>=8) return {err:'Muitas tentativas. Espere alguns minutos.',code:429}; bump(hits,'l'+ip,3e5);
    const a=NICK_RE.test(nick)?await load(nick):null; const bad={err:'Apelido ou senha incorretos.',code:401};
    if(!a||typeof pw!=='string'||pw.length>72){ bump(fails,nick.toLowerCase(),6e5); return bad; }
    const h=await scrypt(pw,Buffer.from(a.salt,'base64')), g=Buffer.from(a.hash,'base64'); if(h.length!==g.length||!crypto.timingSafeEqual(h,g)){ bump(fails,nick.toLowerCase(),6e5); return bad; }
    fails.delete(nick.toLowerCase()); return {nick:a.nick,tok:sign(a.nick)}; }
  async function getLink(nick,sala){ const a=await load(nick); return a&&a.links&&a.links[sala]||0; }
  async function setLink(nick,sala,ent){ const a=await load(nick); if(!a) return; a.links=a.links||{}; if(a.links[sala]===ent) return; if(Object.keys(a.links).length>=30&&!(sala in a.links)) return; a.links[sala]=ent; await save(a); }
  async function exists(nick){ return !!(await load(nick)); }
  return {register,login,verify,getLink,setLink,exists,NICK_RE};
};
