/* ---------- game logic ---------- */
function liftAmt(){
  if(G.pl.s==='final'){const t=G.pl.t;return 80*Math.sin(Math.PI*clamp01((t-2.9)/.7))-clamp01((t-3.3)/.5)*430}
  const b=G.boss;
  if(b.s==='lift')return b.t<.12?0:LIFT_MAX*eo(clamp01((b.t-.12)/.43));
  if(b.s==='hold')return LIFT_MAX;
  if(b.s==='slam')return LIFT_MAX*(1-ei(clamp01(b.t/.16)));
  return 0;
}
/* Le bouclier est levé (ou vient juste de retomber : grâce du geste, LB.HERO_T.block). */
function blocked(){return stopsPf(G.pl)}
/* Leçon du premier bloquer : Facile et Normal, premier essai de la phase, jamais en Épreuve ni à une reprise. */
function LEARN_BLOCK(){return !DIFF.hard&&!RUN.on&&(tries[1]||0)<=1}
function resolveStrike(){
  const p=G.pl,b=G.boss;b.learn=false;
  const warded=blocked();
  if(warded&&b.dbl){ /* chaîne double : premier coup bloqué, le second arrive 0,5 s plus tard */
    b.dbl=false;b.sk=.32;
    blockSuccess(BAR[0],BAR[1]);
    b.s='rewind';b.t=0;
    say(_('First hit blocked.','Premier coup bloqué.'));
    return;
  }
  b.dbl=false;b.sk=0;
  if(warded){
    if(stoppedPf(p,undefined,G))pfFx(BAR[0],BAR[1],DECK,[PX+16,DECK-80]); /* une attaque bloquée renvoie à ready, comme partout (décision du 28 octobre) */
    if(b.combo)startComboFlame('head');else{b.s='rebound';b.t=0}
    G.blocks++;G.hitstop=.08;G.flash=.35;G.shake=Math.max(G.shake,reduce?0:5);
    ring(BAR[0],BAR[1]);
    burst(BAR[0],BAR[1],26,['#bfeaff','#6fd3ff','#ffffff']);
    
    sBlock();
    say(_('Block successful.','Blocage réussi.'));
  }else{
    ballHit(); /* la boule à pointes frappe le Veilleur directement : plus d'agrippement (lift / hold / slam supprimés) */
  }
}
function headHit(){
  const b=G.boss;
  G.bhp=Math.max(0,G.bhp-pfDmg(DMG_BLOCK,G.bhp,LB.rageHp(DIFF.bd,1)));G.recoil=1;G.shake=reduce?0:13;G.hitstop=.11;G.flash=.4;sRock();
  burst(colFace()[0]+(G.ix||0),colFace()[1],22,['#ffffff','#ffc15a','#ff7a2b']);
  if(G.bhp<=0){b.s='dead';b.t=0;G.mode='won';G.endIn=1.4;say(_('Phase I cleared.','Phase I terminée.'))}
  else{b.s='stagger';b.t=0;b.stagT=0}
}
function ballHit(){
  const b=G.boss,p=G.pl;
  G.php=Math.max(0,G.php-DMG_GRAB);G.grabs++;LB.feats.hit('ball');G.shake=reduce?0:15;G.hurt=.35;G.hitstop=.1;sHurt();
  dust(PX,DECK);burst(PX+10,DECK-60,24,['#ffc15a','#ff7a2b','#ffffff']);
  p.s='down';p.t=0;p.downT=.9;b.s='release';b.t=0;
  if(G.php<=0){G.mode='lost';sFall();G.endIn=1.1;say(_('You are down. Defeat.','Tu es à terre. Défaite.'))}
}
function startAttack(){
  const b=G.boss,a=G.atk;
  PF.n=PF.p=0;
  if(DIFF.fury[G.bhp]){startFury(DIFF.fury[G.bhp]);return}
  const kinds=['whip','sword','flame'];
  let k=a.last===''?'whip':kinds[Math.floor(Math.random()*3)];
  if(k===a.last&&a.n>=2){const o=kinds.filter(x=>x!==k);k=o[Math.floor(Math.random()*2)]}
  /* Difficile : un crochet ou un marteau peut être suivi de souffles sans respiration ; le contre n'arrive qu'après les avoir bloqués. */
  let combo=false;
  if(DIFF.hard&&k!=='flame'){
    const c=DIFF.chain.find(x=>G.bhp<=x[0]);
    combo=!!c&&(a.plain>=2||Math.random()<c[1]);
  }
  const learn=a.last===''&&k==='whip'&&LEARN_BLOCK();   /* le tout premier coup du combat : il attend le blocage */
  a.n=(k===a.last)?a.n+1:1;a.last=k;
  b.t=0;clearMods(b);b.combo=combo;b.learn=learn;
  /* Difficile : « plain » compte les attaques simples d'affilée (crochet simple, souffle normal) pour que les variantes reviennent régulièrement. */
  const was=a.plain;
  a.plain=(k==='sword'||combo)?0:was+1;
  if(k==='whip'){
    b.s='windup';snd('chaine');
    if(DIFF.hard&&(Math.random()<.5||was>=1)){b.dbl=true;dblTell()} /* chaîne double (garantie après une attaque « simple ») */
  }
  else if(k==='sword'){b.s='sw1w';G.sw.p1=false;G.sw.p2=false;G.sw.p3=false;snd('epee')}
  else{
    b.s='fl_in';snd('feu-preparation');
  }
  if(k==='whip'&&b.dbl)a.plain=0;
}
function blockSuccess(x,y){
  const p=G.pl;
  G.blocks++;G.hitstop=.08;G.flash=.35;G.shake=Math.max(G.shake,reduce?0:5);
  ring(x,y);burst(x,y,26,['#bfeaff','#6fd3ff','#ffffff']);
  
  sBlock();
  if(stoppedPf(p,undefined,G))pfFx(x,y,DECK,[PX+16,DECK-80]);
}
function resolveSword(n){
  const b=G.boss,p=G.pl,pt=n===2?VHIT:BAR;
  const warded=blocked();
  snd('epee');forgeSparks(G,warded?pt[0]:PX+10,warded?pt[1]:DECK-70,warded?16:10);
  G.sw['p'+n]=warded;
  G.kick=warded?1:0;
  if(warded){
    blockSuccess(pt[0],pt[1]);
    say([_('First','Premier'),_('Second','Second'),_('Third','Troisième')][n-1]+_(' hit blocked.',' coup bloqué.'));
  }else{
    G.php=Math.max(0,G.php-DMG_SWORD);G.grabs++;LB.feats.hit('sword');
    G.shake=reduce?0:13;G.hurt=.3;G.hitstop=.07;sHurt();
    burst(PX+10,DECK-70,16,['#ffc15a','#ff7a2b','#ffffff']);dust(PX,DECK);
    LB.hero.hurt(p,99,{dur:n<(DIFF.hard?3:2)?T.hitSw:T.hitSwLast}); /* un coup suit : on se relève assez vite pour bloquer */
    say(_(`Struck by the hammer.`,`Frappé par le marteau.`));
    if(G.php<=0){p.s='down';G.mode='lost';sFall();G.endIn=1.1;say(_('You are down. Defeat.','Tu es à terre. Défaite.'))}
  }
  const last=DIFF.hard?3:2;
  if(n===1){b.s='swgap';b.t=0}
  else if(n<last){b.s='sw3g';b.t=0}
  else if(G.sw.p1&&G.sw.p2&&(!DIFF.hard||G.sw.p3)){
    if(b.combo)startComboFlame('orb');else startOrb();
  }else{b.s='swrec';b.t=0}
}
/* Combo bloqué : le Veilleur lance l'orbe de lumière. */
function startOrb(){
  const b=G.boss,p=G.pl;
  b.s='orb';b.t=0;p.s='cast';p.t=0;LB.feats.unlock('k-riposte');
  
  snd('orbe');
  say(_('Combo blocked. The Watcher hurls an orb of light.','Combo bloqué. Le Veilleur lance une orbe de lumière.'));
}
function orbHit(){
  const b=G.boss;
  G.bhp=Math.max(0,G.bhp-pfDmg(DMG_ORB,G.bhp,LB.rageHp(DIFF.bd,1)));G.recoil=1;G.shake=reduce?0:12;G.hitstop=.12;G.flash=.6;
  burst(ORB_T[0],ORB_T[1],36,['#ffffff','#fff2b8','#fff0b0','#ffc15a']);
  sRock();sOrbHit();cry1(true);
  if(G.bhp<=0){b.s='dead';b.t=0;G.mode='won';G.endIn=1.4;say(_('Phase I cleared.','Phase I terminée.'))}
  else{b.s='hurt';b.t=0;b.hurtT=1.1;say(_('Orb of light, dead center.','Orbe de lumière en plein cœur.'))}
}
function dblTell(){snd('chaine',.7)}
/* Après un crochet ou un marteau bloqué : deux souffles sans respiration ; le contre (pend) n'est donné qu'une fois les deux bloqués. */
function startComboFlame(pend){
  const b=G.boss,p=G.pl;
  b.pend=pend;b.s='fl_in';b.t=0;b.fli=.35;b.dbf=true;b.second=false;
  if(stoppedPf(p,undefined,G))pfFx(BAR[0],BAR[1],DECK,[PX+16,DECK-80]);
  chainTell();
  say(pend==='head'?_('Hit blocked. Flames follow!','Coup bloqué. Des souffles enchaînent !'):_('Combo blocked. Flames follow!','Combo bloqué. Des souffles enchaînent !'));
}
function chainTell(){snd('feu-annonce');G.flash=Math.max(G.flash,.2)}
function resolveFlame(){
  const b=G.boss,p=G.pl;
  const warded=stopsPf(p,{win:T.flwin+.03,grace:0}); /* fenêtre courte du souffle : réglage de l'attaque, sans grâce */
  sSpell('breath');
  if(warded&&b.dbf&&!b.second){ /* premier souffle bloqué : le second arrive 0,3 s plus tard */
    b.second=true;b.s='fl_in';b.t=0;b.fli=.3;
    blockSuccess(BAR[0],BAR[1]);chainTell();
    say(_('Breath blocked. A second breath is coming!','Souffle bloqué. Un second souffle arrive !'));
    return;
  }
  b.dbf=false;
  b.pend=null;
  if(warded){
    blockSuccess(BAR[0],BAR[1]);
    p.s='dash';p.t=0;b.s='fl_stab';b.t=0;LB.feats.unlock('k-riposte');
    snd('feu-jet');
    say(_('Breath blocked. The Watcher rushes the Colossus.','Souffle bloqué. Le Veilleur fonce sur le Colosse.'));
  }else{
    G.php=Math.max(0,G.php-DMG_FLAME);G.grabs++;LB.feats.hit('flame');
    G.shake=reduce?0:13;G.hurt=.4;G.hitstop=.08;sHurt();
    burst(PX+10,DECK-70,24,['#ffc15a','#ff7a2b','#ff4d1a']);
    LB.hero.hurt(p,99,{dur:T.hitFl});b.s='fl_rec';b.t=0;
    say(_('Burned by the flame breath.','Brûlé par le souffle de flamme.'));
    if(G.php<=0){p.s='down';G.mode='lost';sFall();G.endIn=1.1;say(_('You are down. Defeat.','Tu es à terre. Défaite.'))}
  }
}
/* contre du souffle : les comètes de la lanterne frappent le torse (le Veilleur ne quitte plus sa place ; l'état fl_stab et ses durées sont gardés) */
function legHit(){
  const b=G.boss;
  G.bhp=Math.max(0,G.bhp-pfDmg(DMG_STAB,G.bhp,LB.rageHp(DIFF.bd,1)));G.recoil=.6;G.shake=reduce?0:11;G.hitstop=.1;G.flash=.3;
  burst(ORB_T[0],ORB_T[1],26,['#ffc15a','#ff7a2b','#ffffff']);
  sRock();cry1(false);
  for(let i=0;i<26;i++){const L=rand(.4,.9);G.sparks.push({x:ORB_T[0]+rand(-14,14),y:ORB_T[1],vx:rand(-120,60),vy:-rand(160,420),g:-40,life:L,max:L,col:['#ffc15a','#ff7a2b','#fff2b8'][i%3],sz:rand(4,9)})}
  if(G.bhp<=0){b.s='dead';b.t=0;G.mode='won';G.endIn=1.4;say(_('Phase I cleared.','Phase I terminée.'))}
  else{b.s='hurt';b.t=0;b.hurtT=1;say(_(`The lantern rises, three comets strike the Colossus's chest.`,`La lanterne se lève, trois comètes frappent le torse du Colosse.`))}
}
/* j = jet de feu, b = souffle, r = rocher. Normal : jets (+ rocher à 1 PV). Difficile : séquences propres à chaque rage. */
function furySeq(lvl){
  if(DIFF.hard)return {5:'jjjjjj',6:'jjbbjj',1:'jjbbrrr'}[lvl].split('');
  return ('j'.repeat(DIFF.jets)+(lvl===1?'r':'')).split('');
}
function startFury(lvl){
  const b=G.boss,seq=furySeq(lvl);
  G.fy={lvl,i:0,miss:0,seq,ok:seq.map(()=>false),rocks:0};
  b.s='fy_roar';b.t=0;b.fury=lvl;
  roar(true);
  say(_('The Colossus flies into a fury.','Le Colosse entre en fureur.'));
}
function hurtPlayer(){
  const p=G.pl;
  G.php=Math.max(0,G.php-1);G.grabs++;LB.feats.hit('fury');G.shake=reduce?0:13;G.hurt=.35;G.hitstop=.07;sHurt();
  burst(PX+10,DECK-70,22,['#ffc15a','#ff7a2b','#ff4d1a']);dust(PX,DECK);
  LB.hero.hurt(p,99,{dur:T.hitFy});
  say(_('Hit.','Touché.'));
  if(G.php<=0){p.s='down';G.mode='lost';sFall();G.endIn=1.1;say(_('You are down. Defeat.','Tu es à terre. Défaite.'))}
}
/* Étape suivante de la fureur (ou fin). */
function fyEnter(c){
  const b=G.boss,F=G.fy;
  b.t=0;clearMods(b);
  if(c==='j')b.s=F.i?'fy_gap':'fy_t';
  else if(c==='r'){b.s='rk_t';b.rki=F.rocks++%RKX.length}
  else{b.s='fl_in';b.fyb=true;b.fli=F.seq[F.i-1]==='b'?.3:.45;snd('feu-preparation')}
}
function fyDone(){
  const F=G.fy;
  F.i++;
  if(G.mode!=='play'||F.i>=F.seq.length)endFury();
  else fyEnter(F.seq[F.i]);
}
function resolveJet(){
  const F=G.fy;
  const warded=blocked();sSpell('fire');
  F.ok[F.i]=warded;
  G.jf={o:JET_O[F.i%4],t:.22};
  if(warded){blockSuccess(BAR[0],BAR[1])}
  else{F.miss++;hurtPlayer()}
  fyDone();
}
function resolveFuryBreath(){
  const p=G.pl,F=G.fy;
  const warded=stopsPf(p,{win:T.flwin+.03,grace:0});sSpell('breath');
  F.ok[F.i]=warded;
  if(warded){blockSuccess(BAR[0],BAR[1]);}
  else{F.miss++;burst(PX+10,DECK-70,24,['#ffc15a','#ff7a2b','#ff4d1a']);hurtPlayer()}
  fyDone();
}
function resolveRock(){
  const F=G.fy;
  const warded=blocked();
  F.ok[F.i]=warded;
  G.pierre={x:RK[0],y:RK[1],t0:G.time};
  burst(RK[0],RK[1],warded?20:34,['#ff9a3c','#ffc15a','#6b5a63','#ffffff']);
  if(warded){blockSuccess(RK[0],RK[1]);say(_('Rock blocked.','Rocher bloqué.'))}
  else{F.miss++;hurtPlayer()}
  fyDone();
}
function endFury(){
  const b=G.boss,p=G.pl,F=G.fy;
  if(G.mode!=='play'||F.miss>0){b.s='fy_fail';b.t=0;return}
  if(F.lvl===5||F.lvl===6){
    b.s='fy_cast';b.t=0;p.s='ring';p.t=0;p.fired=false;
    say(_('Fury blocked. The Watcher raises his lantern.','Fureur bloquée. Le Veilleur lève sa lanterne.'));
  }else startFinal();
}
function startFinal(){
  const b=G.boss,p=G.pl;
  b.s='fin';b.t=0;p.s='final';p.t=0;p.fired=true;
  G.fin={a:false,b:false,c:false};
  G.mode='won';G.p2=true;G.endIn=3.9;
  say(_('The Watcher raises his lantern.','Le Veilleur lève sa lanterne.'));
}
function ringHit(){
  const b=G.boss;
  G.bhp=Math.max(0,G.bhp-pfDmg(1,G.bhp,LB.rageHp(DIFF.bd,1)));G.recoil=1;G.shake=reduce?0:12;G.hitstop=.12;G.flash=.6;
  burst(BX-70,DECK-150,36,['#ffffff','#fff2b8','#bfeaff']);
  sRock();sOrbHit();cry1(true);
  b.s='hurt';b.t=0;b.hurtT=1.25;b.fury=0;
  say(_("The lantern's halo strikes the Colossus.",'Le halo de la lanterne frappe le Colosse.'));
}
function bossStep(dt){
  const b=G.boss;b.t+=dt;
  switch(b.s){
    case 'idle':if(G.mode==='play'&&b.t>=b.wait)startAttack();break;
    case 'windup':if(b.t>=T.windup){b.s='strike';b.t=0;snd('frappe')}break;
    case 'rewind':if(b.t>=.18){b.s='strike';b.t=0;snd('frappe')}break;
    case 'strike':
      if(b.learn&&b.t>=T.strike){b.t=T.strike;if(!blocked())break}   /* leçon du bloquer : le coup reste armé jusqu'à l'appui du joueur */
      if(b.t>=(b.sk||T.strike))resolveStrike();break;
    case 'rebound':if(b.t>=T.rebound)headHit();break;
    case 'stagger':if(b.t>=(b.stagT||T.stagger))toIdle();break;
    case 'release':if(b.t>=.6)toIdle();break;
    case 'sw1w':if(b.t>=T.sw1w){b.s='sw1';b.t=0;snd('elan-masse')}break;
    case 'sw1':if(b.t>=T.sw1)resolveSword(1);break;
    case 'swgap':if(b.t>=T.swgap){b.s='sw2w';b.t=0}break;
    case 'sw2w':if(b.t>=T.sw2w){b.s='sw2';b.t=0;snd('elan-masse')}break;
    case 'sw2':if(b.t>=T.sw2)resolveSword(2);break;
    case 'sw3g':if(b.t>=T.sw3g){b.s='sw3w';b.t=0}break;
    case 'sw3w':if(b.t>=T.sw3w){b.s='sw3';b.t=0;snd('elan-masse')}break;
    case 'sw3':if(b.t>=T.sw3)resolveSword(3);break;
    case 'swrec':if(b.t>=T.swrec)toIdle();break;
    case 'orb':if(b.t>=T.cast+T.orb)orbHit();break;
    case 'fl_in':if(b.t>=(b.fli||T.fli)){b.s='fl_out';b.t=0;snd('feu-jet')}break;
    case 'fl_out':if(b.t>=T.flo){if(b.fyb)resolveFuryBreath();else resolveFlame()}break;
    case 'fl_rec':if(b.t>=T.flrec)toIdle();break;
    case 'fl_stab':if(b.t>=T.dash+.1)legHit();break;
    case 'hurt':if(b.t>=b.hurtT)toIdle();break;
    case 'fy_roar':if(b.t>=1.0)fyEnter(G.fy.seq[0]);break;
    case 'fy_t':if(b.t>=T.fyt){b.s='fy_j';b.t=0;snd('feu-jet')}break;
    case 'fy_j':if(b.t>=.3)resolveJet();break;
    case 'fy_gap':if(b.t>=T.fyg){b.s='fy_t';b.t=0}break;
    case 'rk_t':if(b.t>=.5){b.s='rk_j';b.t=0;snd('frappe')}break;
    case 'rk_j':if(b.t>=.55)resolveRock();break;
    case 'fy_cast':if(b.t>=T.ringAt+.55)ringHit();break;
    case 'fy_fail':if(b.t>=.9)toIdle();break;
    case 'fin':{
      const F=G.fin;
      if(!F.a&&b.t>=.5){
        F.a=true;G.shake=reduce?0:8;G.flash=.35;
        dust(PX,DECK);burst(PX,DECK,24,['#ffffff','#fff2b8','#bfeaff']);
        snd('impact-lourd-c1',.9,{rate:.85});snd('tintement-c1',.6,{rate:1.3,layer:true});
      }
      if(!F.b&&b.t>=1.1){
        /* gros impact : le rayon explose sur le torse du Colosse, qui recule sous le choc */
        F.b=true;G.bhp=0;G.shake=reduce?0:26;G.flash=.95;
        const cx=BX-40,cy=DECK-200;
        burst(cx,cy,70,['#ffffff','#fff0b0','#ffd966','#ffc15a']);burst(cx+30,cy+40,40,['#ffffff','#fff2b8','#ffc15a','#ff7a2b']);burst(cx-10,cy-50,30,['#ffffff','#fff0b0']);
        boom(1.6,.28);painCry(1.9,.2);
      }
      if(!F.r&&b.t>=1.55){F.r=true;whoosh(.5,.08,true);painCry(.8,.1);say(_('Staggered, the Colossus raises his hammer.','Ébranlé, le Colosse lève son marteau.'))}
      if(!F.s&&b.t>=2.0){
        /* coup de marteau devant lui : le pont éclate et s'ouvre */
        F.s=true;G.shake=reduce?0:22;G.flash=.35;snd('pont-brise');
        burst(HOLE_X,DECK,50,['#ffc15a','#ff7a2b','#9a8a9e','#ffffff']);forgeSparks(G,HOLE_X,DECK-6,44);dust(HOLE_X-60,DECK);dust(HOLE_X+60,DECK);
      }
      if(!F.j&&b.t>=2.25){F.j=true;say(_(`The Colossus dives through the breach into the Foundry. The Watcher leaps after him.`,`Le Colosse plonge par la brèche dans la Fonderie. Le Veilleur saute à sa poursuite.`))}
      if(!F.c&&b.t>=2.75){F.c=true}
      break;}
  }
}
let lastP=-1,lastB=-1,tries=[0,0,0,0],cntS=null;
function trStr(ph){const n=RUN.on?RUN.n:(tries[ph]||1);return ' · '+(n>1?_('Attempts ','Essais '):_('Attempt ','Essai '))+n}
function hud(){
  const S=R||Q||G;
  if(S!==cntS&&S.mode==='play'){cntS=S;tries[R?3:Q?2:1]++}
  if(S.php!==lastP){LB.hud.player(S.php,DIFF.hp);lastP=S.php}
  const bmax=S===R?DIFF.bd.hp3:DIFF.bd.hp,bk=S===G?1:S===R?3:2;
  if(S.bhp!==lastB||S.mkBox!==bk){S.mkBox=bk;LB.hud.boss(S.bhp,bmax,LB.hud.marks(LB.rageHp(DIFF.bd,bk)));lastB=S.bhp}   /* repères : rages calculées (rageHp) et dernier PV */
}
function step(dt){
  G.time+=dt;
  for(const e of G.embers){e.y-=e.v*dt;e.x+=Math.sin(G.time*.8+e.ph)*8*dt;if(e.y<-10){e.y=H+10;e.x=rand(0,W)}}
  for(let i=G.sparks.length-1;i>=0;i--){const s=G.sparks[i];s.life-=dt;if(s.life<=0){G.sparks.splice(i,1);continue}s.vy+=s.g*dt;s.x+=s.vx*dt;s.y+=s.vy*dt}
  for(let i=G.rings.length-1;i>=0;i--){G.rings[i].life-=dt;if(G.rings[i].life<=0)G.rings.splice(i,1)}
  for(let i=G.floats.length-1;i>=0;i--){G.floats[i].life-=dt;if(G.floats[i].life<=0)G.floats.splice(i,1)}
  G.shake=Math.max(0,G.shake-dt*45);G.flash=Math.max(0,G.flash-dt*2.2);G.hurt=Math.max(0,G.hurt-dt*1.6);G.recoil=Math.max(0,G.recoil-dt*3.5);G.kick=Math.max(0,G.kick-dt*5);G.wound=Math.max(0,G.wound-dt*.5);
  if(G.endIn>0){G.endIn-=dt;if(G.endIn<=0){if(G.mode==='won')LB.feats.won(1,1,{hp:G.php});if(G.mode==='won'&&G.p2&&RUN.on)beginP2(true);else showEnd()}}
  if(G.hitstop>0){G.hitstop-=dt;return}
  const p=G.pl;LB.hero.step(p,dt,{gesture:'block'}); /* ready / action / récupération / coup reçu : LB.hero ; le reste (prise, riposte, coup de lanterne) est animation */
  if(p.s==='down'&&G.mode==='play'&&p.t>=(p.downT||.9)){p.s='ready';p.t=0}
  else if(p.s==='cast'&&p.t>=T.cast+T.orb){p.s='ready';p.t=0}
  else if(p.s==='dash'&&p.t>=T.dash){p.s='stab';p.t=0}
  else if(p.s==='stab'&&p.t>=.3){p.s='back';p.t=0}
  else if(p.s==='back'&&p.t>=T.back){p.s='ready';p.t=0}
  else if(p.s==='ring'&&p.t>=T.ringAt+.55){p.s='ready';p.t=0}
  if(p.s==='final')p.x=p.t<2.9?PX:PX+(HOLE_X-PX)*es(clamp01((p.t-2.9)/.6));
  else p.x=PX;
  if(p.s==='ring'&&!p.fired&&p.t>=T.ringAt){
    p.fired=true;G.ringFx={t:0};G.shake=reduce?0:9;G.flash=.3;dust(PX,DECK);
    snd('orbe',1,{rate:.8});
  }
  if(G.ringFx){G.ringFx.t+=dt;if(G.ringFx.t>1.3)G.ringFx=null} /* durée d'affichage seulement : le contre spectaculaire dure 1,3 s */
  if(G.jf){G.jf.t-=dt;if(G.jf.t<=0)G.jf=null}
  if(G.mode==='intro')introStep(dt);
  bossStep(dt);
  hud();
}

