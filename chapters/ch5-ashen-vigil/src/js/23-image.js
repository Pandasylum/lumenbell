/* ---------- l'image du combat : le vrai Veilleur dans les plans, les repères, la caméra ---------- */
/* le Veilleur en combat : ce que fait le joueur, jamais ce que prévoit le plan. t : temps de dessin (l'esprit, la riposte et le renvoi du vortex le suivent) */
function dessHeros(c,t,p,X){if(TENU5.sous){c.save();TENU5.sous(c);c.restore();TENU5.sous=null}const P=S.pl,o=p.ouv,T=S.jeu.T,es=T&&T.perce!=null?espritDe(p,t):null,q=(p.beats||[]).find(b=>b.rel&&b.res==='ok'),R=q?t-q.t:-1;
  let pose='idle',k=1,op={},h=0;
  /* il saute : il monte vite, l'appui peut venir tard */
  let sauteJ=null;if(S.saut){const u=(gt-S.saut.t0)/S.saut.d;sauteJ=LB.saut(gt-S.saut.t0,S.saut.d,SAUT[2],{monte:TPS.chute+.2});if(sauteJ)h=sauteJ.y;if(u>=1)CD.bouffee(c,HX+4,HY+4,gt-S.saut.t0-S.saut.d,58,16,(S.saut.t0*13|0)%70,{dur:.75,n:10})}
  const tient=S.dome.t0!=null&&gt-S.dome.t0>=.05;
  if(S.hp<=0){pose='chute';if(S.saut)S.saut=null}
  else if(gt-S.hurtT<TPS.sang)pose='hurt';
  else if(es){ESP.draw(c,es[0],es[1],t,X);const g=ESP.geste(es[0],es[1],X);if(g)op=g}
  else if(T&&T.perce!=null&&!o.gros&&t>o.ts-.06&&t<o.hit+.55){pose='counter';k=ez(S01(t,o.ts-.06,.14))*(1-ez(S01(t,o.hit+.2,.33)))}
  else if(tient)pose='hold';
  else if(P.s==='act'&&P.g==='block'){pose='block';k=Math.min(1,P.t/LB.WATCHER_T.raise)}
  else if(R>=0&&R<RV.H+.7){/* lanterne levée tant que la boule tournoie, puis il la lance */const s=RV.H-RV.TF;if(R<s-.03){pose='raise';k=ez(S01(R,0,.22))}else{pose='counter';k=Math.sin(S01(R,s-.03,.14)*PI/2)*(1-ez(S01(R,RV.H+.25,.45)))}}
  if(sauteJ)op.saut=sauteJ;
  const dx=op.dx||0;c.fillStyle='rgba(5,5,9,'+(.42-.2*h/70)+')';c.beginPath();c.ellipse(HX+dx,HY+1,42-12*h/70,5,0,0,TAU);c.fill();
  const w=LB.drawWatcher(c,HX,HY,pose,gt,Object.assign({id:'p1',lanternCol:LB.watcherLanternCol(P),k},op));if(w&&w.lx!=null)X.L=[w.lx,w.ly];
  if(pose==='block'){c.save();c.translate(0,-h);LB.drawBlock(c,HX,HY,P.t,LB.hero.dur('block').act);c.restore()}
  LB.tenir.dessine(c,HX,HY,S.dome,gt,DOM.a);
  if(S.mode==='play'&&LB.help.on())LB.drawRecoveryBar(c,HX,HY,P)}
/* bandes et noir des scènes : LB.scene.plan. recadre : la caméra du film, avant tout dessin, pour rester nette */
const recadre=(c,q)=>{if(!q||LB.motion.reduced()||q[0]<=1.001)return;c.translate(480,270);c.scale(q[0],q[0]);c.translate(-q[1],-q[2])};
const noirScene=(c,a)=>{if(a<=.003)return;c.fillStyle='rgba(8,8,11,'+Math.min(1,a)+')';c.fillRect(-300,-60,1560,660)};
function peint(c){const F=PHASES[S.ph],k=c.canvas.width/W,d=gt-S.hurtT,sh=LB.motion.reduced()||!LB.access.get('shake')?0:S.shake;
  c.setTransform(k,0,0,k,0,0);c.save();
  const sc=S.film;
  /* derrière la carte de fin : la dernière image de la scène, jamais le boss debout */const carteFin=S.mode==='card';
  if(sc&&(S.mode==='intro'||S.mode==='ko'||carteFin)){const t=Math.min(gt-S.t0+(sc.dec||0),sc.len);recadre(c,sc.cam(t));sc.dessine(c,t);c.restore();if(carteFin)return;noirScene(c,sc.noir(t));
    LB.scene.plan(c,null,sc.bandes(t));if(sc.nom!=null)LB.scene.nom(c,t-sc.nom,TXT[S.ph].eye(),S.apres?TXT[3].boss2():TXT[S.ph].boss(),CHAPTER.color,sc.len-t);return}
  c.translate(Math.sin(gt*71)*sh*.5,Math.cos(gt*57)*sh*.35);FORTS.cam(c,(HX+GX)/2,HY-90,LB.motion.reduced());
  /* la dernière image de la scène d'entrée est un peu plus serrée : la caméra se pose */
  if(S.cam0){const u=ez(S01(gt,S.cam0[0],.9));if(u<1)recadre(c,[lp(S.cam0[1][0],1,u),S.cam0[1][1],S.cam0[1][2]])}
  if(F.lecon)F.lecon();F.dessine(c);FORTS.braises(c);LB.parfait.draw(c);c.restore();LB.fx.touche(c,d);
  if(S.mode==='play'&&LB.help.on()&&F.reperes)LB.cue.track(c,HX,HY-LB.CUE_T.y,F.reperes(),LB.hero.dur('block').act,S.held)}
