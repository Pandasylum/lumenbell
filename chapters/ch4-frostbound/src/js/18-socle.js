/* ---------- socle des phases II et III : BLOCS GRIS, jusqu'à leurs lots (34-p2-boss.js, 44-p3-boss.js) ----------
   BOSS[phase] = {haut, dessine(c, t, e)} : pieds en (0, 0), il regarde à gauche ; e = {rage, touche, chute} de 0 à 1 ; haut : hauteur du point que visent les contres. */
const BOSS={};
const bloc=(larg,haut,ton)=>{let C=null;const {lg,rect,matiere}=LB.da;
  LB.mem.onLost(()=>{C=null});
  const d='M'+-larg/2+' 0L'+-larg*.42+' '+-haut+'L'+larg*.36+' '+-haut+'L'+larg/2+' 0Z';
  const cuit=()=>C||(C=LB.cacheLayer(larg+20,haut+20,c=>{c.translate(larg/2+10,haut+10);const p=new Path2D(d);c.fillStyle=lg(c,-larg/2,0,larg/2,0,[[0,'#6d788e'],[1,'#2b3242']]);c.fill(p);
    matiere(c,p,d,{lum:'rgba(170,182,205,.3)',omb:'rgba(16,20,30,.3)',froid:'rgba(110,135,180,.25)',acc:'rgba(220,228,240,.3)'})},{jet:true}));
  return{haut:haut*.6,dessine(c,t,e){const h=haut+20,w=larg+20,r=LB.motion.reduced()?0:Math.sin(t*1.6)*.012+e.rage*.03*Math.sin(t*21);
    c.save();c.globalAlpha=1-e.chute;c.rotate(e.touche*.07+e.chute*.4);c.scale(1-r*.5,1+r);c.drawImage(cuit(),-w/2,-h+10,w,h);rect(c,-larg*.24,-haut*.8,larg*.2,6,'rgba(236,241,250,'+(.35+.6*e.rage)+')');c.restore()}}};
/* ---------- l'image du combat : décor, boss, coups, Veilleur, contre, puis les repères ---------- */
const FD=LB.foudre.make('214,230,255');   /* grande foudre des contres de rage, teinte du chapitre */
const borne=v=>v<0?0:v>1?1:v;
/* coup du boss : un éclat qui vole vers le Veilleur ; plus grand quand il faut tenir */
function coups(c){if(!S.serie)return;for(const x of S.serie.coups){const u=1-(x.ti-gt)/TPS.vol;if(x.res||u<0)continue;
  const X=BX-60+(HX+80-BX+60)*u,Y=HY-150+70*u-60*Math.sin(u*Math.PI),r=x.g==='hold'?26:15;c.save();c.translate(X,Y);c.rotate(-u*7);LB.da.poly(c,[[-r,0],[0,-r*.7],[r,0],[0,r*.7]],'#8f9cb4');LB.da.poly(c,[[-r,0],[0,-r*.7],[r*.2,0]],'#dfe6f2');c.restore()}}
function contre(c,p){const k=S.contre;if(k){const t=gt-k.t0,u=t/k.hit,A=LAMPE;
    if(k.rage){FD.charge(c,t,A,TPS.charge);FD.foudre(c,t,k.hit,p,false,HY);FD.apotheose(c,t,k.hit,p,HY)}
    else if(u<1.3)LB.fx.ruban(c,v=>A[0]+(p[0]-A[0])*v,v=>A[1]+(p[1]-A[1])*v-70*Math.sin(v*Math.PI),Math.max(0,u-.34),Math.min(1,u),1-borne((u-1)/.3),gt,LB.fx.RUBAN.or)}
  if(S.coup&&!S.coup.rage){const d=gt-S.coup.t,f=LB.impact.flash(d,1);LB.impact.draw(c,d,p,1,S.bossHp);if(f>0)LB.da.rect(c,-200,-60,W+400,H+120,'rgba(226,236,255,'+Math.min(LB.impact.T.flashMax,f)+')')}}
function peintGris(c,t){const B=BOSS[S.ph],p=[BX,HY-B.haut],e=gt-S.t0,k=c.canvas.width/W,d=S.coup?gt-S.coup.t:9,sh=LB.motion.reduced()?0:S.shake+LB.impact.shake(d,1);
  c.setTransform(k,0,0,k,0,0);c.save();c.translate(Math.sin(t*71)*sh*.5,Math.cos(t*57)*sh*.35);TF.cam(c,(HX+BX)/2,HY-90,LB.motion.reduced());
  DECOR.fond(c,S.ph);
  c.save();c.translate(BX,HY);B.dessine(c,t,{rage:S.cri||(S.serie&&S.serie.rage)?1:0,touche:borne(1-d/.4),chute:S.bossHp<=0?borne(e/TPS.ko):0});c.restore();
  coups(c);veilleur(c,t);contre(c,p);TF.braises(c);LB.parfait.draw(c);c.restore();
  frise(c);
  if(S.mode==='intro'){const T=TXT[S.ph];LB.nomPhase(c,e,T.eye(),T.boss(),CHAPTER.color)}}
