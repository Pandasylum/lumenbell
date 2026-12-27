/* ---------- phase III, première partie : le Premier pris dans les fils de l'Umbryn ----------
   Le combat est celui du Premier (33-premier.js) avec le dessin de 13-umbryn.js ; ici, ce que l'Umbryn y ajoute.
   Aucun contre ne touche le Premier : chacun casse un fil (CT.fil ; l'esprit pantin casse les siens). Un fil cassé pend jusqu'au sort qui en a besoin, où un neuf descend.
   La suite F porte en plus : Q la pose demandée, avant que les fils la tirent (F.P) ; suite les sorts en cours ; ct le contre du dernier ; m.rate vrai tant que ce contre n'est pas gagné ; opt l'état des fils.
   S.p.fil[i] = { c l'instant où le fil i casse, n celui où un neuf descend }. Un sort en cours q peut retenir son souffle (q.gel) quand il attend un geste : percer le nœud, marteler la colonne, relâcher la boule.
   Rages et ultime : pas encore. À 0 PV, le dernier contre finit la phase. */
const SOMMET3=sommetDe(P3T.images,C7U,()=>{C7U.PR.init();C7U.ARM.init();C7U.US_.init();C7U.CL7.init()});
LB.mem.set('umbryn',{uses:['p3'],free:()=>SOMMET3.rend()});
function ouvreU(F){const p=S.p,C=C7U,L=p.fil=[0,1,2,3,4].map(()=>({c:null,n:null}));
  F.m={rate:1,d:'N'};F.ct={h:0};F.suite=p.L;
  F.opt={coupe:t=>L.map(f=>f.c==null?0:t>=f.c?1:t>=f.c-P3T.cede?.5:0),casse:i=>L[i].c==null?9:heureP()-L[i].c,pousse:t=>L.map(f=>f.n==null?1:C.w(t,f.n,f.n+P3T.pousse))};
  F.Q=F.P;F.P=C.pantin(F.Q,F.suite,F);F.sus=C.SUS(F)}
/* chaque sort une fois avant d'en revoir un ; une suite de deux dès que le premier est passé */
function choisitU(){const p=S.p,au=L=>L[Math.floor(Math.random()*L.length)],vus=p.vus;if(!p.tas||!p.tas.length)p.tas=P3S.tous.slice();
  const suites=P3S.suites.filter(L=>L.some(n=>p.tas.includes(n))&&!vus.includes(L[0])),seuls=p.tas.filter(n=>!vus.includes(n));
  const L=vus.length&&suites.length&&Math.random()<P3S.deux?au(suites):[au(seuls.length?seuls:P3S.tous.filter(n=>!vus.includes(n)))];
  p.tas=p.tas.filter(n=>!L.includes(n));return p.vus=L}
/* un enchaînement commence : le fil que son contre cassera doit être là */
function noueU(L){const p=S.p,F=p.F,CT=C7U.SORTS[L[L.length-1]].contre,f=p.fil[CT.fil];F.suite=p.L;F.beats=[];F.ct=CT;F.m.rate=1;for(const k in F)if(/^_/.test(k)||k==='GE')F[k]=null;
  if(f&&f.c!=null){f.c=null;f.n=heureP()}}
/* ce qu'un geste de la planche devient en direct ; cap : l'heure du sort où il attend */
function gesteU(q,g,b){const o=S.p.o+q.t0;
  if(b.k==='percer'){g.o=o+b.op;g.fin=g.o+P3T.ouvre;g.cap=b.t-P3T.tient[0];g.tp=b.t}
  if(b.k==='tenir'&&b.rel)g.cap=b.t;
  if(b.k==='mart'){g.cap=C7U.RY.fin-P3T.tient[1];const V=LB.marteler.arme({}),m=q.m=g.m={k:'mart',get t(){return q.t0+b.t},tc:[],n:b.but,but:0,der:g.t,t1:LOIN,tot:0,
      /* le bras de fer commun, dont le terrain gagné ne tient que peu à peu (planche, duelV) */duel(t){LB.marteler.bras(V,this.tc.length,this.but,Math.max(0,t-(this.tc.length?this.tc[this.tc.length-1]:this.t)));return Object.assign({},V,{L:this.tc,k:V.k*(.42+.58*Math.pow(borne(this.but),1.3))})}};S.p.F.beats.push(m)}}
/* le nœud percé sonne et secoue quand on le perce, pas à l'heure de la planche */
function portesU(){const p=S.p,F=p.F;p.G.forEach(g=>{if(g.k!=='percer')return;const a=p.L[g.i].t0+g.tp,la=t=>t>=a&&t<a+.2;g.sons=p.sons.filter(s=>la(s[0])).map(([t,...r])=>[t-a,...r]);g.sec=F.sec.filter(s=>la(s[0])).map(([t,k])=>[t-a,k]);p.sons=p.sons.filter(s=>!la(s[0]));F.sec=F.sec.filter(s=>!la(s[0]))})}
/* tout ce qui vient après T glisse de d */
function glisseU(T,d){const p=S.p,F=p.F,g_=t=>t>T?t+d:t,pas=L=>L.map((a,i)=>i&&a[0]>T?[a[0]+d,a[1]+d,...a.slice(2)]:a),h=L=>L.map(([t,...r])=>[g_(t),...r]);
  pose2(F,h(F.keys),T);F.av=pas(F.av);F.ar=pas(F.ar);F.grand.relit(T);F.sec=h(F.sec);F.imp=F.imp.map(b=>b.t>T?Object.assign({},b,{t:b.t+d}):b);p.sons=h(p.sons);p.fin+=d;for(const g of p.G)if(!g.res&&g.k!=='mart')g.t+=d}
function passeU(){const p=S.p,T=heureP(),i=p.L.length-1,q=p.L[i];if(!q)return;let g=p.G.find(g=>!g.res&&g.i===i&&g.cap!=null);
  if(g&&g.k==='percer'&&p.rate&&gt>=g.o){/* déjà touché : la main se referme sans nous attendre */g.res='passe';q.manque=true;g=null}
  if(g&&T-q.t0>g.cap){if(!q.gel){q.gel={t0:q.t0,m:g.k==='mart'};if(q.gel.m)glisseU(T,LOIN)}q.t0=T-g.cap}
  else if(q.gel&&!g){const{t0,m}=q.gel;q.gel=null;if(m)glisseU(T,q.t0-t0-LOIN)}}
/* percer le nœud : le sort saute à l'heure du coup, notre contre part aussitôt */
function perceU(g){const p=S.p,F=p.F,T=heureP(),q=p.L[g.i];g.res='ok';p.perce=gt;q.gel=null;q.t0=T-g.tp;p.sons=p.sons.concat(g.sons.map(([t,...r])=>[T+t,...r])).sort((a,b)=>a[0]-b[0]);F.sec=F.sec.concat(g.sec.map(([t,k])=>[T+t,k]));LB.tuto.note('pierce');LB.feats.unlock('5-percer')}
function manqueU(g){const p=S.p;g.res='rate';p.rate=true;p.L[g.i].manque=true;LB.parfait.fin()}
/* marteler la colonne d'ombre : les règles de la montée (M7M) */
function appuieU(g){S.pressT=gt;if(gt<g.t)g.m.tard=1;else pousseU(g.m)}
function pousseU(m){m.but+=(1+M7M.dr*(m.n-1)/M7M.cad)/m.n;m.der=gt;m.tc.push(heureP());son('pousse',.7+.3*borne(m.but))}
function marteleU(g){const m=g.m;if(m.tard){m.tard=0;pousseU(m)}const rep=gt-m.der;m.but=Math.max(0,m.but-S.dt*(rep>M7M.souple?M7M.retour:M7M.dr));
  if(rep>=LB.marteler.BRAS.brise){m.tot=1;m.t1=heureP();son('casse');rateP(g);return}
  if(m.but>=1){m.t1=heureP()+P3T.fin;g.res='ok';LB.hero.stopped(S.pl);LB.tuto.note('hammer');LB.feats.unlock('6-marteler')}}
/* un raté : l'esprit pantin se défait sans notre contre */
function partU(q){q.part=heureP()+P3T.part;S.p.F.GE=null}
/* tout arrêté : le contre du dernier sort part, son fil cassera à l'instant du coup */
function repondU(F,CT){const p=S.p,q=p.L[p.L.length-1],f=p.fil[CT.fil];F.ct=CT;F.m.rate=0;F.GE=null;if(f){f.c=q.tc+CT.h;f.n=null}}
/* où frappe le contre : le fil, jamais le Premier */
function filU(){const F=S.p.F,i=F.ct.fil,s=F.s;if(i==null||!s||!F.A)return F._b4&&F._b4[2]||[650,190];const d=C7U.UM.doigts(s)[i],z=F.A[i];return[d[0]+(z[0]-d[0])*.42,d[1]+(z[1]-d[1])*.42]}
/* nous tombons : la colonne se retire, il est reposé */
function poseU(T){for(const q of S.p.L){q.gel=null;if(q.m&&q.m.t1===LOIN)q.m.t1=T;const f=q.s.susp,u0=T-q.t0;if(f)q.s=Object.assign({},q.s,{susp:u=>{const v=f(Math.min(u,u0)),k=1-doux((u-u0)/P3T.pose);return[v[0]*k,v[1]*k]}})}}
/* le dernier contre va au bout avant la carte */
const finU=()=>{const k=S.p.contre;return k?Math.max(TPS.ko,k.fin-k.hit+P3T.ko):TPS.ko};
/* l'entrée : du noir, il rugit et hisse le Premier par ses fils (planche, criS), puis la carte */
function entreU(){const p=S.p,C=C7U;if(!p.F){ouvreP();const F=p.F,s=C.SORTS.criS,t0=P3T.entree[0];F.suite=p.L=[{n:'criS',s,t0,der:true,x:null,kv:1}];pose2(F,[[0,{...C.B0}],...decale(s.clesH,t0).filter(k=>k[0]>t0)],0);F.sec=s.sec.map(([h,k])=>[h+t0,k]);F.bruits=s.bruits.map(([t,son,v])=>({t:t+t0,son,v}));p.sons=C.IMP_.sons(F)}
  const T=heureP(),s=p.L[0].s;sonneP(T);if(T>=P3T.entree[0]+s.dur+P3T.entree[1])carteEntree()}
/* la première partie, pour le moteur commun */
PARTIES[1]={kit:()=>C7U,lieu:()=>SOMMET3,mem:'umbryn',scene:(c,t)=>sceneU(c,t),entre:entreU,ouvre:ouvreU,choisit:choisitU,noue:noueU,geste:gesteU,portes:portesU,passe:passeU,perce:perceU,manque:manqueU,appuie:appuieU,martele:marteleU,part:partU,repond:repondU,cible:filU,pose:poseU,fin:()=>finU()};
