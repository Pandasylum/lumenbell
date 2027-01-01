/* ---------- Phase I · Les Égarés : sorts, séries, rages, gestes (fiche docs/decisions/2026-11-25-ch3-sorts-rages-difficile.md) ----------
   Gestes : tap (arrêt avant l'impact), relâcher (tenir ≥ holdMin puis relâcher au contact), ne rien faire (rose). Les fenêtres viennent de DG
   (identiques au héros commun : LB.hero.dur), les temps de SP.p1, tous multiples de PULSE. La difficulté ne change jamais un rythme interne. */
const GRID=PULSE;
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
  return forced||(S.rc++)%2?T.hard:['t','t','t']}
const bande=()=>P1.groups.flat().filter(i=>S.arr[i]<1e8&&S.fall[i]<-8).sort((a,b)=>SL[a].x-SL[b].x);
const grandFeu=c=>({k:'flam',g:'rel',vtx:1,dt:c.at,from:c.from,sig:TENIR.sig,lead:c.lead,em:bande().map((i,n)=>[i,c.em[0]+n*c.em[1]])});
const SPELLS={
  ecorce(dk){const c=P1.ecorce,o=[];for(let j=0;j<c.n[dk];j++)o.push({k:'ecorce',g:'tap',dt:c.at+j*c.again,lead:c.lead});return{th:o,kind:'att',cn:'clo'}},
  roses(dk,forced){const c=P1.roses;return{th:roseSeq(dk,forced).map((q,i)=>({k:q==='t'?'thorn':'rose',g:q==='t'?'tap':'rose',dt:c.at+i*c.step,lead:c.at,i})),kind:'att',cn:'ecl'}},
  liane(dk){const c=P1.liane,o=[];for(let j=0;j<c.n[dk];j++){o.push({k:j?'lianeB':'liane',g:'tap',dt:c.at+j*c.again,lead:c.at,pj:j});if(c.retour[dk])o.push({k:'lianeR',g:'tap',dt:c.at+j*c.again+c.pull,lead:c.at+c.pull,pj:j})}return{th:o,kind:'att',cn:'ray'}},
  flammes(dk){const c=P1.flammes;return{th:[{k:'flam',g:'rel',vtx:1,dt:c.at,from:c.from[dk],sig:TENIR.sig,lead:c.lead}],kind:'att',cn:'flam'}},
  sentier(dk){const c=P1.rage1,o=[],n=c.n[dk];for(let i=0;i<n;i++)o.push({k:i===c.rose?'brose':'bram',g:i===c.rose?'rose':'tap',dt:c.at+i*c.step+(i>c.rose?c.apres:0),lead:c.lead,i,n});return{th:o,kind:'att',cn:'ray'}},
  /* rage 2 « Les bougies » et dernier assaut « La forêt entière » : temps dans SP.p1 ; toute la bande souffle ses bougies, le premier est le plus proche du Veilleur */
  bougies(){const c=P1.rage2;return{th:c.ecorce.map(dt=>({k:'ecorce',g:'tap',dt,lead:P1.ecorce.lead})).concat([grandFeu(c)]),kind:'att',cn:'r2'}},
  foret(dk){const c=Object.assign({},P1.ultime,P1.ultime[dk]);
    return{th:c.e.map(dt=>({k:'ecorce',g:'tap',dt,lead:P1.ecorce.lead,ult:true})).concat(c.l.map((dt,j)=>({k:j?'lianeB':'liane',g:'tap',dt,lead:P1.liane.at,pj:j,ult:true})),[grandFeu(c)]),kind:'att',cn:'fin'}}
};
/* ---------- planification d'une série : sorts mis bout à bout sur la grille, plancher et garde-fou respectés (jamais d'impact supprimé) ---------- */
function plan(names,now,o){o=o||{};const dk=S.dk,fl=dgv().floor,gd=dk==='hard'?P1.guard.hard:P1.guard.normal,items=[];let prev=null,minSp=1e9;
  let fouets=0;
  for(const nm of names){const sp=SPELLS[nm](dk,o.fin&&(nm==='roses'||nm==='fouet'&&(dk!=='hard'||!fouets++)));sp.nm=nm;
    const first=Math.min(...sp.th.map(x=>x.dt-(S.ph===3&&x.g==='pass'?x.w:0))),last=Math.max(...sp.th.map(x=>x.dt));let start=0;
    if(prev){const vv=prev.kind==='vill'&&sp.kind==='vill',mixed=(prev.kind==='vill')!==(sp.kind==='vill');
      start=Math.max(prev.start,ceilG(prev.last+(vv?P1.gap:Math.max(fl,mixed?gd:0))-first))}
    /* phase III : une tenue (relâcher, Brame) a besoin du même délai qu'un villageois des phases I et II (garde-fou gd) après le coup précédent, sinon pas le temps de recharger */
    if(prev&&(S.ph===3||sp.th.some(x=>x.k==='flam'||x.k==='brume'))){const hr=Math.min(...sp.th.filter(x=>x.g==='rel').map(x=>x.vtx?x.from+gd-TENIR.ecart:x.dt));if(hr<1e9)start=Math.max(start,ceilG(prev.last+gd-hr))}
    if(prev){const signe=Math.min(...sp.th.map(x=>Math.max(0,x.dt-(x.k==='vill'||x.k==='hid'?Math.min(x.lead,FINI.vu):x.lead))));start=ceilG(start+LB.combo.apres(prev.fini,start+signe))}   /* un sort à la fois */
    if(o.starts)start=o.starts[items.length];   /* dernier assaut de la phase II : départs fixes de la table (P2.finalAt) */
    sp.start=start;sp.first=start+first;sp.last=start+last;sp.fini=sp.last+FINI.coup;   /* une boule renvoyée a quitté le Veilleur : elle vole pendant que le suivant s'annonce, le contre complet ne vient qu'à la fin */items.push(sp);prev=sp;
    for(const x of sp.th)minSp=Math.min(minSp,start+x.dt-x.lead)}
  const base=S.g0+Math.ceil((now+.25-minSp-S.g0)/GRID-1e-6)*GRID;
  const ser={id:++S.sid,th:[],fail:false,perfect:true,cn:prev.cn,rage:o.rage||0,fin:!!o.fin,b0:base};   /* b0 : début de la série (voile et ramure des rages) */
  for(const sp of items)for(const x of sp.th){const th=Object.assign({},x,{ti:base+sp.start+x.dt,ser,sp:sp.nm,st:base+sp.start,res:null,src:0});th.t0=th.ti-x.lead;
    if(S.ph===3||x.vtx)th.hs=x.g==='tap'?th.ti-.3:x.g==='pass'?th.ti-x.w:base+sp.start+x.from;   /* début de la tenue : l'appel visuel et sonore du tenir (28-p1-render.js, 84-sfx.js) */
    if(o.learn&&th.k==='flam'){th.learn=true;th.spin=0;th.gel=0;S.learnTh=th}
    ser.th.push(th);S.th.push(th)}
  /* lanceurs : chaque projectile (écorce, épine, rose, liane) part d'un égaré debout tiré au hasard */
  {const L={};for(const th of ser.th){const q=th.sp+(th.ult?th.k.replace('B',''):'')+th.st;th.src=L[q]==null?L[q]=(S.qui||pickA)(th):L[q]}}
  for(const th of ser.th)if(th.k==='lianeR'){th.par=ser.th.find(x=>(x.k==='liane'||x.k==='lianeB')&&x.pj===th.pj&&x.sp===th.sp&&Math.abs(x.ti+P1.liane.pull-th.ti)<1e-6);if(th.par)th.src=th.par.src}   /* le retour : le même égaré tire sa liane */
  ser.combo=names.length>1&&!o.rage&&!o.fin;S.ser=ser;
  if(S.ph===3)for(const sp of items)(S.sps=S.sps||[]).push({nm:sp.nm,st:base+sp.start,ser});   /* phase III : chaque sort est une scène dessinée depuis son départ (48-p3-fx.js) */
  return ser}
/* une série : taille et sorts du tirage commun (LB.combo) */
function comboSeries(){const Z=PHs();
  S.sn=(S.sn||0)+1;const pool=Z.pool.filter(nm=>nm!=='cortege'||S.sn>=P1.cortegeFrom);
  return plan(LB.combo.suite(S.tir,pool,S.dk,S.rageN,S.ph===3&&S.part===2),gt)}
const learning=()=>S.ph===1&&!S.d.trial&&!S.learnTh&&!!P1.learn.on[S.dk]&&!LB.lecon.faite();
/* ---------- impacts ---------- */
function placeImpact(t){const fl=dgv().floor;for(let g=0;g<400;g++){const c=S.th.find(o=>!o.res&&Math.abs(o.ti-t)<fl-1e-6);if(!c)break;t+=GRID}return t}
/* un tenir raté : le dôme se brise tout de suite, dans sa couleur (ambre si la fatigue prévenait déjà) ; le coup compte quand le sort l'atteint (S.choc) */
const briseC3=(ser,bleu)=>{S.crush={t0:gt,ser,bleu:bleu||!S.amb}};
function cedeC3(th,d){th.choc=1;th.ser.fail=true;LB.parfait.fin();briseC3(th.ser);S.choc={t:gt+d,th}}
/* trop tard : le sort l'a déjà touché, ou l'entoure depuis plus que la grâce ; rien ne se tient, l'appui lève un dôme qui éclate aussitôt */
const margeC3=h=>h.pa?TENIR.passe:TENIR.grace;   /* le temps de lever le dôme : court sous un souffle qui passe sur lui (pa), plus long sous ce qui l'entoure */
const manqueC3=h=>gt<h.ti&&(h.g==='pass'?h.res==='miss'&&!h.vu:h.vtx&&h.vx==null&&(h.res==='miss'||!h.res&&gt>h.hs+margeC3(h)));
function tardC3(){if(S.th.some(h=>!h.res&&h.g==='tap'&&h.ti>gt&&h.ti-gt<TENIR.tap))return false;const h=S.th.find(manqueC3);if(!h)return false;if(!h.tard){h.tard=gt;briseC3(h.ser,1)}return true}
const chuteC3=th=>th.chute||(th.tot!=null?TENIR.boule:TENIR.chute);   /* du dôme brisé au coup */
const totC3=th=>th.tot+chuteC3(th)-TENIR.boule;   /* pour le dessin : début de la chute de la boule, pour qu'elle touche au coup */
function hurt(th){if(th.g==='pass'&&!th.vu)th.choc=1;if(!th.choc&&th.vtx&&th.vx!=null&&th.tot==null){th.tot=gt;th.chute=TENIR.chute}   /* boule gardée sans jamais relâcher : le dôme cède, elle retombe sur lui (chute : en combien de temps), puis touche */
  if(!th.choc&&(th.tot!=null||th.g==='pass'))return cedeC3(th,chuteC3(th));S.hp=Math.max(0,S.hp-1);S.hits++;LB.feats.hit(th.sp);S.hurtT=gt;if(!th.choc&&th.g==='rel'&&th.tot==null&&(!th.vtx||th.vx!=null))briseC3(th.ser,!S.held);   /* tenu trop longtemps, ou villageois manqué : le dôme cède au coup (28-p1-render.js, heroFeedback) ; pas tenu : le sort frappe, sans dôme */
  S.shake=Math.max(S.shake,12);th.ser.fail=true;LB.parfait.fin();
  let nx=99;for(const o of S.th)if(o!==th&&!o.res&&o.g!=='rose'){const at=o.vtx===1&&o.hs!=null?o.hs:o.g==='pass'?o.ti-o.w:o.ti;if(at>gt)nx=Math.min(nx,at-gt)}
  LB.hero.hurt(S.pl,nx,{g:'block'});hud();if(S.hp<=0)die()}
function okTh(th,perfect){th.res='ok';th.okT=gt;S.fat0=gt;if(th.g!=='rel')S.fb={t0:gt,perfect:!!perfect,dome:th.g==='rel'};   /* repère de réussite (28-p1-render.js) : l'arc de lumière devant le Veilleur */
  if(th.k==='ball')S.renvoi={t0:gt,th};   /* la boule du chef repart toujours jusqu'à sa tête (38-p2-render.js), que la série soit finie, réussie ou non */
  th.ser.perfect=th.ser.perfect&&!!perfect;S.pl.used=true;LB.hero.stopped(S.pl,th.g==='rel'?'release':false);
  th.ser.ns=(th.ser.ns||0)+1;if(perfect){S.perfects++;th.ser.np=(th.ser.np||0)+1;LB.feats.perfect()}
  LB.parfait.arret(hx+16+GUARD_FX.r,HY-80,HY+4,!!perfect,(th.ser.np||0)===th.ser.ns);   /* parfait et critique lisibles (commun : LB.parfait), au point d'impact de la parade */   /* parfait : le contre de la série fait 2 (LB.hitDmg) */
  /* Semis (Difficile) : épine ou liane bloquée = une graine ; blocage parfait = elle brûle ; 2 graines au plus */
  if(S.dk==='hard'&&(th.k==='thorn'||th.k==='liane'||th.k==='lianeB')){
    if(perfect)S.burn={t:gt,x:hx+70};
    else if(S.th.filter(o=>o.seed&&!o.res).length<P1.semis.max){const ti=placeImpact(S.g0+Math.ceil((gt+P1.semis.delay-S.g0)/GRID-1e-6)*GRID),k=S.th.filter(o=>o.seed&&!o.res).length;
      const g={k:'bram',g:'tap',ti,t0:ti-1,ser:th.ser,sp:'semis',res:null,seed:true,px:hx+70+k*40,src:0};th.ser.th.push(g);S.th.push(g)}}}
function missTh(th){th.res='miss';th.mT=gt;hurt(th)}
/* l'épine de la rose frappe rose.back s après elle, et la suite du sort est jetée rose.back s plus tard : rien n'est supprimé, un projectile à la fois, même écart partout.
   Les sorts suivants de la série glissent d'autant s'ils n'ont pas commencé ; sinon la suite prend une place libre. Une graine pas encore levée se replace. ti0 : temps d'origine ; pause : l'égaré garde le bras levé jusque-là (28, 29) */
function roseRend(r){const K=P1.roses.rose.back,L=r.ser.th.filter(x=>!x.res&&x.ti>r.ti),gr=L.filter(x=>x.seed&&x.t0>r.ti),su=L.filter(x=>!x.seed&&x.sp===r.sp),au=L.filter(x=>!x.seed&&x.sp!==r.sp),libre=au.every(x=>x.t0>=r.ti-1e-6);
  const mets=(x,ti)=>{x.ti0=x.ti;x.t0+=ti-x.ti;x.ti=ti;x.pause=r.ti+ti-x.ti0};
  for(const x of gr)x.res='att';for(const x of su)x.res='att';
  const b={k:'back',g:'tap',ti:libre?r.ti+K:placeImpact(r.ti+K),t0:r.ti,ser:r.ser,sp:r.sp,res:null,src:r.src};r.ser.th.push(b);S.th.push(b);
  if(libre)for(const x of au){mets(x,x.ti+K);if(x.st!=null)x.st+=K}
  for(const x of su){const ti=x.ti+K;mets(x,libre?ti:placeImpact(ti));x.res=null}
  for(const x of gr){const p=placeImpact(x.ti);x.t0+=p-x.ti;x.ti=p;x.res=null}}
function resolveTap(th){const D=dgv(),p=S.pl,inwin=p.at>=th.ti-D.win&&p.at<=th.ti+1e-6&&!p.used;
  if(th.g==='rose'){
    if(inwin){p.used=true;p.s='ready';p.t=0;th.res='err';th.okT=gt;roseRend(th)}   /* rose bloquée par erreur : elle éclate sur la garde et lance elle-même l'épine qu'elle cachait (jamais de dégât par la rose) */
    else{th.res='ok';th.okT=gt}return}
  if(inwin)okTh(th,th.ti-p.at<=D.perfect);else missTh(th)}
/* le vortex cède : relâché trop tôt, ou à bout de fatigue */
function romptC3(v){v.tot=gt;v.res='miss';v.mT=gt;for(const p of S.th)if(!p.res&&p.g==='pass'&&p.ser===v.ser&&p.sp===v.sp){p.res='skip';p.okT=gt}hurt(v)}
/* relâcher : appelé à chaque relâchement de l'appui, d = durée de la tenue */
function releaseEvent(d){const D=dgv();let best=null;
  {const L=S.th.find(th=>th.learn&&!th.res);if(L){if(L.vx!=null&&(L.plein||gt>=L.ti-D.act))okTh(L,false);return}}   /* leçon : lâchée trop tôt, la boule se défait et le sort attend encore */
  /* tenir à vortex (phases II et III, planche c3-tenir-vortex) : lâcher pendant le vortex, avant la fenêtre de parade = trop tôt : le dôme se brise, la boule retombe sur le Veilleur (1 PV) */
  for(const th of S.th){if(th.res||th.g!=='rel')continue;if(gt>=th.ti-D.act&&gt<=th.ti+D.win-D.act){if(!best||th.ti<best.ti)best=th}}
  /* sauf si ce relâcher vise une autre tenue dans sa fenêtre (un Porteur au contact pendant qu'un vortex tourne) : celle-là est jugée, le vortex attend la tenue suivante */
  if(!best){const v=S.th.filter(th=>!th.res&&th.g==='rel'&&th.vx!=null).sort((a,b)=>a.ti-b.ti)[0];
    if(v&&gt<v.ti-D.act){romptC3(v);return}}
  if(!best)return;
  if(best.vtx&&best.vx==null)return;   /* garde prise trop tard (TENIR) : rien à renvoyer, le sort passe */
  const j=LB.hero.judgeRelease(d,S.dk);   /* règle commune (LB.hero) */
  if(j==='late')return;   /* charge éteinte : relâcher ne repousse plus, il passe le dôme */
  if(j==='ok')okTh(best,gt<=best.ti+1e-6&&best.ti-gt<=D.perfect);   /* parfait = relâché dans les 0,13 s AVANT le contact, comme l'appui des autres gestes (avant : |écart| ≤ 0,13, donc aussi après le contact, fenêtre doublée) */
  else{best.res='bad';best.okT=gt;best.ser.fail=true;best.ser.perfect=false;LB.parfait.fin()}}   /* tap sur un villageois : il tombe mal, série cassée, 0 PV */
/* ---------- tours du boss ---------- */
function arrive(g){if(g>2||S.ga!==g)return;S.ga=g+1;if(S.foretT==null)S.foretT=gt;const A=P1.arrive;P1.groups[g].forEach((i,j)=>{S.arr[i]=gt+A.delay+j*A.step})}
const thrKeys=()=>LB.rageHp(S.d.bd,S.ph===3?3:1);
function turn(){
  const n=LB.rageState.check(S,thrKeys(),true);
  if(n){arrive(n);S.ragesN=n;S.rageT=gt;S.roar={t0:gt,t1:gt+LB.rageState.dur(n),n};S.nextAt=S.roar.t1;S.shake=10;return}
  if(S.rageNext&&!S.finalDone){const r=S.rageNext;S.rageNext=0;plan([r===1?'sentier':'bougies'],gt,{rage:r});if(r===2)LIEU.rage2();return}
  if(!S.finalDone&&LB.rageState.isFinal(S,true)){S.finalDone=true;arrive(S.ga);S.roar={t0:gt,t1:gt+LB.BOSS_RULES.rageDur2,n:9};S.shake=10;plan(['foret'],S.roar.t1,{fin:true,rage:9});return}
  if(learning()){plan(['flammes'],gt,{learn:true});return}   /* la première série : les flammes, qui attendent qu'on tienne puis qu'on relâche */
  comboSeries()}
const CN={flammes:'flam',ecorce:'bell',roses:'shards',liane:'ray',sentier:'r1',bougies:'r2'};
/* récupération commune (LB.RECUP) : la série suivante part sur la pulsation la plus proche de t (plan laisse 0,25 s puis arrondit au-dessus : on les retire) */
const poidsC3=ser=>{if(ser.rage||ser.fin)return null;const L=ser.th.filter(x=>S.ph>1||x.sp!=='semis');return POIDS[(L.length?L:ser.th).reduce((a,b)=>b.ti>a.ti?b:a).sp]};   /* en phase I, « semis » est la graine du Difficile, pas un sort */
const reprise=(t,ser)=>Math.max(gt,t-.25-PULSE/2)+restOf(ser);
function endSeries(){const ser=S.ser;S.ser=null;S.last=ser;
  if(ser.fail){if(S.ph===3)cut3(ser);S.nextAt=reprise(Math.max(...ser.th.map(x=>x.ti))+LB.recup('rate',poidsC3(ser)),ser);return}
  if(S.ph===3&&ser.th.some(x=>x.vtx===1&&x.res==='ok'))LB.feats.award('3-spiral');   /* un tenir à vortex traversé, la série entière sans coup */
  if(S.ph===3){counter3(ser);return}
  if(S.ph===2){const last=ser.th.reduce((a,b)=>b.ti>a.ti?b:a,ser.th[0]),kind=ser.fin?'ult':ser.rage?'rage':CN2[last.sp]||'onde',big=kind==='rage'||kind==='ult',R=P2.riposte,t0=gt+(big?(last.k==='brume'?FL.H+.25:P2.lag.rage):last.k==='brume'?0:(last.sp==='boule'&&ser.th.some(x=>x.res==='miss')?P2.lag.bouleRate:P2.lag[last.sp])||.25);
    const ct=big?null:D2.ctrTime(kind);   /* sort simple : son contre touche à ct.hit, avec le coup porté commun (arrêt sur image) */
    S.cnt={t0,cn:kind,ser,dmg:LB.hitDmg(R.dmg,LB.perfSeries(ser.ns,ser.np)),hit:false,hitAt:ct?ct.hit:big?R.hitBig:last.k==='brume'?FL.H:R.hit,dur:ct?ct.dur:big?R.durBig:R.dur,stop:ct?LB.impact.T.stop:0};LB.feats.unlock('k-riposte');
    S.cfx={t0,kind,ser,len:ct?ct.len:P2.fx.len[kind]||2.2};if(ser.fin)LIEU.avance();
    if(kind==='liens')S.cfx.src=ser.th.filter(x=>x.k==='vill'&&x.res==='ok').sort((a,b)=>b.ti-a.ti)[0]||null;   /* la bougie dont la flamme part (28-p1-render.js) */
    if(kind==='rage'&&ser.rage)S.brk['r'+ser.rage]=t0;   /* la branche maîtresse : le contre de la rage 1 la fend, celui de la rage 2 la fait tomber (38-p2-render.js) */
    return}
  const last=ser.th.filter(x=>x.sp!=='semis').reduce((a,b)=>b.ti>a.ti?b:a,ser.th[0]),kind=ser.fin?'fin':CN[last.sp]||'bell';
  const R=P1.riposte,g0=gt+(last.k==='flam'&&(ser.rage||ser.fin)?FL.H+.25:0);S.cnt={t0:g0,cn:kind,ser,dmg:LB.hitDmg(R.dmg,LB.perfSeries(ser.ns,ser.np)),hit:false,hitAt:kind==='flam'?FL.H:ser.fin?R.hitFin:ser.rage?R.hitRage:R.hit,dur:kind==='flam'?FL.H+.63:ser.rage&&!ser.fin?R.durRage:R.dur};LB.feats.unlock('k-riposte');   /* rages : le coup touche à hitRage ; dernier assaut : la cinématique de fin part tout de suite */
  /* blessures (25-egares-corps.js) : instants où le contre des rages 1 et 2 les casse ; ce qui manque casse au dernier assaut */
  if(ser.fin)S.ble=[0,1].map(i=>S.ble&&S.ble[i]!=null?S.ble[i]:g0+P1.end.boom);else if(ser.rage){S.ble=S.ble||[];S.ble[ser.rage-1]=g0+R.hitRage}
  S.cfx={t0:g0,kind,ser,len:P1.fx.len[kind]||2.2};if(kind==='r2')S.abat=g0}   /* l'arbre du chemin tombe (12-lieu.js) */
/* Parfait et critique lisibles (commun : LB.parfait, shared/js/29-parfait.js) : sons, arrêt sur image et secousse du Chapitre III ; le point visé est celui de la gerbe du boss (DY3_T.gerbe). */
const PF_C={ting:['clochette',1.2],cloche:['cloche',1],shake:14};
LB.impact.T.mat=['#3a2b19','#1e2116','#ffd27a'];   /* bois sombre et ambre */
LB.matiere.sol.n='mousse';
LB.parfait.init({son:(n,v,r)=>{const s=PF_C[n];LB.audio.play(s[0],{vol:v*SFX_MASTER,rate:s[1]*r})},stop:d=>LB.impact.stop(d),choc:k=>{S.shake=Math.max(S.shake,PF_C.shake*k)},
  cible:()=>DY3_T.gerbe[S.ph===3?(S.part===2?4:3):S.ph||1],fixe:()=>!!(LB.motion&&LB.motion.reduced())});
function damage(n){n=LB.bossDmg(S.bossHp,thrKeys(),n);LB.parfait.contre(n>=2);   /* 2 PV = critique */S.bossHp=Math.max(0,S.bossHp-n);   /* jamais sous le PV d'une rage */
  if(!(S.ph===1&&S.cnt&&S.cnt.cn==='fin'))S.flashHit=1;   /* dernier assaut de la phase I : l'éclat vient avec l'explosion du bouclier (drawOver) */
  S.shake=Math.max(S.shake,13);
  hud();
  /* la chute : cinématique de fin (28-p1-render.js, SP.p1.end) ; l'onde du bouclier couche chaque égaré à son passage, et ce qui tombe reste au sol */
  if(S.ph===3){wound3();if(S.bossHp<=0)bossDown3();return}   /* phase III : blessures durables, transition souche → cerf, chute du cerf */
  if(S.bossHp<=0&&S.ph===2){S.mode='ko';LB.feats.won(3,S.ph||1,{hp:S.hp,final:(S.ph||1)===3});S.koT=S.cnt?S.cnt.t0:gt;scene3('out',fin3);S.ser=null;S.held=false;$('ward').classList.remove('down');return}   /* phase II : la chute est la fin de l'ultime (grand contre, la masse se déchire), comptée depuis son départ */
  if(S.bossHp<=0){const E=P1.end;S.mode='ko';LB.feats.won(3,S.ph||1,{hp:S.hp,final:(S.ph||1)===3});S.koT=gt;scene3('out',fin3);S.ser=null;S.held=false;$('ward').classList.remove('down');
    for(let i=0;i<9;i++)if(S.fall[i]<-8&&gt>=S.arr[i])S.fall[i]=gt+E.boom+TRZ.fallD(SL[i].x-hx,E)}}
/* la leçon : les flammes tournent et attendent qu'on tienne ; la boule pleine tremble et attend qu'on relâche ; lâchée trop tôt, elle se défait et les flammes reprennent leur ronde. L'heure du sort glisse, sa ronde continue (spin), ses gestes aussi (gel) */
function leconC3(th,dt){const L=P1.learn,u=gt-th.ti+th.dt,glisse=d=>{th.ti+=d;th.hs+=d;if(th.vx!=null)th.vx+=d;th.gel+=d};
  if(th.vx==null){if(!S.held&&u>th.from-.1)th.hs=Math.max(th.hs,gt-.02);if(u>=th.from+L.arrive){th.att=gt;glisse(dt);th.spin+=L.spin*dt}return}
  if(!S.held){glisse(dt*(1+L.recul));th.spin+=L.spin*dt;th.plein=0;if(gt<=th.vx)th.vx=null;return}
  if(u>=th.dt-dgv().act*L.plein){th.plein=1;glisse(dt);th.spin+=2*dt}else{glisse(dt*L.lent);th.spin+=dt}}
function update(dt){
  if(S.mode==='intro'){if(gt-S.cineT0>PHs().intro.dur)endIntro();return}   /* Épreuve : entree3 l'a déjà passée */
  if(S.mode==='trans'){S.shake=Math.max(0,S.shake-dt*40);if(gt-S.transT>(S.d.trial?LB.scene.chute():SP.p3a.ko.end))startPart2();return}   /* la souche se fend, le cerf en sort (planche) */
  if(S.mode!=='play'&&S.mode!=='ko'&&S.mode!=='dead')return;
  S.shake=Math.max(0,S.shake-dt*40);S.flashHit=Math.max(0,S.flashHit-dt*2.2);
  S.rgE=Math.max(0,Math.min(1,S.rgE+((S.roar||(S.ser&&S.ser.rage)||S.cnt&&(S.cnt.cn==='fin'||S.cnt.cn==='ult'))?dt/.7:-dt/1.2)));
  if(S.mode==='ko'){if(gt-S.koT>(S.d.trial?LB.scene.chute():PHs().ko.end)&&!S.cleared)fin3();return}
  if(S.mode==='dead'){if(gt-S.deadT>LB.CHUTE_T.ecran&&!S.deadShown){S.deadShown=true;deathCard()}return}
  S.runT+=dt;   /* temps de la run (tableau de l'Épreuve) : seulement le combat, pas les cartes ni les cinématiques */
  LB.hero.step(S.pl,dt,{gesture:'block'});if(S.choc&&gt>=S.choc.t){const h=S.choc.th;S.choc=null;hurt(h);if(S.mode!=='play')return}
  if(S.held)S.amb=gt-ft0()>TENIR.ambre*FAT()&&!S.th.some(th=>th.learn&&!th.res);   /* la fatigue prévient : le dôme passe à l'ambre */
  if(S.held&&gt-ft0()>FAT()&&!S.th.some(th=>th.learn&&!th.res)){S.tired=true;S.held=false;briseC3(S.ser);$('ward').classList.remove('down');
    {const v=S.th.find(h=>!h.res&&h.g==='rel'&&h.vx!=null);if(v)romptC3(v)}}   /* tenue maximale continue : la garde cède, il faut relâcher ; un vortex cède avec elle */
  if(S.roar&&gt>=S.roar.t1)S.roar=null;
  /* vortex du tenir (phase III, et boule du chef) : il naît sur le premier tenir en attente, dès que la tenue est chargée (LB.HERO_T.release.min) et que le sort appelle la tenue (th.hs) ; jamais sans maintien */
  if(S.held&&!S.tired&&gt-S.pressT>=REL.min){const v=S.th.filter(th=>!th.res&&th.g==='rel'&&th.vtx).sort((a,b)=>a.ti-b.ti)[0];if(v&&v.vx==null&&gt>=v.hs&&S.pressT<=v.hs+(v.pa?TENIR.passe:TENIR.grace))v.vx=Math.max(S.pressT+REL.min,v.hs)}
  /* villageois (phases I et II) : le vortex du relâcher (th.vy, dessin seul : 28-p1-render.js, miniVortex) naît quand la tenue est chargée près du contact ; il se défait si on lâche (th.vyEnd) */
  if(S.ph<3){const pend=S.th.filter(th=>!th.res&&th.g==='rel'&&th.k==='vill').sort((a,b)=>a.ti-b.ti)[0];
    if(pend){if(S.held&&!S.tired&&gt-S.pressT>=REL.min&&gt>=pend.ti-1.6){if(pend.vy==null||pend.vyEnd!=null){pend.vy=gt;pend.vyEnd=null}}else if(pend.vy!=null&&pend.vyEnd==null)pend.vyEnd=gt}}
  /* porteur (phase III) : même naissance visuelle du vortex (th.vy, dessin seul, aucune règle de jeu) ; jamais pendant un vortex de tenir, jamais sans maintien */
  if(S.ph===3&&S.held&&!S.tired&&gt-S.pressT>=REL.min&&!S.th.some(th=>!th.res&&th.g==='rel'&&th.vx!=null)){const v=S.th.filter(th=>!th.res&&th.g==='rel'&&th.vtx===0).sort((a,b)=>a.ti-b.ti)[0];if(v&&v.vy==null&&gt>=v.hs&&gt<=v.ti)v.vy=Math.max(S.pressT+REL.min,v.hs)}
  for(const th of S.th){if(th.res)continue;
    if(th.learn){leconC3(th,dt);continue}
    if(th.k==='lianeR'&&th.par&&th.par.res&&th.par.res!=='ok'){th.res='skip';th.okT=gt;continue}   /* liane manquée : elle n'est pas au sol, pas de retour */
    if(th.g==='pass'){passStep(th);continue}
    if(th.g==='rel'){if(gt>th.ti+dgv().win-dgv().act||th.vtx&&th.vx==null&&gt>th.hs+margeC3(th)&&!(S.held&&S.pressT<=th.hs+margeC3(th)))missTh(th)}   /* sans dôme, il touche dès la marge passée ; lever le dôme ensuite ne fait que le briser (tardC3) */
    else if(gt>=th.ti)resolveTap(th)}
  for(const th of S.th)if(th.learn&&th.res==='ok'&&!th.seen){th.seen=1;LB.lecon.reussie()}
  if(S.mode!=='play')return;
  if(S.ser&&S.ser.th.every(x=>x.res))endSeries();
  if(S.cnt){if(!S.cnt.hit&&gt>=S.cnt.t0+S.cnt.hitAt){S.cnt.hit=true;damage(S.cnt.dmg);if(S.cnt.stop)LB.impact.stop(S.cnt.stop)}
    if(S.mode==='play'&&gt>=S.cnt.t0+S.cnt.dur){S.nextAt=reprise(S.cnt.t0+S.cnt.hitAt+LB.recup('ok',poidsC3(S.cnt.ser)),S.cnt.ser);S.cnt=null}}
  if(S.mode==='play'&&!S.ser&&!S.cnt&&!S.roar&&gt>=S.nextAt){if(S.ph===3)turn3();else if(S.ph===2)turn2();else turn()}
  if(S.ph===3)pose3();
  /* ménage : un effet résolu reste à l'écran (P1.fx.keep), et jusqu'à la fin du contre de sa série (épines plantées, liane tombée, dormeurs, ronces) ; puis il s'efface (gone) */
  const live=th=>th.ser&&(th.ser===S.ser||(S.cfx&&th.ser===S.cfx.ser&&gt<S.cfx.t0+S.cfx.len));
  for(const th of S.th)if(th.res&&th.gone==null&&!live(th))th.gone=Math.max(gt,(th.okT||th.mT||th.ti)+PHs().fx.keep-.6);
  S.th=S.th.filter(th=>!th.res||th.gone==null||gt<th.gone+.6);
  if(S.sps&&S.mode==='play')S.sps=S.sps.filter(sp=>gt<(sp.cut!=null?sp.cut:sp.st+(D3.SC[sp.nm]?D3.SC[sp.nm].d:0)))}
