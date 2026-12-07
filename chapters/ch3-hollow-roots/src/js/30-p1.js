/* ---------- Phase I · Les Égarés : sorts, séries, rages, gestes (fiche docs/decisions/2026-11-25-ch3-sorts-rages-difficile.md) ----------
   Gestes : tap (arrêt avant l'impact), relâcher (tenir ≥ holdMin puis relâcher au contact), ne rien faire (rose). Les fenêtres viennent de DG
   (identiques au héros commun : LB.hero.dur), les temps de SP.p1, tous multiples de PULSE. La difficulté ne change jamais un rythme interne. */
const P1=SP.p1,GRID=PULSE;
const ceilG=x=>Math.ceil(x/GRID-1e-6)*GRID;
const dgv=()=>DG[S.dk];
const standing=()=>{const a=[];for(let i=0;i<P1c.n;i++)if(S.fall[i]<-8&&gt>=S.arr[i]+.2)a.push(i);return a};
const P1c={n:P1.band};
/* ---------- les sorts, temps relatifs au départ du sort (dt = impact) ; lead = avance de l'apparition ---------- */
function roseSeq(dk,forced){const T=P1.roses.seq;
  if(dk==='easy')return forced?['t','r']:T.easy;
  if(dk==='normal')return forced||(S.rc++)%2?T.normal:['t','t','t'];
  return forced||(S.rc++)%2?T.hard:['t','t','r','t']}
const SPELLS={
  ecorce(dk){const c=P1.ecorce,o=[];for(let j=0;j<c.n[dk];j++)o.push({k:'ecorce',g:'tap',dt:c.at+j*c.again,lead:1});return{th:o,kind:'att',cn:'clo'}},
  roses(dk,forced){const c=P1.roses;return{th:roseSeq(dk,forced).map((q,i)=>({k:q==='t'?'thorn':'rose',g:q==='t'?'tap':'rose',dt:c.at+i*c.step,lead:c.at,i})),kind:'att',cn:'ecl'}},
  liane(dk){const c=P1.liane,o=[];for(let j=0;j<c.n[dk];j++)o.push({k:j?'lianeB':'liane',g:'tap',dt:c.at+j*c.again,lead:c.at});return{th:o,kind:'att',cn:'ray'}},
  cortege(dk){const c=P1.cortege,o=[],n=c.n[dk]-(S.cortN++<1?1:0);for(let i=0;i<n;i++){const h=c.hid[dk].includes(i);o.push({k:h?'hid':'vill',g:h?'tap':'rel',dt:P1.gap*(i+1),lead:P1.walk,i})}return{th:o,kind:'vill',cn:'onde'}},
  promeneur(dk){const c=P1.promeneur,o=[];for(let i=0;i<c.n[dk];i++){const h=c.hid[dk].includes(i);o.push({k:h?'hid':'vill',g:h?'tap':'rel',dt:P1.gap*(i+1),lead:P1.walk,i})}return{th:o,kind:'vill',cn:'onde'}},
  sentier(dk){const c=P1.rage1,o=[],n=c.n[dk];for(let i=0;i<n;i++)o.push({k:i===c.rose?'brose':'bram',g:i===c.rose?'rose':'tap',dt:c.at+i*c.step,lead:1,i,n});return{th:o,kind:'att',cn:'ray'}},
  procession(dk){const c=P1.rage2,o=[];for(let i=0;i<c.n;i++){const h=i===c.hid;o.push({k:h?'hid':'vill',g:h?'tap':'rel',dt:c.at*(i+1),lead:P1.walk,i})}return{th:o,kind:'vill',cn:'onde'}}
};
/* ---------- planification d'une série : sorts mis bout à bout sur la grille, plancher et garde-fou respectés (jamais d'impact supprimé) ---------- */
function plan(names,now,o){o=o||{};const dk=S.dk,fl=dgv().floor,gd=dk==='hard'?P1.guard.hard:P1.guard.normal,items=[];let prev=null,minSp=1e9;
  for(const nm of names){const sp=SPELLS[nm](dk,o.fin&&nm==='roses');sp.nm=nm;
    const first=Math.min(...sp.th.map(x=>x.dt)),last=Math.max(...sp.th.map(x=>x.dt));let start=0;
    if(prev){const vv=prev.kind==='vill'&&sp.kind==='vill',mixed=(prev.kind==='vill')!==(sp.kind==='vill');
      start=Math.max(prev.start,ceilG(prev.last+(vv?P1.gap:Math.max(fl,mixed?gd:0))-first))}
    sp.start=start;sp.first=start+first;sp.last=start+last;items.push(sp);prev=sp;
    for(const x of sp.th)minSp=Math.min(minSp,start+x.dt-x.lead)}
  const base=S.g0+Math.ceil((now+.25-minSp-S.g0)/GRID-1e-6)*GRID;
  const ser={id:++S.sid,th:[],fail:false,perfect:true,cn:prev.cn,rage:o.rage||0,fin:!!o.fin};
  for(const sp of items)for(const x of sp.th){const th=Object.assign({},x,{ti:base+sp.start+x.dt,ser,sp:sp.nm,res:null,src:0});th.t0=th.ti-x.lead;
    if(th.k==='vill'&&!S.learnDone&&S.dk!=='hard'&&!S.learnTh){th.learn=true;S.learnTh=th}
    ser.th.push(th);S.th.push(th)}
  /* lanceurs : un égaré debout par projectile, à tour de rôle (le meneur lance l'écorce) */
  const A=standing();let ci=0;for(const th of ser.th){th.src=th.k==='ecorce'||!A.length?(A[0]==null?0:A[0]):A[(ci++)%A.length]}
  S.ser=ser;return ser}
const stageOf=()=>S.rageN>=2?2:S.rageN>=1?1:0;
function normalSeries(){const deck=P1.series[S.dk],st=Math.min(stageOf(),deck.length-1),d=deck[st],i=(S.di[st]=(S.di[st]||0))%d.length;S.di[st]++;return plan(d[i],gt)}
/* ---------- impacts ---------- */
function placeImpact(t){const fl=dgv().floor;for(let g=0;g<400;g++){const c=S.th.find(o=>!o.res&&Math.abs(o.ti-t)<fl-1e-6);if(!c)break;t+=GRID}return t}
function hurt(th){S.hp=Math.max(0,S.hp-1);S.hurtT=gt;S.shake=Math.max(S.shake,12);th.ser.fail=true;
  let nx=99;for(const o of S.th)if(o!==th&&!o.res&&o.g!=='rose'){const at=o.ti;if(at>gt)nx=Math.min(nx,at-gt)}
  LB.hero.hurt(S.pl,nx,{g:'block'});hud();if(S.hp<=0)die()}
function okTh(th,perfect){th.res='ok';th.okT=gt;th.ser.perfect=th.ser.perfect&&!!perfect;S.pl.used=true;S.pl.s='ready';S.pl.t=0;
  if(perfect)S.perfects++;
  /* Semis (Difficile) : épine ou liane bloquée = une graine ; blocage parfait = elle brûle ; 2 graines au plus */
  if(S.dk==='hard'&&(th.k==='thorn'||th.k==='liane'||th.k==='lianeB')){
    if(perfect)S.burn={t:gt,x:hx+70};
    else if(S.th.filter(o=>o.seed&&!o.res).length<P1.semis.max){const ti=placeImpact(S.g0+Math.ceil((gt+P1.semis.delay-S.g0)/GRID-1e-6)*GRID),k=S.th.filter(o=>o.seed&&!o.res).length;
      const g={k:'bram',g:'tap',ti,t0:ti-1,ser:th.ser,sp:'semis',res:null,seed:true,px:hx+70+k*40,src:0};th.ser.th.push(g);S.th.push(g)}}}
function missTh(th){th.res='miss';th.mT=gt;hurt(th)}
function resolveTap(th){const D=dgv(),p=S.pl,inwin=p.at>=th.ti-D.win&&p.at<=th.ti+1e-6&&!p.used;
  if(th.g==='rose'){
    if(inwin){p.used=true;p.s='ready';p.t=0;th.res='err';th.okT=gt;   /* rose bloquée par erreur : elle éclate derrière lui et lance une épine de retour (jamais de dégât par elle-même) */
      const ti=placeImpact(th.ti+P1.roses.rose.burst+P1.roses.rose.back),b={k:'back',g:'tap',ti,t0:th.ti+P1.roses.rose.burst,ser:th.ser,sp:th.sp,res:null,src:0};th.ser.th.push(b);S.th.push(b)}
    else{th.res='ok';th.okT=gt}return}
  if(inwin)okTh(th,th.ti-p.at<=D.perfect);else missTh(th)}
/* relâcher : appelé à chaque relâchement de l'appui, d = durée de la tenue */
function releaseEvent(d){const D=dgv();let best=null;
  for(const th of S.th){if(th.res||th.g!=='rel')continue;if(gt>=th.ti-D.act&&gt<=th.ti+D.win-D.act){if(!best||th.ti<best.ti)best=th}}
  if(!best)return;
  if(d>=P1.holdMin)okTh(best,Math.abs(gt-best.ti)<=D.perfect);
  else{best.res='bad';best.okT=gt;best.ser.fail=true;best.ser.perfect=false}}   /* tap sur un villageois : il tombe mal, série cassée, 0 PV */
/* ---------- tours du boss ---------- */
function arrive(g){if(g>2||S.ga!==g)return;S.ga=g+1;const A=P1.arrive;P1.groups[g].forEach((i,j)=>{S.arr[i]=gt+A.delay+j*A.step})}
const thrKeys=()=>LB.rageHp(S.d.bd,1);
function turn(){
  const n=LB.rageState.check(S,thrKeys(),true);
  if(n){arrive(n);S.roar={t0:gt,t1:gt+LB.rageState.dur(n),n};S.nextAt=S.roar.t1;S.shake=10;return}
  if(S.rageNext&&!S.finalDone){const r=S.rageNext;S.rageNext=0;plan([r===1?'sentier':'procession'],gt,{rage:r});return}
  if(!S.finalDone&&LB.rageState.isFinal(S,true)){S.finalDone=true;arrive(S.ga);S.roar={t0:gt,t1:gt+LB.BOSS_RULES.rageDur2,n:9};S.shake=10;plan(P1.final[S.dk],S.roar.t1,{fin:true,rage:9});return}
  normalSeries()}
function endSeries(){const ser=S.ser;S.ser=null;S.last=ser;
  if(ser.fail){S.nextAt=gt+dgv().pause[1];return}
  S.cnt={t0:gt,cn:ser.cn,dmg:ser.fin?1:ser.perfect?P1.riposte.dmgPerfect:P1.riposte.dmg,hit:false}}
function damage(n){S.bossHp=Math.max(0,S.bossHp-n);S.flashHit=1;S.shake=Math.max(S.shake,13);
  const a=standing();if(a.length&&S.bossHp>0){S.hitI=a[S.hc=((S.hc||0)+1)%a.length];S.hitT=gt}   /* un PV perdu : la bande encaisse (elle ne se couche qu'à la chute) */
  hud();
  if(S.bossHp<=0){S.mode='ko';S.koT=gt;S.th=[];S.ser=null;S.cnt=null;let d=.35;for(const i of FALL)if(S.fall[i]<-8&&gt>=S.arr[i]){S.fall[i]=gt+d;d+=P1.ko.step}}}
function update(dt){
  if(S.mode!=='play'&&S.mode!=='ko'&&S.mode!=='dead')return;
  S.shake=Math.max(0,S.shake-dt*40);S.flashHit=Math.max(0,S.flashHit-dt*2.2);
  S.rgE=Math.max(0,Math.min(1,S.rgE+((S.roar||(S.ser&&S.ser.rage)||S.cnt&&S.cnt.cn==='tir')?dt/.7:-dt/1.2)));
  if(S.mode==='ko'){if(gt-S.koT>P1.ko.end&&!S.cleared){S.cleared=true;clearedCard()}return}
  if(S.mode==='dead'){if(gt-S.deadT>1.1&&!S.deadShown){S.deadShown=true;deathCard()}return}
  LB.hero.step(S.pl,dt,{gesture:'block'});
  if(S.held&&gt-S.pressT>dgv().hold){S.tired=true;S.held=false;$('ward').classList.remove('down')}   /* tenue maximale continue : la garde cède, il faut relâcher */
  if(S.roar&&gt>=S.roar.t1)S.roar=null;
  for(const th of S.th){if(th.res)continue;
    if(th.learn&&!S.learnDone&&!(S.held&&gt-S.pressT>=P1.holdMin))th.ti=gt+(1-.82)*P1.walk;   /* le premier villageois attend le joueur (Facile, Normal) */
    if(th.g==='rel'){if(gt>th.ti+dgv().win-dgv().act)missTh(th)}
    else if(gt>=th.ti)resolveTap(th)}
  for(const th of S.th)if(th.learn&&th.res==='ok')S.learnDone=true;
  if(S.mode!=='play')return;
  if(S.ser&&S.ser.th.every(x=>x.res))endSeries();
  if(S.cnt){if(!S.cnt.hit&&gt>=S.cnt.t0+P1.riposte.hit){S.cnt.hit=true;damage(S.cnt.dmg)}
    if(S.mode==='play'&&gt>=S.cnt.t0+P1.riposte.dur){S.cnt=null;S.nextAt=gt+dgv().pause[0]}}
  if(S.mode==='play'&&!S.ser&&!S.cnt&&!S.roar&&gt>=S.nextAt)turn();
  /* ménage : un impact résolu reste 2 s à l'écran pour son effet */
  S.th=S.th.filter(th=>!th.res||gt-(th.okT||th.mT||th.ti)<2.2)}
