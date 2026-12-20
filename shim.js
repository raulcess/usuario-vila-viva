/* Vila Viva · ponte de rede própria + login e lobby.
   Faz o jogo falar com o servidor WebSocket usando a mesma interface de "sala" e "banco" do Claude.
   Só liga quando a página vem de http(s) e o Claude não está presente. */
(function(){
  if(window.claude||location.protocol==='file:') return;
  var P=new URLSearchParams(location.search);
  var SALA=(P.get('sala')||'').replace(/[^\w-]/g,'').slice(0,32), ADMIN='', TOK='', NICK='', LINK=0, guestMode=false;
  try{ if(P.get('admin')){ ADMIN=P.get('admin'); localStorage.setItem('vila-admin',ADMIN); try{ var U=new URL(location.href); U.searchParams.delete('admin'); history.replaceState(null,'',U.pathname+U.search+U.hash); }catch(e){} } else ADMIN=localStorage.getItem('vila-admin')||''; TOK=localStorage.getItem('vila-tok')||''; NICK=localStorage.getItem('vila-nick')||''; }catch(e){}
  var SELF='u'+Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);
  var OWNK=''; try{ OWNK=localStorage.getItem('vila-own')||''; if(OWNK.length<24){ var a=new Uint8Array(18); crypto.getRandomValues(a); OWNK=Array.prototype.map.call(a,function(b){ return ('0'+b.toString(16)).slice(-2); }).join(''); localStorage.setItem('vila-own',OWNK); } }catch(e){ OWNK=''; }
  var WSURL=window.VILA_WS||((location.protocol==='https:'?'wss://':'ws://')+location.host+'/ws');
  var ws=null, open=false, welcomed=false, isAdmin=false, tries=0, lostAt=0, myPres={}, seq=0, kicked=false, started=false;
  var peers=new Map(), handlers={}, peerFns=[], waits=new Map(), ready_cbs=[], notify=0;
  function send(o){ if(ws&&open){ try{ ws.send(JSON.stringify(o)); return true; }catch(e){} } return false; }
  function fire(ch){ peerFns.forEach(function(f){ try{ f(ch); }catch(e){} }); }
  function selfRec(){ return {peer:SELF,kind:'viewer',sameTab:true,presence:myPres}; }
  function mk(r){ return {peer:r.peer,kind:'viewer',sameTab:false,presence:r.presence||{},nick:r.nick||null}; }
  function applyList(list){ var old=peers, nu=new Map(), joined=[], left=[];
    list.forEach(function(r){ if(r.peer===SELF) return; var rec=mk(r); nu.set(r.peer,rec); if(!old.has(r.peer)) joined.push(rec); });
    old.forEach(function(r,id){ if(!nu.has(id)) left.push(r); }); peers=nu; if(joined.length||left.length) fire({joined:joined,left:left,updated:[]}); }
  function connect(){
    var url=WSURL+'?sala='+encodeURIComponent(SALA)+'&id='+SELF+(OWNK?'&own='+OWNK:'')+(TOK&&!guestMode?'&tok='+encodeURIComponent(TOK):''); var proto=ADMIN?['vv-adm-'+Array.prototype.map.call(new TextEncoder().encode(ADMIN),function(b){ return ('0'+b.toString(16)).slice(-2); }).join('')]:undefined;
    try{ ws=(proto?new WebSocket(url,proto):new WebSocket(url)); }catch(e){ return retry(); }
    ws.onopen=function(){ open=true; tries=0; send({t:'pres',p:myPres}); };
    ws.onmessage=function(ev){ var m; try{ m=JSON.parse(ev.data); }catch(e){ return; }
      if(m.t==='welcome'){ netBar(false); isAdmin=!!m.admin; if(m.self) SELF=m.self; if(m.nick) NICK=m.nick; LINK=m.link|0; var back=lostAt&&Date.now()-lostAt>10000; lostAt=0; if(back&&welcomed){ location.reload(); return; } welcomed=true; applyList(m.peers||[]); ready_cbs.splice(0).forEach(function(f){ f(true); }); }
      else if(m.t==='join'){ var rec=mk(m); peers.set(m.peer,rec); fire({joined:[rec],left:[],updated:[]}); }
      else if(m.t==='leave'){ var r=peers.get(m.peer); if(r){ peers.delete(m.peer); fire({joined:[],left:[r],updated:[]}); } }
      else if(m.t==='pres'){ var q=peers.get(m.peer); if(q){ q.presence=m.p||{}; if(!notify){ notify=setTimeout(function(){ notify=0; fire({joined:[],left:[],updated:[]}); },250); } } }
      else if(m.t==='m'){ var hs=handlers[m.topic]; if(hs) hs.forEach(function(f){ try{ f({topic:m.topic,peer:m.peer,data:m.data,sameTab:false}); }catch(e){} }); }
      else if(m.t==='po'){ if(typeof m.k==='number'){ NETQ.rtt=Math.max(0,Date.now()-m.k); NETQ.at=Date.now(); } }
      else if(m.t==='dr'){ var w=waits.get(m.id); if(w){ waits.delete(m.id); w(m); } } };
    ws.onclose=function(ev){ open=false; if(ev&&ev.code===4001){ kicked=true; return showKicked(); } if(ev&&ev.code===4040){ kicked=true; return fatal('Esta vila foi excluída por quem a criou. Escolha outra vila no lobby.'); } if(ev&&(ev.code===4011||ev.code===4012)){ kicked=true; return fatal('Você foi removido desta sala por um moderador. Tente de novo mais tarde.'); } if(ev&&ev.code===4030){ kicked=true; try{ fatal('A vila voltou a um ponto salvo por um moderador. Recarregando…'); }catch(e){} setTimeout(function(){ location.reload(); },2500); return; } if(ev&&(ev.code===4002||ev.code===4003)){ try{ localStorage.removeItem('vila-tok'); }catch(e){} location.reload(); return; } if(ev&&ev.code===1013){ return fatal('Esta sala está cheia. Tente outra sala.'); } if(!lostAt) lostAt=Date.now(); retry(); };
    ws.onerror=function(){ try{ ws.close(); }catch(e){} };
  }
  // qualidade da conexão para o jogo mostrar (Parte 145)
  var NETQ=window.__vvNet={rtt:null,at:0,open:function(){ return !!open; }};
  setInterval(function(){ if(open&&!document.hidden) send({t:'pi',k:Date.now()}); },5000);
  function retry(){ if(kicked) return; tries++; netBar(true); setTimeout(connect,Math.min(8000,500*tries)); }
  var nbT=0; function netBar(on){ var el=document.getElementById('vvnet'); if(!on){ clearTimeout(nbT); nbT=0; if(el) el.remove(); return; } if(el||nbT) return; nbT=setTimeout(function(){ nbT=0; if(open||kicked||!started) return; var d=document.createElement('div'); d.id='vvnet'; d.setAttribute('role','status'); d.style.cssText='position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:99998;background:linear-gradient(180deg,#f1e2bd,#dcc596);color:#2c1d10;border:1px solid #8a6a3a;border-radius:2px;padding:8px 14px;font:600 14px "Nunito Sans",system-ui,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.4);max-width:calc(100% - 32px);text-align:center'; d.textContent='Conexão perdida. Reconectando… Se o servidor reiniciou, a vila volta sozinha em alguns segundos.'; document.body.appendChild(d); },1500); }
  var room={
    emit:function(topic,data){ send({t:'e',topic:String(topic).slice(0,16),data:data}); return Promise.resolve(); },
    on:function(topic,fn){ (handlers[topic]=handlers[topic]||[]).push(fn); },
    peers:function(){ var a=[selfRec()]; peers.forEach(function(r){ a.push(r); }); return a; },
    onPeers:function(fn){ peerFns.push(fn); },
    presence:function(p){ myPres=p||{}; send({t:'pres',p:myPres}); return Promise.resolve(); }
  };
  function doc(path){ return {
    set:function(data){ send({t:'ds',path:path,data:data}); return Promise.resolve(); },
    get:function(){ return new Promise(function(res,rej){ var id=++seq; var to=setTimeout(function(){ waits.delete(id); rej(new Error('timeout')); },15000);
      waits.set(id,function(m){ clearTimeout(to); res({exists:!!m.exists,data:function(){ return m.data; }}); }); if(!send({t:'dg',path:path,id:id})){ clearTimeout(to); waits.delete(id); rej(new Error('offline')); } }); } }; }
  var db={doc:doc,collection:function(){ throw new Error('nao suportado'); }};
  var user={ can:function(){ return Promise.resolve(true); }, canEdit:function(){ return Promise.resolve(isAdmin); }, isOwner:function(){ return Promise.resolve(isAdmin); }, id:function(){ return Promise.resolve(SELF); } };
  var ready=new Promise(function(res){ ready_cbs.push(res); });
  var account={ get nick(){ return guestMode?'':NICK; }, get ent(){ return LINK; }, get guest(){ return guestMode; }, sala:function(){ return SALA; },
    switchRoom:function(){ try{ sessionStorage.setItem('vila-lobby','1'); if(guestMode) sessionStorage.setItem('vila-guest','1'); }catch(e){} location.href=location.pathname; },
    logout:function(){ try{ localStorage.removeItem('vila-tok'); localStorage.removeItem('vila-nick'); sessionStorage.setItem('vila-lobby','1'); }catch(e){} location.href=location.pathname; } };
  window.claude={ own:true, account:account, link:function(){ return SALA?location.origin+'/v/'+encodeURIComponent(SALA):location.origin+location.pathname; }, use:function(name){
    if(name==='room'||name==='db'||name==='user') return ready.then(function(ok){ if(!ok) return null; return name==='room'?room:name==='db'?db:user; });
    return Promise.resolve(null); } };

  // ---------- interface: login e lobby ----------
  var ov=null, css=null, salasT=0;
  function h(tag,attrs,kids){ var e=document.createElement(tag); if(attrs) for(var k in attrs){ if(k==='text') e.textContent=attrs[k]; else if(k==='on') for(var ev in attrs.on) e.addEventListener(ev,attrs.on[ev]); else if(k==='class') e.className=attrs[k]; else if(attrs[k]!=null&&attrs[k]!==false) e.setAttribute(k,attrs[k]); } (kids||[]).forEach(function(c){ if(c) e.appendChild(typeof c==='string'?document.createTextNode(c):c); }); return e; }
  function ensureUi(){ if(ov) return; css=h('style',{text:
    '#vv{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto;background:radial-gradient(ellipse at 50% 30%,#3a2414 0%,#120b06 72%);font-family:"Nunito Sans",system-ui,-apple-system,"Segoe UI",sans-serif;color:#f4e8cf}'+
    '#vv .card{width:min(560px,100%);background:linear-gradient(180deg,#2c1b0f 0,#22150b 160px,#1d120a 100%);border:1px solid #0d0703;border-radius:6px;box-shadow:inset 0 0 0 1px rgba(255,222,170,.06),0 0 0 3px #4a2f19,0 0 0 4px #0d0703,0 18px 50px rgba(0,0,0,.6);padding:22px 22px 18px}'+
    '#vv h1{margin:0 0 4px;font:400 32px "Vila Pixel","Pixelify Sans",system-ui,sans-serif;color:#fff3d6;text-shadow:0 2px 0 #000}'+
    '#vv p{margin:6px 0;color:#c7b08a;font-size:14px;line-height:1.45} #vv .tabs{display:flex;gap:6px;margin:14px 0 10px}'+
    '#vv button{font:400 16px "Vila Pixel","Pixelify Sans",system-ui,sans-serif;color:#f4e8cf;background:linear-gradient(180deg,#4a2f19,#2c1b0f);border:1px solid #0d0703;border-radius:3px;padding:9px 14px;cursor:pointer;box-shadow:inset 0 1px 0 rgba(255,222,170,.12),0 3px 0 rgba(0,0,0,.5);text-shadow:0 1px 0 #000}'+
    '#vv button:hover{filter:brightness(1.15)} #vv button:active{transform:translateY(2px);box-shadow:inset 0 1px 0 rgba(255,222,170,.12),0 1px 0 rgba(0,0,0,.5)} #vv button.pri{background:linear-gradient(180deg,#f3c565,#d9902b);color:#2a1404;text-shadow:none;box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 3px 0 #7a4c12} #vv button[disabled]{opacity:.5;cursor:default}'+
    '#vv .tab{flex:1} #vv .tab[aria-selected=true]{background:linear-gradient(180deg,#f1e2bd,#d6bf8e);color:#2c1d10;text-shadow:none}'+
    '#vv label{display:block;font:400 16px "Vila Pixel","Pixelify Sans",system-ui,sans-serif;color:#c99a45;margin:10px 0 4px} #vv input{width:100%;box-sizing:border-box;font:600 16px inherit;font-family:inherit;color:#f4e8cf;background:#150d07;border:1px solid #5c3b1f;border-radius:3px;padding:10px 12px;box-shadow:inset 0 2px 4px rgba(0,0,0,.6)}'+
    '#vv input:focus{outline:2px solid #e3a43c} #vv .err{color:#f08a6a;min-height:20px;margin:8px 0 0;font-size:14px} #vv .hint{opacity:.85;font-size:13px;margin:0 0 8px} #vv .ok{color:#86ad52}'+
    '#vv .row{display:flex;gap:8px;align-items:center} #vv .grow{flex:1;min-width:0} #vv .linkb{background:none;border:none;box-shadow:none;color:#c7b08a;text-decoration:underline;padding:6px 0;font:600 14px "Nunito Sans",system-ui,sans-serif}'+
    '#vv .room{display:flex;gap:10px;align-items:center;background:linear-gradient(180deg,rgba(255,222,170,.05),rgba(255,222,170,.015));border:1px solid #4a2f19;border-radius:4px;padding:10px 12px;margin:8px 0;box-shadow:0 2px 0 rgba(0,0,0,.3)} #vv .room.sel{border-color:#c99a45}'+
    '#vv .room b{font:400 20px "Vila Pixel","Pixelify Sans",system-ui,sans-serif;color:#fff3d6} #vv .room small{display:block;color:#c7b08a;font-size:12.5px;margin-top:2px} #vv .chips{display:flex;flex-wrap:wrap;gap:4px;margin-top:6px}'+
    '#vv .chip{background:linear-gradient(180deg,#f1e2bd,#d6bf8e);border:1px solid #8a6a3a;border-radius:2px;padding:2px 9px;font-size:12px;color:#2c1d10} #vv .dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#86ad52;margin-right:5px}'+
    '#vv .top{display:flex;align-items:center;gap:8px;justify-content:space-between} #vv .sec{display:flex;align-items:center;gap:8px;font:400 18px "Vila Pixel","Pixelify Sans",system-ui,sans-serif;color:#c99a45;margin:16px 0 4px} #vv .sec::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(201,154,69,.45),transparent)}'});
    css.textContent+='#vv .vdet{margin:-4px 0 12px;padding:10px 12px;border:1px solid #3a2a1a;border-top:0;border-radius:0 0 6px 6px;background:rgba(0,0,0,.18)}#vv .vrow{display:flex;gap:8px;align-items:flex-start;margin:4px 0;font-size:14px;line-height:1.35}#vv .vic{width:20px;flex:none;text-align:center}#vv .vnt{margin:10px 0 2px;font-weight:800;color:#e8c98a;font-size:13px}#vv .room.praca{border-color:#5f9bb8;background:linear-gradient(180deg,rgba(127,195,232,.12),rgba(127,195,232,.03))}#vv .seg{display:flex;gap:6px;margin:10px 0 8px}#vv .seg button{flex:1}#vv .seg button[aria-pressed="true"]{background:linear-gradient(180deg,#f3c565,#d9902b);color:#2c1d10}#vv .wmap svg{width:100%;height:auto;display:block;border-radius:6px;border:1px solid #0d0703}#vv .wmap .vp{cursor:pointer}#vv .wmap .vp:focus{outline:none}#vv .wmap .vp:focus circle:last-of-type{stroke:#fff3cf}#vv .wmap .vl{font:800 20px system-ui,sans-serif;fill:#fff3dc;paint-order:stroke;stroke:#1d120a;stroke-width:5px}#vv .wmap .pulse{animation:vvp 1.6s ease-in-out infinite}@keyframes vvp{50%{opacity:.25}}@media (prefers-reduced-motion:reduce){#vv .wmap .pulse{animation:none}}#vv button.danger{background:linear-gradient(180deg,#c0503a,#7a2a1a);color:#fff3e8}#vv button.danger[disabled]{opacity:.45;cursor:not-allowed}#vv button.sm{padding:6px 10px;font-size:14px}#vv .hdr{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:flex-end}#vv .hdr button{padding:7px 10px;font-size:14px;white-space:nowrap}#vv .hdr .chip{white-space:nowrap;font-size:13px;padding:3px 9px}#vv .room .ic{font-size:22px;width:30px;text-align:center}#vv .room.on{border-color:#7a5a2a}#vv .room .btns{display:flex;flex-direction:column;gap:6px;align-items:stretch}#vv .vvb{display:inline-block;margin-left:8px;font-size:11.5px;color:#2c1d10;background:#e3a43c;border-radius:2px;padding:1px 6px;vertical-align:3px}#vv .warn{background:rgba(192,80,58,.15);border:1px solid #7a2a1a;border-radius:4px;padding:10px 12px;margin:10px 0}#vv .warn b{font:400 20px "Vila Pixel","Pixelify Sans",system-ui,sans-serif;color:#ffd9c8}@media(max-width:480px){#vv .room{flex-wrap:wrap}#vv .room .btns{flex-direction:row;width:100%}#vv .room .btns button{flex:1}#vv .top{flex-wrap:wrap}}';
    document.head.appendChild(css); ov=h('div',{id:'vv',role:'dialog','aria-modal':'true'}); document.body.appendChild(ov); }
  function closeUi(){ if(ov){ ov.remove(); ov=null; } if(css){ css.remove(); css=null; } clearInterval(salasT); }
  function card(){ ensureUi(); ov.textContent=''; var c=h('div',{class:'card'}); ov.appendChild(c); return c; }
  function api(path,body){ return fetch(path,body?{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)}:{}).then(function(r){ return r.json().catch(function(){ return {}; }).then(function(j){ if(!r.ok) throw new Error(j.err||'Erro de conexão.'); return j; }); }); }
  function fatal(msg){ var c=card(); c.appendChild(h('h1',{text:'Vila Viva'})); c.appendChild(h('p',{text:msg})); c.appendChild(h('button',{class:'pri',text:'Voltar ao lobby',on:{click:function(){ account.switchRoom(); }}})); }
  function showKicked(){ var c=card(); c.appendChild(h('h1',{text:'Vila Viva'})); c.appendChild(h('p',{text:'Sua conta entrou em outro lugar (outra aba ou aparelho). Só uma sessão por conta fica aberta.'})); c.appendChild(h('button',{class:'pri',text:'Entrar aqui de novo',on:{click:function(){ location.reload(); }}})); }
  var guestOk=true;
  function viewLogin(msg){ var tab='entrar', c=card(), err=h('p',{class:'err',text:msg||''});
    var nick=h('input',{id:'vvn',maxlength:'16',autocomplete:'username',autocapitalize:'off',spellcheck:'false',placeholder:'Seu apelido'}), pw=h('input',{id:'vvp',type:'password',maxlength:'72',autocomplete:'current-password',placeholder:'Senha'});
    var go=h('button',{class:'pri',text:'Entrar'}), t1=h('button',{class:'tab',text:'Entrar','aria-selected':'true'}), t2=h('button',{class:'tab',text:'Criar conta','aria-selected':'false'});
    var hint=h('p',{text:'Entre para guardar seu personagem e continuar de onde parou, em qualquer aparelho.'});
    function setTab(t){ tab=t; t1.setAttribute('aria-selected',t==='entrar'); t2.setAttribute('aria-selected',t==='criar'); go.textContent=t==='entrar'?'Entrar':'Criar conta e entrar'; pw.autocomplete=t==='entrar'?'current-password':'new-password'; hint.textContent=t==='entrar'?'Entre para guardar seu personagem e continuar de onde parou, em qualquer aparelho.':'Apelido de 3 a 16 letras ou números. Senha com pelo menos 6 caracteres. Não use a senha de outros sites.'; err.textContent=''; }
    t1.onclick=function(){ setTab('entrar'); }; t2.onclick=function(){ setTab('criar'); };
    function submit(){ var n=nick.value.trim(), s=pw.value; if(!n||!s){ err.textContent='Preencha o apelido e a senha.'; return; } go.disabled=true; err.textContent='';
      api(tab==='entrar'?'/api/entrar':'/api/registrar',{nick:n,senha:s}).then(function(r){ TOK=r.tok; NICK=r.nick; guestMode=false; try{ localStorage.setItem('vila-tok',TOK); localStorage.setItem('vila-nick',NICK); }catch(e){} viewLobby(); }).catch(function(e){ err.textContent=e.message; go.disabled=false; }); }
    go.onclick=submit; pw.addEventListener('keydown',function(e){ if(e.key==='Enter') submit(); }); nick.addEventListener('keydown',function(e){ if(e.key==='Enter') pw.focus(); });
    c.appendChild(h('h1',{text:'Vila Viva'})); c.appendChild(h('p',{text:'Uma vila que vive sozinha. Entre e viva nela com outros jogadores.'}));
    c.appendChild(h('div',{class:'tabs'},[t1,t2])); c.appendChild(hint); c.appendChild(h('label',{for:'vvn',text:'Apelido'})); c.appendChild(nick); c.appendChild(h('label',{for:'vvp',text:'Senha'})); c.appendChild(pw); c.appendChild(err); c.appendChild(h('div',{class:'row'},[go]));
    if(guestOk) c.appendChild(h('button',{class:'linkb',text:'Jogar sem conta (o personagem não fica salvo)',on:{click:function(){ guestMode=true; viewLobby(); }}}));
    setTimeout(function(){ nick.focus(); },50); }
  var ERAS=['Acampamento','Pequena vila','Vila','Vilarejo','Pequena cidade','Cidade','Grande cidade','Metrópole'];
  function enter(sala){ SALA=sala; try{ history.replaceState(null,'',location.pathname+'?sala='+encodeURIComponent(sala)+(guestMode?'&visitante=1':'')); }catch(e){} closeUi(); started=true; connect(); setTimeout(function(){ ready_cbs.splice(0).forEach(function(f){ f(false); }); },9000); }
  function salasUrl(){ return '/api/salas?own='+encodeURIComponent(OWNK)+(TOK&&!guestMode?'&tok='+encodeURIComponent(TOK):''); }
  function viewDelete(r){ clearInterval(salasT); var c=card(), err=h('p',{class:'err'}), inp=h('input',{maxlength:'32',autocapitalize:'off',spellcheck:'false',placeholder:r.sala});
    var del=h('button',{class:'danger',text:'Excluir para sempre',disabled:''});
    inp.addEventListener('input',function(){ if(inp.value.trim()===r.sala) del.removeAttribute('disabled'); else del.setAttribute('disabled',''); });
    del.onclick=function(){ del.setAttribute('disabled',''); err.textContent=''; fetch('/api/sala/excluir',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({sala:r.sala,confirma:inp.value.trim(),own:OWNK,tok:TOK&&!guestMode?TOK:''})}).then(function(x){ return x.json().then(function(j){ if(!x.ok) throw new Error(j.err||'Não deu para excluir.'); }); }).then(function(){ viewLobby('A vila '+(r.vila||r.sala)+' foi excluída.'); }).catch(function(e){ err.textContent=e.message; del.removeAttribute('disabled'); }); };
    c.appendChild(h('h1',{text:'Excluir vila?'}));
    c.appendChild(h('div',{class:'warn'},[h('b',{text:r.vila||r.sala}),h('p',{text:'Isso apaga a vila para todo mundo: casas, moradores, famílias, decoração e personagens desta sala. Quem estiver jogando nela agora é desconectado. Não dá para desfazer.'})]));
    c.appendChild(h('label',{text:'Para confirmar, digite o nome da sala: '+r.sala})); c.appendChild(inp); c.appendChild(err);
    c.appendChild(h('div',{class:'row',style:'margin-top:12px;justify-content:flex-end'},[h('button',{text:'Cancelar',on:{click:function(){ viewLobby(); }}}),del]));
    setTimeout(function(){ inp.focus(); },50); }
  function viewLobby(note){ var c=card(); var mine=h('div',{}), listEl=h('div',{}), err=h('p',{class:'err'}), nameIn=h('input',{maxlength:'32',placeholder:'ex.: vila-dos-amigos',autocapitalize:'off',spellcheck:'false'});
    var cfgB=typeof window.vvCfg==='function'?h('button',{text:'⚙ Configurações',on:{click:function(ev){ ev.stopPropagation(); window.vvCfg(); }}}):null;
    c.appendChild(h('div',{class:'top'},[h('h1',{text:'Escolha uma vila'}),h('div',{class:'hdr'},[h('span',{class:'chip',text:guestMode?'Visitante':NICK}),cfgB,guestMode?h('button',{text:'Criar conta',on:{click:function(){ guestMode=false; viewLogin(); }}}):h('button',{text:'Sair da conta',on:{click:function(){ account.logout(); }}})])]));
    c.appendChild(h('p',{text:guestMode?'Você está como visitante: o personagem fica só neste aparelho.':'Cada vila guarda o seu personagem. Entre numa vila da lista ou funde uma nova.'}));
    if(note) c.appendChild(h('p',{class:'ok',text:note}));
    // Parte 219: entrar com o código (nome curto da sala) que o amigo mandou
    var codeIn=h('input',{maxlength:'32',placeholder:'código da sala, ex.: vila-dos-amigos',autocapitalize:'off',spellcheck:'false','aria-label':'Código da sala'}), codeErr=h('p',{class:'err'});
    function normCode(v){ return String(v||'').trim().toLowerCase().replace(/^.*\/v\//,'').replace(/^.*[?&]sala=/,'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,'-').replace(/[^\w-]/g,'').slice(0,32); }
    function porCodigo(){ var n=normCode(codeIn.value); if(!n){ codeErr.textContent='Digite o código que seu amigo mandou.'; return; } var ex=known.filter(function(r){ return r.sala===n; })[0]; if(!ex){ codeErr.textContent='Não achei a sala "'+n+'". Confira o código com quem convidou.'; return; } codeErr.textContent=''; enter(n); }
    codeIn.addEventListener('keydown',function(ev){ if(ev.key==='Enter') porCodigo(); });
    c.appendChild(h('div',{class:'sec',text:'Entrar com código'})); c.appendChild(h('div',{class:'row'},[h('div',{class:'grow'},[codeIn]),h('button',{class:'pri',text:'Entrar',on:{click:function(){ porCodigo(); }}})])); c.appendChild(codeErr);
    var secAll=h('div',{class:'sec',text:'Vilas abertas'});
    // mapa do mundo (Parte 147): as vilas como pontos, estradas entre vilas amigas
    var VIEW='lista'; try{ VIEW=localStorage.getItem('vila-lobbyview')||'lista'; }catch(e){}
    var mapEl=h('div',{class:'wmap'}), mapCard=h('div',{}), mapSel=null, lastD=null;
    var tgl=h('div',{class:'seg'},[h('button',{text:'Lista','data-v':'lista'}),h('button',{text:'🗺️ Mapa do mundo','data-v':'mapa'})]);
    function setView(v){ VIEW=v; try{ localStorage.setItem('vila-lobbyview',v); }catch(e){} [].forEach.call(tgl.children,function(b){ b.setAttribute('aria-pressed',b.getAttribute('data-v')===v?'true':'false'); });
      var m=v==='mapa'; pracaEl.style.display=m?'none':''; mapEl.style.display=m?'':'none'; mapCard.style.display=m?'':'none'; secAll.style.display=m?'none':''; listEl.style.display=m?'none':''; mine.style.display=m?'none':''; if(m&&lastD) drawMap(lastD); }
    tgl.addEventListener('click',function(ev){ var b=ev.target.closest('button'); if(b) setView(b.getAttribute('data-v')); });
    var pracaEl=h('div',{});
    c.appendChild(tgl); c.appendChild(mapEl); c.appendChild(mapCard); c.appendChild(pracaEl); c.appendChild(mine); c.appendChild(secAll); c.appendChild(listEl);
    nameIn.addEventListener('keydown',function(ev){ if(ev.key==='Enter') criar(); });
    c.appendChild(h('div',{class:'sec',text:'Fundar uma vila nova'})); c.appendChild(h('p',{class:'hint',text:'Dê um nome curto para a sala. Uma vila nova nasce nela; mande o link para os amigos. Só quem cria a vila pode excluí-la.'}));
    c.appendChild(h('div',{class:'row'},[h('div',{class:'grow'},[nameIn]),h('button',{class:'pri',text:'Criar vila',on:{click:function(){ criar(); }}})])); c.appendChild(err);
    var known=[]; function criar(){ var n=nameIn.value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,'-').replace(/[^\w-]/g,'').slice(0,32); if(!n){ err.textContent='Digite um nome para a sala (letras, números, - ou _).'; return; }
      var ex=known.filter(function(r){ return r.sala===n; })[0]; if(ex){ err.textContent='Já existe uma vila nessa sala ('+(ex.vila||n)+'). Para jogar nela, use Entrar com código ou a lista, ou escolha outro nome.'; return; } err.textContent=''; enter(n); }
    function roomEl(r,d){ var meta=[]; if(r.dia) meta.push('Dia '+r.dia); if(r.era>=0&&r.dia) meta.push(ERAS[r.era]||''); if(r.pop) meta.push(r.pop+' moradores'); if(r.dia) meta.push('Felicidade '+r.joy);
      var chips=h('div',{class:'chips'}); (r.jogadores||[]).slice(0,8).forEach(function(j){ chips.appendChild(h('span',{class:'chip',text:j.nick+(j.pers?' · '+j.pers:'')})); }); if(r.online>(r.jogadores||[]).length) chips.appendChild(h('span',{class:'chip',text:'+'+(r.online-(r.jogadores||[]).length)+' visitante(s)'}));
      var full=d.limite&&r.online>=d.limite, here=r.sala===SALA&&started;
      var btns=h('div',{class:'btns'},[h('button',{class:'pri',text:full?'Cheia':here?'Voltar':'Entrar',disabled:full?'':null,on:{click:function(){ enter(r.sala); }}}), r.meu?h('button',{class:'danger sm',text:'Excluir',title:'Excluir esta vila',on:{click:function(){ viewDelete(r); }}}):null]);
      return h('div',{class:'room'+(r.sala===SALA?' sel':'')+(r.online?' on':'')},[h('div',{class:'ic',text:r.fest?'🎉':r.online?'🔥':'🏠'}),h('div',{class:'grow'},[h('b',{text:r.vila||r.sala}),r.fest?h('span',{class:'vvb',text:'festa aberta: venha visitar!'}):null,r.meu?h('span',{class:'vvb',text:'criada por você'}):null,h('small',{text:'sala: '+r.sala+(meta.length?' · '+meta.join(' · '):'')}),h('small',{},[h('span',{class:'dot',style:'background:'+(r.online?'#86b56d':'#55655b')}),r.online?(r.online+' jogando agora'+(d.limite?' (máx. '+d.limite+')':'')):'ninguém jogando agora']),r.online?chips:null]),btns]); }
    function hs(str,k){ var x=2166136261^k; for(var i=0;i<str.length;i++){ x^=str.charCodeAt(i); x=Math.imul(x,16777619); } x^=x>>>13; x=Math.imul(x,1274126177); return ((x^(x>>>16))>>>0)/4294967296; }
    function layout(rs){ var P=rs.filter(function(r){ return !r.praca; }).map(function(r){ var a=hs(r.sala,1)*6.2832, rr=Math.sqrt(hs(r.sala,2))*.34+.04; return {r:r,x:.5+Math.cos(a)*rr,y:.5+Math.sin(a)*rr*.82}; });
      for(var it=0;it<40;it++){ for(var i=0;i<P.length;i++) for(var j=i+1;j<P.length;j++){ var dx=P[j].x-P[i].x, dy=P[j].y-P[i].y, d=Math.hypot(dx,dy)||1e-4, md=.095; if(d<md){ var f=(md-d)/2/d; P[i].x-=dx*f; P[i].y-=dy*f; P[j].x+=dx*f; P[j].y+=dy*f; } }
        P.forEach(function(p){ var dx=p.x-.5, dy=(p.y-.5)/.82, d=Math.hypot(dx,dy); if(d>.4){ p.x=.5+dx/d*.4; p.y=.5+dy/d*.4*.82; } var dc=Math.hypot(p.x-.5,p.y-.5); if(dc<.11){ var ux=(p.x-.5)/(dc||1e-4)||1, uy=(p.y-.5)/(dc||1e-4); p.x=.5+ux*.11; p.y=.5+uy*.11; } }); }
      return P; }
    function drawMap(d){ var NS='http://www.w3.org/2000/svg', W=600, H=380, rs=d.salas||[], P=layout(rs), by={}; P.forEach(function(p){ by[p.r.sala]=p; });
      function el(t,a,kids){ var e=document.createElementNS(NS,t); for(var k in a) e.setAttribute(k,a[k]); (kids||[]).forEach(function(x){ if(x) e.appendChild(x); }); return e; }
      var land=''; for(var i=0;i<=48;i++){ var a=i/48*6.2832, rr=.45+.035*Math.sin(a*3+1.3)+.025*Math.sin(a*7+.4); land+=(i?'L':'M')+(W*(.5+Math.cos(a)*rr)).toFixed(1)+' '+(H*(.5+Math.sin(a)*rr*.86)).toFixed(1); }
      var svg=el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'Mapa do mundo com '+rs.length+' vilas'},[el('rect',{x:0,y:0,width:W,height:H,fill:'#22404a'}),el('path',{d:land+'Z',fill:'#4f6b3a',stroke:'#c9a05a','stroke-width':3}),el('path',{d:land+'Z',fill:'none',stroke:'#2f4a2a','stroke-width':10,opacity:.35,transform:'translate(0 4)'})]);
      for(var q=0;q<70;q++){ var a2=hs('t'+q,3)*6.2832, r2=Math.sqrt(hs('t'+q,4))*.4, tx=W*(.5+Math.cos(a2)*r2), ty=H*(.5+Math.sin(a2)*r2*.82), near=P.some(function(p){ return Math.hypot(p.x*W-tx,p.y*H-ty)<46; }); if(near) continue;
        if(q%9===0) svg.appendChild(el('path',{d:'M'+(tx-14)+' '+(ty+8)+' L'+tx+' '+(ty-12)+' L'+(tx+14)+' '+(ty+8)+'Z',fill:'#7d7563',stroke:'#3d382c','stroke-width':1.5}));
        else svg.appendChild(el('circle',{cx:tx,cy:ty,r:4+hs('t'+q,5)*3,fill:'#35552c',opacity:.85})); }
      var seen={}; rs.forEach(function(r){ (r.am||[]).forEach(function(o){ var k=[r.sala,o].sort().join('|'); if(seen[k]||!by[o]) return; seen[k]=1; var a=by[r.sala], b=by[o], mx=(a.x+b.x)/2*W, my=(a.y+b.y)/2*H-18;
        svg.appendChild(el('path',{d:'M'+a.x*W+' '+a.y*H+' Q'+mx+' '+my+' '+b.x*W+' '+b.y*H,fill:'none',stroke:'#f0d79c','stroke-width':4.5,'stroke-dasharray':'7 5','stroke-linecap':'round',opacity:.9})); }); });
      var pr=rs.filter(function(r){ return r.praca; })[0]; if(pr){ var px=W/2, py=H/2, gp=el('g',{class:'vp',tabindex:'0',role:'button','aria-label':'Praça do Mundo'+(pr.online?', '+pr.online+' online':'')});
        if(pr.online) gp.appendChild(el('circle',{cx:px,cy:py,r:26,fill:'none',stroke:'#9be37f','stroke-width':4,class:'pulse'})); if(mapSel===pr.sala) gp.appendChild(el('circle',{cx:px,cy:py,r:31,fill:'none',stroke:'#fff3cf','stroke-width':3.5}));
        gp.appendChild(el('circle',{cx:px,cy:py,r:20,fill:'#7fc3e8',stroke:'#1d3a4a','stroke-width':3.5})); var fi=el('text',{x:px,y:py+8,'text-anchor':'middle','font-size':22}); fi.textContent='⛲'; gp.appendChild(fi);
        var ft=el('text',{x:px,y:py+42,'text-anchor':'middle',class:'vl'}); ft.textContent='Praça do Mundo'; gp.appendChild(ft); gp.addEventListener('click',function(){ mapSel=pr.sala; drawMap(d); }); gp.addEventListener('keydown',function(ev){ if(ev.key==='Enter'||ev.key===' '){ ev.preventDefault(); mapSel=pr.sala; drawMap(d); } }); svg.appendChild(gp); }
      P.forEach(function(p){ var r=p.r, x=p.x*W, y=p.y*H, rad=11+Math.min(8,(r.pop||0)/4), sel=mapSel===r.sala, g=el('g',{class:'vp',tabindex:'0',role:'button','aria-label':(r.vila||r.sala)+(r.online?', '+r.online+' online':'')});
        if(r.online) g.appendChild(el('circle',{cx:x,cy:y,r:rad+6,fill:'none',stroke:'#9be37f','stroke-width':4,class:'pulse'}));
        if(sel) g.appendChild(el('circle',{cx:x,cy:y,r:rad+11,fill:'none',stroke:'#fff3cf','stroke-width':3.5}));
        g.appendChild(el('circle',{cx:x,cy:y,r:rad,fill:r.meu?'#f3c565':'#c99a45',stroke:'#2c1b0f','stroke-width':3.5})); var ic=el('text',{x:x,y:y+rad*.38,'text-anchor':'middle','font-size':rad*1.05}); ic.textContent=r.online?'🔥':'🏠'; g.appendChild(ic);
        var t=el('text',{x:x,y:y+rad+21,'text-anchor':'middle',class:'vl'}); t.textContent=String(r.vila||r.sala).slice(0,18); g.appendChild(t);
        function pick(){ mapSel=r.sala; drawMap(d); } g.addEventListener('click',pick); g.addEventListener('keydown',function(ev){ if(ev.key==='Enter'||ev.key===' '){ ev.preventDefault(); pick(); } }); svg.appendChild(g); });
      mapEl.textContent=''; mapEl.appendChild(svg); mapEl.appendChild(h('p',{class:'hint',text:rs.length?'Toque numa vila para ver o cartão dela. Pontos dourados claros são suas vilas, anel verde é gente jogando agora e a linha tracejada liga vilas amigas.':'Nenhuma vila ainda. Funde a primeira logo abaixo.'}));
      mapCard.textContent=''; var sr=rs.filter(function(r){ return r.sala===mapSel; })[0];
      if(sr&&sr.praca){ mapCard.appendChild(pracaCard(sr,d)); } else if(sr){ mapCard.appendChild(roomEl(sr,d)); var am=(sr.am||[]).map(function(o){ return (by[o]&&by[o].r.vila)||o; }); var det=h('div',{class:'vdet'}), lin=function(ic,t){ det.appendChild(h('div',{class:'vrow'},[h('span',{class:'vic',text:ic}),h('span',{text:t})])); };
        if(sr.dono) lin('👑','Dono: '+sr.dono); lin('🏛️',(sr.go||0)?(sr.go+(sr.go===1?' grande obra feita':' grandes obras feitas')):'Nenhuma grande obra ainda'); lin('🌉',(sr.oc||0)?(sr.oc+(sr.oc===1?' Marco da Amizade':' Marcos da Amizade')+(sr.ocv?' · 1 em obra':'')):(sr.ocv?'Um Marco da Amizade em obra':'Nenhum Marco da Amizade ainda')); lin('🤝',am.length?'Vilas amigas: '+am.join(', '):'Ainda não tem vilas amigas');
        if(sr.nw&&sr.nw.length){ det.appendChild(h('div',{class:'vnt',text:'Últimas notícias'})); sr.nw.slice().reverse().forEach(function(n){ det.appendChild(h('div',{class:'vrow'},[h('span',{class:'vic',text:'📰'}),h('span',{text:(n.d?'Dia '+n.d+': ':'')+n.t})])); }); }
        mapCard.appendChild(det); } }
    function pracaCard(r,d){ var el2=roomEl(Object.assign({},r,{vila:'Praça do Mundo'}),d); var g=el2.querySelector('.grow'); if(g){ var sm=g.querySelectorAll('small')[0]; if(sm) sm.textContent='Lugar de encontro de todas as vilas · sem dono · sempre aberta'; } el2.classList.add('praca'); var ic=el2.querySelector('.ic'); if(ic) ic.textContent='⛲'; return el2; }
    var lastJ=''; function render(d){ known=d.salas||[]; var j=JSON.stringify(d); if(j===lastJ) return; lastJ=j; lastD=d; if(VIEW==='mapa') drawMap(d); mine.textContent=''; listEl.textContent=''; var rs=d.salas||[], ms=rs.filter(function(r){ return r.meu&&!r.praca; }), os=rs.filter(function(r){ return !r.meu&&!r.praca; }), prc=rs.filter(function(r){ return r.praca; })[0]; pracaEl.textContent=''; if(prc) pracaEl.appendChild(pracaCard(prc,d));
      if(ms.length) mine.appendChild(h('div',{class:'sec',text:'Suas vilas'})); ms.forEach(function(r){ mine.appendChild(roomEl(r,d)); });
      if(!os.length) listEl.appendChild(h('p',{class:'hint',text:ms.length?'Nenhuma outra vila aberta agora.':'Nenhuma vila ainda. Funde a primeira logo abaixo.'})); os.forEach(function(r){ listEl.appendChild(roomEl(r,d)); }); }
    function load(){ api(salasUrl()).then(function(d){ guestOk=d.visitante!==false; render(d); }).catch(function(){ listEl.textContent=''; listEl.appendChild(h('p',{class:'err',text:'Não consegui falar com o servidor. Tentando de novo…'})); }); }
    setView(VIEW); load(); clearInterval(salasT); salasT=setInterval(load,6000); }
  function boot(){ ensureUi(); var bc=card(); bc.appendChild(h('p',{text:'Conectando…'})); setTimeout(function(){ if(bc.isConnected&&/Conectando/.test(bc.textContent)) bc.appendChild(h('p',{class:'hint',text:'O servidor pode estar acordando. Na primeira entrada do dia isso leva até 1 minuto.'})); },5000);
    api('/api/salas').then(function(d){ guestOk=d.visitante!==false; }).catch(function(){}).then(function(){
      var skip=false, wasGuest=false; try{ skip=sessionStorage.getItem('vila-lobby')==='1'; sessionStorage.removeItem('vila-lobby'); wasGuest=sessionStorage.getItem('vila-guest')==='1'; sessionStorage.removeItem('vila-guest'); }catch(e){}
      if(skip&&wasGuest&&guestOk&&!TOK){ guestMode=true; viewLobby(); return; }
      if(P.get('visitante')==='1'&&guestOk&&!TOK){ guestMode=true; enter(SALA||'vila'); return; }
      if(TOK){ api('/api/eu?tok='+encodeURIComponent(TOK)).then(function(r){ NICK=r.nick; if(SALA&&!skip) enter(SALA); else viewLobby(); }).catch(function(){ try{ localStorage.removeItem('vila-tok'); }catch(e){} TOK=''; viewLogin('Sua sessão expirou. Entre de novo.'); }); }
      else viewLogin(); }); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
