/* Vila Viva · ponte de rede própria.
   Faz o jogo falar com um servidor WebSocket usando a mesma interface de "sala" e "banco" do Claude.
   Só liga quando a página vem de http(s) e o Claude não está presente. */
(function(){
  if(window.claude||location.protocol==='file:') return;
  var P=new URLSearchParams(location.search), SALA=(P.get('sala')||'vila').replace(/[^\w-]/g,'').slice(0,32)||'vila';
  var ADMIN=''; try{ if(P.get('admin')){ ADMIN=P.get('admin'); localStorage.setItem('vila-admin',ADMIN); } else ADMIN=localStorage.getItem('vila-admin')||''; }catch(e){}
  var SELF='u'+Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);
  var URL=window.VILA_WS||((location.protocol==='https:'?'wss://':'ws://')+location.host+'/ws');
  var ws=null, open=false, welcomed=false, isAdmin=false, tries=0, lostAt=0, myPres={}, seq=0;
  var peers=new Map(), handlers={}, peerFns=[], waits=new Map(), firstWelcome=[], notify=0;
  function send(o){ if(ws&&open){ try{ ws.send(JSON.stringify(o)); return true; }catch(e){} } return false; }
  function fire(ch){ peerFns.forEach(function(f){ try{ f(ch); }catch(e){} }); }
  function selfRec(){ return {peer:SELF,kind:'viewer',sameTab:true,presence:myPres}; }
  function applyList(list){ var old=peers, nu=new Map(), joined=[], left=[];
    list.forEach(function(r){ if(r.peer===SELF) return; var rec={peer:r.peer,kind:'viewer',sameTab:false,presence:r.presence||{}}; nu.set(r.peer,rec); if(!old.has(r.peer)) joined.push(rec); });
    old.forEach(function(r,id){ if(!nu.has(id)) left.push(r); }); peers=nu; if(joined.length||left.length) fire({joined:joined,left:left,updated:[]}); }
  function connect(){
    try{ ws=new WebSocket(URL+'?sala='+encodeURIComponent(SALA)+'&id='+SELF+(ADMIN?'&admin='+encodeURIComponent(ADMIN):'')); }catch(e){ return retry(); }
    ws.onopen=function(){ open=true; tries=0; send({t:'pres',p:myPres}); };
    ws.onmessage=function(ev){ var m; try{ m=JSON.parse(ev.data); }catch(e){ return; }
      if(m.t==='welcome'){ isAdmin=!!m.admin; var back=lostAt&&Date.now()-lostAt>10000; lostAt=0; if(back&&welcomed){ location.reload(); return; } welcomed=true; applyList(m.peers||[]); firstWelcome.splice(0).forEach(function(f){ f(); }); }
      else if(m.t==='join'){ var rec={peer:m.peer,kind:'viewer',sameTab:false,presence:m.presence||{}}; peers.set(m.peer,rec); fire({joined:[rec],left:[],updated:[]}); }
      else if(m.t==='leave'){ var r=peers.get(m.peer); if(r){ peers.delete(m.peer); fire({joined:[],left:[r],updated:[]}); } }
      else if(m.t==='pres'){ var q=peers.get(m.peer); if(q){ q.presence=m.p||{}; if(!notify){ notify=setTimeout(function(){ notify=0; fire({joined:[],left:[],updated:[]}); },250); } } }
      else if(m.t==='m'){ var hs=handlers[m.topic]; if(hs) hs.forEach(function(f){ try{ f({topic:m.topic,peer:m.peer,data:m.data,sameTab:false}); }catch(e){} }); }
      else if(m.t==='dr'){ var w=waits.get(m.id); if(w){ waits.delete(m.id); w(m); } } };
    ws.onclose=function(){ open=false; if(!lostAt) lostAt=Date.now(); retry(); };
    ws.onerror=function(){ try{ ws.close(); }catch(e){} };
  }
  function retry(){ tries++; setTimeout(connect,Math.min(8000,500*tries)); }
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
  var ready=new Promise(function(res){ var done=false; firstWelcome.push(function(){ if(!done){ done=true; res(true); } }); setTimeout(function(){ if(!done){ done=true; res(false); } },5000); });
  var LINK=location.origin+location.pathname+(SALA!=='vila'?'?sala='+SALA:'');
  window.claude={ own:true, link:LINK, use:function(name){
    if(name==='room'||name==='db'||name==='user') return ready.then(function(ok){ if(!ok) return null; return name==='room'?room:name==='db'?db:user; });
    return Promise.resolve(null); } };
  connect();
})();
