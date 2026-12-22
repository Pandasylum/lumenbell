/* ---------- le combat : une série de coups, puis le contre ----------
   Socle de la phase III (bloc gris), réglé par COUPS (06-tables.js) ; les phases I et II ont leur mécanique (22-p1-logic.js, 32-p2-logic.js) et partagent la fin d'une phase, la défaite et les temps forts.
   Tour du boss : dernier assaut s'il est dû, sinon rage au seuil (LB.rageState), sinon une série. Toute la série arrêtée = un contre ; toute la série parfaite = 2 PV. */
const TF=LB.fx.temps([[150,215],[190,225],255]);   /* temps forts : caméra qui se resserre et gerbe d'éclats, teinte du chapitre */
LB.parfait.init({son:(k,v,r)=>son(k,v,r),stop:d=>LB.impact.stop(d),choc:k=>secoue(CHOC.parfait*k),cible:()=>S.f?[VX+230,VY-60]:S.g?P2G.cuirasse:[BX,HY-120],fixe:()=>LB.motion.reduced()});
const secoue=n=>{S.shake=Math.max(S.shake,n)};
function tour(){const n=LB.rageState.check(S,seuils(),true),C=COUPS[S.ph];
  if(LB.rageState.isFinal(S,true)){S.finalDone=true;S.rageNext=0;crie(C.fin,LB.rageState.dur(2));return}
  if(n||S.rageNext){const r=n||S.rageNext;S.rageNext=0;crie(C.rages[r-1],LB.rageState.dur(r));return}
  lance({n:C.serie[S.dk],pas:C.pas},false)}
function crie(o,d){S.cri={t0:gt,fin:gt+d,o};son('rage');TF.rage();secoue(CHOC.rage)}
function lance(o,rage){const C=COUPS[S.ph],ts=gt+C.annonce;son('annonce');
  S.serie={t0:gt,rage,rate:false,ok:0,parf:0,coups:Array.from({length:o.n},(x,i)=>({ti:ts+i*o.pas,g:i===C.tenir?'hold':'tap',res:null}))}}
function juge(x,i){const s=S.serie,p=S.pl,tenu=x.g==='hold'&&S.held&&gt-S.pressT>=LB.HERO_T.release.min;
  if(tenu||(x.g==='tap'&&LB.hero.stops(p))){const parf=tenu||LB.hero.perfect(p,gt);LB.hero.stopped(p,tenu);x.res='ok';s.ok++;if(parf){s.parf++;S.perfects++}
    son('arret');LB.parfait.arret(HX+94,HY-80,HY+4,parf,s.parf===s.ok)}
  else{const y=s.coups[i+1];x.res='rate';s.rate=true;LB.parfait.fin();LB.hero.hurt(p,y?y.ti-gt:99);S.hp--;S.hits++;S.hurtT=gt;son('touche');secoue(CHOC.touche);LB.feats.hit(x.g);vies();if(S.hp<=0)meurt()}}
function riposte(s){const [hit,fin]=TPS.contre[s.rage?'rage':'simple'];S.contre={t0:gt,hit,fin,rage:s.rage,n:LB.hitDmg(1,LB.perfSeries(s.coups.length,s.parf)),fait:false};son('riposte');LB.feats.unlock('k-riposte')}
function frappe(k){k.fait=true;const n=LB.bossDmg(S.bossHp,seuils(),k.n);LB.parfait.contre(n>=2);S.bossHp=Math.max(0,S.bossHp-n);S.coup={t:gt,rage:k.rage};
  son(k.rage?'foudre':'impact');LB.impact.stop();secoue(CHOC.contre);TF.coup(BX,HY-120,LB.motion.reduced());vies();if(S.bossHp<=0)tombe()}
function meurt(){S.mode='dead';S.t0=gt;S.serie=null;LB.feats.lost(CHAPTER.n,S.ph)}
function tombe(){S.mode='ko';S.t0=gt;S.serie=null;if(!S.f&&!S.g){son('chute');secoue(CHOC.fin)}LB.feats.won(CHAPTER.n,S.ph,{hp:S.hp,final:S.ph===3})}
function avance(dt){S.shake=Math.max(0,S.shake-dt*CHOC.baisse);const e=gt-S.t0,F=S.f;if(F)mondeP1(dt);if(S.g&&!mondeP2(dt))return;
  if(S.mode==='intro'){if(e>=(F?P1T.entree.duree+P1T.entree.main:S.g?P2T.entree.duree:TPS.entree))carteEntree();return}
  if(S.mode==='dead'){if(e>=TPS.mort)carteDefaite();return}
  if(S.mode==='ko'){if(e>=(F?P1T.fin.carte:S.g?P2T.fin.carte:TPS.ko))cartePhase();return}
  if(S.mode!=='play')return;
  if(F)return avanceP1(dt);if(S.g)return avanceP2(dt);
  S.runT+=dt;LB.hero.step(S.pl,dt);
  const k=S.contre,s=S.serie;
  if(k){if(!k.fait&&gt-k.t0>=k.hit)frappe(k);if(gt-k.t0>=k.fin){S.contre=null;S.suite=gt+TPS.repos[0]}return}
  if(S.cri){if(gt>=S.cri.fin){const o=S.cri.o;S.cri=null;lance(o,true)}return}
  if(!s){if(gt>=S.suite)tour();return}
  s.coups.forEach((x,i)=>{if(!x.res&&gt>=x.ti&&S.serie)juge(x,i)});
  if(S.serie&&s.coups.every(x=>x.res)){S.serie=null;if(s.rate)S.suite=gt+TPS.repos[1];else riposte(s)}}
