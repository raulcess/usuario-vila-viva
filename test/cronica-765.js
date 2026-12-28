// Parte 765: Crônica da vila. Uso: node test/cronica-765.js public/vila-viva.html
require('./_ia586')(process.argv[2]||require('path').join(__dirname,'../public/vila-viva.html'),(E,ok,step)=>{
  const J=c=>JSON.parse(E(`JSON.stringify(${c})`)), V='window.__vila.u765';
  E(`S.day=Math.max(S.day|0,20); ['madeira','frutas','tabuas','moedas','carne','tecido','pao','barras'].forEach(k=>S.stock[k]=200); S.vd737={n:3,L:[],dn:[{n:'Zuleica',k:'casa',t:'A casa de Zuleica virou o jardim da rua.',d:4,ok:1,by:''}],sh:[],d:-9,j:[]}; S.marcos=[{d:2,txt:'A vila foi fundada.'}]; S.cr765=null; 0`);
  ok('vila antiga começa com histórias e marcos',J(`(()=>{ const L=${V}.seed765(); return L.length===2&&L[0].k==='marco'&&L[1].k==='hist'&&/Zuleica/.test(L[1].t); })()`));
  E(`{ let t=0; while(S.ents.filter(npc737).length<10&&t++<30){ const p=S.ents.find(npc737)||me(); spawnVillager(['lenhador','pedreiro','pescador'][t%3],p.x,p.y,24+t); } 0 }`);
  const s=J(`(()=>{ const e=folk737().find(e=>!of737(e.id)); const x=begin737('casa',e); const r1=choose737(x.i,0,me()); x.d=S.day; const r2=choose737(x.i,0,me()); return S.cr765.slice(-3).map(x=>x.k+':'+x.t).concat([String(r1),String(r2),e.name]); })()`);
  ok('história que termina entra na crônica, uma vez só',s.filter(t=>/^hist:A casa mais bonita.*Conselho de/.test(t)).length===1&&!s.some(t=>/^marco:A casa/.test(t)),s);
  ok('marco entra na crônica',J(`(()=>{ addMarco('A vila ganhou uma ponte nova.'); return S.cr765[S.cr765.length-1].k==='marco'; })()`));
  const a=J(`(()=>{ const g=GA738[0]; S.ga738=Object.assign({id:1,k:g.k,ph:'luta',d:S.day,tr:0,pr:{bar:0,com:0,rem:0,arm:0},co:{},fr:[],w:0,s:0,bl:0,res:'',win:0,lose:0,nx:0,bf:0}); try{ end738('venceu'); }catch(e){ return 'erro '+e.message; } const x=S.cr765[S.cr765.length-1]; return x.k+':'+x.t; })()`);
  ok('ameaça vencida entra na crônica',/^ameaca:A vila venceu/.test(a),a);
  const l=J(`(()=>{ const ks=Object.keys(CM740); S.cm740=Object.assign(S.cm740||{},{k:ks[0],l:{},ph:'',d:S.day}); const k=Object.keys(CM740[ks[0]].l)[0]; law740(k); const x=S.cr765[S.cr765.length-1]; law740(k); const y=S.cr765[S.cr765.length-1]; return [x.k+':'+x.t,y.t]; })()`);
  ok('lei que começa e que para entram na crônica',/^lei:.*começou a valer/.test(l[0])&&/deixou de valer/.test(l[1]),l);
  // tela
  E(`openSheet('vila'); tab='memorial'; renderSheet(); 0`);
  ok('crônica aparece no Memorial',J(`(()=>{ const d=document.querySelector('#sheetBody .cr765'); return !!d&&/Crônica da vila/.test(d.textContent)&&/ponte nova/.test(d.textContent); })()`));
  ok('filtro por tipo',J(`(()=>{ document.querySelector('[data-cr765="lei"]').click(); const d=document.querySelector('#sheetBody .cr765'); const r=!!d&&/valer/.test(d.textContent)&&!/ponte nova/.test(d.textContent); ${V}.F(''); return r; })()`));
  ok('convidado não escreve',J(`(()=>{ const r0=role; role='guest'; const v=${V}.add765('marco','Teste de convidado'); role=r0; return v===null; })()`));
  ok('guarda no máximo 60',J(`(()=>{ for(let i=0;i<80;i++) ${V}.add765('marco','Marco número '+i+' da vila'); return S.cr765.length===60; })()`));
  ok('salva e carrega',J(`(()=>{ const d=JSON.parse(JSON.stringify(snapshot())); const c=${V}.clean765(d.cr765.concat([{k:'x',t:'a'},{k:'marco',t:'<b>oi</b>',d:3}])); return d.cr765.length===60&&c.length===60&&c[c.length-1].t==='boi/b'; })()`));
  E(`closeSheet(); 0`); step(2); ok('jogo segue rodando',J('!!S&&S.ents.length>0'));
});
