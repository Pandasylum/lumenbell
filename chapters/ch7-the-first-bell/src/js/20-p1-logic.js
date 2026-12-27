/* ---------- le combat : une série de coups, puis le contre ----------
   Commun aux trois phases, réglé par la table COUPS (06-tables.js) : un boss qui a sa propre mécanique la met dans 30-p2-logic.js ou 40-p3-logic.js.
   Tour du boss : dernier assaut s'il est dû, sinon rage au seuil (LB.rageState), sinon une série. Toute la série arrêtée = un contre ; tous les appuis parfaits = 2 PV.
   Sorts tenus : LB.tenir (shared/js/29-tenir.js) dit quand le dôme se brise et quand le coup compte ; rien à recoder. tests/tenirs.js les joue tous. */
const TF=LB.fx.temps([[150,215],[190,225],255]);   /* temps forts : caméra qui se resserre et gerbe d'éclats, teinte du chapitre */
LB.parfait.init({son:(k,v,r)=>son(k,v,r),stop:d=>LB.impact.stop(d),choc:k=>secoue(CHOC.parfait*k),cible:()=>[BX,HY-120],fixe:()=>LB.motion.reduced()});
const secoue=n=>{S.shake=Math.max(S.shake,n)};
function tour(){const n=LB.rageState.check(S,seuils(),true),C=COUPS[S.ph];
  if(LB.rageState.isFinal(S,true)){S.finalDone=true;S.rageNext=0;crie(C.fin,LB.rageState.dur(2));return}
  if(n||S.rageNext){const r=n||S.rageNext;S.rageNext=0;crie(C.rages[r-1],LB.rageState.dur(r));return}
  lance({n:C.serie[S.dk],pas:C.pas},false)}
function crie(o,d){S.cri={t0:gt,fin:gt+d,o};son('rage');TF.rage();secoue(CHOC.rage)}
function lance(o,rage){const C=COUPS[S.ph];let t=gt+C.annonce;son('annonce');
  S.serie={t0:gt,rage,rate:false,ok:0,parf:0,coups:Array.from({length:o.n},(_,i)=>{const h=C.tenus[i],a=h&&i?t+Math.max(0,TPS.tenir[0]-o.pas):t,b=h?a+h.d[S.dk]:a;t=b+o.pas;return h?{g:h.vortex?'rel':'hold',ti:a,a,b,autour:h.autour,vortex:h.vortex,res:null}:{g:'tap',ti:a,res:null}})}}
const tenus=()=>S.serie?S.serie.coups.filter(x=>x.g!=='tap'):[];
/* le dôme : levé quand le bouton est gardé et que le prochain coup se tient ; un tenir réussi est un arrêt simple */
function tient(){const s=S.serie,x=s.coups.find(x=>!x.res);if(S.held&&x&&x.g!=='tap'&&gt>=x.a-TPS.tenir[1])LB.tenir.leve(S.dome,gt);
  for(const x of LB.tenir.pas(S.dome,tenus(),gt))if(x.res==='ok'){LB.hero.stopped(S.pl,x.vortex?'release':true);son('arret')}else{rate(x);if(!S.serie)return}
  if(S.held&&S.dome.brise===gt)S.held=false}
function juge(x){const s=S.serie,p=S.pl;
  if(LB.hero.stops(p)){const parf=LB.hero.perfect(p,gt);LB.hero.stopped(p);x.res='ok';s.ok++;if(parf){s.parf++;S.perfects++}
    son('arret');LB.parfait.arret(HX+94,HY-80,HY+4,parf,s.parf===s.ok)}
  else rate(x)}
function rate(x){const s=S.serie,p=S.pl,y=s.coups[s.coups.indexOf(x)+1];x.res='rate';s.rate=true;LB.parfait.fin();LB.hero.hurt(p,y?y.ti-gt:99);S.hp--;S.hits++;S.hurtT=gt;son('touche');secoue(CHOC.touche);LB.feats.hit(x.g==='tap'?'tap':'hold');vies();if(S.hp<=0)meurt()}
function riposte(s){const [hit,fin]=TPS.contre[s.rage?'rage':'simple'];S.contre={t0:gt,hit,fin,rage:s.rage,n:LB.hitDmg(1,LB.perfSeries(s.coups.filter(x=>x.g==='tap').length,s.parf)),fait:false};son('riposte');LB.feats.unlock('k-riposte')}
function frappe(k){k.fait=true;const n=LB.bossDmg(S.bossHp,seuils(),k.n);LB.parfait.contre(n>=2);S.bossHp=Math.max(0,S.bossHp-n);S.coup={t:gt,rage:k.rage};
  son(k.rage?'foudre':'impact');LB.impact.stop();secoue(CHOC.contre);TF.coup(BX,HY-120,LB.motion.reduced());vies();if(S.bossHp<=0)tombe()}
function meurt(){S.mode='dead';S.t0=gt;S.serie=null;LB.feats.lost(CHAPTER.n,S.ph)}
function tombe(){S.mode='ko';S.t0=gt;S.serie=null;son('chute');secoue(CHOC.fin);LB.scene.joue('p'+S.ph+'out',cartePhase,S.d.trial);LB.feats.won(CHAPTER.n,S.ph,{hp:S.hp,final:S.ph===3})}
function avance(dt){S.shake=Math.max(0,S.shake-dt*CHOC.baisse);const e=gt-S.t0;
  if(S.mode==='intro'){if(S.d.trial||e>=TPS.entree)carteEntree();return}
  if(S.mode==='dead'){if(e>=TPS.mort)carteDefaite();return}
  if(S.mode==='ko'){if(e>=(S.d.trial?Math.min(LB.scene.chute(),TPS.ko):TPS.ko))cartePhase();return}
  if(S.mode!=='play')return;
  S.runT+=dt;LB.hero.step(S.pl,dt);
  const k=S.contre,s=S.serie;
  if(k){if(!k.fait&&gt-k.t0>=k.hit)frappe(k);if(gt-k.t0>=k.fin){S.contre=null;S.suite=Math.max(gt,k.t0+k.hit+LB.recup('ok'))}return}
  if(S.cri){if(gt>=S.cri.fin){const o=S.cri.o;S.cri=null;lance(o,true)}return}
  if(!s){if(gt>=S.suite)tour();return}
  tient();for(const x of s.coups)if(x.g==='tap'&&!x.res&&gt>=x.ti&&S.serie)juge(x);
  if(S.serie&&s.coups.every(x=>x.res==='ok'||x.res&&gt>=(x.b||0))){S.serie=null;if(s.rate)S.suite=gt+LB.recup('rate');else riposte(s)}}
