/* Vila Viva · envio de erros do navegador para o Sentry (sem SDK). Só liga no site publicado (onrender.com). */
(function(){
  try{
    var H=location.hostname, LIVE=/\.onrender\.com$/.test(H), repN=0;
    var KEY='4946a78b41bd9868945f7cf787dabd3a', ORG='o4512592051044352', PROJ='4512592126279680';
    var URL_='https://'+ORG+'.ingest.us.sentry.io/api/'+PROJ+'/envelope/?sentry_version=7&sentry_key='+KEY;
    var REL='__REL__', sent=0, seen={}, sala=(new URLSearchParams(location.search).get('sala')||'').replace(/[^\w-]/g,'').slice(0,32);
    // relato escrito pelo jogador (botão "Relatar problema"); fora do site publicado só guarda localmente
    window.__vvReport=function(txt,ex){ try{ txt=String(txt||'').trim().slice(0,1000); if(!txt||repN>=5) return false; repN++;
      if(!LIVE){ (window.__vvRepLog=window.__vvRepLog||[]).push({txt:txt,ex:ex||{}}); return true; }
      var ev={event_id:id(),timestamp:Date.now()/1000,platform:'javascript',level:'info',release:REL,environment:'production',tags:{sala:sala||'?',origem:'relato',papel:String((ex&&ex.papel)||'?').slice(0,10)},
        message:{formatted:'Relato: '+txt},extra:ex||{}};
      var body=JSON.stringify({event_id:ev.event_id,sent_at:new Date().toISOString()})+'\n'+JSON.stringify({type:'event'})+'\n'+JSON.stringify(ev);
      fetch(URL_,{method:'POST',body:body,keepalive:true,headers:{'content-type':'text/plain;charset=UTF-8'}}).catch(function(){}); return true; }catch(e){ return false; } };
    if(!LIVE) return;
    function id(){ var s=''; for(var i=0;i<32;i++) s+=Math.floor(Math.random()*16).toString(16); return s; }
    function frames(stack){ var out=[]; String(stack||'').split('\n').forEach(function(l){ var m=/at (?:(.*?) \()?(.*?):(\d+):(\d+)\)?$/.exec(l.trim()); if(m) out.push({function:m[1]||'?',filename:m[2].replace(/\?.*$/,''),lineno:+m[3],colno:+m[4]}); }); return out.reverse(); }
    function send(type,msg,stack,extra){
      var k=type+'|'+String(msg).slice(0,120)+'|'+String(stack||'').split('\n')[1]; if(seen[k]||sent>=15) return; seen[k]=1; sent++;
      var ev={event_id:id(),timestamp:Date.now()/1000,platform:'javascript',level:'error',release:REL,environment:'production',
        tags:{sala:sala||'?',origem:extra||'janela'},request:{url:location.href.replace(/([?&](admin|tok)=)[^&]*/g,'$1x')},
        exception:{values:[{type:type,value:String(msg).slice(0,500),stacktrace:{frames:frames(stack)}}]}};
      try{ var g=window.__vila; if(g&&g.S) ev.extra={dia:g.S.day,pop:g.S.ents&&g.S.ents.length,papel:g.role}; }catch(e){}
      var body=JSON.stringify({event_id:ev.event_id,sent_at:new Date().toISOString()})+'\n'+JSON.stringify({type:'event'})+'\n'+JSON.stringify(ev);
      try{ fetch(URL_,{method:'POST',body:body,keepalive:true,headers:{'content-type':'text/plain;charset=UTF-8'}}).catch(function(){}); }catch(e){}
    }
    addEventListener('error',function(e){ if(!e.error&&!e.message) return; send((e.error&&e.error.name)||'Error',e.message||String(e.error),e.error&&e.error.stack,'janela'); });
    addEventListener('unhandledrejection',function(e){ var r=e.reason; send((r&&r.name)||'PromiseRejection',(r&&r.message)||String(r),r&&r.stack,'promessa'); });
    var ce=console.error; console.error=function(){ try{ var a=[].slice.call(arguments); if(a[0]==='Vila Viva:'&&a[1]){ var r=a[1]; send((r&&r.name)||'Error',(r&&r.message)||String(r),r&&r.stack,'quadro'); } }catch(e){} return ce.apply(console,arguments); };
    if(/[?&]sentrytest=1/.test(location.search)) setTimeout(function(){ window.__vvTestErr&&window.__vvTestErr(); },3000);
    var perfN=0; window.__vvPerf=function(o){ try{ if(perfN>=3||!o) return; perfN++; var ms=Math.round(+o.ms||0), fps=Math.round(+o.fps||0);
      var ev={event_id:id(),timestamp:Date.now()/1000,platform:'javascript',level:'warning',release:REL,environment:'production',tags:{sala:sala||'?',origem:'desempenho',papel:String(o.papel||'?').slice(0,10),leve:o.leve?'sim':'nao'},
        message:{formatted:'Travada de '+ms+' ms (fps médio '+fps+')'+(o.partes?' · '+String(o.partes).slice(0,160):'')},extra:{ms:ms,fps:fps,pop:o.pop|0,dpr:o.dpr,telas:String(o.tela||'').slice(0,20),partes:String(o.partes||'').slice(0,240),tarefa_longa_ms:o.longa|0}};
      var body=JSON.stringify({event_id:ev.event_id,sent_at:new Date().toISOString()})+'\n'+JSON.stringify({type:'event'})+'\n'+JSON.stringify(ev);
      fetch(URL_,{method:'POST',body:body,keepalive:true,headers:{'content-type':'text/plain;charset=UTF-8'}}).catch(function(){}); }catch(e){} };
    window.__vvTestErr=function(){ send('TesteSentry','Erro de teste enviado de propósito (Vila Viva)',new Error('teste').stack,'teste'); };
  }catch(e){}
})();
