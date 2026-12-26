/* ---------- l'image d'une phase jouée par 20-combat.js : le plan en cours, ce qui reste du sort d'avant, puis les repères ---------- */
function peintC(c,t){const F=S.f,k=c.canvas.width/W,calme=LB.motion.reduced(),sh=calme||!LB.access.get('shake')?0:S.shake;c.setTransform(k,0,0,k,0,0);c.save();c.translate(Math.sin(t*71)*sh*.5,Math.cos(t*57)*sh*.35);
  if(!F.p&&!enScene())plan('repos',0);
  if(enScene())peintScene(c);
  else{PLANS.base(S.ph);TF.cam(c,(HX+BX)/2,HY-110,calme);c.save();c.translate(DEC,0);sansDome();C6.rendre(c,F.p,hor(),gt+3,F.av&&{p:F.av.p,t:gt-F.av.t0,al:1-borne((gt-F.av.a)/dureeR(F.av.p))});C6.touche(c,F,gt-S.hurtT);c.restore();if(S.mode==='ko'&&S.sc&&S.sc.X.noir){const X=S.sc.X,k=doux((tScene()-X.de+X.noir)/X.noir);if(k>0){c.fillStyle='rgba(5,3,11,'+k+')';c.fillRect(-300,-80,W+600,H+160)}}}
  fondu6(c);TF.braises(c);LB.parfait.draw(c);c.restore();if(S.mode==='play'){if(F.dit)phrase6(c,TXT[S.ph].dit(),gt,F.dit.a,F.dit.b);frise(c);if(LB.help.on()&&!F.k)LB.drawRecoveryBar(c,HX,HY,S.pl)}}
/* aide visuelle : la frise commune, la même pour tous les gestes */
function frise(c){const F=S.f;if(!LB.help.on()||F.k||!F.G)return;const t=hor(),m=F.G.filter(g=>!g.res&&(g.k==='tap'||g.k==='saut'||g.k==='tenir')).map(g=>({a:(g.a||g.t)-t,b:g.t-t,g:g.k==='tap'?'tap':g.k==='saut'?'dodge':g.rel?'rel':'hold'}));
  LB.cue.track(c,HX,HY-LB.CUE_T.y,m,LB.hero.dur('block').act,S.held)}
