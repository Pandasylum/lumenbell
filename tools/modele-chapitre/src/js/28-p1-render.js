/* ---------- l'image du combat, les trois phases : décor, boss, coups, Veilleur, contre, puis les repères ----------
   Un coup du boss, un contre ou une rage propres au chapitre se dessinent dans 38-p2-render.js, 48-p3-render.js, selon la planche ; la foudre des rages et le coup porté sont communs. */
const FD=LB.foudre.make('214,230,255');   /* grande foudre des contres de rage, teinte du chapitre */
const borne=v=>v<0?0:v>1?1:v;
/* coup du boss : un éclat qui vole vers le Veilleur ; plus grand quand il faut tenir */
function coups(c){if(!S.serie)return;for(const x of S.serie.coups){const u=1-(x.ti-gt)/TPS.vol;if(x.res||u<0)continue;
  const X=BX-60+(HX+80-BX+60)*u,Y=HY-150+70*u-60*Math.sin(u*Math.PI),r=x.g==='hold'?26:15;c.save();c.translate(X,Y);c.rotate(-u*7);LB.da.poly(c,[[-r,0],[0,-r*.7],[r,0],[0,r*.7]],'#8f9cb4');LB.da.poly(c,[[-r,0],[0,-r*.7],[r*.2,0]],'#dfe6f2');c.restore()}}
function contre(c,p){const k=S.contre;if(k){const t=gt-k.t0,u=t/k.hit,A=LAMPE;
    if(k.rage){FD.charge(c,t,A,TPS.charge);FD.foudre(c,t,k.hit,p,false,HY);FD.apotheose(c,t,k.hit,p,HY)}
    else if(u<1.3)LB.fx.ruban(c,v=>A[0]+(p[0]-A[0])*v,v=>A[1]+(p[1]-A[1])*v-70*Math.sin(v*Math.PI),Math.max(0,u-.34),Math.min(1,u),1-borne((u-1)/.3),gt,LB.fx.RUBAN.or)}
  if(S.coup&&!S.coup.rage){const d=gt-S.coup.t,f=LB.impact.flash(d,1);LB.impact.draw(c,d,p,1,S.bossHp);if(f>0)LB.da.rect(c,-200,-60,W+400,H+120,'rgba(226,236,255,'+Math.min(LB.impact.T.flashMax,f)+')')}}
function peint(c,t){const B=BOSS[S.ph],p=[BX,HY-B.haut],e=gt-S.t0,k=c.canvas.width/W,d=S.coup?gt-S.coup.t:9,sh=LB.motion.reduced()?0:S.shake+LB.impact.shake(d,1);
  c.setTransform(k,0,0,k,0,0);c.save();c.translate(Math.sin(t*71)*sh*.5,Math.cos(t*57)*sh*.35);TF.cam(c,(HX+BX)/2,HY-90,LB.motion.reduced());
  DECOR.fond(c,S.ph);
  c.save();c.translate(BX,HY);B.dessine(c,t,{rage:S.cri||(S.serie&&S.serie.rage)?1:0,touche:borne(1-d/.4),chute:S.bossHp<=0?borne(e/TPS.ko):0});c.restore();
  coups(c);veilleur(c,t);contre(c,p);TF.braises(c);LB.parfait.draw(c);c.restore();
  frise(c);
  if(S.mode==='intro'){const T=TXT[S.ph];LB.nomPhase(c,e,T.eye(),T.boss(),CHAPTER.color)}}
