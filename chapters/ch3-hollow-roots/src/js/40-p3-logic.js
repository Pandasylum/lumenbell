/* ---------- Phase III · Le Bois-Sourd : sorts, rages, dernier assaut, blessures et passage souche → cerf (planche validée c3-boss-p3 v7, SP.p3a / SP.p3b) ----------
   Même moteur que les phases I et II (20-p1-logic.js : séries, plan, gestes) : une menace = {k:'p3', g:'tap'|'rel'|'pass', dt}. Le dessin de chaque sort est une scène de la planche (48-p3-fx.js), jouée depuis
   le départ du sort ; ici seulement le jeu. Tenir puis relâcher = 'rel' (une fois chargé, relâcher jusqu'à la fatigue commune) ; la Charge se tient jusqu'au choc ('pass', sans relâcher).
   Le geste est celui que l'image donne envie de faire : ce qui vole droit ou claque se tape, ce qui entoure le Veilleur se tient (docs/decisions/2026-12-23-c3-sorts-gestes.md). */
const tp3=dt=>({k:'p3',g:'tap',dt,lead:dt});
const rl3=(dt,from)=>({k:'p3',g:'rel',dt,lead:dt,from:from==null?dt-1:from,vtx:1,sig:TENIR.sig});   /* vtx : tenir à vortex (48-p3-fx.js, planche c3-tenir-vortex) */
const ps3=(dt,from)=>Object.assign(rl3(dt,from),{pa:1});   /* pa : le souffle passe par-dessus le dôme ; sans dôme au contact, il touche tout de suite (brame, rage 1, dernier assaut) */
const tj3=([a,b])=>({k:'p3',g:'pass',dt:b,w:b-a-TENIR.charge[S.dk],lead:b,sig:TENIR.sig});   /* tenir jusqu'au choc, sans relâcher : la charge du cerf */
const pt3=dt=>Object.assign(rl3(dt,dt-1),{vtx:0,sig:0});   /* porteur : un villageois à repousser, pas d'éléments à aspirer (comme les phases I et II) */
/* table d'une rage avec ses écarts du Facile (clé easy : moins de coups à la file, même rythme ; décision du 20 déc. 2026, docs/decisions/2026-12-20-facile-doux.md) ; lue aussi par 48-p3-fx.js */
const dk3=R=>S.dk==='easy'&&R.easy?Object.assign({},R,R.easy):R;
const SPELLS3={
  semis(dk){const Q=SP.p3a.semis[dk];return{th:Q.h.map(h=>tp3(h[0])).concat([rl3(Q.R[1],Q.R[0])]),kind:'att',cn:'ronce'}},
  semisC(dk){return Object.assign(SPELLS3.semis(dk),{cn:'ronceC'})},
  vesC(dk){return Object.assign(SPELLS3.ves(dk),{cn:'vesseC'})},
  ronde(dk){const Q=SP.p3a.ronde[dk];return{th:Q.H.map(([,b,h])=>rl3(b,h)).concat(Q.sw?[tp3(Q.sw)]:[]),kind:'att',cn:'ronde'}},
  ves(dk){const Q=SP.p3a.ves[dk];return{th:Q.o.map(o=>tp3(o[1])).concat(Q.G?[rl3(Q.G[2],Q.G[3]||Q.G[1])]:[]),kind:'att',cn:'vesse'}},
  ports(dk){return{th:SP.p3a.ports[dk].map(([ti,o])=>o.egare?tp3(ti):pt3(ti)),kind:'att',cn:'bougies'}},
  luc(dk){const Q=SP.p3b.luc[dk];return{th:Q.s.concat(Q.a).map(tp3).concat(Q.E?[rl3(Q.E[1],Q.E[2])]:[]),kind:'att',cn:'essaim'}},
  bois(dk){return{th:SP.p3b.bois[dk].map(tp3),kind:'att',cn:'arche'}},
  chg(dk){const Q=SP.p3b.chg[dk];return{th:Q.C.map(([a,b])=>tj3([a,b])).concat(Q.f.map(tp3)),kind:'att',cn:'fleur'}},
  /* Brame : tenir de brameFrom à la grande rafale sans relâcher (dans les silences aussi), puis relâcher sur elle */
  brame(dk){const Q=SP.p3b.brame[dk],from=SP.p3b.brameFrom[dk];return{th:[ps3(Q.big,from)],kind:'att',cn:'rafale'}},
  rage1s(){const R=dk3(SP.p3a.rage1s);return{th:R.fists.map(tp3).concat(R.port.map(pt3),R.roots.map(tp3)),kind:'att',cn:'rage'}},
  rage2s(){const R=SP.p3a.rage2s;return{th:R.slamL.concat(R.slamR,[R.trap]).map(tp3).concat([pt3(R.port)]),kind:'att',cn:'rage'}},
  ults(){const R=dk3(SP.p3a.ults);return{th:[rl3(R.hold[0][1],R.hold[0][0]),pt3(R.port)].concat(R.roots.map(tp3),[rl3(R.hold[1][1],R.hold[1][0])]),kind:'att',cn:'rage'}},
  rage1c(){const R=dk3(SP.p3b.rage1c);return{th:[ps3(R.hold[0][1],R.hold[0][0])].concat(R.stomps.map(tp3),[pt3(R.port),tj3(R.hold[1])]),kind:'att',cn:'rage'}},
  rage2c(){const R=SP.p3b.rage2c;return{th:[rl3(R.hold[0][1],R.hold[0][0])].concat(R.raf.map(tp3),[tp3(R.stomp)]),kind:'att',cn:'rage'}},
  ultc(){const R=dk3(SP.p3b.ultc);return{th:[ps3(R.hold[0][1],R.hold[0][0])].concat(R.raf.map(tp3),[tj3(R.hold[1])],[]),kind:'att',cn:'rage'}}
};
Object.assign(SPELLS,SPELLS3);
/* chaque tenir de la phase III à la difficulté dk : [sort, difficulté, s de garde depuis l'appel sonore, s restantes avant la fatigue] (tests/ch3-vortex.js) */
const tenirs3=dk=>{const k0=S.dk;S.dk=dk;const o=Object.keys(SPELLS3).flatMap(nm=>SPELLS3[nm](dk).th.filter(x=>x.sig).map(x=>{const d=x.dt-(x.g==='pass'?x.dt-x.w:x.from)+x.sig;return[nm,dk,+d.toFixed(2),+(FAT()-d).toFixed(2)]}));S.dk=k0;return o};
const RAGES3={1:['rage1s','rage1c'],2:['rage2s','rage2c'],9:['ults','ultc']};
const part3=()=>S.part===2?1:0;
/* le tour du boss (phase III) : rage, dernier assaut ou série tirée au hasard */
function turn3(){
  const n=LB.rageState.check(S,thrKeys(),true);
  if(n){S.ragesN=n;S.rageT=gt;S.roar={t0:gt,t1:gt+LB.rageState.dur(n),n};S.nextAt=S.roar.t1;S.shake=10;return}
  if(S.rageNext&&!S.finalDone){const r=S.rageNext;S.rageNext=0;plan([RAGES3[r][part3()]],gt,{rage:r});if(r===2)LIEU.rage2();return}
  if(!S.finalDone&&LB.rageState.isFinal(S,true)){S.finalDone=true;S.roar={t0:gt,t1:gt+LB.BOSS_RULES.rageDur2,n:9};S.shake=10;plan([RAGES3[9][part3()]],S.roar.t1,{fin:true,rage:9});return}
  comboSeries()}
/* contre d'une série (fin de série réussie) : touche à riposte.hit ; rages et ultime : la grande scène (29-contres-finaux.js) */
function counter3(ser){const Z=PHs(),big=!!ser.rage,t0=gt+(big?Z.lag.rage:Z.lag.n),ct=big?null:D3.ctrTime(ser.cn);
  /* sort simple : son contre propre (48-p3-fx.js, planche c3-contres) touche à ct.hit, avec le coup porté commun (arrêt sur image) */
  const long=ser.rage===2&&S.part===2,hitAt=ct?ct.hit:long?CF3_T.cerf2.H:Z.riposte.hit,dur=ct?ct.dur:big?Z.riposte.durBig+(long?CF3_T.cerf2.plus:0):Z.riposte.dur;   /* long : l'esprit arrache le muret */
  S.cnt={t0,cn:ser.fin?'ult':big?'rage':'n',ser,dmg:LB.hitDmg(Z.riposte.dmg,LB.perfSeries(ser.ns,ser.np)),hit:false,hitAt,dur,stop:ct?LB.impact.T.stop:0};LB.feats.unlock('k-riposte');
  S.cfx={t0,kind:ser.cn||'cloche',ser,len:dur,nrm:!!ser.fin&&!(S.wd&&S.wd[S.part===2?'ant':'armR'])};   /* nrm : l'ultime fait aussi la blessure de la rage 2 (Facile, Normal) */
  if(ser.fin)LIEU.avance();
  /* l'ultime reste affiché jusqu'à la fin de la transition ou de la chute ; un sort simple laisse la place à son contre dès que la lanterne se lève */
  if(!big)for(const sp of S.sps||[])if(sp.ser===ser)sp.cut=gt+(ct?Z.lag.n-Z.ctr.off:1.8)}
/* la série a échoué : ses scènes s'arrêtent vite */
function cut3(ser){for(const sp of S.sps||[])if(sp.ser===ser)sp.cut=gt+.8}
/* le contre touche : les blessures qui restent (couronne, bras, poitrail, bois) ; le dernier PV de la partie 1 ouvre la transition, celui de la partie 2 la chute */
function wound3(){const ser=S.cnt&&S.cnt.ser,wd=S.wd=S.wd||{};
  if(ser&&ser.rage&&!ser.fin){const k=S.part===2?(ser.rage===1?'open':'ant'):(ser.rage===1?'crown':'armR');if(ser.rage===2)S.wdT=S.cfx.t0+CF3_T.pose+(k==='ant'?CF3_T.cerf2.plus:0);else wd[k]=1}}
/* rage 2 : la scène du contre montre le bras ou le bois qui part ; l'état du boss le prend à la fin */
function pose3(){if(S.wdT==null||gt<S.wdT)return;S.wdT=null;S.wd[S.part===2?'ant':'armR']=1;if(S.part===2)S.wd.mur=1}
function bossDown3(){S.ser=null;S.held=false;$('ward').classList.remove('down');
  if(S.part!==2){S.mode='trans';S.transT=S.cnt.t0;S.wd=S.wd||{};S.wd.armR=1;scene3('trans',startPart2);return}
  S.mode='ko';S.wd=S.wd||{};S.wd.ant=1;LB.feats.won(3,S.ph||1,{hp:S.hp,final:(S.ph||1)===3});S.koT=S.cnt.t0;scene3('out',fin3)}
/* la souche s'est fendue, le cerf en est sorti : seconde partie, PV du boss remis à neuf, blessures gardées (la souche et le bras restent au sol) */
function startPart2(){LB.scene.fin();S.part=2;S.p2T=gt;S.ragesN=0;S.bossMax=S.bossHp=S.d.bd.hp3;Object.assign(S,LB.rageState.fresh());S.th=[];S.sps=[];S.ser=null;S.cnt=null;S.cfx=null;S.rv=null;S.roar=null;S.last=null;S.sn=0;if(!S.d.trial)S.flashHit=0;   /* la naissance a déjà rendu la lumière */
  S.mode='play';S.held=false;S.nextAt=gt+1.2;hud()}
