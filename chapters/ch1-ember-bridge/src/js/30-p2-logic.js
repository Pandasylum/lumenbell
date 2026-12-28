/* ================= PHASE II : la Fonderie ================= */
let Q=null;
const QH=[250,300],QB=[705,285];
/* Phase II : drop = hauteur du bloc au-dessus du rebord (px : rebord QFLOOR, chute de la défaite) ; fall = étourdissement d'un débris (s) ; wide = marge d'esquive en plus en Difficile contre chute et rocher (s). Durées de l'action, de la récupération et de la grâce : LB.HERO_T.dodge.
   side = pas de côté de l'esquive (dessin seulement, pose dodgeSide comme au Chapitre II) : dur = durée de la pose (s), dx = recul (px, vers la gauche ; limité par le bloc : la robe reste sur sa face du haut), rot = inclinaison (rad, autour des pieds), ghost = durée de l'image rémanente (s), gx = son écart (px, vers sa place de départ), ga = son opacité. */
const DG={drop:110,fall:.14,wide:.13,side:{dur:.38,dx:-18,rot:-.18,ghost:.3,gx:19,ga:.25},
  /* riposte qui termine la 1re / 2e rage : le creuset du palan se joue en temps réel, à voir et à comprendre, poussé par l'esprit du Veilleur (39-contre-fonte.js ; hit : la cuve tombe sur le Colosse, FONTE_T.tombe ; end : fin de la riposte) */
  rip:{1:{hit:1.75,end:5.55},2:{hit:1.75,end:5.65}}};
/* Phase II au fond de la Fonderie (1er novembre) : le Veilleur se tient sur un bloc du pont tombé sur le rebord, DG.drop au-dessus ; son esquive est un pas de côté sur le bloc (DG.side, 1er novembre), il n'en descend qu'à la défaite. QFLOOR = rebord, QLAKE = surface de la lave, QEDGE = bord du rebord côté lave (px). */
const QFLOOR=QH[1]+44+DG.drop,QLAKE=QFLOOR+16,QEDGE=350;
const QA={
  claws:{hits:[{k:'clawA',at:.9},{k:'clawB',at:1.65}],cn:'stab',get name(){return _('Claw strikes','Coups de griffe')}},
  wings:{hits:[{k:'wave',at:1.0},{k:'wave',at:1.7},{k:'wave',at:2.4}],cn:'head',get name(){return _(`Wing strike`,`Coup d'ailes`)}},
  rocks:{hits:[{k:'rock',at:.95},{k:'rock',at:1.55}],cn:'beam',get name(){return _('Debris throw','Lancer de débris')}}
};
/* Fonderie : écart avant un coup de queue de rage (s), le même pour le second coup du Difficile. sol : durée, à la fin du dernier sort, du retour vers la première image de sa défaite (DEPART). */
const Q_T={sol:.8,tail:.85,roar:[1.1,1.8,2.5],   /* roar : les trois rochers du cri (Difficile), toujours aux mêmes instants */
  fin:.5,gap:.55,fail:.7,hurt:.55};   /* fin : du dernier coup à la fin du sort ; gap : entre deux sorts d'une rage ; fail, hurt : pause après un raté, un contre */
/* rages fixes (docs/decisions/2026-12-27-c1-ultimes-rages-fixes.md) : les sorts de chaque rage, par difficulté [Facile, Normal, Difficile] ; en Difficile le cri les ouvre. Le coup de queue ne vient qu'à la fin, après le dernier sort. */
const RAGE2=[[['claws']],[['claws','rocks']],[['claws'],['rocks']]];
/* contres : instant du coup porté et fin (s, depuis le début du contre) ; lus aussi par les gestes (27-gestes.js) */
const Q_CN={stab:{hit:.35,end:1.15},head:{hit:.55,end:1.45},beam:{hit:.85,end:1.65}};
function qNew(){LB.feats.phase(1,2,featRun());
  return{mode:'intro',t:0,time:0,lt:0,bl:{},php:startHP(),bhp:DIFF.bd.hp,dodges:0,taken:0,scroll:0,speed:900,
    pl:LB.hero.create(),boss:{s:'idle',t:0,wait:.6,dur:1},atk:null,cn:null,chain:null,chainMiss:false,
    enraged:false,rn:0,rend:0,rage2:false,last:'',n:0,sparks:[],floats:[],rings:[],exps:[],fbs:[],
    streaks:Array.from({length:40},()=>({x:rand(0,W),y:rand(0,H),v:rand(500,1000),l:rand(16,56)})),
    debris:Array.from({length:7},()=>({x:rand(60,W-60),y:rand(0,H),v:rand(180,420),r:rand(8,24),a:rand(0,6),w:rand(-3,3)})),
    shake:0,flash:0,hurt:0,hitstop:0,recoil:0,endIn:0,wo:0,bx:QB[0],by:QB[1],hx:QH[0],hy:QH[1],sideT:-9,ended:false};
}
function setPhaseUI(n){
  try{$('retryBtn').disabled=false}catch(e){}
  LB.hud.track(n,{trial:RUN.on});   /* frise : phase en cours ; masquée en Épreuve */
  LB.hud.set({head:n===1?_('Phase I of III · On the bridge','Phase I sur III · Sur le pont'):n===2?_('Phase II of III · The Foundry','Phase II sur III · La Fonderie'):_('Phase III of III · The Bell Tower','Phase III sur III · Le Clocher'),
    player:LB.tx(CHAPTER.player),boss:LB.tx(CHAPTER.boss)});
  cv.setAttribute('aria-label',n===1?_('Arena: the Watcher faces the Ember Colossus on a stone bridge','Arène du combat : le Veilleur face au Colosse de braise sur un pont de pierre'):n===2?_('Arena: the Watcher and the winged Ember Colossus face each other at the bottom of the Foundry',"Arène du combat : le Veilleur et le Colosse de braise ailé s'affrontent au fond de la Fonderie"):_('Arena: the Watcher faces the Ember Colossus at the top of the snowy Watchers\' Bell Tower','Arène du combat : le Veilleur face au Colosse de braise au sommet enneigé du Clocher des Veilleurs'));
}
function combat2(){Q.mode='play';Q.boss.wait=T.calme;Q.wo=1;Q.speed=320}
function finEntree2(){LB.scene.fin();combat2();if(!RUN.on)showLore(2)}
function beginP2(noLore){
  if(RUN.on&&G&&G.mode==='won'){RUN.cur=LB.healFor(DIFF.heal,RUN.max,G.php);RUN.st[1]={p:G.blocks,h:G.grabs,f:G.pfs||0}}
  R=null;Q=qNew();setPhaseUI(2);lastP=-1;lastB=-1;
  el.ov.hidden=true;if(noLore||!LB.scene.joue('p2in',finEntree2,RUN.on))combat2();
  say(_('Phase II. The Foundry. The button now dodges.','Phase II. La Fonderie. Le bouton sert maintenant à esquiver.'));
  hud();
}
function qBurst(x,y,n,cols){for(let i=0;i<n;i++){const a=rand(0,6.283),v=rand(80,380),L=rand(.3,.7);addSpark((R||Q).sparks,{x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,g:300,life:L,max:L,col:cols[i%cols.length],sz:rand(2,5)})}}
function qFlameBurst(x,y,big,mega){
  (R||Q).fbs.push({x,y,t:0,big:big||1});
  /* Le cri (son et mot) part avec l'impact, à côté de la tête du Colosse ; la voix dépend de la force du coup et de sa vie restante. mega = cri de la foudre. */
  if(mega){megaCry();return}
  const o=R||Q,hv=(big||1)>=1.3;
  hurtCry(hv,o.bhp);
}
function qRing(x,y){(R||Q).rings.push({x,y,life:.35,max:.35})}

function qPress(){
  if(Q.mode!=='play')return;
  ensureAudio();
  if(LB.hero.press(Q.pl,'dodge')){Q.sideT=Q.time;sDodgeUp()}
}
function qPick(){
  const kinds=['claws','wings','rocks'];
  let k=Q.last===''?'claws':kinds[Math.floor(Math.random()*3)];
  if(k===Q.last&&Q.n>=2){const o=kinds.filter(x=>x!==k);k=o[Math.floor(Math.random()*2)]}
  Q.n=(k===Q.last)?Q.n+1:1;Q.last=k;
  return k;
}
function qIdle(){const b=Q.boss;b.s='idle';b.t=0;b.wait=reprise(Q)}
function qTurn(){
  PF.n=PF.p=0;LB.parfait.fin();
  if(Q.bhp===LB.BOSS_RULES.finalHp)return qUlt();
  /* une rage ratée recommence, la même, jusqu'à sa riposte (Q.rend) */
  const n=LB.rageHp(DIFF.bd,2).filter(x=>Q.bhp<=x).length;
  if(n>Q.rend){Q.rn=n;if(DIFF.q2&&n>=2)Q.rage2=true;Q.chain=RAGE2[ULTN()][Q.rend].slice();Q.chainMiss=false;
    if(DIFF.q2)qRoar(n);else qRage(Q.enraged?LB.BOSS_RULES.rageDur2:LB.BOSS_RULES.rageDur)}
  else qLaunch(qPick());
}
/* l'ultime : 39-ultime-lac.js. La scène porte le cri, les coups et leur image */
function qUlt(){
  const m=departU(LAC.coups());RACCORD.prend();Q.rac=Q.time;Q.enraged=true;MARQUES.rage(Q,Q.bhp,MARQUES_T.fond);
  Q.atk={kind:'lac',t:0,hits:m.hits.map(([k,at])=>({k,at,ok:null,done:false})),end:m.fin,miss:0,m};
  Q.boss.s='atk';Q.boss.t=0;
  say(_('Final assault.','Dernier assaut.'));
}
function qRage(dur){
  const b=Q.boss;
  b.s='rage';b.t=0;b.dur=dur;Q.enraged=true;MARQUES.rage(Q,Q.bhp,MARQUES_T.fond);
  Q.shake=reduce?0:10;Q.flash=.35;
  roar(true);
  /* Facile : la queue ne suit plus chaque attaque, la phrase ne l'annonce pas */
  say(DIFF.easy?_('The Colossus flies into a rage.','Le Colosse s\'enrage.'):_('The Colossus flies into a rage. Each attack will end with a swing of his flaming tail.','Le Colosse s\'enrage. Une queue enflammée terminera chaque attaque.'));
}
function qLaunch(kind){
  const d=QA[kind],b=Q.boss;
  const court=!Q.chain&&DIFF.court&&DIFF.court[kind];
  const hits=d.hits.slice(0,court||d.hits.length).map(h=>({k:h.k,at:h.at,ok:null,done:false}));
  const nt=Q.enraged&&!(Q.chain&&Q.chain.length)&&(Q.chain||!DIFF.easy)?(DIFF.q2&&Q.rage2?2:1):0;   /* dans une rage, la queue ne frappe qu'après le dernier sort ; Facile : jamais après un sort ordinaire (2 coups au plus) */
  let L=hits[hits.length-1].at;
  /* Difficile : une boule de feu peut conclure un sort à distance (FEU), elle compte dans la série ; jamais dans une rage, jamais deux sorts de suite */
  const feu=DIFF.q2&&!Q.chain&&FEU.p2.includes(kind)&&!Q.feu&&Math.random()<FEU.p;Q.feu=feu;
  if(feu){L+=FEU.gap;hits.push({k:'fire',at:L,ok:null,done:false})}
  for(let i=0;i<nt;i++){L+=Q_T.tail;hits.push({k:'tail',at:L,ok:null,done:false})}
  Q.atk={kind,t:0,hits,end:L+Q_T.fin,miss:0,cn:d.cn};
  b.s='atk';b.t=0;
  say(d.name+(nt>1?_(', then a tail sweep.',', balayage de queue à suivre.'):nt?_(', then a tail strike.',', coup de queue à suivre.'):'.'));
}
/* Cri du Colosse (Difficile, phase II) : il ouvre chaque rage par un éboulement de trois rochers, toujours au même rythme. */
function qRoar(n){
  const b=Q.boss;Q.enraged=true;MARQUES.rage(Q,Q.bhp,MARQUES_T.fond);
  Q.shake=reduce?0:10;Q.flash=.35;
  roar(true);
  const hits=Q_T.roar.map(at=>({k:'fall',at,ok:null,done:false}));
  Q.atk={kind:'roar',t:0,hits,end:hits[hits.length-1].at+Q_T.fin,miss:0,cn:null};
  b.s='atk';b.t=0;
  say(n>=2?_('The Colossus roars again. His tail will now sweep twice after each attack. Debris rains down!','Le Colosse rugit à nouveau. Sa queue balaiera deux fois après chaque attaque. Des débris pleuvent !'):_('The Colossus roars: pieces of the bridge rain down!','Le Colosse rugit : les débris du pont pleuvent d\'en haut !'));
}
function qResolve(h){
  const p=Q.pl,a=Q.atk;
  /* Difficile : les rochers (cris et attaque) laissent une marge de plus pour esquiver, car leur rythme est irrégulier */
  const ok=stopsPf(p,{graceAdd:DIFF.hard&&(h.k==='fall'||h.k==='rock')?DG.wide:0});
  h.ok=ok;sSpell(h.k);
  if(ok){
    Q.dodges++;Q.flash=Math.max(Q.flash,.15);
    if(p.s==='act')Q.sideT=Q.time-p.t; /* le pas de côté continue après l'arrêt (dessin seulement) */
    if(stoppedPf(p,undefined,Q))pfFx(QH[0]+70,QH[1]-4,QH[1]);
    qBurst(QH[0]+DG.side.dx,QH[1]-10,14,['#bfeaff','#ffffff','#6fd3ff']);
    sDodge();
  }else{
    a.miss++;
    qHurt(h.k);
  }
}
function qHurt(k){
  const p=Q.pl;Q.sideT=-9; /* un coup reçu interrompt le pas de côté (dessin seulement) */
  Q.php=Math.max(0,Q.php-1);Q.taken++;LB.feats.hit(k);Q.shake=reduce?0:13;Q.hurt=.35;Q.hitstop=.07;sHurt();
  qBurst(QH[0],QH[1],26,['#ff8a4a','#ffc15a','#ff5252']);
  if(Q.php<=0){p.s='down';p.t=0;Q.mode='lost';tombe();Q.endIn=LB.CHUTE_T.ecran;say(_('Struck down at the bottom of the Foundry. Defeat.','Terrassé au fond de la Fonderie. Défaite.'))}
  else{
    /* enchaînement : l'étourdissement s'arrête assez tôt pour esquiver le coup suivant */
    const a=Q.atk,nx=a&&a.hits.find(x=>!x.done),gap=nx?nx.at-a.t:99;
    LB.hero.hurt(p,gap,{g:'dodge',dur:k==='fall'?DG.fall:undefined});say(_('Hit.','Touché.'))
  }
}
function qAtkStep(dt){
  const a=Q.atk,t0=a.t;a.t+=dt;if(a.m)finPas(a.m.sons,t0,a.t);else sortSon(a);
  for(const h of a.hits){feuTell(a,h);elanSon(a,h);if(!h.done&&a.t>=h.at){h.done=true;qResolve(h);if(Q.mode!=='play')return}}
  if(DEPART.k(2)&&!a.sol){a.sol=true;LB.parfait.fin()}
  if(a.t>=(a.m&&a.miss?a.m.rate:a.end))qAtkEnd();
}
function qAtkEnd(){
  const a=Q.atk,b=Q.boss;Q.atk=null;
  if(a.m&&!a.miss){qFinal();return}
  if(a.m){RACCORD.prend();Q.rac=Q.time}
  /* une rage va toujours au bout, même touchée ; un seul raté, et elle recommence sans riposte */
  if(Q.chain){
    if(a.miss)Q.chainMiss=true;
    if(Q.chain.length){b.s='gap';b.t=0;return}
    Q.chain=null;
  }else Q.chainMiss=!!a.miss;
  if(Q.chainMiss){repart(Q,'rate',a.t-a.hits[a.hits.length-1].at,a.m||qEnRage()?null:a.kind);b.s='fail';b.t=0}
  else qCounter(a.cn,a.kind);
}
const qEnRage=()=>Q.rn>Q.rend;   /* une rage est en cours : sa riposte n'est pas encore passée */
function qCounter(k,sort){
  const b=Q.boss,p=Q.pl;
  /* rg : numéro de la rage que cette riposte termine (0 = riposte ordinaire) ; le dernier assaut (qFinal) garde la sienne */
  const rg=qEnRage()?Q.rend+1:0;
  Q.cn={k,t:0,hit:false,rg,sort};b.s='cn';b.t=0;p.s='counter';p.t=0;LB.feats.unlock('k-riposte');
  snd(k==='beam'?'orbe':'riposte');
  if(PF.n>0&&PF.p===PF.n)say(_('Perfect dodge. Counterattack!','Esquive parfaite. Riposte !'));   /* annoncé seulement si la série est vraiment parfaite */
}
function qFinal(){
  /* la scène (39-p2-fin.js) part tout de suite : le coup de lanterne et la chute ne font qu'un */
  RACCORD.prend(DEPART.FONDU);Q.cn=null;Q.atk=null;Q.boss.s='idle';Q.pl.s='ready';Q.pl.t=0;Q.hitstop=0;Q.mode='lake';Q.lt=0;LB.scene.joue('p2out',finPlongeon,RUN.on);LB.feats.won(1,2,{hp:Q.php});
  say(_('Combo dodged. The Watcher focuses.','Enchaînement esquivé. Le Veilleur se concentre.'));
}
function qDamage(k){
  Q.bhp=Math.max(0,Q.bhp-pfDmg(1,Q.bhp,LB.rageHp(DIFF.bd,2)));Q.recoil=1;sRock();
  /* fin d'une rage : la cuve tombe, les cuirs brûlent (rage 1), sont arrachés (rage 2) ; la scène a sa secousse et ses éclats (39-contre-fonte.js) */
  if(Q.cn&&Q.cn.rg){blesse(Q,Q.cn.rg>1?'t':'b');if(k==='beam')sOrbHit();say(_('Counterattack landed.','Riposte réussie.'));return}
  Q.shake=reduce?0:13;Q.hitstop=.11;Q.flash=.4;
  const tg=qBeamTarget({k,dmg:true}); /* l'éclat de dégât s'affiche là où le rayon arrive (dessin seulement : même point qu'avant, sauf l'aile déchirée) */
  qBurst(tg[0],tg[1],30,['#ffffff','#fff0b0','#ffc15a']);qRing(tg[0],tg[1]);
  if(k==='beam')sOrbHit();
  qFlameBurst(tg[0],tg[1],k==='beam'?1.3:1);
  if(k==='beam'){Q.exps.push({x:tg[0],y:tg[1],t:0,s:.8});qRing(tg[0],tg[1]);qBurst(tg[0],tg[1],30,['#ffffff','#fff0b0','#ffd966'])}
  say(_('Counterattack landed.','Riposte réussie.'));
}
function qCnStep(dt){
  const c=Q.cn,b=Q.boss,p=Q.pl;c.t+=dt;
  if(c.rg)ripSound(c);
  const sp=c.rg?DG.rip[c.rg]:Q_CN[c.k];
  if(c.k==='beam'&&c.t<.75&&Math.random()<.6){
    const a=rand(0,6.283),r=rand(40,80),tip=qSwordTip();
    Q.sparks.push({x:tip[0]+Math.cos(a)*r,y:tip[1]+Math.sin(a)*r,vx:-Math.cos(a)*r*4,vy:-Math.sin(a)*r*4,g:0,life:.25,max:.25,col:'#fff0b0',sz:2.5});
  }
  if(!c.hit&&c.t>=sp.hit){c.hit=true;if(!c.rg)repart(Q,'ok',0,c.sort);qDamage(c.k)}
  if(c.t>=sp.end){if(c.rg){Q.rend=c.rg;repart(Q,'rate')}Q.cn=null;p.s='ready';p.t=0;b.s='hurt';b.t=0}
}
function qBoss(dt){
  const b=Q.boss;b.t+=dt;
  switch(b.s){
    case 'idle':if(b.t>=b.wait)qTurn();break;
    case 'rage':if(b.t>=b.dur)qChainNext();break;
    case 'atk':qAtkStep(dt);break;
    case 'gap':if(b.t>=Q_T.gap)qChainNext();break;
    case 'cn':qCnStep(dt);break;
    case 'fail':if(b.t>=Q_T.fail)qIdle();break;
    case 'hurt':if(b.t>=Q_T.hurt)qIdle();break;
  }
}
function qChainNext(){const k=Q.chain.shift();Q.last=k;qLaunch(k)}
function qLayout(){
  
  let bx=QB[0],by=QB[1],hx=QH[0],hy=QH[1];
  by+=Math.sin(Q.time*2)*7; /* le Colosse vole ; le Veilleur se tient sur son bloc */
  bx+=Q.recoil*20;
  Q.bx=bx;Q.by=by;Q.hx=hx;Q.hy=hy;
}
function qEnd(){
  LB.scene.fin();const win=Q.mode==='lake';
  if(win&&RUN.on){setTimeout(()=>beginP3(true),0);return} /* épreuve : pas de carte entre les phases */
  const o={onGo:start,onMenu:toMenu,eye:win?_('Phase II cleared','Phase II terminée'):_('Defeat · Phase II','Défaite · Phase II'),
  title:win?_('The Colossus','Le Colosse'):_('Struck down at the bottom of the Foundry.','Terrassé au fond de la Fonderie.'),
  stats:_('Dodges ','Esquives ')+Q.dodges+_(' · Perfects ',' · Parfaits ')+(Q.pfs||0)+_(' · Hits taken ',' · Coups subis ')+Q.taken+trStr(2),
  desc:win?_('The great furnace closes over the Colossus. But fire feeds fire: he rises again, burning brighter, and climbs toward the sky.',"Le grand four se referme sur le Colosse. Mais le feu nourrit le feu : il en renaît plus vif, et s'élève vers le ciel."):_(`The Watcher falls at the bottom of the Foundry, and his light goes out with him.`,`Le Veilleur s'effondre au fond de la Fonderie, et sa lumière s'éteint avec lui.`),
  go:win?_('Continue','Continuer'):_('Retry phase','Réessayer la phase')};
  LB.card.show(win?o:deathCard(o));if(win)prepare(3);   /* le Clocher se cuit sous la carte */
}
function finPlongeon(){if(Q&&!Q.ended){Q.ended=true;SCN.libere();qEnd()}}
function qStep(dt){
  Q.time+=dt;Q.t+=dt;
  for(const s of Q.streaks){s.y-=s.v*dt*(Q.speed/320);if(s.y<-80){s.y=H+rand(0,80);s.x=rand(0,W)}}
  for(const d of Q.debris){d.y-=d.v*dt*(Q.speed/320);d.a+=d.w*dt;if(d.y<-60){d.y=H+rand(20,120);d.x=rand(60,W-60)}}
  Q.scroll+=Q.speed*dt;
  for(let i=Q.sparks.length-1;i>=0;i--){const s=Q.sparks[i];s.life-=dt;if(s.life<=0){Q.sparks.splice(i,1);continue}s.vy+=s.g*dt;s.x+=s.vx*dt;s.y+=s.vy*dt}
  for(let i=Q.rings.length-1;i>=0;i--){Q.rings[i].life-=dt;if(Q.rings[i].life<=0)Q.rings.splice(i,1)}
  for(let i=Q.floats.length-1;i>=0;i--){Q.floats[i].life-=dt;if(Q.floats[i].life<=0)Q.floats.splice(i,1)}
  for(let i=Q.exps.length-1;i>=0;i--){Q.exps[i].t+=dt;if(Q.exps[i].t>.9)Q.exps.splice(i,1)}
  for(let i=Q.fbs.length-1;i>=0;i--){Q.fbs[i].t+=dt;if(Q.fbs[i].t>.7)Q.fbs.splice(i,1)}
  Q.shake=Math.max(0,Q.shake-dt*45);Q.flash=Math.max(0,Q.flash-dt*2.2);Q.hurt=Math.max(0,Q.hurt-dt*1.6);Q.recoil=Math.max(0,Q.recoil-dt*3.5);
  if(Q.endIn>0){Q.endIn-=dt;if(Q.endIn<=0)qEnd()}
  qLayout();
  if(Q.hitstop>0){Q.hitstop-=dt;hud();return}
  const p=Q.pl;LB.hero.part=1;LB.hero.step(p,dt,{gesture:'dodge'});
  if(Q.mode==='intro'){finPas(E2_SON,Q.t-dt,Q.t);if(Q.t>=E2.fin)finEntree2();hud();return}   /* 49-entrees.js */
  Q.speed=320;
  if(Q.mode==='play')qBoss(dt);else ultPerdu(Q,dt);
  if(Q.mode==='lake'){
    const a=Q.lt;Q.lt+=dt;finPas(FF_SON,a,Q.lt);
    if(RUN.on&&Q.lt<=FF.chrono){RUN.t+=dt;RUN.pt[1]+=dt}   /* Épreuve : ce temps comptait déjà, les records restent comparables */
    if(!Q.ended&&Q.lt>=(RUN.on?FF.epreuve:FF.fin))finPlongeon();
  }
  hud();
}

