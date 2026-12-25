/* ---------- le Veilleur en phase I ----------
   Dessin commun (LB.drawWatcher), jamais redessiné. En combat, sa pose suit le joueur ; pendant un contre, il guide son esprit ; dans une scène (p.film), elle suit le plan. */
const SAUT={avant:.27,dure:.63,h:66,tour:.06},libre={sol:0};
/* saut : u de 0 à 1 */
const enSaut=(v,u)=>{if(u<=0||u>=1)return;v.saut=SAUT.h*Math.sin(PI*Math.pow(u,.92));v.o.rot=-SAUT.tour*Math.sin(TAU*u);v.o.dy=-v.saut};
/* ses gestes de lumière, écrits par le plan : la boule qu'il renvoie, le coup qu'il porte */
function lumiereV(v,t,p){const o=p.ouv;
  for(const b of p.beats||[])if(b.k==='tenir'&&b.rel&&!p.perdu&&(!b.x||b.x.res==='ok')&&t>=b.t&&t<b.t+RV.H+.7){/* lanterne levée tant que la boule tournoie, puis il la lance */const d=t-b.t,s=RV.H-RV.TF;v.bl=-1;if(d<s-.03){v.pose='raise';v.k=ez(S01(d,0,.22))}else{v.pose='counter';v.k=Math.sin(S01(d,s-.03,.14)*PI/2)*(1-ez(S01(d,RV.H+.25,.45)))}}
  if(!o||o.manque)return;
  if(!o.gros&&t>o.ts-.06&&t<o.hit+.55){v.bl=-1;v.pose='counter';v.k=ez(S01(t,o.ts-.06,.14))*(1-ez(S01(t,o.hit+.2,.33)))}
  if(o.gros&&t>o.ts&&t<o.hit+.8){v.bl=-1;v.pose='raise';v.k=ez(S01(t,o.ts,.25))*(1-ez(S01(t,o.hit+.4,.4)))}}
function poseV(t,p){const v={pose:'idle',k:1,o:{},bl:-1,saut:0},h=S.pl;
  if(p.film){if(p.marche&&t<p.marche){v.pose='walk';v.o.dx=lp(-250,0,t/p.marche)}else lumiereV(v,t,p);return v}
  if(S.hp<=0){v.pose='fall';v.k=gt-S.t0;return v}
  if(gt-S.hurtT<.35){v.pose='hurt';return v}
  if(S.sautT!=null)enSaut(v,(gt-S.sautT)/(SAUT.dure+Math.max(0,LB.hero.dur('dodge').act-LB.HERO_T.dodge.act)));
  if(!v.saut&&S.dome.t0!=null)v.pose='hold';
  else if(!v.saut&&h.s==='act'){v.pose='block';v.k=Math.min(1,h.t/LB.WATCHER_T.raise);v.bl=h.t}
  if(v.pose==='idle'&&!v.saut)lumiereV(v,t,p);
  if(h.deny>0)v.o.lanternCol=LB.DENY_COL;return v}
function dessVeilleur(c,t,p,X){if(!p.film&&S.sautT!=null){/* il retombe : la cendre saute sous ses pieds */CD.bouffee(c,HX+4,HY+4,gt-S.sautT-SAUT.dure,58,16,17,{dur:.75,n:10})}
  const v=poseV(t,p),es=S.hp>0||p.film?espritDe(p,t):null;if(es){ESP.draw(c,es[0],es[1],t,X);const g=ESP.geste(es[0],es[1],X);if(g){v.pose='idle';v.k=1;v.bl=-1;v.o=g}}
  const dx=v.o.dx||0;c.fillStyle='rgba(5,5,9,'+(.42-.2*v.saut/70)+')';c.beginPath();c.ellipse(HX+dx,HY+1,42-12*v.saut/70,5,0,0,TAU);c.fill();
  const w=LB.drawWatcher(c,HX,HY,v.pose,p.film?t:gt,Object.assign({id:'p1',lanternCol:'#ffe066',k:v.k},v.o));if(w&&w.lx!=null)X.L=[w.lx,w.ly];
  if(p.film)return;if(v.bl>=0)LB.drawBlock(c,HX,HY,v.bl,LB.hero.dur('block').act);LB.tenir.dessine(c,HX,HY,S.dome,gt,DOM.a);
  if(S.mode==='play'&&LB.help.on())LB.drawRecoveryBar(c,HX,HY,S.pl)}
