/* ---------- Phase I · Les Égarés : sorts, séries, rages, gestes (fiche docs/decisions/2026-11-25-ch3-sorts-rages-difficile.md) ----------
   Gestes : tap (arrêt avant l'impact), relâcher (tenir ≥ holdMin puis relâcher au contact), ne rien faire (rose). Les fenêtres viennent de DG
   (identiques au héros commun : LB.hero.dur), les temps de SP.p1, tous multiples de PULSE. La difficulté ne change jamais un rythme interne. */
const P1=SP.p1,P2=SP.p2,GRID=PULSE;
const PHs=()=>S.ph===3?(S.part===2?SP.p3b:SP.p3a):S.ph===2?P2:P1;   /* la table de la phase en cours (SP.p1, SP.p2, SP.p3a ou SP.p3b) */
const ceilG=x=>Math.ceil(x/GRID-1e-6)*GRID;
const dgv=()=>{const c=LB.hero.dur('block');return Object.assign({act:c.act,win:c.act+c.grace,perfect:c.perf},DG[S.dk])};   /* act, win, perfect : le héros commun (LB.hero.dur) */
const standing=()=>{const a=[];for(let i=0;i<P1c.n;i++)if(S.fall[i]<-8&&gt>=S.arr[i]+SP.p1.arrive.dur)a.push(i);return a};
const P1c={n:P1.band};
/* le meneur : l'égaré debout le plus proche du Veilleur ; un lanceur : un égaré debout tiré au hasard (Kevin, 7 déc. 2026) */
const leadOf=()=>{const A=standing();return A.length?A.reduce((a,b)=>SL[b].x<SL[a].x?b:a):3};
const pickA=()=>{const A=standing();return A.length?A[Math.floor(Math.random()*A.length)]:leadOf()};
/* ---------- les sorts, temps relatifs au départ du sort (dt = impact) ; lead = avance de l'apparition ---------- */
function roseSeq(dk,forced){const T=P1.roses.seq;
  if(dk==='easy')return forced?['t','r']:T.easy;
  if(dk==='normal')return forced||(S.rc++)%2?T.normal:['t','t','t'];
  return forced||(S.rc++)%2?T.hard:['t','t','r','t']}
const SPELLS={
  ecorce(dk){const c=P1.ecorce,o=[];for(let j=0;j<c.n[dk];j++)o.push({k:'ecorce',g:'tap',dt:c.at+j*c.again,lead:1});return{th:o,kind:'att',cn:'clo'}},
  roses(dk,forced){const c=P1.roses;return{th:roseSeq(dk,forced).map((q,i)=>({k:q==='t'?'thorn':'rose',g:q==='t'?'tap':'rose',dt:c.at+i*c.step,lead:c.at,i})),kind:'att',cn:'ecl'}},
  liane(dk){const c=P1.liane,o=[];for(let j=0;j<c.n[dk];j++){o.push({k:j?'lianeB':'liane',g:'tap',dt:c.at+j*c.again,lead:c.at,pj:j});o.push({k:'lianeR',g:'tap',dt:c.at+j*c.again+c.pull,lead:c.at+c.pull,pj:j})}return{th:o,kind:'att',cn:'ray'}},
  cortege(dk){const c=P1.cortege,o=[],n=c.n[dk]-(S.cortN++<1?1:0);for(let i=0;i<n;i++){const h=c.hid[dk].includes(i);o.push({k:h?'hid':'vill',g:h?'tap':'rel',dt:P1.gap*(i+1),lead:P1.walk,i})}return{th:o,kind:'vill',cn:'onde'}},
  promeneur(dk){const c=P1.promeneur,o=[];for(let i=0;i<c.n[dk];i++){const h=c.hid[dk].includes(i);o.push({k:h?'hid':'vill',g:h?'tap':'rel',dt:P1.gap*(i+1),lead:P1.walk,i})}return{th:o,kind:'vill',cn:'onde'}},
  sentier(dk){const c=P1.rage1,o=[],n=c.n[dk];for(let i=0;i<n;i++)o.push({k:i===c.rose?'brose':'bram',g:i===c.rose?'rose':'tap',dt:c.at+i*c.step,lead:c.lead,i,n});return{th:o,kind:'att',cn:'ray'}},
  /* dernier assaut « La forêt entière » : temps fixes de la planche c3-rages (SP.p1.ultime) ; chaque élément part du geste d'un égaré (40-draw.js) ; la liane n'y a pas de retour */
  foret(dk){const U={e:['ecorce','tap',1.3],v:['vill','rel',P1.walk],h:['hid','tap',P1.walk],t:['thorn','tap',1.5],r:['rose','rose',1.5],l:['liane','tap',1.8]};
    return{th:P1.ultime[dk].map(([q,dt],i)=>{const [k,g,lead]=U[q];return{k,g,dt,lead,i,pj:0,ult:true}}),kind:'att',cn:'fin'}},
  procession(dk){const c=P1.rage2,o=[];for(let i=0;i<c.n;i++){const h=i===c.hid;o.push({k:h?'hid':'vill',g:h?'tap':'rel',dt:c.at*(i+1),lead:P1.walk,i})}return{th:o,kind:'vill',cn:'onde'}},
  /* ---- phase II · La Ramure (SP.p2) : chaque menace garde dt = temps de l'impact depuis le départ du sort ; lead = avance de son apparition ---- */
  marcheur(dk){const c=P2.marcheur,o=[];for(let i=0;i<c.n[dk];i++){const h=c.hid[dk].includes(i);o.push({k:h?'hid':'vill',g:h?'tap':'rel',dt:P2.gap*(i+1),lead:P2.walk,i})}return{th:o,kind:'vill',cn:'liens'}},
  vfinal(dk){return{th:[{k:'vill',g:'rel',dt:P2.gap,lead:P2.walk,i:0}],kind:'vill',cn:'onde'}},
  fouet(dk){const c=P2.fouet;return{th:c.hit.slice(0,c.n[dk]).map((h,j)=>({k:'fouet',g:'tap',dt:h,lead:1,j})),kind:'att',cn:'fouet'}},
  racine(dk){const c=P2.racine;return{th:c.hit.slice(0,c.n[dk]).map((h,j)=>({k:'racine',g:'tap',dt:h,lead:1,j})),kind:'att',cn:'pluie'}},
  /* Boule : la chaîne traverse (tenir jusqu'à la fin du passage), rappelée vers le haut, relancée au ras du sol : on relâche à l'impact comme pour un villageois. Difficile : Relâche piégée, un tap à trap entre les deux */
  boule(dk){const c=P2.boule,o=[];c.pass.forEach(([a,b],j)=>o.push({k:'pass',g:'pass',dt:b,w:b-a,lead:b,j}));c.contact.forEach((t,j)=>o.push({k:'ball',g:'rel',dt:t,lead:t,j}));
    if(dk==='hard')o.push({k:'trap',g:'tap',dt:c.trap,lead:c.trap});return{th:o,kind:'att',cn:'onde'}},
  etreinte(dk){const c=P2.etreinte,o=[],n=c.n[dk];for(let i=0;i<n;i++)o.push({k:'etr',g:'tap',dt:c.at+i*c.step,lead:1,i,n,side:i%2?1:-1});
    o.push({k:'vill',g:'rel',dt:c.at+(n-1)*c.step+c.vill,lead:P2.walk,i:0});return{th:o,kind:'att',cn:'rage'}},
  glands(dk){return{th:P2.glands.hit.map((h,i)=>({k:'gland',g:'tap',dt:h,lead:1,i,n:P2.glands.hit.length})),kind:'att',cn:'rage'}}
};
/* ---------- planification d'une série : sorts mis bout à bout sur la grille, plancher et garde-fou respectés (jamais d'impact supprimé) ---------- */
function plan(names,now,o){o=o||{};const dk=S.dk,fl=dgv().floor,gd=dk==='hard'?P1.guard.hard:P1.guard.normal,items=[];let prev=null,minSp=1e9;
  for(const nm of names){const sp=SPELLS[nm](dk,o.fin&&nm==='roses');sp.nm=nm;
    const first=Math.min(...sp.th.map(x=>x.dt-(S.ph===3&&x.g==='pass'?x.w:0))),last=Math.max(...sp.th.map(x=>x.dt));let start=0;
    if(prev){const vv=prev.kind==='vill'&&sp.kind==='vill',mixed=(prev.kind==='vill')!==(sp.kind==='vill');
      start=Math.max(prev.start,ceilG(prev.last+(vv?P1.gap:Math.max(fl,mixed?gd:0))-first))}
    /* phase III : une tenue (relâcher, Brame) a besoin du même délai qu'un villageois des phases I et II (garde-fou gd) après le coup précédent, sinon pas le temps de recharger */
    if(prev&&S.ph===3){const hr=Math.min(...sp.th.filter(x=>x.g==='rel').map(x=>x.dt));if(hr<1e9)start=Math.max(start,ceilG(prev.last+gd-hr))}
    if(o.starts)start=o.starts[items.length];   /* dernier assaut de la phase II : départs fixes de la table (P2.finalAt) */
    sp.start=start;sp.first=start+first;sp.last=start+last;items.push(sp);prev=sp;
    for(const x of sp.th)minSp=Math.min(minSp,start+x.dt-x.lead)}
  const base=S.g0+Math.ceil((now+.25-minSp-S.g0)/GRID-1e-6)*GRID;
  const ser={id:++S.sid,th:[],fail:false,perfect:true,cn:prev.cn,rage:o.rage||0,fin:!!o.fin,b0:base};   /* b0 : début de la série (voile et ramure des rages) */
  for(const sp of items)for(const x of sp.th){const th=Object.assign({},x,{ti:base+sp.start+x.dt,ser,sp:sp.nm,st:base+sp.start,res:null,src:0});th.t0=th.ti-x.lead;
    if(S.ph===3)th.hs=x.g==='tap'?th.ti-.3:x.g==='pass'?th.ti-x.w:base+sp.start+x.from;   /* début de la tenue : l'appel visuel et sonore du tenir (40-draw.js, 64-sfx.js) */
    if(o.learn&&th.k==='vill'&&!ser.th.some(x=>x.learn)){th.learn=true;th.p=0;th.t0=now+.25;S.learnTh=th}
    ser.th.push(th);S.th.push(th)}
  /* lanceurs : chaque projectile (écorce, épine, rose, liane) part d'un égaré debout tiré au hasard */
  for(const th of ser.th)th.src=pickA();
  for(const th of ser.th)if(th.k==='lianeR'){th.par=ser.th.find(x=>(x.k==='liane'||x.k==='lianeB')&&x.pj===th.pj&&x.sp===th.sp&&Math.abs(x.ti+P1.liane.pull-th.ti)<1e-6);if(th.par)th.src=th.par.src}   /* le retour : le même égaré tire sa liane */
  ser.combo=names.length>1&&!o.rage&&!o.fin;S.ser=ser;
  if(S.ph===3)for(const sp of items)(S.sps=S.sps||[]).push({nm:sp.nm,st:base+sp.start,ser});   /* phase III : chaque sort est une scène dessinée depuis son départ (46-fx3.js) */
  return ser}
const stageOf=()=>S.rageN>=2?2:S.rageN>=1?1:0;
/* une série comme au C2 : taille tirée dans P1.combo[dk][étape], puis autant de sorts différents tirés au hasard (comboOf du C2) */
function comboSeries(){const Z=PHs(),C=Z.combo[S.dk],st=Math.min(stageOf(),C.length-1),sz=C[st],n=sz[Math.floor(Math.random()*sz.length)];
  S.sn=(S.sn||0)+1;const pool=Z.pool.filter(nm=>nm!=='cortege'||S.sn>=P1.cortegeFrom);
  return plan(pool.map(nm=>[Math.random(),nm]).sort((a,b)=>a[0]-b[0]).slice(0,n).map(a=>a[1]),gt)}
const learning=()=>S.ph===1&&!S.d.trial&&!S.learnDone&&!!P1.learn.on[S.dk]&&(S.learnN||0)<P1.learn.tries;
/* ---------- impacts ---------- */
function placeImpact(t){const fl=dgv().floor;for(let g=0;g<400;g++){const c=S.th.find(o=>!o.res&&Math.abs(o.ti-t)<fl-1e-6);if(!c)break;t+=GRID}return t}
function hurt(th){S.hp=Math.max(0,S.hp-1);S.hits++;LB.feats.hit(th.sp);S.hurtT=gt;if((th.g==='rel'&&th.tot==null&&(!th.vtx||th.vx!=null))||th.g==='pass')S.crush={t0:gt,ser:th.ser};   /* tenir à vortex (phase III) : pas tenu = le sort frappe, sans dôme ; relâché trop tôt = la boule éclate sur lui, sans dôme (46-fx3.js) */   /* tenir raté (relâché trop tôt, appui manqué) : le dôme s'écrase (40-draw.js, heroFeedback), commun aux trois phases */
  S.shake=Math.max(S.shake,12);th.ser.fail=true;
  let nx=99;for(const o of S.th)if(o!==th&&!o.res&&o.g!=='rose'){const at=o.ti;if(at>gt)nx=Math.min(nx,at-gt)}
  LB.hero.hurt(S.pl,nx,{g:'block'});hud();if(S.hp<=0)die()}
function okTh(th,perfect){th.res='ok';th.okT=gt;if(th.g!=='rel')S.fb={t0:gt,perfect:!!perfect,dome:th.g==='rel'};   /* repère de réussite (40-draw.js) : l'arc de lumière devant le Veilleur */
  th.ser.perfect=th.ser.perfect&&!!perfect;S.pl.used=true;LB.hero.stopped(S.pl,th.g==='rel'?'release':false);
  th.ser.ns=(th.ser.ns||0)+1;if(perfect){S.perfects++;th.ser.np=(th.ser.np||0)+1;LB.feats.perfect()}   /* parfait : le contre de la série fait 2 (LB.hitDmg) */
  /* Semis (Difficile) : épine ou liane bloquée = une graine ; blocage parfait = elle brûle ; 2 graines au plus */
  if(S.dk==='hard'&&(th.k==='thorn'||th.k==='liane'||th.k==='lianeB')){
    if(perfect)S.burn={t:gt,x:hx+70};
    else if(S.th.filter(o=>o.seed&&!o.res).length<P1.semis.max){const ti=placeImpact(S.g0+Math.ceil((gt+P1.semis.delay-S.g0)/GRID-1e-6)*GRID),k=S.th.filter(o=>o.seed&&!o.res).length;
      const g={k:'bram',g:'tap',ti,t0:ti-1,ser:th.ser,sp:'semis',res:null,seed:true,px:hx+70+k*40,src:0};th.ser.th.push(g);S.th.push(g)}}}
function missTh(th){th.res='miss';th.mT=gt;hurt(th)}
function resolveTap(th){const D=dgv(),p=S.pl,inwin=p.at>=th.ti-D.win&&p.at<=th.ti+1e-6&&!p.used;
  if(th.g==='rose'){
    if(inwin){p.used=true;p.s='ready';p.t=0;th.res='err';th.okT=gt;   /* rose bloquée par erreur : elle éclate derrière lui et lance une épine de retour (jamais de dégât par elle-même) */
      const ti=placeImpact(th.ti+P1.roses.rose.burst+P1.roses.rose.back),b={k:'back',g:'tap',ti,t0:th.ti+P1.roses.rose.burst,ser:th.ser,sp:th.sp,res:null,src:th.src};th.ser.th.push(b);S.th.push(b)}
    else{th.res='ok';th.okT=gt}return}
  if(inwin)okTh(th,th.ti-p.at<=D.perfect);else missTh(th)}
/* relâcher : appelé à chaque relâchement de l'appui, d = durée de la tenue */
function releaseEvent(d){const D=dgv();let best=null;
  /* tenir à vortex (phase III, planche c3-tenir-vortex) : lâcher pendant le vortex, avant la fenêtre de parade = trop tôt : le vortex se défait, la boule éclate sur le Veilleur (1 PV) */
  for(const th of S.th){if(th.res||th.g!=='rel')continue;if(gt>=th.ti-D.act&&gt<=th.ti+D.win-D.act){if(!best||th.ti<best.ti)best=th}}
  /* sauf si ce relâcher vise une autre tenue dans sa fenêtre (un Porteur au contact pendant qu'un vortex tourne) : celle-là est jugée, le vortex attend la tenue suivante */
  if(S.ph===3&&!best){const v=S.th.filter(th=>!th.res&&th.g==='rel'&&th.vx!=null).sort((a,b)=>a.ti-b.ti)[0];
    if(v&&gt<v.ti-D.act){v.tot=gt;v.res='miss';v.mT=gt;for(const p of S.th)if(!p.res&&p.g==='pass'&&p.ser===v.ser&&p.sp===v.sp){p.res='skip';p.okT=gt}hurt(v);return}}
  if(!best)return;
  if(best.learn){if(d>=REL.min)okTh(best,true);return}   /* apprentissage : un relâcher trop court ne coûte rien, il attend */
  const j=LB.hero.judgeRelease(d,S.dk);   /* règle commune (LB.hero) */
  if(j==='late')return;   /* charge éteinte : relâcher ne repousse plus, il passe le dôme */
  if(j==='ok')okTh(best,gt<=best.ti+1e-6&&best.ti-gt<=D.perfect);   /* parfait = relâché dans les 0,13 s AVANT le contact, comme l'appui des autres gestes (avant : |écart| ≤ 0,13, donc aussi après le contact, fenêtre doublée) */
  else{best.res='bad';best.okT=gt;best.ser.fail=true;best.ser.perfect=false}}   /* tap sur un villageois : il tombe mal, série cassée, 0 PV */
/* passage de la Boule (phase II) : la garde doit être tenue (appui avant pa + slack) jusqu'à la fin du passage ; relâcher ou taper pendant le passage = 1 PV.
   Ne touche pas à l'état du bouclier (S.pl) : tenir n'est pas parer. */
function passStep(th){const pa=th.ti-th.w,B=P2.boule;
  if(gt<pa+B.slack)return;
  if(!S.held||S.pressT>pa+B.slack){th.res='miss';th.mT=gt;hurt(th);return}
  if(gt>=th.ti){th.res='ok';th.okT=gt;S.fb={t0:gt,perfect:false,dome:1}}}
/* ---------- tours du boss ---------- */
function arrive(g){if(g>2||S.ga!==g)return;S.ga=g+1;const A=P1.arrive;P1.groups[g].forEach((i,j)=>{S.arr[i]=gt+A.delay+j*A.step})}
const thrKeys=()=>LB.rageHp(S.d.bd,S.ph===3?3:1);
function turn(){
  const n=LB.rageState.check(S,thrKeys(),true);
  if(n){arrive(n);S.roar={t0:gt,t1:gt+LB.rageState.dur(n),n};S.nextAt=S.roar.t1;S.shake=10;return}
  if(S.rageNext&&!S.finalDone){const r=S.rageNext;S.rageNext=0;plan([r===1?'sentier':'procession'],gt,{rage:r});return}
  if(!S.finalDone&&LB.rageState.isFinal(S,true)){S.finalDone=true;arrive(S.ga);S.roar={t0:gt,t1:gt+LB.BOSS_RULES.rageDur2,n:9};S.shake=10;plan(['foret'],S.roar.t1,{fin:true,rage:9});return}
  if(learning()){S.learnN=(S.learnN||0)+1;plan(['promeneur'],gt,{learn:true});return}   /* la première série : le Promeneur qui apprend le relâcher */
  comboSeries()}
/* le tour du chef (phase II) : rage, dernier assaut ou série tirée au hasard */
function turn2(){
  const n=LB.rageState.check(S,thrKeys(),true);
  if(n){S.roar={t0:gt,t1:gt+LB.rageState.dur(n),n};S.nextAt=S.roar.t1;S.shake=10;return}
  if(S.rageNext&&!S.finalDone){const r=S.rageNext;S.rageNext=0;plan([r===1?'etreinte':'glands'],gt,{rage:r});return}
  if(!S.finalDone&&LB.rageState.isFinal(S,true)){S.finalDone=true;S.roar={t0:gt,t1:gt+LB.BOSS_RULES.rageDur2,n:9};S.shake=10;plan(P2.final[S.dk],S.roar.t1,{fin:true,rage:9,starts:P2.finalAt[S.dk]});return}
  comboSeries()}
const restOf=ser=>S.dk==='hard'&&ser&&ser.combo?P1.rest.hard:0;
/* le contre d'une série : celui de son dernier sort ; rages et dernier assaut ont le leur */
const CN={ecorce:'bell',roses:'shards',liane:'ray',cortege:'wave',promeneur:'petals',sentier:'r1',procession:'r2'};
const CN2={marcheur:'liens',fouet:'fouet',racine:'pluie',boule:'boule',vfinal:'onde'};   /* liens, fouet, pluie : contres propres (planche c3-contres v3, 42-draw2.js) */
function endSeries(){const ser=S.ser;S.ser=null;S.last=ser;
  if(ser.fail){if(S.ph===3)cut3(ser);S.nextAt=gt+dgv().pause[1]+restOf(ser);return}
  if(S.ph===3&&ser.th.some(x=>x.vtx===1&&x.res==='ok'))LB.feats.award('3-spiral');   /* un tenir à vortex traversé, la série entière sans coup */
  if(S.ph===3){counter3(ser);return}
  if(S.ph===2){const last=ser.th.reduce((a,b)=>b.ti>a.ti?b:a,ser.th[0]),kind=ser.fin?'ult':ser.rage?'rage':CN2[last.sp]||'onde',big=kind==='rage'||kind==='ult',R=P2.riposte,t0=(last.sp==='boule'&&!big?Math.max(gt,last.ti):gt)+(big?P2.lag.rage:(last.sp==='boule'&&ser.th.some(x=>x.res==='miss')?P2.lag.bouleRate:P2.lag[last.sp])||.25);
    const ct=big?null:D2.ctrTime(kind);   /* sort simple : son contre touche à ct.hit, avec le coup porté commun (arrêt sur image) */
    S.cnt={t0,cn:kind,ser,dmg:LB.hitDmg(R.dmg,LB.perfSeries(ser.ns,ser.np)),hit:false,hitAt:ct?ct.hit:big?R.hitBig:R.hit,dur:ct?ct.dur:big?R.durBig:R.dur,stop:ct?LB.impact.T.stop:0};LB.feats.unlock('k-riposte');
    S.cfx={t0,kind,ser,len:ct?ct.len:P2.fx.len[kind]};
    if(kind==='liens')S.cfx.src=ser.th.filter(x=>x.k==='vill'&&x.res==='ok').sort((a,b)=>b.ti-a.ti)[0]||null;   /* la bougie dont la flamme part (40-draw.js) */
    if(kind==='rage'&&ser.rage)S.brk['r'+ser.rage]=t0;   /* la branche maîtresse : la foudre de la rage 1 la fend, celle de la rage 2 la fait tomber (42-draw2.js) */
    return}
  const last=ser.th.filter(x=>x.sp!=='semis').reduce((a,b)=>b.ti>a.ti?b:a,ser.th[0]),kind=ser.fin?'fin':CN[last.sp]||'bell';
  const R=P1.riposte;S.cnt={t0:gt,cn:kind,ser,dmg:LB.hitDmg(R.dmg,LB.perfSeries(ser.ns,ser.np)),hit:false,hitAt:ser.fin?R.hitFin:ser.rage?R.hitRage:R.hit,dur:ser.rage&&!ser.fin?R.durRage:R.dur};LB.feats.unlock('k-riposte');   /* rages : la foudre touche à hitRage ; dernier assaut : la cinématique de fin part tout de suite */
  S.cfx={t0:gt,kind,ser,len:P1.fx.len[kind]}}
function damage(n){n=LB.bossDmg(S.bossHp,thrKeys(),n);S.bossHp=Math.max(0,S.bossHp-n);   /* jamais sous le PV d'une rage */
  if(!(S.ph===1&&S.cnt&&S.cnt.cn==='fin'))S.flashHit=1;   /* dernier assaut de la phase I : l'éclat vient avec l'explosion du bouclier (drawOver) */
  S.shake=Math.max(S.shake,13);
  hud();
  /* la chute : cinématique de fin (40-draw.js, SP.p1.end) ; l'onde du bouclier couche chaque égaré à son passage, et ce qui tombe reste au sol */
  if(S.ph===3){wound3();if(S.bossHp<=0)bossDown3();return}   /* phase III : blessures durables, transition souche → cerf, chute du cerf */
  if(S.bossHp<=0&&S.ph===2){S.mode='ko';LB.feats.won(3,S.ph||1,{hp:S.hp,final:(S.ph||1)===3});S.koT=S.cnt?S.cnt.t0:gt;$('skip').hidden=!cineSeen('out');S.ser=null;S.held=false;$('ward').classList.remove('down');return}   /* phase II : la chute est la fin de l'ultime (grande foudre, la masse se déchire), comptée depuis son départ */
  if(S.bossHp<=0){const E=P1.end;S.mode='ko';LB.feats.won(3,S.ph||1,{hp:S.hp,final:(S.ph||1)===3});S.koT=gt;$('skip').hidden=!cineSeen('out');S.ser=null;S.held=false;$('ward').classList.remove('down');
    for(let i=0;i<9;i++)if(S.fall[i]<-8&&gt>=S.arr[i])S.fall[i]=gt+E.boom+(SL[i].x-hx)/E.speed}}
function update(dt){
  if(S.mode==='intro'){if(gt-S.cineT0>PHs().intro.dur)endIntro();return}
  if(S.mode==='trans'){S.shake=Math.max(0,S.shake-dt*40);if(gt-S.transT>SP.p3a.ko.end)startPart2();return}   /* la souche se fend, le cerf en sort (planche) */
  if(S.mode!=='play'&&S.mode!=='ko'&&S.mode!=='dead')return;
  S.shake=Math.max(0,S.shake-dt*40);S.flashHit=Math.max(0,S.flashHit-dt*2.2);
  S.rgE=Math.max(0,Math.min(1,S.rgE+((S.roar||(S.ser&&S.ser.rage)||S.cnt&&(S.cnt.cn==='fin'||S.cnt.cn==='ult'))?dt/.7:-dt/1.2)));
  if(S.mode==='ko'){if(gt-S.koT>PHs().ko.end&&!S.cleared){S.cleared=true;endKo()}return}
  if(S.mode==='dead'){if(gt-S.deadT>1.1&&!S.deadShown){S.deadShown=true;deathCard()}return}
  S.runT+=dt;   /* temps de la run (tableau de l'Épreuve) : seulement le combat, pas les cartes ni les cinématiques */
  LB.hero.step(S.pl,dt,{gesture:'block'});
  if(S.held&&gt-S.pressT>FAT()&&!S.th.some(th=>th.learn&&!th.res)){S.tired=true;S.held=false;S.crush={t0:gt,ser:S.ser};$('ward').classList.remove('down')}   /* tenue maximale continue : la garde cède, il faut relâcher */
  if(S.roar&&gt>=S.roar.t1)S.roar=null;
  /* vortex du tenir (phase III) : il naît sur le premier tenir en attente, dès que la tenue est chargée (LB.HERO_T.release.min) et que le sort appelle la tenue (th.hs) ; jamais sans maintien */
  if(S.ph===3&&S.held&&!S.tired&&gt-S.pressT>=REL.min){const v=S.th.filter(th=>!th.res&&th.g==='rel'&&th.vtx).sort((a,b)=>a.ti-b.ti)[0];if(v&&v.vx==null&&gt>=v.hs)v.vx=Math.max(S.pressT+REL.min,v.hs)}
  for(const th of S.th){if(th.res)continue;
    if(th.learn){const L=P1.learn;   /* le Promeneur de l'apprentissage n'avance que tant qu'on maintient chargé, et attend devant le Veilleur */
      if(S.held&&gt-S.pressT>=REL.min&&gt>=th.t0+L.arrive)th.p=Math.min(1,(th.p||0)+dt/L.walk);
      th.ti=gt+(1-(th.p||0))*L.walk+1e-3;continue}
    if(th.k==='lianeR'&&th.par&&th.par.res&&th.par.res!=='ok'){th.res='skip';th.okT=gt;continue}   /* liane manquée : elle n'est pas au sol, pas de retour */
    if(th.g==='pass'){passStep(th);continue}
    if(th.g==='rel'){if(gt>th.ti+dgv().win-dgv().act)missTh(th)}
    else if(gt>=th.ti)resolveTap(th)}
  for(const th of S.th)if(th.learn&&th.res&&!th.seen){th.seen=1;if(th.res==='ok'||(S.learnN||0)>=P1.learn.tries)S.learnDone=true}
  if(S.mode!=='play')return;
  if(S.ser&&S.ser.th.every(x=>x.res))endSeries();
  if(S.cnt){if(!S.cnt.hit&&gt>=S.cnt.t0+S.cnt.hitAt){S.cnt.hit=true;damage(S.cnt.dmg);if(S.cnt.stop)LB.impact.stop(S.cnt.stop)}
    if(S.mode==='play'&&gt>=S.cnt.t0+S.cnt.dur){S.nextAt=gt+dgv().pause[0]+restOf(S.cnt.ser);S.cnt=null}}
  if(S.mode==='play'&&!S.ser&&!S.cnt&&!S.roar&&gt>=S.nextAt){if(S.ph===3)turn3();else if(S.ph===2)turn2();else turn()}
  /* ménage : un effet résolu reste à l'écran (P1.fx.keep), et jusqu'à la fin du contre de sa série (épines plantées, liane tombée, dormeurs, ronces) ; puis il s'efface (gone) */
  const live=th=>th.ser&&(th.ser===S.ser||(S.cfx&&th.ser===S.cfx.ser&&gt<S.cfx.t0+S.cfx.len));
  for(const th of S.th)if(th.res&&th.gone==null&&!live(th))th.gone=Math.max(gt,(th.okT||th.mT||th.ti)+PHs().fx.keep-.6);
  S.th=S.th.filter(th=>!th.res||th.gone==null||gt<th.gone+.6);
  if(S.sps&&S.mode==='play')S.sps=S.sps.filter(sp=>gt<(sp.cut!=null?sp.cut:sp.st+(D3.SC[sp.nm]?D3.SC[sp.nm].d:0)))}
