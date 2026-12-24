/* ---------- le Veilleur : dessin commun, jamais redessiné (LB.drawWatcher, LB.drawBlock, LB.drawDome) ---------- */
let LAMPE=[HX+46,HY-120];   /* lanterne, dans le monde : d'où partent les contres */
function veilleur(c,t){const p=S.pl,k=S.contre,tient=S.dome.t0!=null&&gt-S.dome.t0>=LB.HERO_T.release.min;
  const pose=S.hp<=0?'fall':gt-S.hurtT<.35?'hurt':k?'counter':tient?'hold':p.s==='act'?'block':'idle';
  const o={k:pose==='fall'?gt-S.t0:pose==='counter'?Math.min(1,(gt-k.t0)/k.hit):pose==='block'?Math.min(1,p.t/LB.WATCHER_T.raise):1};
  if(p.deny>0)o.lanternCol=LB.DENY_COL;
  LB.watcherShadow(c,HX,HY);const r=LB.drawWatcher(c,HX,HY,pose,t,o);if(r&&r.lx!=null)LAMPE=[r.lx,r.ly];
  if(pose==='block')LB.drawBlock(c,HX,HY,p.t,LB.hero.dur('block').act);
  LB.tenir.dessine(c,HX,HY,S.dome,gt,-.4);
  if(S.mode==='play'&&LB.help.on())LB.drawRecoveryBar(c,HX,HY,p)}
/* aide visuelle : la frise commune, la même pour tous les gestes */
function frise(c){if(S.mode!=='play'||!LB.help.on()||!S.serie)return;
  const m=S.serie.coups.filter(x=>!x.res).map(x=>({a:x.ti-gt,b:(x.b||x.ti)-gt,g:x.g}));
  LB.cue.track(c,HX,HY-LB.CUE_T.y,m,LB.hero.dur('block').act,S.held)}
