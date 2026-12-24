/* Jouable pour un humain ? Un robot aux réflexes humains joue chaque sort puis ceux qui suivent, dans la page du chapitre. Rien n'entre dans le jeu.
   Usage : node tools/timings/humain.js ch2 [easy,normal,hard] [sort,sort…]
   Le joueur : il vise juste à SIGMA s près, un appui dure 0,08 s, il lui faut 0,09 s pour rappuyer, et un appui refusé se reprend 0,12 s plus tard.
   Deux passages : il joue tout (« joué ») ; puis il laisse exprès passer un coup, un par un, et doit pouvoir arrêter le suivant (« après un raté »).
   Imprimé : les coups qui touchent trop souvent (table SEUIL), et les sorts dont le signe vient avant la pause commune (LB.RECUP). */
const fs=require('fs'),path=require('path'),{chapitre,R}=require('./page_chapitre'),{chromium}=require('playwright');
const SIGMA=.05,GRAINES=5,DUREE=15,SEUIL={joue:.3,rate:.6,pause:1};
/* une partie : sort, difficulté, graine, coup laissé passer (ou null). J : ce qui touche [coup, nom, laissé exprès] ; P : les coups venus ; TR : pause entre deux sorts */
const SUITE=`
window.__H=(id,dk,seed,sigma,saute,dur)=>{const M=window.__M,A=M.A,N=1/60,vrai=Math.random,s=A.sorts.find(x=>x[0]===id);
 let g=seed*7919+13;const lcg=()=>(g=g*16807%2147483647)/2147483647;let h2=seed*104729+7;const r2=()=>(h2=h2*48271%2147483647)/2147483647,nrm=()=>Math.sqrt(-2*Math.log(r2()+1e-9))*Math.cos(6.2832*r2());
 let acc=null;const P0=LB.hero.press;LB.hero.press=(p,k,n)=>{const r=P0(p,k,n);acc=r;return r};
 const TR=[],J=[],plan=new Map();let bas=false,cour=null,up=-9,tdown=-9,trs=0;
 try{Math.random=lcg;for(let i=0;i<20;i++)lcg();M.part(id,s[1],dk);const t0=A.t();let to=A.touches(),tr=A.tour(),idx=0;
  while(A.t()<t0+dur){A.vie();const t=A.t(),C=A.coups().filter(c=>c.g!=='rien');if(A.tour()!==tr){tr=A.tour();trs++;idx=0;const L=[...plan.values()].filter(p=>p.id===trs-1&&p.s<t+.02);const z=A.signe();if(L.length)TR.push([trs,+((z==null?t:z)-Math.max(...L.map(p=>p.e2))).toFixed(2),+(t-t0).toFixed(2),L[0].k])}
   C.sort((a,b)=>a.s-b.s);
   for(const c of C)if(!plan.has(c.q)&&!c.fini){const e=nrm()*sigma;plan.set(c.q,{e,n:trs+':'+(idx++),k:c.k,g:c.g,vu:t,fait:0,id:trs})}
   for(const c of C){const p=plan.get(c.q);if(p){p.s=c.s;p.e2=c.e;p.c=c;if(saute!=null&&p.n==='0:'+saute)p.skip=true}}
   const act=LB.hero.dur('block').act,lead=Math.min(.13,act*.5);
   const fen=p=>p.g==='tap'?[p.s-lead+p.e,p.s-lead+p.e+.08]:p.g==='tenir'?[p.s-.25+p.e*1.5,p.e2+.07+Math.abs(p.e)]:p.g==='lacher'?[p.s-.25+p.e*1.5,p.e2-.13+p.e]:[p.s-.45+p.e,p.s-.14+p.e];
   if(bas){const f=fen(cour),long=cour.g!=='tap';
     if(t>=Math.max(f[1],tdown+.07)){A.haut();bas=false;up=t;cour.fait=1}
     else if(acc===false&&t>=tdown+.12&&t<cour.s){A.haut();bas=false;up=t}}
   else{let n=null;for(const p of plan.values())if(!p.skip&&!p.fait&&!(p.c.fini)&&t<(p.g==='tap'?p.s+.03:p.g==='tenir'?p.e2-.1:p.e2-.1)&&(!n||p.s<n.s))n=p;
     if(n){const f=fen(n);if(t>=f[0]&&t>=up+.09){acc=null;A.bas();bas=true;cour=n;tdown=t}}}
   window.__tic();A.pas();const v=A.touches();if(v>to){to=v;const t2=A.t();let b=null,bd=9;for(const p of plan.values()){if(p.id<trs-1)continue;const d=t2<p.s?p.s-t2:t2>p.e2?t2-p.e2:0;if(d<bd-1e-6){bd=d;b=p}}J.push([b?b.n:'?',b?b.k+'/'+b.g:'?',+bd.toFixed(2),b&&b.skip?1:0])}
  }
  if(bas)A.haut();
  return{TR,J,P:[...plan.values()].filter(p=>p.s<A.t()-.3).map(p=>[p.n,p.k+'/'+p.g,+(p.s-t0).toFixed(2),+(p.e2-t0).toFixed(2),+(p.s-p.vu).toFixed(2)])}
 }finally{Math.random=vrai;LB.hero.press=P0}};
`;
(async()=>{const [,,ch,dks,seul]=process.argv,f=path.join(R,'build/out/timings',ch+'-humain.html');fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,chapitre(ch,SUITE));const b=await chromium.launch();
  const pg=await Promise.all([0,1].map(async()=>{const p=await b.newPage({viewport:{width:960,height:540}});p.on('pageerror',e=>{console.log('erreur',e.message.slice(0,200));process.exitCode=1});await p.goto('file://'+f);await p.waitForFunction(()=>window.__M&&window.__H);return p}));
  const L=(await pg[0].evaluate(()=>__M.sorts)).filter(s=>!seul||seul.split(',').includes(s.id)).flatMap(s=>s.dks.filter(d=>!dks||dks.split(',').includes(d)).map(d=>[s.id,d])),N=L.length,tot={joue:[0,0],rate:[0,0]};
  await Promise.all(pg.map(async p=>{for(let x;x=L.shift();){const O=await p.evaluate(([id,dk,sg,ng,dur])=>{const o=[];for(let i=1;i<=ng;i++)o.push([null,__H(id,dk,i,sg,null,dur)]);
      const n=Math.min(6,o[0][1].P.filter(q=>q[0].startsWith('0:')).length);for(let j=0;j<n;j++)for(let i=1;i<=ng;i++)o.push([j,__H(id,dk,i,sg,j,dur)]);return o},[...x,SIGMA,GRAINES,DUREE]);
    const T={};for(const [j,r] of O){const m=j==null?'joue':'rate';for(const q of r.P)if(q[0]!=='0:'+j){tot[m][1]++;if(q[0].startsWith('0:')){const k=(j==null?'joué':'après un raté sur '+j)+' '+q[0].slice(2)+' '+q[1];(T[k]=T[k]||{m,n:0,t:0}).n++}}
      for(const h of r.J)if(!h[3]){tot[m][0]++;if(h[0].startsWith('0:')){const k=(j==null?'joué':'après un raté sur '+j)+' '+h[0].slice(2)+' '+h[1];if(T[k])T[k].t++}}
      for(const t of r.TR)if(t[1]<SEUIL.pause)console.log(x.join('/'),': signe suivant',t[1]+' s après la fin de « '+t[3]+' »')}
    for(const [k,v] of Object.entries(T))if(v.t/v.n>=SEUIL[v.m])console.log(x.join('/'),':',k,'touche',v.t+' fois sur '+v.n)}}));
  await b.close();fs.unlinkSync(f);const pc=m=>(100*tot[m][0]/Math.max(1,tot[m][1])).toFixed(1)+' %';console.log(ch,N,'sorts · touché :',pc('joue'),'en jouant,',pc('rate'),'après un raté')})();
