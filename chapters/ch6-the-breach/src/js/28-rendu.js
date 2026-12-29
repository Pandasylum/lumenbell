/* ---------- l'image d'une phase jouée par 20-combat.js : le plan en cours, ce qui reste du sort d'avant, puis les repères ---------- */
function peintC(c,t){const F=S.f,k=c.canvas.width/W,calme=LB.motion.reduced(),sh=calme||!LB.access.get('shake')?0:S.shake;c.setTransform(k,0,0,k,0,0);c.save();c.translate(Math.sin(t*71)*sh*.5,Math.cos(t*57)*sh*.35);
  if(!F.p&&!enScene())plan('repos',0);
  if(enScene())peintScene(c);
  else{PLANS.base(S.ph);TF.cam(c,(HX+BX)/2,HY-110,calme);const bords=LB.ailes.bords(c);c.save();c.translate(DEC,0);sansDome();serreDome();C6.rendre(c,F.p,hor(),gt+3,F.av&&{p:F.av.p,t:gt-F.av.t0,al:1-borne((gt-F.av.a)/dureeR(F.av.p))});C6.touche(c,F,gt-S.hurtT);c.restore();bords();/* la secousse ne découvre pas le bas ni les côtés */if(S.mode==='ko'&&S.sc&&S.sc.X.noir){const X=S.sc.X,k=doux((tScene()-X.de+X.noir)/X.noir);if(k>0){c.fillStyle='rgba(5,3,11,'+k+')';c.fillRect(-300,-80,W+600,H+160)}}}
  fondu6(c);TF.braises(c);LB.parfait.draw(c);c.restore();LB.fx.touche(c,gt-S.hurtT);if(S.mode==='play'){if(F.dit)phrase6(c,TXT[S.ph].dit(),gt,F.dit.a,F.dit.b);frise(c);if(LB.help.on()&&!F.k)LB.drawRecoveryBar(c,HX,HY,S.pl)}lecon6()}
/* aide visuelle : la frise commune, la même pour tous les gestes */
function frise(c){const F=S.f;if(!LB.help.on()||F.k||!F.G)return;const t=hor(),m=[],un=(a,g,w)=>m.push({a,b:a,g,w});
  for(const g of F.G){if(g.res)continue;
    if(g.k==='tenir')m.push({a:g.a-t,b:g.t-t,g:g.rel?'rel':'hold'});
    else if(g.k==='rien')un(g.t-t,'still');
    /* l'ouverture : elle ne vient que si tout le combo a été arrêté */else if(g.k==='ouv'){if(!F.rate&&dernier())un(g.from+.12-t,'tap',COMBAT.ouvre[S.dk])}
    /* marteler : autant d'éclats que d'appuis qui restent, serrés à la cadence */else if(g.k==='mart'){const M=COMBAT.mart,n=M[F.grand?'fin':'base'][S.dk],k=F.mart?Math.max(1,Math.ceil(n*(1-F.mart.but))):n;for(let i=0;i<k;i++)un(Math.max(0,g.from-t)+i/M.cad,'tap')}
    else un(g.t-t,g.k==='saut'?'dodge':'tap')}
  LB.cue.track(c,HX,HY-LB.CUE_T.y,m,LB.hero.dur('block').act,S.held)}
