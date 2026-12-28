/* ---------- les rages du Premier (phase II) : rage 1, rage 2, l'ultime ----------
   La planche (C7P.rage) dessine une rage entière d'après une table connue d'avance. En direct, ce que fait le joueur est écrit dans v (rages.js, m.v), puis la rage est reconstruite (refaitR) : le passé ne change pas, la suite glisse en P2T.lie.
   S.p.R = { k 'r1' 'r2' 'ult', v, t0 (son temps = heureP - t0), r la rage construite, vieux ce que les sorts d'avant ont laissé au sol }
   Règles : un raté coûte 1 PV, l'image de la feinte aussi si on lui oppose une garde ; la rage va au bout, puis repart sans cri ni lever tant qu'il n'est pas touché (LB.rageState). Tout arrêté, le point faible s'ouvre, un appui le perce ; manqué, il se referme, rien d'autre.
   La rage 2 ne vient qu'au second seuil du Difficile. Le Facile n'a pas de feinte ; à l'ultime du Difficile, il rattrape la boule et on la martèle avant de percer (d, dans C7P.rage). */
const heureR=()=>heureP()-S.p.R.t0;
/* un tour du boss : le dernier assaut s'il est dû, sinon la rage au seuil, sinon un enchaînement */
function tourP(){const f=S.p.force;const rageP=S.ph===3?jeu3().rage:rageR;if(typeof f==='string')return rageP(f);if(f&&S.ph===3){jeu3().calme();return enchaine(f)}const n=LB.rageState.check(S,seuils(),true);
  if(LB.rageState.isFinal(S,true)){S.finalDone=true;S.rageNext=0;return rageP('ult')}
  if(n||S.rageNext){const r=n||S.rageNext;S.rageNext=0;return rageP(r>1?'r2':'r1')}
  if(S.ph===3)jeu3().calme();else quitteR();enchaine(choisit())}
function rageR(k){const p=S.p,F=p.F,C=C7P,T=heureP(),suite=p.der===k;if(p.L.some(q=>q.n==='chaine'))F.deja=1;quitteR(suite);
  const t0=T-(suite?P2R.reprise:0),v={us:p.us,suite,mals:[],lu:t=>C.corps(F,t+t0)};p.R={k,v,t0,r:null,vieux:F.imp};p.der=k;Object.assign(p,{par:null,L:[],rate:false,taps:0,parf:0,contre:null,perce:null});refaitR();
  const r=p.R.r,o=p.o+t0,N=C7M.NIV[C7M.ET.n];
  p.G=r.L.map(([n,t,q])=>{const g={n,q:t,t:o+t,k:{feinte:'rien',chaine:'saut',ombre:'tenir'}[n]||'tap',res:null};if(n!=='ombre')return g;const O=r.O.find(x=>x.t===t);O.kv=1;
    return Object.assign(g,{n:q.cape?'cape':q.rel?'encre':'ombre',O,deb:o+t-1.02/* son bras se lève (planche) */,a:o+t,t:o+O.pl,autour:!!q.cape,vortex:!!q.rel,b:o+O.pl+(q.rel?N.fen-P2R.pleine:0),ca:q.cape?-1.3:-.5})})}
/* la rage reconstruite d'après v ; ses poses, ses pas et ses bruits prennent la suite de ce qui se jouait */
function refaitR(){const p=S.p,R=p.R,F=p.F,C=C7P,T=heureP(),t0=R.t0,avant=R.r,r=R.r=C.rage(R.k,{d:{easy:'F',hard:'D'}[S.dk]||'N',v:R.v}),f=r.F,ici=b=>({...b,t:b.t+t0});
  if(avant)r.G.P=lieP(avant.G.P,r.G.P,T-t0);F.P=lieP(F.P,t=>f.P(t-t0),T);
  F.av=[f.av[0],...decale2(f.av.slice(1),t0)];F.ar=[f.ar[0],...decale2(f.ar.slice(1),t0)];F.grand.relit(T);F.chocs=decale(f.chocs,t0);F.sec=decale(f.sec,t0);
  const imp=f.imp.map(ici);F.imp=R.vieux.concat(imp);F.bruits=f.bruits.map(ici);p.sons=C.IMP_.sons({imp,bruits:F.bruits}).filter(s=>s[0]>T);
  F.us=t=>r.F.us(t-t0);F.vo=t=>r.F.vo(t-t0)}
/* elle est finie : ses blessures et ce qui est tombé restent */
function quitteR(garde){const p=S.p,R=p.R;if(!R)return;if(!R.v.nc)p.restes.push(R);p.R=null;p.F.us=()=>p.us;p.F.vo=()=>p.us>1?1:0;if(!garde)C7P.rendsP()}
/* ---------- juger ---------- */
/* ce que valent ses sorts tenus : sans dôme, ils se referment sur lui dès le contact ; un dôme levé dans la marge les repousse */
function tenirsR(){const p=S.p,u=heureR(),leve=S.dome.t0!=null;for(const g of p.G){const O=g.O;if(!O)continue;
    if(gt>=g.a&&!g.res&&g.casse==null){if(g.pris==null&&!leve){O.nu=true;if(O.brise==null)O.brise=u}else if(O.nu){O.nu=false;O.brise=null}}
    const v=g.casse!=null||O.nu||g.res==='rate'?-1:1;O.kv=borne(O.kv+v*S.dt/P2T.kv)}}
function tenuR(g){if(g.vortex){g.O.r=heureR();refaitR()}}
function casseR(g){const O=g.O,v=S.p.R.v;O.nu=false;O.brise=O.uB=heureR();O.mal=g.tombe-S.p.o-S.p.R.t0;v.nc=true;refaitR()}
function rateR(g){const v=S.p.R.v,u=heureR(),O=g.O;v.mals.push(g.k==='tap'?g.q:u);if(O&&g.pris==null){O.nu=true;if(O.brise==null)O.brise=u}v.nc=true;refaitR()}
/* la feinte : une garde levée quand l'image nous atteint, et elle la traverse */
function feinteR(g){if(gt<g.t)return;if(g.tombe==null){const pl=S.pl;if(S.dome.t0!=null||LB.hero.stops(pl)&&pl.g!=='dodge')g.tombe=gt+P2R.leurre;else if(gt>=g.t+P2R.passe){g.res='ok';LB.feats.gesture('still')}}
  else if(gt>=g.tombe){LB.feats.spoil('feinte');rateP(g)}}
/* tous ses gestes sont joués : le point faible s'ouvre, ou la rage repart */
function conclutR(){const p=S.p,R=p.R,o=p.o+R.t0;
  if(p.rate){p.G.forEach(g=>{g.vu=1});p.suite=Math.max(o+R.r.bout+P2R.garde,gt+LB.recup('rate'));return}
  /* il a rattrapé la boule : on la repousse d'abord */if(R.r.mart&&!R.v.m){const t=o+R.r.mart.t;R.v.m={n:P2M.nb,L:[],B:[],but:0,der:t,z:null,perd:null,tot:0};refaitR();p.G.push({k:'mart',n:'mart',t,res:null});return}
  const a=o+R.r.op;p.G.push({k:'percer',n:'percer',o:a,t:a,fin:a+P2R.ouvre[S.dk],res:null})}
function perceR(g){if(S.ph===3)return jeu3().perce(g);const p=S.p,R=p.R;g.res='ok';p.perce=gt;R.v.tp=heureR();refaitR();p.der=null;p.G.forEach(g=>{g.vu=1});const r=R.r,t0=R.t0;LB.tuto.note('pierce');LB.feats.unlock('5-percer');LB.feats.unlock('k-riposte');
  p.contre={R,arrets:r.choc==null?[]:[[t0+r.choc,P2R.arret]],tc:t0+r.tc,hit:t0+r.zb,fin:t0+r.t2+P2R.retour,n:LB.hitDmg(1,LB.perfSeries(p.taps,p.parf)),fait:false};p.suite=p.o+Math.max(p.contre.fin,p.contre.hit+LB.recup('ok'))}
function manqueR(g){const p=S.p,R=p.R;g.res='rate';R.v.nc=true;R.v.manque=heureR();LB.parfait.fin();refaitR();p.G.forEach(g=>{g.vu=1});p.suite=gt+Math.max(P2R.garde,LB.recup('rate'))}
/* marteler : les règles de la montée (M7M) ; chaque appui repousse la boule, il regagne entre deux ; sans appui, le bouclier cède et elle nous traverse */
function appuieMart(g){if(S.ph===3)return jeu3().appuie(g);const m=S.p.R.v.m;S.pressT=gt;if(gt<g.t)m.tot=1;else pousseP(m)}
function pousseP(m){m.but+=(1+M7M.dr*(m.n-1)/M7M.cad)/m.n;m.der=gt;m.L.push(heureR());m.B.push(Math.min(1,m.but));son('pousse',.7+.3*borne(m.but));refaitR()}
function marteleP(g){const m=S.p.R.v.m;if(m.tot){m.tot=0;pousseP(m)}const rep=gt-m.der;m.but=Math.max(0,m.but-S.dt*(rep>M7M.souple?M7M.retour:M7M.dr));
  if(rep>=LB.marteler.BRAS.brise){m.perd=heureR();son('casse');rateP(g);return}
  if(m.but>=1){m.z=heureR();g.res='ok';LB.hero.stopped(S.pl);LB.tuto.note('hammer');LB.feats.unlock('6-marteler');refaitR()}}
