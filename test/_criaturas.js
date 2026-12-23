// Ajuda dos testes das criaturas novas (Partes 346 em diante): tira os blocos do jogo e roda num mundo de mentira, sem navegador.
const fs=require('fs'), path=require('path'), vm=require('vm');
function load(parts,file){ const FILE=file||path.join(__dirname,'..','public','vila-viva.html'), html=fs.readFileSync(FILE,'utf8');
  const blk=n=>{ const a=html.indexOf('// ===== Parte '+n+':'); if(a<0) throw new Error('sem Parte '+n); const b=html.indexOf("console.warn('Parte "+n+"'",a); return html.slice(a,html.indexOf('\n',b)); };
  const W=40,H=40, G={DEEP:0,WATER:1,SAND:2,GRASS:3,PATH:4,MOUNT:5,SNOW:6}, O={NONE:0,TREE:1,PINE:2,OAK:3,CAVE:9,ROCK:4};
  const ground=new Array(W*H).fill(G.GRASS), obj=new Array(W*H).fill(O.NONE);
  const iv=[], logs=[], toasts=[], killed=[];
  const canvas=()=>({width:0,height:0,getContext:()=>({fillRect(){},save(){},restore(){},translate(){},scale(){},drawImage(){}}),toDataURL:()=>'data:x'});
  const ctx={ Math:Object.create(Math), Object, String, Array, JSON, Date, console, window:{__vila:{}}, document:{createElement:canvas,addEventListener:(t,f)=>ctx.__click.push(f)}, __click:[], setInterval:f=>{ iv.push(f); return iv.length; },
    RARN:['comum','incomum','rara','épica','única'], PROD:{}, LABEL:{agua:'Água',ervas:'Ervas',tabuas:'Tábuas',linha:'Linha de pesca',tecido:'Tecido',couro_curtido:'Couro curtido',vidro:'Vidro',flecha:'Flechas',cera:'Cera',oleo:'Óleo',pelego:'Pelego',barra_ouro:'Barras de ouro',perola:'Pérola',cristal:'Cristal',gema:'Gemas',minerio:'Minério',moedas:'Moedas',carne:'Carne',gordura:'Gordura',frutas:'Frutas',peixe:'Peixe'},
    WEIGHT:{}, VALUE:{}, RES:[], ICONS:{}, RECIPES:[], MON:{}, MONK:[], MON_HPX:1.7, SPR202:{}, MONX:{}, FLY202:{}, NIGHT62:new Set(), H225:{}, SPOT203:{}, BOSS:{}, ITEMS:{}, BICHO:{}, CRIT:{}, QTAME:{}, NUT62:{}, SPOIL62:{carne:.1,frutas:.2},
    BIO176:{tropical:{mon:['slime','aranha']},recife:{mon:['slime']},floresta:{mon:['javali']}}, FARM_B:{apiario:{bee:1},celeiro:{}},
    G, O, W, H, NB8:[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]],
    draw202(){}, spr202:()=>canvas(), risk225:m=>['médio','#e8c34a'], monDaily(){ if(ctx.__baseDay) ctx.__baseDay(); }, monNight(){}, role:'solo', lobby:false, DG:null, hudCache:'',
    S:{day:20,season:0,weather:'sol',center:{x:20,y:20},animals:[],ground,obj,stock:{},inside:false,seed:7,ctrl:1},
    idx:(x,y)=>y*W+x, inb:(x,y)=>x>=0&&y>=0&&x<W&&y<H, walk:(x,y)=>ctx.inb(x,y)&&ground[y*W+x]>G.WATER&&ground[y*W+x]<G.MOUNT, bldAt:()=>null,
    nbAny203:(x,y,f,r)=>{ r=r||1; for(let dy=-r;dy<=r;dy++) for(let dx=-r;dx<=r;dx++){ if(!dx&&!dy) continue; const xx=x+dx,yy=y+dy; if(ctx.inb(xx,yy)&&f(yy*W+xx)) return true; } return false; },
    isTree203:j=>obj[j]===O.TREE||obj[j]===O.PINE||obj[j]===O.OAK, isWater203:j=>ground[j]<=G.WATER, isMount203:j=>ground[j]>=G.MOUNT,
    nearWood:(x,y,r)=>ctx.nbAny203(x,y,ctx.isTree203,r), hour:()=>ctx.__h, __h:12,
    monCount:k=>ctx.S.animals.filter(x=>x.kind===k&&!x.boss).length, spawnMon:k=>{ const sp=ctx.SPOT203[k]?null:{x:1,y:1}; const a={id:ctx.S.animals.length+100,kind:k,x:5,y:5}; ctx.S.animals.push(a); return a; },
    mkAnimal:(k,x,y)=>({id:ctx.S.animals.length+500,kind:k,x,y}), killAnimal:a=>{ killed.push(a.kind); const i=ctx.S.animals.indexOf(a); if(i>=0) ctx.S.animals.splice(i,1); },
    pack203(){}, addLog:m=>logs.push(m), toast:m=>toasts.push(m), sfx(){}, updateHUD(){}, renderSheet(){}, dirName:()=>'a leste', monArt:a=>'um '+(ctx.MON[a.kind]?ctx.MON[a.kind].n.toLowerCase():a.kind),
    wildKinds:p=>['cavalo'], me:()=>ctx.__me, __me:null, blds:()=>ctx.__blds, __blds:[], outCap:()=>20, farmHTML:()=>'<base>', penCmd:(p,b,c)=>ctx.__pen.push(c), __pen:[], farmDaily(){ for(const b of ctx.__blds) if(b.out) b.out.mel=(b.out.mel||0)+2; },
    dgGen:()=>ctx.__dg, __dg:null, rng32:s=>()=>ctx.__dgr, __dgr:0, stockDaily62(){ ctx.__spoil=Object.assign({},ctx.SPOIL62); }, monDie:(a,k)=>{ ctx.__died.push(a.kind); }, __died:[],
    giveItem:(p,id)=>p.items.push(id), colMark(){}, CAP206:40, wildMon206:()=>ctx.S.animals.filter(a=>ctx.MON[a.kind]&&!a.boss).length, floatText(){}, FOL:new Map(), esc:x=>String(x), pick:a=>a[0], draw203(){},
    nearWater:(x,y,r)=>ctx.nbAny203(x,y,j=>ground[j]<=G.WATER,r), arrows:[], shoot62:(a,t)=>ctx.arrows.push({col:'#fff'}),
    rgGen279:id=>ctx.__rg, __rg:null, npcDie:(t,w)=>{ ctx.__dead.push(t.name); return true; }, __dead:[], bichosHTML0:p=>'<bichos>',
    entOf:id=>(ctx.S.ents||[]).find(e=>e.id===id)||null, reqOf:e=>(ctx.S.reqs||[]).find(r=>r.eid===e.id), reqCan:(p,r)=>(p.bag[r.res]||0)>=r.n,
    reqDeliver:(p,e)=>{ if(Math.hypot(e.x-p.x,e.y-p.y)>4) return; const i=ctx.S.reqs.findIndex(r=>r.eid===e.id); if(i>=0){ p.bag[ctx.S.reqs[i].res]-=ctx.S.reqs[i].n; ctx.S.reqs.splice(i,1); } }, cadReqHTML_old:p=>'<pedidos>' };
  ctx.Math.random=()=>ctx.__r; ctx.__r=0;
  vm.createContext(ctx); vm.runInContext(['346',...parts].map(blk).join('\n'),ctx);
  ctx.__iv=iv; ctx.__logs=logs; ctx.__toasts=toasts; ctx.__killed=killed; ctx.html=html;
  ctx.setG=(x,y,g)=>{ ground[y*W+x]=g; }; ctx.setO=(x,y,o)=>{ obj[y*W+x]=o; };
  return ctx; }
// tudo que receitas e itens pedem existe (material do jogo ou criado pelas partes)
function known(ctx,k){ return !!ctx.PROD[k]||inGame(ctx.html,k); }
function checkCosts(ctx,ids){ const bad=[]; for(const id of ids){ const it=ctx.ITEMS[id]; if(it&&it.cost) for(const k in it.cost) if(!known(ctx,k)) bad.push(id+':'+k); }
  for(const r of ctx.RECIPES){ for(const k in r.in) if(!known(ctx,k)) bad.push(r.id+':'+k); for(const k in r.out) if(!known(ctx,k)) bad.push(r.id+'>'+k); } return bad; }
// o jogo de verdade tem esses materiais?
function inGame(html,k){ return new RegExp('\\b'+k+":(\\{n:'|')").test(html); }
function report(name,n,t){ console.log(`${n}/${t} ${n===t?'OK '+name:'FALHOU '+name}`); process.exit(n===t?0:1); }
module.exports={load,checkCosts,inGame,report};
