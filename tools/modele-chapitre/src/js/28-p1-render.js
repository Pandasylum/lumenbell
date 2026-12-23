/* ---------- l'image du combat, les trois phases : décor, boss, coups, Veilleur, contre, puis les repères ----------
   Un coup du boss, un contre ou une rage propres au chapitre se dessinent dans 38-p2-render.js, 48-p3-render.js, selon la planche ; la foudre des rages et le coup porté sont communs. */
const FD=LB.foudre.make('214,230,255');   /* grande foudre des contres de rage, teinte du chapitre */
const borne=v=>v<0?0:v>1?1:v;
const eclat=(c,x,y,r,a,loin)=>{c.save();c.translate(x,y);c.rotate(a);LB.da.poly(c,[[-r,0],[0,-r*.7],[r,0],[0,r*.7]],loin?'#55607a':'#8f9cb4');LB.da.poly(c,[[-r,0],[0,-r*.7],[r*.2,0]],loin?'#8f9cb4':'#dfe6f2');c.restore()};
/* coup du boss : un éclat qui vole vers le Veilleur */
function coups(c){if(!S.serie)return;for(const x of S.serie.coups){const u=1-(x.ti-gt)/TPS.vol;if(x.res||u<0||x.g!=='tap')continue;eclat(c,BX-60+(HX+80-BX+60)*u,HY-150+70*u-60*Math.sin(u*Math.PI),15,-u*7)}}
/* sort tenu, en deux passes (devant : faux derrière le Veilleur, vrai par-dessus lui et son dôme). Deux lectures, une seule par sort (docs/GRAMMAIRE-SORTS.md) :
   il passe par-dessus le dôme (LB.flot ; sans dôme, à travers le Veilleur), ou il tourne autour de lui et se referme quand rien ne l'arrête ; pris dans un vortex, il devient la boule (LB.vortex). */
const VOR=LB.vortex.make(),NT=16,vol=[TPS.vol,.55,.5];let FLOT=null;
const serre=x=>x.res==='ok'||x.tombe==null&&S.dome.t0!=null?0:borne((gt-(x.tombe!=null?x.tombe-LB.TENIR_T.chute:x.a+LB.TENIR_T.grace-LB.TENIR_T.chute))/LB.TENIR_T.chute);
function tenusDessin(c,devant){const D0=[BX-60,HY-150];for(const x of tenus()){if(gt<x.a-TPS.vol)continue;
    if(!x.autour){const F=FLOT||(FLOT=LB.flot(HX,HY,LB.DOME_FX.r,vol)),k=x.res==='ok'?1:x.res==='rate'&&x.pris==null?0:LB.tenir.force(S.dome,gt);
      for(let i=0;i<NT;i++){const a=gt-(x.a-TPS.vol+(x.b-x.a-vol[1]*.5)*i/NT),l=(i*.618)%1;if(a<0||a>F.fin||(k>=.5?!devant:(i%2===0)===devant))continue;const p=F.chemin(D0,l,90,a,k);eclat(c,p[0],p[1],9+(i%3)*4,-a*7+i)}continue}
    const e=x.res==='ok'?1-borne((gt-x.b)/.3):x.tombe!=null||x.res?1-borne((gt-(x.tombe!=null?x.tombe:x.a+LB.TENIR_T.grace))/.3):1,q=1-.62*serre(x);if(e<=0)continue;
    const orbe=(i,h)=>[HX+Math.cos(gt*3+i*2.4)*(150+30*h)*q,HY-78+Math.sin(gt*3+i*2.4)*(62+18*h)*q];
    if(x.vortex&&x.pris!=null&&!(x.res==='ok'&&gt>x.b)){if(devant){const u=x.tombe!=null?borne(1-(x.tombe-gt)/LB.TENIR_T.boule):0;if(x.res!=='rate')VOR.charge(c,gt,{t0:x.pris,tp:Math.max(x.pris+.2,x.b-LB.hero.dur('dodge').act),tr:1e9,C:[HX+78-60*u*u,HY-128+50*u*u],src:orbe,seed:7,mat:'dust',R:22,puce:(c,x,y,a,z)=>eclat(c,x,y,9*z*2,a)})}continue}
    if(x.vortex&&x.res==='ok')continue;
    c.save();c.globalAlpha*=e;for(let i=0;i<NT;i++){const u=borne((gt-(x.a-TPS.vol)-i*.012)/(TPS.vol-.2)),o=orbe(i,(i*.618)%1),dv=Math.sin(gt*3+i*2.4)>0;if(u<=0||dv!==devant)continue;const v=u*u*(3-2*u);eclat(c,D0[0]+(o[0]-D0[0])*v,D0[1]+(o[1]-D0[1])*v,(dv?13:8)+(i%3)*3,gt*4+i,!dv)}c.restore()}}
function contre(c,p){const k=S.contre;if(k){const t=gt-k.t0,u=t/k.hit,A=LAMPE;
    if(k.rage){FD.charge(c,t,A,TPS.charge);FD.foudre(c,t,k.hit,p,false,HY);FD.apotheose(c,t,k.hit,p,HY)}
    else if(u<1.3)LB.fx.ruban(c,v=>A[0]+(p[0]-A[0])*v,v=>A[1]+(p[1]-A[1])*v-70*Math.sin(v*Math.PI),Math.max(0,u-.34),Math.min(1,u),1-borne((u-1)/.3),gt,LB.fx.RUBAN.or)}
  if(S.coup&&!S.coup.rage){const d=gt-S.coup.t,f=LB.impact.flash(d,1);LB.impact.draw(c,d,p,1,S.bossHp);if(f>0)LB.da.rect(c,-200,-60,W+400,H+120,'rgba(226,236,255,'+Math.min(LB.impact.T.flashMax,f)+')')}}
function peint(c,t){const B=BOSS[S.ph],p=[BX,HY-B.haut],e=gt-S.t0,k=c.canvas.width/W,d=S.coup?gt-S.coup.t:9,sh=LB.motion.reduced()?0:S.shake+LB.impact.shake(d,1);
  c.setTransform(k,0,0,k,0,0);c.save();c.translate(Math.sin(t*71)*sh*.5,Math.cos(t*57)*sh*.35);TF.cam(c,(HX+BX)/2,HY-90,LB.motion.reduced());
  DECOR.fond(c,S.ph);
  c.save();c.translate(BX,HY);B.dessine(c,t,{rage:S.cri||(S.serie&&S.serie.rage)?1:0,touche:borne(1-d/.4),chute:S.bossHp<=0?borne(e/TPS.ko):0});c.restore();
  coups(c);tenusDessin(c,false);veilleur(c,t);tenusDessin(c,true);contre(c,p);TF.braises(c);LB.parfait.draw(c);c.restore();
  frise(c);
  if(S.mode==='intro'){const T=TXT[S.ph];LB.nomPhase(c,e,T.eye(),T.boss(),CHAPTER.color)}}
