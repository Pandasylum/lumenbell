/* ---------- le Premier (phase II) : le combat en direct, au sommet ----------
   Le dessin (11-premier.js) lit une suite F : ses poses F.P(t), ses pas F.av et F.ar, ce que ses coups laissent F.imp. Sur la planche elle est connue d'avance ; ici elle s'écrit au fil du combat.
   Un enchaînement est planifié en entier à son début (enchaine) ; ce que fait le joueur ne change que la fin : tout arrêté, notre contre prend la suite ; un raté, il va au bout.
   S.p = { F, o (heure où F commence : son temps T = gt - o), L sorts en cours {n, s, t0, der, x ce que le dessin en sait}, G gestes à juger, suite (heure du prochain), R la rage en cours (34-p2-rages.js), us ses blessures, restes ce que les rages ont laissé au sol, rate, taps, parf, contre, sons à venir, sauts, coups reçus }
   Règles : un raté coûte 1 PV ; tout arrêté, contre à 1 PV, 2 si tous les appuis sont parfaits. Rages, ultime, percer : 34-p2-rages.js. */
const CHAINE=q=>q.n==='chaine'||q.n==='chaineU';
const neufP=()=>({F:null,o:gt,L:[],G:[],suite:0,rate:false,taps:0,parf:0,contre:null,sons:[],saut:-99,coups:[],noir:gt,vus:[],mort:null,R:null,der:null,us:0,restes:[],perce:null,par:null,sc:null,so:null,vient:false});
const heureP=()=>gt-S.p.o;
/* la phase III rejoue le même combat avec les planches de l'Umbryn : jeu3() est sa partie en cours (40-parties.js), kit() le dessin en cours, lieuP() son décor */
const kit=()=>S.ph===3?jeu3().kit():C7P,lieuP=()=>S.ph===3?jeu3().lieu():SOMMET;
/* ---------- le sommet : ses images, prêtées au dessin ; rendues quand on quitte la phase ----------
   cuit : ses dessins, dans l'ordre. pret() finit tout d'un trait ; peu() est le même travail, une pièce par pas (LB.prep) : sous le texte de la phase, ou pendant la scène de fin de ce qui précède. */
const sommetDe=(images,C,cuit)=>{let pret=false,P=null,cuits=[],/* bâtis, pas encore cuits */dus=[],faits=0,it=null,D=null;
  const coupe=(e,[x,y,w,h,z])=>{const n=document.createElement('canvas');n.width=Math.round(w*z);n.height=Math.round(h*z);n.getContext('2d').drawImage(e,x,y,n.width,n.height,0,0,n.width,n.height);return n};
  /* ses personnages sont peints une fois ; en quittant la phase leurs pixels sont rendus, au retour chacun se repeint sur place par sa recette (LB.mem.keep) */
  function*cuisine(){for(const [e,w,h] of cuits){e.width=w;e.height=h;e.__re(e);yield}
    /* une recette bâtit beaucoup de calques d'un trait : chacun attend (TARD) et se cuit à son tour, vraiment peint, un par étape */while(faits<cuit.length||dus.length){while(dus.length){const e=dus.shift(),n=!!e.cuis;if(n)e.cuis();if(e.__re)cuits.push([e,e.width,e.height]);if(n){LB.prep.peint(e,true);yield}}
      if(faits<cuit.length){const f=LB.cacheLayer;LB.cacheLayer=(...a)=>{const e=TARD(...a);dus.push(e);return e};try{cuit[faits++]()}finally{LB.cacheLayer=f}yield}}}
  function*ouvre(){const [a,b,d]=images.map(IMAGES.prends);D=d;P={salle:a,ciel:b};for(const k in P2D){P[k]=coupe(d,P2D[k]);yield}yield*cuisine();
    if(C.SL.initP)yield*C.SL.initP(P);else C.SL.init(P);LB.mem.zero(d);D=null;pret=true}
  const la=()=>!!it||images.every(IMAGES.pret);
  return{ouvert:()=>!!P,charge(){if(!pret&&!it)images.forEach(IMAGES.charge)},pret(){if(pret)return true;if(!la()){this.charge();return false}it=it||ouvre();while(!it.next().done);it=null;return true},
    *peu(){this.charge();while(!pret&&!la())yield 'attend';if(!pret)it=it||ouvre();while(it){if(it.next().done)it=null;yield}},
    rend(){it=null;LB.mem.zero(D);D=null;if(P){C.SL.rends();for(const k in P)LB.mem.zero(P[k])}P=null;pret=false;(C.rendsD||C.rendsU||C.rendsP)();for(const q of cuits)LB.mem.zero(q[0])}}};
const SOMMET=sommetDe(P2T.images,C7P,[()=>C7P.PR.init(),()=>C7P.ARM.init(),()=>C7P.CL7.init()]);
LB.mem.set('premier',{uses:['p2'],free:()=>SOMMET.rend()});
/* ---------- la suite F ---------- */
const POSE_=()=>[[0,{}]];
function neufF(C){const F={hal:1,av:[C.AV0],ar:[C.AR0],beats:[],chocs:[],imp:[],bruits:[],sec:[],deja:0,us:()=>0,vo:()=>0,keys:POSE_(),coupe:null,cut:t=>F.coupe!=null&&t>=F.coupe};F.P=C.piste(F.keys,C.B0,C.RET);return F}
/* sous le texte : le manteau du Premier se pose par petits pas (tiede, 11-premier.js) ; son combat s'ouvre alors sans attendre, après « Passer » comme après « Réessayer » */
function*tiedeP(){const G=C7P.EA.combat(neufF(C7P));while(!G.t.tiede(10))yield}
/* le même manteau, dans la phase III (un état neuf, rendu aussitôt) */
function*tiede3(n){const s=S;let G;S=neuf(s.key,3,n);try{if(n>1){/* ouverte comme avant3 l'ouvrira : le même manteau, au pixel près */S.mode='intro';jeu3().entre();G=S.p.F.grand}else{const C=kit(),F=neufF(C);jeu3().ouvre(F);G=C.EA.combat(F)}}finally{S=s}while(!G.t.tiede(10))yield}
function ouvreP(){const p=S.p,C=kit();regle7(C,C7M.ET.n={easy:0,normal:1,hard:2}[S.dk]);const F=neufF(C);if(S.ph===3)jeu3().ouvre(F);F.grand=C.EA.combat(F);F.grand.F=F;p.F=F;p.o=gt;p.noir=gt;C.corps(F,0)}
const decale=(K,t0)=>K.map(([a,...r])=>[a+t0,...r]),decale2=(K,t0)=>K.map(([a,b,...r])=>[a+t0,b+t0,...r]);
/* ses poses changent à l'instant T : la nouvelle suite prend le relais en P2T.lie */
const lieP=(avant,n,T)=>t=>{const u=(t-T)/P2T.lie;if(u>=1)return n(t);const A=avant(t);if(u<=0)return A;const q=doux(u),R=Object.assign({},n(t));for(const i in R)if(typeof R[i]==='number'&&typeof A[i]==='number')R[i]=A[i]+(R[i]-A[i])*q;return R};
/* brut : la pose que ses clés demandent, avant que les fils ne le tirent (phase III) */const brut=(F,T)=>Object.assign({},(F.Q||F.P)(T));
function pose2(F,K,T){const C=kit();F.keys=K;const n=C.piste(K,C.B0,C.RET);if(F.Q){F.Q=lieP(F.Q,n,T);F.P=lieP(F.P,C.pantin(F.Q,F.suite,F),T)}else F.P=lieP(F.P,n,T)}
/* ---------- un enchaînement ---------- */
/* le premier tour : un sort seul. Ensuite la taille et les sorts du tirage commun */
function choisit(){const p=S.p,vus=p.vus;
  if(p.force)return p.force;if(S.ph===3)return jeu3().choisit();
  return p.vus=LB.combo.tire(P2S.tous,vus.length?LB.combo.taille(S.dk,S.rageN):1,{der:vus[vus.length-1],sac:p.tas||(p.tas=[])})}
function enchaine(L){const p=S.p,F=p.F,C=kit(),T=heureP(),SO=C.SORTS;if(p.L.some(CHAINE))F.deja=1;   /* le bloc de balustrade est au sol, il ne revient pas */
  let t=T+.02,K=[[T,brut(F,T)],[t,{...C.B0}]];const av=[C.AV0],ar=[C.AR0];p.L=[];p.G=[];if(S.ph===3)jeu3().noue(L);
  L.forEach((n,i)=>{const s=SO[n],der=i===L.length-1,t0=t,h=P2H[n]||P3H[n]||{},f=t0+s.dur+s.fin;p.L.push({n,s,t0,der,x:null,kv:1});
    let k=decale(s.clesH,t0),A=decale2(s.av,t0),Z=decale2(s.ar,t0);
    if(!der){const e=f+P2T.suite,ra=(Q,x0)=>{const l=Q[Q.length-1];if(l&&l[2]!==x0)Q.push([Math.max(l[1]+.02,e-.26),e,x0,7])};k=k.filter(q=>q[0]<e);A=A.filter(q=>q[0]<e-.25);Z=Z.filter(q=>q[0]<e-.25);k.push([e,{...C.B0,hx:4}]);ra(A,C.AV0);ra(Z,C.AR0)}
    K.push(...k.filter(q=>q[0]>K[K.length-1][0]+.001));av.push(...A);ar.push(...Z);
    for(const b of s.gestes(S.ph===3?P3D[S.dk]:'N')){const g={k:b.k,n,i,t:p.o+t0+b.t,ca:b.ca,res:null};if(b.k==='tenir'){g.deb=p.o+t0;g.a=p.o+t0+b.coups[0];g.autour=!!h.autour;g.vortex=!!b.rel;g.b=h.plein?p.o+t0+h.plein()+C7M.NIV[C7M.ET.n].fen:g.t}if(S.ph===3)jeu3().geste(p.L[i],g,b);p.G.push(g)}
    t=f+P2T.suite});
  pose2(F,K,T);F.av=av;F.ar=ar;F.grand.relit(T);
  Object.assign(F,{chocs:[],sec:[],bruits:[]});F.imp=p.L.flatMap(({s,t0})=>s.coups(X0=>C.corps(F,t0+X0)).map(b=>({k:1,ton:'b',...b,t:b.t+t0}))).sort((a,b)=>a.t-b.t);
  for(const {s,t0} of p.L){for(const [n,son,v] of s.bruits||[])F.bruits.push({t:n+t0,son,v:v||.9});for(const [h,k] of s.sec||[])F.sec.push([h+t0,k])}
  p.sons=C.IMP_.sons(F);p.par=null;p.t0=T;p.fin=t;p.rate=false;p.taps=p.parf=0;p.contre=null;if(S.ph===3)jeu3().portes()}
/* ---------- juger ---------- */
const suivantP=()=>S.p.G.find(g=>!g.res)||null,tenusP=()=>S.p.G.filter(g=>g.k==='tenir');
function rateP(g){const p=S.p,y=p.G.find(q=>!q.res&&q!==g);if(S.ph===3&&p.L&&p.L[g.i]&&p.L[g.i].n==='cerneS')LB.feats.spoil('fils');g.res='rate';g.mal=gt;p.rate=true;if(p.R)rateR(g);LB.parfait.fin();LB.contre.reset();LB.hero.hurt(S.pl,y?(y.a||y.t)-gt:99);S.held=false;
  if(g.k!=='tenir'&&!p.R)p.coups.push(heureP());S.hp--;S.hits++;S.hurtT=gt;son('touche');secoue(CHOC.touche);LB.feats.hit({tenir:'hold',rien:'bouge',mart:'mou'}[g.k]||'tap');vies();if(S.hp<=0)meurtP()}
function jugeP(){const p=S.p,pl=S.pl,x=suivantP();
  if(S.held&&x&&x.k==='tenir')LB.tenir.leve(S.dome,gt,x.deb);
  for(const g of LB.tenir.pas(S.dome,tenusP(),gt)){if(g.res==='ok'){g.fini=gt;LB.hero.stopped(pl,g.vortex?'release':true);LB.contre.reset();son('arret');if(p.R)tenuR(g)}else{rateP(g);if(S.mode!=='play')return}}
  for(const g of tenusP())if(g.tombe!=null&&g.casse==null){g.casse=gt;p.rate=true;if(p.R)casseR(g)}
  if(S.held&&S.dome.brise===gt)S.held=false;
  if(p.R)tenirsR();
  for(const g of p.G){if(g.res||g.k==='tenir'||gt<g.t)continue;if(g.k==='rien'){feinteR(g);if(S.mode!=='play')return;break}if(g.k==='percer'){if(gt>=g.fin)(p.R?manqueR:jeu3().manque)(g);return}if(g.k==='mart'){(p.R?marteleP:jeu3().martele)(g);if(S.mode!=='play'||!g.res)return;break}p.taps++;
    if(LB.hero.stops(pl)&&(pl.g==='dodge')===(g.k==='saut')){const parf=LB.hero.perfect(pl,gt);LB.hero.stopped(pl);g.res='ok';if(g.k==='saut')LB.hero.saute();else son('arret');if(parf){S.perfects++;p.parf++}
      LB.parfait.arret(kit().GARDE[0],kit().GARDE[1],kit().GY+3,parf,p.parf===p.taps&&!p.rate);LB.contre.reset()}
    else rateP(g);if(S.mode!=='play')return}
  if(p.G.every(g=>g.res))p.R?conclutR():p.par?conclutPare():conclut()}
/* tout est joué : notre contre, ou la pause d'un raté */
function conclut(){if(S.ph===3&&jeu3().conclut())return;const p=S.p,F=p.F,C=kit(),T=heureP(),q=p.L[p.L.length-1],poids=q.s.pause;p.G=p.G.map(g=>Object.assign(g,{vu:1}));p.joue=false;
  if(p.rate){if(S.ph===3)jeu3().part(q);p.suite=Math.max(p.o+p.fin,gt+LB.recup('rate',poids));return}
  /* en Difficile, après sa première rage, il pare nos éclats : le même dôme que le nôtre, puis un trait à bloquer, et le contre passe (planche, « Il pare ») */const pare=S.dk==='hard'&&p.us>0&&q.n==='eclats',CT=q.CT=pare?C.pareC:S.ph===3?jeu3().contre(q):q.s.contre,g=p.G[p.G.length-1],vor=g.vortex&&S.ph===2,tc=vor?T:q.t0+q.s.dur+(q.s.apres||0);
  /* sa pose quitte le sort pour la suite du contre ; ses pas de même */
  const K=F.keys.filter(k=>k[0]<Math.min(tc+.02,T+.001)||!vor&&k[0]<tc+.02);if(vor)K.push([T+.002,Object.assign({},F.P(T))]);K.push(...decale(CT.clesH,tc).filter(k=>k[0]>K[K.length-1][0]+.001));pose2(F,K,T);
  F.av=F.av.filter((a,i)=>!i||a[0]<tc).concat(decale2(CT.av,tc));F.ar=F.ar.filter((a,i)=>!i||a[0]<tc).concat(decale2(CT.ar,tc));F.grand.relit(T);
  for(const [h,k] of CT.chocs){F.chocs.push([tc+h,k]);F.sec.push([tc+h,4*k])}q.tc=tc;if(S.ph===3)jeu3().repond(F,CT);p.sons=p.sons.filter(s=>s[0]<tc+.3);if(CT.bruits)p.sons=p.sons.concat(C.IMP_.sons({bruits:CT.bruits.map(([t,son,v])=>({t:tc+t,son,v}))})).sort((a,b)=>a[0]-b[0]);
  p.contre={tc,CT,hit:tc+CT.h,arrets:CT.arrets?CT.arrets.map(([h,d])=>[tc+h,d]):[],fin:tc+CT.dur,n:LB.hitDmg(1,LB.perfSeries(p.taps,p.parf)),fait:false};if(S.ph===3&&S.part===2&&p.taps>1&&LB.perfSeries(p.taps,p.parf))LB.feats.unlock('7-duo');/* h0 : la pause se compte de l'ancien instant du coup. L'esprit frappe plus tard, le sort suivant ne bouge pas */p.suite=p.o+Math.max(p.contre.fin,tc+(CT.h0||CT.h)+LB.recup('ok',poids));LB.feats.unlock('k-riposte');
  if(pare){p.par=p.contre.par={k:'tap',n:'pare',t:p.o+tc+CT.taps[0],res:null};p.G=[p.par,...p.G]}}
/* son trait est arrivé : bloqué, notre contre passe ; raté, il baisse sa garde et rien ne lui revient */
function conclutPare(){const p=S.p,F=p.F,C=C7P,T=heureP(),q=p.L[p.L.length-1],k=p.contre;p.par.vu=1;p.par=null;if(!p.rate){k.n=LB.hitDmg(1,LB.perfSeries(p.taps,p.parf));return}
  p.contre=null;q.rp=T-q.tc;pose2(F,[[T,Object.assign({},F.P(T))],[T+.75,{...C.B0}]],T);const ici=L=>L.filter((a,i)=>!i||a[0]<T);F.av=ici(F.av);F.ar=ici(F.ar);F.grand.relit(T);F.chocs=ici(F.chocs);F.sec=F.sec.filter(s=>s[0]<T);p.sons=p.sons.filter(s=>s[0]<T);p.suite=gt+LB.recup('rate',q.s.pause)}
/* où va le second coup d'un contre parfait : sa tête, ou, si le contre le demande (crit : [délai, plus bas]), le buste là où le recul l'aura mis */
function cibleP(){if(S.ph===3)return jeu3().cible();const k=S.p.contre,z=k&&k.CT&&k.CT.crit,q=C7P.corps(S.p.F,heureP()+(z?z[0]:0));return z?[q.torse[0],q.torse[1]+z[1]]:q.tete}
/* la partie qui vient, dessinée à blanc dans un état neuf : sa première image n'a plus rien à cuire */function avant3(n){const s=S,g=gt;S=neuf(s.key,3,n);S.mode='intro';/* rejoué image après image, un calque de plus à chaque fois (LB.prep.point) */const f=LB.cacheLayer;LB.cacheLayer=(...a)=>{LB.prep.point();const e=f(...a);LB.prep.peint(e,true);return e};try{jeu3().entre();LB.prep.sans(cx,()=>peintP(cx,g))}finally{LB.cacheLayer=f;S=s}}
/* le rideau de la scène qui suit le dernier coup */const sceneKo=()=>suite3()?LB.scene.joue('p3mid'+S.part,passe3,S.d.trial):LB.scene.joue('p'+S.ph+'out',cartePhase,S.d.trial);
function frappeP(k){k.fait=true;const n=LB.bossDmg(S.bossHp,seuils(),k.n),P=S.ph===3?jeu3().cible():C7P.corps(S.p.F,heureP()).tete;LB.parfait.contre(n>=2);S.bossHp=Math.max(0,S.bossHp-n);son('coupF');LB.impact.stop();if(k.R)S.p.us=k.R.r.u1;TF.coup(P[0],P[1],LB.motion.reduced()||S.ph===3/* l'Umbryn : sa chair et la pierre volent déjà, pas de grains bleus */);vies();
  if(S.bossHp<=0){S.mode='ko';S.t0=gt;S.held=false;/* une autre partie suit : pas de victoire encore */const X=suite3();if(X){const L=X.lieu();L.charge();/* son lieu se bâtit pendant cette scène, une pièce à la fois */if(L.peu){LB.mem.use(X.mem);LB.prep.lance(LB.mem.screen(),[()=>L.peu(),...X.avance?[]:[()=>tiede3(S.part+1)],()=>avant3(S.part+1)])}}if(!(S.ph===3&&jeu3().ko))sceneKo();if(!X)LB.feats.won(CHAPTER.n,S.ph,{hp:S.hp,final:S.ph===3})}}
/* ---------- la défaite ---------- son sort s'éteint, il abat sa hache sur nous, puis repose sa hallebarde (planche, « La défaite ») */
function meurtP(){const p=S.p,F=p.F,C=kit(),T=heureP(),M=P2T.mort,h=T+M.coup,e=h+M.garde;meurt();p.mort=T;if(S.ph===3){const X=jeu3();X.pose(T);if(X.tombe)return X.tombe(T)}
  const K=[[T-.01,brut(F,T-.01)],[T,brut(F,T)],...C.HACHE(h,M.elan,{haut:{lant:1.2},coup:{lant:1.7}}),[h+.6,{x:-58,y:-142,an:1,a:-.08,bx:0,by:13,v:.7,lant:1.1}],[h+.95,{x:-54,y:-151,gl:-6,p2:23,an:1.6,by:4,a:0}],[e,{...C.B0,by:11,a:-.08}],[e+1,{gl:-6,lant:.55,ra:-.34,a:-.1,by:7}],[e+2.3,{ra:-.38}]];pose2(F,K,T);
  /* ses pas en cours finissent ; le pied avant entre dans le coup, puis revient */
  const ici=(L,x,a,b,z)=>{const Q=L.filter((q,i)=>!i||q[0]<T),l=Q[Q.length-1],t=Math.max(Q.length>1?l[1]+.02:0,a);if((Q.length>1?l[2]:l)!==x)Q.push([t,Math.max(b,t+.2),x,z]);return Q};
  F.av=ici(F.av,C.AV0-M.pas[2],h+M.pas[0],h+M.pas[1],9);F.av.push([h+M.retour[0],h+M.retour[1],C.AV0,6]);F.ar=ici(F.ar,C.AR0,T+.1,T+.4,7);F.grand.relit(T);
  F.sec=F.sec.filter(q=>q[0]<T).concat([[h,M.sec]]);F.imp=F.imp.filter(q=>q.t<T+.05);p.sons=p.sons.filter(s=>s[0]<T+.1).concat(C.IMP_.sons({bruits:[{t:h,son:'hallebarde',v:1}]}))}
/* ---------- un seul bouton ---------- */
function appuieP(){const p=S.p,X=jeu3();if(X&&X.bouton)return X.bouton();if(!p.F)return;const g=suivantP();if(g&&g.k==='percer'&&gt>=g.o)return perceR(g);if(g&&g.k==='mart'&&gt>=g.t-LB.marteler.BRAS.tot)return appuieMart(g);if(LB.tenir.tard(S.dome,tenusP(),gt))return;
  const saut=g&&g.k==='saut'&&g.t-gt<P2T.vue;if(!LB.hero.press(S.pl,saut?'dodge':'block',gt))return;S.pressT=gt;if(saut){p.saut=gt;son('elan')}else S.held=true}
/* ---------- un pas ---------- */
function sonneP(T){const L=S.p.sons;while(L.length&&L[0][0]<=T){const [t,n,v,r]=L.shift();if(T-t<.2&&S.mode!=='card')LB.audio.play(n,{vol:v*P2V,rate:r})}}
function avanceP(dt){const X=jeu3();if(X&&X.avance)return X.avance(dt);const p=S.p,e=gt-S.t0;S.dt=dt;if(!lieuP().pret()){gt-=dt;return}if(S.mode==='intro'&&!S.d.trial)return S.ph===3?jeu3().entre():avanceEntree(dt);p.sc=null;if(!p.F)ouvreP();
  if(S.mode==='intro')return carteEntree();
  const T=heureP();sonneP(T);
  if(S.mode==='dead'){if(e>=P2T.mort.coup+TPS.mort)carteDefaite();return}
  if(S.mode==='ko'){if(sortP(T))return;if(S.ph===3&&jeu3().ko)jeu3().ko(T);const d=p.R?P2R.fin:S.ph===3?jeu3().fin():TPS.ko;if(e>=(S.d.trial?Math.min(LB.scene.chute(),d):d))(suite3()?passe3:cartePhase)();return}
  if(S.mode!=='play')return;S.runT+=dt;LB.hero.step(S.pl,dt);
  const k=p.contre;if(k){if(!k.parti&&T>=k.tc){k.parti=1;son('riposte')}/* l'image s'arrête un instant quand son bâton touche */while(k.arrets.length&&T>=k.arrets[0][0])LB.impact.stop(k.arrets.shift()[1]);if(!k.fait&&T>=k.hit){frappeP(k);if(S.mode!=='play')return}}
  if(p.G.length&&!p.G[0].vu){if(S.ph===3)jeu3().passe();if(S.mode==='play')jugeP()}else if(gt>=Math.max(p.suite,S.suite)&&!(k&&!k.fait))tourP()}
