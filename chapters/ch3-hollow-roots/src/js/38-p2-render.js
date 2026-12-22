/* ---------- Phase II · La Ramure : dessin de l'agglomérat (le chef hissé sur la masse des égarés), ses sorts, ses contres, l'entrée et la chute.
   Planches validées par Kevin : c3-boss-p2-agglomerat (skin, fusion, ultime) et c3-boss-p2 v2 (sorts, poses, contres). Le chef (34-p2-boss.js), les égarés (24-p1-boss.js),
   le pinceau des contres (26-fx.js) et le Veilleur (28-p1-render.js) sont ceux du jeu ; la grande foudre est celle de la série (LB.foudre, shared/js/26-foudre.js), teinte ambre.
   Dessin seul : l'état vient de S (20-p1-logic.js, branche S.ph===2). ---------- */
const D2=(()=>{
const {HANDPOS,mound,front,binds,bindPts,tellRoots,spike,ronceJet,ballDraw,orb,chain,bindRoots,flame2,spike2,whip2,leafRain,ecl,armQ,acornQ}=RAM;   /* le dessin : 36-chef-masse.js et 37-chef-sorts.js */
const GY=474,CXc=712,VX=HXF,VY=HYF,RI=P2.riposte.hit,BIG=P2.big,GF=LB.foudre.make('255,232,170');
const E3=ez,EIO=u=>{u=clp(u,0,1);return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2},win=pg;
const bmp=(d,up,down)=>d<-up?0:d<0?E3((d+up)/up):1-E3(d/down);
const L2=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
/* ---------- poses du chef (planche v2) ---------- */

const loc=(g,P)=>{const a=P.lean,x=g[0]-P.hip[0],y=g[1]-P.hip[1];return[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)]};
const mk=P=>{for(const k of Object.keys(P))if(k.endsWith('G')){P[k.slice(0,-1)]=loc(P[k],P);delete P[k]}return P};
const IDLE={hip:[0,-150],lean:.14,kN:[-40,-76],fN:[-52,0],kF:[26,-80],fF:[36,0],eN:[-70,-44],hN:[-100,-14],eF:[52,-54],hF:[46,6],hd:0,jaw:.3,eyes:1,rg:0,kneel:0,cape:0,sa:-1.72,pl:1,gd:0};   /* gd : main basse sur le bâton (il le lève par le pied) */
const PO={
  raise:mk({hip:[0,-152],lean:.04,kN:[-44,-76],fN:[-52,0],eN:[-108,-112],hN:[-92,-176],eF:[60,-70],hF:[44,-12],hd:-.02,jaw:.5,sa:-.92,pl:0,gd:1}),
  lash:mk({hip:[-8,-138],lean:.34,kN:[-56,-70],fN:[-62,0],eN:[-100,-80],hN:[-150,-40],eF:[70,-40],hF:[84,10],hd:.1,jaw:.85,cape:1,sa:-2.55,pl:0}),
  roar:mk({hip:[0,-158],lean:-.08,kN:[-42,-78],fN:[-56,0],fF:[40,0],eN:[-70,-150],hN:[-96,-220],eF:[84,-150],hF:[120,-208],hd:-.4,jaw:1,cape:1,sa:-1.75,pl:0}),
  lift:mk({hip:[0,-154],lean:.06,eN:[-64,-90],hN:[-86,-110],hd:-.05,jaw:.5,sa:-1.6,pl:0,gd:1}),
  plant:mk({hip:[-8,-128],lean:.42,kN:[-58,-64],fN:[-62,0],kF:[30,-72],fF:[40,0],eNG:[-104,-130],hNG:[-130,-120],eF:[60,-30],hF:[70,30],hd:.2,jaw:.95,cape:1,sa:-1.75,pl:1}),
  twirl:mk({hip:[0,-156],lean:0,eN:[-104,-104],hN:[-92,-160],hd:-.2,jaw:.7,sa:-2.05,pl:0,gd:1}),
  fling:mk({hip:[-14,-140],lean:.32,kN:[-60,-70],fN:[-64,0],eN:[-104,-110],hN:[-160,-110],hd:.05,jaw:.9,cape:1,sa:-2.3,pl:0}),
  kneel:mk({hip:[16,-80],lean:.46,kN:[-42,-10],fN:[24,-2],kF:[42,-12],fF:[100,-2],kneel:1,eNG:[-66,-80],hNG:[-90,-8],eFG:[40,-70],hFG:[30,-10],hd:.6,jaw:.12,eyes:.15,pl:0,sa:-1.9}),
  stagger:mk({hip:[10,-156],lean:-.16,kN:[-36,-80],fN:[-48,0],kF:[30,-82],fF:[44,0],eN:[-60,-100],hN:[-90,-130],eF:[80,-120],hF:[100,-170],hd:-.5,jaw:1,cape:1,sa:-1.3,pl:0})};
for(const k in PO)PO[k]=Object.assign({},IDLE,PO[k]);
const lp=(a,b,u)=>{const r={};for(const k in a){const x=a[k],y=b[k]==null?x:b[k];r[k]=Array.isArray(x)?[x[0]+(y[0]-x[0])*u,x[1]+(y[1]-x[1])*u]:typeof x==='number'?x+(y-x)*u:x}return r};

const hurtK=(u,at)=>bmp(u-at,.04,.8);

const BR=36,DOME=LB.DOME_FX.r+BR;
function ballAt(u,top,hold){
  /* la chaîne traverse par-dessus le Veilleur (passage), le chef rappelle la boule vers le haut, puis la relance au ras du sol : choc sur le dôme à P2.boule.contact, retour au bout de la chaîne */
  const R=[VX+DOME,VY],Lf=[VX-DOME,VY],T=[top[0],top[1]],[pa,pb]=P2.boule.pass[0],C=P2.boule.contact[0],F=P2.boule.fly,K=P2.boule.back,tm=pa-.6;
  if(u<tm)return{p:T,r:BR*E3(u/(tm-.1)),tether:0,air:1};
  if(u<pa){const q=(u-tm)/(pa-tm);return{p:L2(T,R,q*q),r:BR,tether:.3}}
  if(u<pb){const a=Math.PI*(u-pa)/(pb-pa);return{p:[VX+Math.cos(a)*DOME,VY-Math.sin(a)*DOME*.95],r:BR,tether:.2,pass:1}}
  if(u<C-F){const q=E3((u-pb)/(C-F-pb));return{p:[lerp(Lf[0],T[0],q),lerp(Lf[1],T[1],q)-Math.sin(Math.PI*q)*70],r:BR,tether:1,air:q>.85}}
  if(u<C){const q=(u-(C-F))/F,x=lerp(T[0],R[0],q*q*(2.2-1.2*q)),y=lerp(T[1],VY,E3(Math.min(1,q*2.4)));return{p:[x,y],r:BR,tether:Math.min(1,.3+q*.7)}}
  if(hold)return{p:R,r:BR,tether:1};   /* contre réussi : la boule repoussée reste contre le dôme, le contre la reprend d'ici et la renvoie une seule fois */
  if(u<C+K){const q=E3((u-C)/K);return{p:L2(R,T,q),r:BR*(1-q*.3),tether:1}}
  return{p:T,r:BR*.7*(1-clp((u-C-K)/.3,0,1)),tether:1,air:1}}
/* ---------- état de l'instant ---------- */
function walkPose(u,len){const ph=u/len*Math.PI*2,s=Math.sin(ph),cN=Math.max(0,-Math.cos(ph)),cF=Math.max(0,Math.cos(ph));
  const P=Object.assign({},IDLE);P.hip=[0,-148-5*Math.abs(Math.cos(ph))];P.lean=.2;
  P.fN=[-30-34*s,-16*cN];P.kN=[-40-26*s,-76-8*cN];P.fF=[20+34*s,-16*cF];P.kF=[24+24*s,-80-8*cF];P.hd=.08;P.jaw=.15;P.sa=-1.66+.2*s;P.pl=.5+.5*s;return P}

const RAISE={eN:[-30,-150],hN:[-10,-226],sa:-1.57,hd:-.15,jaw:.7};
const ROAR={eN:[-70,-150],hN:[-96,-220],eF:[84,-150],hF:[120,-208],hd:-.4,jaw:1,lean:-.05};

const EARTH=['#2a1f13','#1a120b','#3a2c1a','#46513c'];
/* sort « ronce » (phase II) : un égaré de la masse la jette de la main, une ronce épineuse jaillit en jet dans les airs jusqu'au Veilleur (d : temps avant l'impact ; départ à -0,75, impact à 0) */
/* l'égaré qui la lance : tiré au hasard dans le lot au premier sort de la série, il lève le bras (raise) et la ronce part de sa main (HANDPOS, relevée au dessin) */
const THROWERS=[4,5];   /* deux égarés de la gauche de la masse (rangs de RAM.EGT) : leur bras part vers le Veilleur */
const throwerOf=th=>{if(th.eg==null)th.eg=THROWERS[Math.floor(Math.random()*THROWERS.length)];return th.eg};
const raiseOf=(i,t)=>{if(S.ph!==2||S.mode!=='play')return 0;let r=0;for(const th of S.th){if(th.k!=='racine'&&th.k!=='trap'||(th.k==='racine'&&th.ser&&th.ser.fin)||th.res==='skip'||throwerOf(th)!==i)continue;const d=t-th.ti;if(d>-1.2&&d<.4)r=Math.max(r,E3(clp((d+1.2)/.42,0,1))*(1+.05*Math.sin(d*40)*clp((d+1.2)/.4,0,1))*(1-E3(clp((d+.7)/.3,0,1))*.9))   /* annonce : le bras monte en tremblant de -1,2 à -0,8, se détend au jet (-0,7) */}return r};
const HAND_EG=th=>HANDPOS[throwerOf(th)]||[600,380];
/* ---------- le sort en cours : le dernier démarré, tant que ses menaces sont à l'écran (th.st = départ du sort, posé par plan()) ---------- */
function groupAt(t){let best=null;
  for(const th of S.th){if(th.st==null||th.st>t)continue;if(!best||th.st>=best.st)best={st:th.st,sp:th.sp}}
  if(!best)return null;
  best.list=S.th.filter(x=>x.st===best.st&&x.sp===best.sp);
  const last=Math.max(...best.list.map(x=>x.ti));if(t>last+(best.sp==='boule'?.9:.8))return null;
  best.u=t-best.st;best.hits=best.list.map(x=>x.ti-best.st).sort((a,b)=>a-b);return best}
const TELL=new Set(['fouet','racine','trap']);
function tellNow(t){let k=0;for(const th of S.th){if(th.res||!TELL.has(th.k))continue;const c=t-(th.ti-1),v=c>0&&c<.8?ezo(c/.5):c>=.8&&c<1?1-ezo((c-.8)/.2):0;if(v>k)k=v}return k}
/* la pose du chef en combat : selon le sort en cours (temps de la planche, calés sur les menaces réelles), le rugissement et le contre encaissé */
function playPose(t){const g=groupAt(t),o={P:Object.assign({},IDLE),fx:{},lash:null,hurt:0,shake:0,g};let P=o.P;P.jaw=.2+.5*beat(t);
  if(g){const u=g.u,H=g.hits,a=H[H.length-1];
    if(g.sp==='marcheur'||g.sp==='vfinal'){P=lp(lp(P,PO.lift,EIO(win(u,.05,.45))*(1-win(u,.5,.62))),PO.plant,bmp(u-.6,.12,.5)*.6);if(u>.6&&u<1.2)o.fx.thud=u-.6;o.shake=bmp(u-.6,.02,.3)*3}
    else if(g.sp==='fouet'&&g.list[0].ser&&g.list[0].ser.fin){const L=P2.ultWhip.lash;let k=0;g.list.forEach(x=>k=Math.max(k,bump(t,x.ti-L[0],x.ti-L[1],x.ti+L[2])));P=lp(P,PO.lash,k)}   /* Double Ramure : il lance le bras, la ronce part de la masse (plus bas) */
    else if(g.sp==='fouet'){const r=EIO(win(u,0,.6))*(1-EIO(win(u,a+.2,a+.65)));let k=0;H.forEach(s=>k=Math.max(k,bmp(u-s,.22,.3)));P=lp(lp(P,PO.raise,r),PO.lash,k);o.lash={k,r,d:H.map(s=>u-s)}}
    else if(g.sp==='racine'){let pk=0;H.forEach(h=>pk=Math.max(pk,bmp(u-(h-.45),.25,.35)));P=lp(lp(P,PO.lift,EIO(win(u,.1,.5))*(1-win(u,a-.25,a+.05))),PO.plant,pk);o.shake=H.reduce((m,h)=>Math.max(m,bmp(u-(h-.45),.02,.25)*3),0)}
    else if(g.sp==='boule'){const [pa,pb]=P2.boule.pass[0],c=P2.boule.contact[0],F=P2.boule.fly;P=lp(P,PO.twirl,EIO(win(u,0,.4))*(1-win(u,pa-.7,pa-.55)));P=lp(P,PO.fling,bmp(u-(pa-.5),.15,.5));P=lp(P,PO.lift,bmp(u-(pb+.4),.3,.3)*.7);P=lp(P,PO.fling,bmp(u-(c-F+.1),.15,.6))}
    else if(g.sp==='etreinte'){g.list.filter(x=>x.g==='tap').forEach(x=>{const k=bmp(u-(x.ti-g.st-.45),.16,.4);if(k>0)P=lp(P,PO.plant,k*.7)})}
    else if(g.sp==='glands'){const J=GLD.jerk;let jk=0;g.list.forEach(x=>jk=Math.max(jk,bump(u,x.ti-g.st-J[0],x.ti-g.st-J[1],x.ti-g.st-J[2])));P=lp(P,PO.stagger,jk*.5);P.hd=(P.hd||0)-.3*jk}}   /* il secoue violemment la tête : un gland se détache de sa ramure */
  if(S.roar){const ru=t-S.roar.t0,dur=S.roar.t1-S.roar.t0,r=EIO(win(ru,0,.45))*(1-EIO(win(ru,dur-.35,dur)));P=lp(P,PO.roar,r);o.shake=Math.max(o.shake,r*(.6+.4*Math.sin(t*40))*2.6)}
  const c=S.cnt;if(c){if(c.cn==='rage'||c.cn==='ult'){const bd=t-c.t0;o.hurt=Math.max(...BIG.bind.map(b=>hurtK(bd,b)*.5),c.cn==='ult'?hurtK(bd,BIG.hit):0);   /* rage : la foudre frappe la branche, pas lui ; il plie sous la branche (plus bas) */if(bd>0)o.shake=Math.max(o.shake,...BIG.bind.map(b=>bmp(bd-b,.02,.2)*2.5),bmp(bd-BIG.hit,.02,.8)*9)}
    else if(CTR2[c.cn])P=lp(P,PO.stagger,.95*bmp(t-c.t0-c.hitAt,.04,1.3));   /* contre d'un sort simple : il chancelle sous le coup porté (planche c3-contres) */
    else o.hurt=hurtK(t-c.t0,c.hitAt);
    if(c.cn==='rage'&&c.ser.rage){const ws=t-c.t0-BIG.hit-P2.branch.whack[c.ser.rage>1?1:0];P=lp(P,PO.stagger,.95*bmp(ws,.04,1.4))}}   /* la branche lui balaie / lui tombe sur la tête */
  o.P=P;return o}
/* ---------- contres (écran ; ambre du Veilleur, pinceau des contres de la phase I) ---------- */
let CR={ch:[CXc,300],top:[CXc-100,200],hand:[CXc-80,330],head:[CXc-40,170]};   /* repères du chef à l'écran, relevés à chaque image */
function ctrDraw(C,L,ch,feet,t){const u=C.u;if(u<0||u>3.4)return;const v=u-RI;
  if(C.kind==='onde'){const x0=VX+40,x1=feet[0]-30,f=E3(clp(u/RI,0,1)),xf=lerp(x0,x1,f),fade=1-clp((u-RI)/.7,0,1);
    for(let k=0;k<3;k++){const xx=xf-k*26,r=lerp(70,120,f)-k*12;if(xx<x0||fade<=0)continue;X.save();X.globalAlpha=fade*(1-k*.2);X.translate(xx,VY+4);X.scale(1,1.15);croissant(X,0,-r*.55,0,r,'rgba(255,190,80,.4)',.55);croissant(X,0,-r*.55,0,r*.88,'rgba(255,224,138,.85)',.45);croissant(X,0,-r*.55,0,r*.62,'rgba(255,251,234,.9)',.32);X.restore()}
    if(v>=0){for(let i=0;i<3;i++){const q=(v-i*.12)/.7,r=24+110*E3(clp(q,0,1));LB.fx.onde(X,ch[0],ch[1],r,r,q,11-i*2,OND_A,i*1.9)}petalsFall(X,ch[0],ch[1]-40,v,77,['#ffe08a','#fffbea','#ffae2a'])}}
  if(C.kind==='boule'){const W0=.1,T0=C.top,A=[VX+DOME,VY-BR*.4],Hh=[ch[0],ch[1]-14];   /* la boule repoussée revient violemment : arrachée de la garde, elle fend l'air au bout de sa chaîne et s'écrase sur la tête du chef, puis rebondit dans le tas */
    let p,r=BR,al=1;
    if(u<W0){p=[A[0]+Math.sin(u*90)*3,A[1]]}
    else if(u<RI){const q=clp((u-W0)/(RI-W0),0,1),e=q*q*q;p=[lerp(A[0],Hh[0],e),lerp(A[1],Hh[1],e)-Math.sin(Math.PI*e)*60];r=BR*(1+.2*e);
      for(let g=1;g<=4;g++){const e2=Math.max(0,(q-g*.07))**3,pg=[lerp(A[0],Hh[0],e2),lerp(A[1],Hh[1],e2)-Math.sin(Math.PI*e2)*60];amberLine(X,[pg,[lerp(pg[0],p[0],.5),lerp(pg[1],p[1],.5)]],5-g,.7*(1-g/5))}}
    else{const w=clp(v/.45,0,1),e=E3(w);p=[lerp(Hh[0],T0[0]-30,e),lerp(Hh[1],T0[1]+40,e)-Math.sin(Math.PI*w)*40];r=BR*(1.2-.5*w);al=1-clp((v-.3)/.35,0,1)}
    X.save();X.globalAlpha=al;const Q=[];for(let j=0;j<=14;j++)Q.push(bz2(T0,[(T0[0]+p[0])/2,Math.max(T0[1],p[1])+(v>=0?30:4)],[p[0],p[1]-r*.6],j/14));chain(X,Q,.7,-u*30);
    ballDraw(p[0],p[1]+r*.3,r,-p[0]/BR*2,t);X.restore();
    if(v>=0){hitStar(X,Hh,v,200);eclats(X,Hh[0],Hh[1],v,26,['#5a3d1c','#2b1e12',AMB[2]],340,53,feet[1]+4);for(let i=0;i<2;i++){const q=(v-i*.1)/.5,r=20+120*E3(clp(q,0,1));LB.fx.onde(X,Hh[0],Hh[1],r,r,q,13-i*4,OND_A,i*2.2)}}}
  if(C.kind==='rage'||C.kind==='ult'){const ult=C.kind==='ult',cxC=CXc,gy=GY,two=!ult&&C.rg>1,p=ult?[cxC,Math.min(ch[1],330)-10]:two?[784,150]:[BRANCH.PIV[0]-6,BRANCH.PIV[1]+4];   /* rage : la foudre fend (rage 1) ou coupe (rage 2) la branche au-dessus de lui */
    GF.charge(X,u,L,BIG.run);if(u<BIG.hit+.5)bindRoots(cxC,gy,[cxC,300],u,BIG.bind,1-clp((u-BIG.hit-.1)/.4,0,1));
    if(u<BIG.hit){const q=clp((u-BIG.run+.1)/(BIG.hit-BIG.run+.1),0,1);if(q>0)LB.lanternBeam(X,L,L2(L,p,E3(q)),ult?9:6,1)}
    GF.apotheose(X,u,BIG.hit,p,gy);GF.foudre(X,u,BIG.hit,p,ult,gy);
    if(ult&&u>BIG.hit&&u<BIG.hit+.6){const al=1-clp((u-BIG.hit)/.6,0,1);bolt(X,p,[feet[0]-20,gy],79,7,al)}
    if(!ult){const dh=u-BIG.hit,ws=dh-P2.branch.whack[two?1:0];   /* la cassure : écorce, bois clair, feuilles ; puis le coup de la branche sur sa tête */
      eclats(X,p[0],p[1],dh,22,['#0a110d','#1b2a22','#8a7f61',AMB[2]],320,57,gy+6);leafRain(X,p[0]-60,p[1],dh,26,5);eclats(X,C.head[0],C.head[1],ws,20,['#2b2014','#3a2b19','#c9bd94',AMB[2]],300,63,gy+6)}}}
/* ===================== contres des sorts simples (planche c3-contres v3 validée par Kevin, 13 déc. 2026) =====================
   Aucun ne passe par la foudre ni le tonnerre (réservés aux rages et à l'ultime). Chaque contre reprend la matière du sort que le Veilleur vient de repousser,
   la teinte d'ambre à la lanterne et la rend au chef, qui chancelle sous le coup porté commun (LB.impact, shared/js/27-impact.js). La Boule garde son contre.
   u : temps de la planche (P2.ctr), u = t - départ du contre + off ; la lanterne se lève à u = off. mid : avant le Veilleur ; over : après lui. */
const CT2=P2.ctr,CA2=CT2.off;
/* départ : un trait d'ambre file de la lanterne à la matière du sort (court, net, aucun anneau) */
function spark2(c,L,p,u){if(u<0||u>.32)return;const q=E3(u/.2),f=1-clp((u-.18)/.14,0,1),e=L2(L,p,q),s=L2(L,p,Math.max(0,q-.35));strk(c,[s,e],[[7,'rgba(255,190,80,'+.3*f+')'],[2.6,'rgba(255,224,138,'+f+')'],[1,'rgba(255,251,234,'+f+')']])}
/* la bougie du dernier Marcheur repoussé (couché devant le Veilleur, 28-p1-render.js) : sa flamme part au contre */
const candleOf=th=>{if(!th)return[VX+176,VY-17];const w=walkerOf(th,resT(th));return[w.x+46-14*w.s,w.y-17]};
/* les racines plantées devant le bouclier (position des racines du sort, 38-p2-render : x = VX + 46 + j × 22) */
const rootXs=ser=>{const J=ser.th.filter(x=>x.k==='racine').map(x=>x.j||0);return(J.length?[...new Set(J)]:[0,1,2]).map(j=>VX+46+j*22)};
const CTR2={
  /* ---------- Marcheur : « Les liens » (la flamme de sa bougie court au sol, remonte les trois ronces de la masse, qui cassent ; elles repoussent ensuite) ---------- */
  liens:{Q:CT2.liens,hits:()=>{const Z=CT2.liens;return[[Z.cut[0],[715,446],.4],[Z.cut[1],[715,390],.4],[Z.cut[2],[690,220],1]]},
    B:u=>i=>{const Z=CT2.liens,a=Z.amb[0]+i*.15;if(u>Z.grow[0])return{grow:pg(u,Z.grow[0]+i*.12,Z.grow[1])};return{amb:pg(u,a,a+.3)*1.6,cut:pg(u,Z.cut[i],Z.cut[i]+.35)}},
    ms:u=>CT2.liens.cut.reduce((a,h)=>a+bmp(u-h,.02,.35)*3,0),
    over:(c,u,L,cf)=>{const Z=CT2.liens,C0=candleOf(cf.src),B0=bindPts(0)[0],run=pg(u,Z.run[0],Z.run[1]);spark2(c,L,C0,u-CA2);
      const gr=pg(u,CA2+.15,Z.fl);if(u<Z.fl&&gr>0)flame2(c,C0[0],C0[1]+4,6+14*gr,0,1);
      else if(u>=Z.fl&&u<Z.run[1]+.1){const hop=q=>[lerp(C0[0],B0[0],q),lerp(C0[1],B0[1],q)-Math.abs(Math.sin(q*Math.PI*4))*18*(1-q*.5)],q=ez(run),p=hop(q);flame2(c,p[0],p[1],16,-Math.PI/2+.5,1);
        for(let k=1;k<6;k++){const p2=hop(ez(Math.max(0,run-k*.03)));c.fillStyle='rgba(255,214,120,'+(.5-k*.08)+')';c.beginPath();c.arc(p2[0],p2[1],3-k*.4,0,TAU);c.fill()}}
      Z.cut.forEach((h,i)=>{const m=bindPts(i)[8];eclats(c,m[0],m[1],u-h,14,[AMB[2],AMB[1],'#241a10','#3a2b19'],280,40+i,GY+6)});
      const hd=Z.cut[2];if(u>hd&&u<hd+.5)eclats(c,CXc-40,250,u-hd,10,['#2b2014','#3a2b19',AMB[2]],220,77,GY)}},
  /* ---------- Fouet : « Le fouet rendu » (l'ambre remonte le fouet jusqu'à la masse, il se relève et claque en travers de son visage) ---------- */
  fouet:{Q:CT2.fouet,hits:()=>[[CT2.fouet.hit,[652,134],1]],
    /* la ronce reste celle du bâton ; prise dans la garde, l'ambre la remonte, elle s'arrache et lui claque au visage */
    rope:u=>{const Z=CT2.fouet,B=CR.top,H0=[VX+92,VY-60],F=[CR.head[0]-6,CR.head[1]-26];let e,m;
      if(u<Z.up[0]){const tr=Math.sin(u*70)*2*pg(u,Z.amb[0],Z.up[0]);e=[H0[0]+tr,H0[1]];m=[(B[0]+H0[0])/2+30,(B[1]+H0[1])/2+80]}
      else if(u<Z.hit){const q=Math.pow(pg(u,Z.up[0],Z.hit),1.7);e=bz2(H0,[210,40],F,q);m=L2([(B[0]+H0[0])/2+30,(B[1]+H0[1])/2+80],[B[0]-190,B[1]-70],Math.min(1,q*1.3))}
      else{const q=ez(pg(u,Z.hit,Z.fall[1]));e=L2(F,[B[0]-46,B[1]+190],q);m=L2([B[0]-150,B[1]+10],[B[0]-60,B[1]+60],q)}
      const Q=[];for(let j=0;j<=22;j++)Q.push(bz2(B,m,e,j/22));const ret=pg(u,Z.fall[1],Z.fall[1]+.5),P=RAM.k2.sub(Q,Math.max(.06,1-ret));return P.length<2?Q.slice(0,2):P},
    mid:(c,u)=>{const Z=CT2.fouet;whip2(c,CTR2.fouet.rope(u),u<Z.amb[0]?0:u<Z.amb[1]?pg(u,Z.amb[0],Z.amb[1])*.999:1+(1-pg(u,Z.fall[0],Z.fall[1])))},
    over:(c,u,L)=>{const Z=CT2.fouet,F=[652,134],d=u-Z.hit;spark2(c,L,[VX+92,VY-34],u-CA2);
      if(d>=0&&d<.45){const k=1-d/.45;star(c,F[0],F[1],60*k+10,4,.3,'rgba(255,214,120,'+k+')',.18);star(c,F[0],F[1],26*k+4,4,.3+Math.PI/4,'rgba(255,251,234,'+k+')',.25)}   /* le claquement sur la joue */
      eclats(c,F[0]+4,F[1]+6,d,18,['#2b2014','#3a2b19',AMB[2],AMB[1]],300,91,GY)}},
  /* ---------- Racine : « La pluie de lumière » (les racines plantées éclatent en échardes d'ambre qui montent en gerbe, restent suspendues, retombent en pluie serrée sur lui) ---------- */
  pluie:{Q:CT2.pluie,hits:()=>{const h=CT2.pluie.hit;return[[h,[660,170],1],[h+.35,[720,300],.45]]},
    drops:cf=>{if(cf.drops)return cf.drops;const Z=CT2.pluie,X0=rootXs(cf.ser),r=rndS(1717),D=[];
      for(let i=0;i<Z.n;i++)D.push({x0:X0[i%X0.length]+4+(r()-.5)*10,y0:VY-10-r()*36,hx:560+r()*260,hy:20+r()*70,gx:600+r()*190,gy:110+r()*290,dl:r()*.18,rd:r()*.55,sz:.7+r()*.6});return cf.drops=D},
    ms:(u,cf)=>{const Z=CT2.pluie,wet=CTR2.pluie.drops(cf).filter(d=>u>Z.rain[0]+d.rd+.14).length;return Math.min(4,wet*.06)*(1-pg(u,1.9,2.3))},
    mid:(c,u,cf)=>{const Z=CT2.pluie,br=pg(u,Z.up[0]-.02,Z.up[0]+.06);if(br<1)rootXs(cf.ser).forEach(x=>spike2(c,x,VY+2,46*(1-br),9,.12,pg(u,Z.lit[0],Z.lit[1])))},
    over:(c,u,L,cf)=>{const Z=CT2.pluie;spark2(c,L,[VX+74,VY-20],u-CA2);
      CTR2.pluie.drops(cf).forEach((d,i)=>{const t0=Z.up[0]+d.dl*.5,q=pg(u,t0,Z.up[1]+d.dl),tr=Z.rain[0]+d.rd,fall=(u-tr)/.16;let p,an=0,len=6,al=1;
        if(u<t0)return;
        if(u<tr){if(q<1){const e=ez(q),M=[lerp(d.x0,d.hx,.35),-60];p=bz2([d.x0,d.y0],M,[d.hx,d.hy],e);const p2=bz2([d.x0,d.y0],M,[d.hx,d.hy],Math.max(0,e-.05));an=Math.atan2(p[1]-p2[1],p[0]-p2[0]);len=12}
          else{p=[d.hx+Math.sin(u*9+i)*2,d.hy+Math.sin(u*5+i)*2];an=Math.PI/2;len=3}}
        else if(fall<1){p=[lerp(d.hx,d.gx,fall),lerp(d.hy,d.gy,fall*fall)];an=Math.atan2(d.gy-d.hy,d.gx-d.hx);len=18}
        else{const e=u-tr-.16;if(e>.9)return;p=[d.gx,d.gy];al=1-pg(e,.3,.9);   /* la goutte claque sur l'écorce et y reste un moment, allumée */
          if(e<.18){const k=1-e/.18;star(c,p[0],p[1],10*k*d.sz+3,4,.3,'rgba(255,214,120,'+k+')',.25)}
          c.fillStyle='rgba(255,214,120,'+al+')';c.beginPath();c.arc(p[0],p[1],2.2*d.sz,0,TAU);c.fill();return}
        ecl(c,p,an,len,d,al)});
      rootXs(cf.ser).forEach((x,j)=>eclats(c,x+4,VY-20,u-Z.up[0],10,[AMB[2],AMB[1],'#1f160d'],260,80+j,VY+6))}}};
/* temps du contre d'un sort simple, en secondes depuis son départ (20-p1-logic.js) : hit = le coup porté (1 PV), dur = jusqu'à la suite, len = durée du dessin */
function ctrTime(kind){const K=CTR2[kind];if(!K)return null;return{hit:K.Q.hit-CA2,dur:K.Q.hit-CA2+CT2.tail,len:K.Q.d-CA2}}
/* le contre simple en cours : {K, u, cf} ou null */
function ctrNow(t){const cf=S.cfx;if(!cf||S.mode!=='play')return null;const K=CTR2[cf.kind];if(!K)return null;const u=t-cf.t0+CA2;return u<0||u>K.Q.d?null:{K,u,cf}}
/* ---------- la branche maîtresse (contre de décor, principe du creuset du C1) : son état à l'instant t, d'après les contres de rage (S.brk) et l'ultime ----------
   rage 1 : la foudre la fend, la partie cassée bascule sur la fourche (lui balaie la tête) et pend ; rage 2 (Difficile) : elle tombe sur lui et reste au sol ;
   Facile et Normal : elle tombe pendant l'ultime, quand la masse se déchire. Elle tombe aussi depuis l'arbre si la rage 1 a été ratée. */
/* ---------- la ramure du chef, blessée par les contres de rage (planche docs/planches/blessures-rages.html) : rage 1, brisée à mi-longueur ; rage 2 (Difficile) ou ultime, tout ce côté arraché ----------
   Les morceaux partent de la tête, tournent, tombent devant la masse ; le bout s'efface, le merrain reste au sol, à la place où la phase III le retrouve. */
const ramureT=(n,ko)=>{const B=S.brk||{},u=ko?S.koT+BIG.hit+.05:null;return n===1?(B.r1!=null?B.r1+BIG.hit:u):B.r2!=null?B.r2+BIG.hit:u};
function ramureN(t,ko){for(const n of[2,1]){const a=ramureT(n,ko);if(a!=null&&t>=a)return n}return 0}
function ramureTombe(t,ko){const Q=P2.ramure;for(const n of[1,2]){const a=ramureT(n,ko),u=t-a;if(a==null||u<0){S.brk['p'+n]=null;continue}
  if(!S.brk['p'+n]){if(!RAM.pointe)continue;const m=X.getTransform().inverse(),p=RAM.pointe[n-1];S.brk['p'+n]=[m.a*p[0]+m.c*p[1]+m.e,m.b*p[0]+m.d*p[1]+m.f]}
  const p=S.brk['p'+n],fin=Q.sol[n-1],q=pg(u,0,Q.chute),al=n===1?1-pg(u,Q.reste,Q.efface):1;if(al<=0)continue;
  const v=u-Q.chute,reb=v>0&&v<Q.rebond?Math.sin(v/Q.rebond*Math.PI)*9:0;X.save();X.globalAlpha*=al;
  CH.morceau(X,n,lerp(p[0],fin[0],E3(q)*.6+q*.4),lerp(p[1],fin[1],q*q)-26*Math.sin(q*Math.PI)-reb,lerp(0,fin[2],q),lerp(Q.ech,1,q));X.restore();
  eclats(X,p[0],p[1],u,16,['#c9a869','#8f6d3c','#5c4a30','#3d5630'],240,140+n,GY+4,600);eclats(X,fin[0]-30,GY,v,9,['#2a1f13','#3a2c1a','#8f6d3c'],150,150+n,GY+5,600)}}
function branchAt(t,ko){const B=S.brk||{},Q=P2.branch,H=BIG.hit;let st={k:'entier'},land=null;
  if(B.r1!=null){const dh=t-B.r1-H;if(dh>=0){const e=pg(dh,0,Q.swing),sw=dh>Q.swing?.32*Math.exp(-(dh-Q.swing)*2)*Math.sin((dh-Q.swing)*6.5):0;st={k:'fendue',a:BRANCH.HANG*e*e+sw+Math.sin(t*1.3)*.02*pg(dh,1,2)}}}
  const fall=t0=>{const dh=t-t0;if(dh<0)return;st={k:'tombe',f:Math.min(1,dh/Q.fall),a0:st.k==='fendue'?BRANCH.HANG:0};land=dh-Q.fall};
  if(B.r2!=null)fall(B.r2+H);
  if(ko&&st.k!=='tombe')fall(S.koT+H+Q.ult);
  BRANCH.set(st);return land}
/* ---------- rages de la phase II (planche validée c3-rages, 13 déc. 2026 ; docs/decisions/2026-12-13-c3-rages-spectaculaires.md) ----------
   La matière du chef prend la lune : la nuit tombe sur le décor (voile), la masse s'assombrit (dim) ; rage 1 : quatre bras-racines montent devant la lune et s'abattent
   tour à tour, plantés ils font une cage ; rages 2 et ultime : la ramure du chef couvre la lune (en entier à l'ultime) ; la grande foudre (contre) embrase la cage, brise la
   ramure, lève la nuit. Le chef reste assis sur sa masse. Temps : P2.etreinte, P2.glands, P2.finalAt, RGT.v2. Dessin seul. */
/* rage 1 : la brume qui donne de la profondeur à l'arche (Kevin, 22 déc. 2026 ; planche « arche, essai 2 »). Deux nappes en ellipse, plus denses en bas, sous la tête du chef :
   fond (derrière les bras, sur la foule) et pied (devant le départ des racines). e = [x, y, rayon x, rayon y], a = opacité. */
const BRUME_ARCHE={col:'84,112,98',fond:{e:[770,440,470,215],a:.42},pied:{e:[760,420,255,160],a:.5}};
function brumeArche(N,k){if(k<=0)return;const [x,y,rx,ry]=N.e,c=BRUME_ARCHE.col;X.save();X.translate(x,y);X.scale(rx,ry);const g=X.createRadialGradient(0,0,0,0,0,1),a=N.a*Math.min(1,k);
  g.addColorStop(0,'rgba('+c+','+a+')');g.addColorStop(.55,'rgba('+c+','+a*.72+')');g.addColorStop(1,'rgba('+c+',0)');X.fillStyle=g;X.fillRect(-1,-1,2,2);X.restore()}
const ETR=P2.etreinte,GLD=P2.glands,V2=RGT.v2,SHQ=[VX+82,VY-76],ei3=u=>{u=clp(u,0,1);return u*u*u};
const TG2=mkTangle(221,[],{depth:2,dur:.34,wig:.32,kidL:100,
  arcs:[[[640,210],[560,40],[700,30],22,0,.7],[[680,190],[720,20],[860,80],22,.1,.7],[[720,200],[880,150],[890,290],20,.18,.7],[[630,230],[520,170],[540,60],18,.26,.6],[[700,190],[640,90],[600,150],14,.3,.5],[[700,190],[800,80],[760,30],14,.36,.5]]});
const TG2o={col:'#20180f',rim:'rgba(214,214,160,.4)'};
/* la rage en cours ou qui vient de finir : sa série, son départ (b0), sa sorte (r1, r2, fin), le départ du contre (cv) et son coup (hit), le voile vk */
function rageOf2(t){if(S.ph!==2)return null;const c=S.cfx,ko=S.mode==='ko'||(S.mode==='card'&&S.cleared);let ser=null,cv=null,hit=null,end=null;
  if(ko&&S.last&&S.last.fin){ser=S.last;cv=S.koT;hit=S.koT+BIG.hit}
  else if(!ko&&c&&c.ser&&c.ser.rage){ser=c.ser;cv=c.t0;hit=c.t0+BIG.hit}
  else if(S.ser&&S.ser.rage)ser=S.ser;
  else if(S.last&&S.last.rage&&S.last.fail){ser=S.last;end=Math.max(...ser.th.map(resT))}
  if(!ser||!ser.th.length||ser.b0==null)return null;const kind=ser.fin?'fin':ser.rage===1?'r1':'r2',V=V2[kind],F=RGT.veil.fail;
  if((hit!=null&&t>hit+V[2]+1.2)||(end!=null&&t>end+F[0]+F[1]))return null;
  const lt=t-ser.b0;let k;
  if(kind==='r1'){const E=ser.th.filter(x=>x.k==='etr'),pl=E.length?E.reduce((a,x)=>a+RGs(RGp(t,x.ti,x.ti+.3)),0)/E.length:0;k=Math.min(1,V2.w[0]*RGs(RGp(lt,V[0],V[1]))+V2.w[1]*pl)}
  else k=RGs(RGp(lt,V[0],V[1]));
  if(hit!=null)k*=1-RGs(RGp(t,hit+.1,hit+.1+V[2]));
  const fade=end==null?1:1-RGs(RGp(t,end+F[0],end+F[0]+F[1]));
  return{ser,kind,lt,cv,hit,fade,vk:Math.min(1,k*fade)*(kind==='fin'?V2.k:1)}}
/* sous la masse : le voile et la ramure (rages 2 et ultime) */
function rageUnder(t){const R=rageOf2(t);if(!R)return;RG.veil(X,R.vk);
  if(R.kind!=='r1'){X.save();X.globalAlpha*=R.fade;drawTangle(X,TG2,R.lt+V2.ram[R.kind],Object.assign({rg:.3+.5*Math.min(1,R.vk)*(.6+.4*beat(t)),fall:R.hit!=null&&t>R.hit?t-R.hit:null},TG2o));X.restore()}}
/* un bras-racine en volume (rubanV, 26-fx.js) : part de la masse, passe devant la lune et s'abat au sol ; la fissure de sève avance vers la pointe ; plantée, trois doigts soulèvent la terre ; fall : brisée en deux, bois clair à la cassure */
/* devant la masse, avant le Veilleur : la nuit sur le chef, la cage de bras de la rage 1 */
function rageMid2(t){const R=rageOf2(t);if(!R)return;RG.dim(X,R.vk);if(R.kind!=='r1')return;
  const E=R.ser.th.filter(x=>x.k==='etr'),v=R.cv==null?-1:t-R.cv;brumeArche(BRUME_ARCHE.fond,R.vk);X.save();X.globalAlpha*=R.fade;
  E.forEach((th,i)=>{const a=ETR.arch[i%ETR.arch.length],ti=th.ti,g=E3(clp((t-(ti-ETR.grow[0]))/(ETR.grow[0]-ETR.grow[1]),0,1)),sl=clp((t-(ti-ETR.grow[1]))/ETR.grow[1],0,1),
    uu=t<ti-ETR.grow[0]?0:t<ti-ETR.grow[1]?.12+.6*g:.72+.28*ei3(sl),sap=t<ti?.5+.5*bump(t,ti-.7,ti-.35,ti):.35*(.6+.4*beat(t)),
    burn=v<.3?0:RGc((v-.3-i*.08)/.45,0,1)*(1-RGp(v,BIG.hit+.4,BIG.hit+.9));
    armQ(X,a,i,uu,R.hit!=null&&t>=R.hit?0:sap,burn,R.hit!=null&&t>R.hit?t-R.hit-i*.05:0,t)});X.restore();brumeArche(BRUME_ARCHE.pied,R.vk*R.fade)}
/* Double Ramure : la ronce-fouet part de la masse et claque sur le bouclier, tour à tour haut et bas (planche c3-rages, whipQ) */
function whipU(th,t){const U=P2.ultWhip,ti=th.ti,q=RGp(t,ti-U.win[0],ti)*(1-RGp(t,ti+U.win[1],ti+U.win[2]));if(q<=0)return;const i=th.ser.th.filter(x=>x.k==='fouet').indexOf(th),s=U.from,
  e=[lerp(s[0],SHQ[0]+18,RGe(q)),lerp(s[1],SHQ[1]+(i%2?-16:12),RGe(q))],Q=[];
  for(let j=0;j<=16;j++){const u=j/16;Q.push([lerp(s[0],e[0],u),lerp(s[1],e[1],u)-Math.sin(u*Math.PI)*(U.arc[0]*(1-q)+U.arc[1])])}whip2(X,Q,0)}
/* ---------- l'image ---------- */
function draw(t){
  const intro=S.mode==='intro',ko=S.mode==='ko'||(S.mode==='card'&&S.cleared),I=P2.intro,ci=intro?t-S.cineT0:0,arr=intro&&ci<I.arrive,fu=intro&&!arr?ci-I.arrive:-1,f=fu>=0,Bt=beat(t);
  const ku=ko?Math.min(t-S.koT,P2.ko.end):-1,H0=BIG.hit,SPL=P2.split;
  const TZ=.6,gather=arr?0:f?EIO(win(fu,2.2+TZ*.5,5.0+TZ)):1,bind=arr?0:f?E3(win(fu,4.2+TZ,5.6+TZ)):1,eyes=arr?0:f?win(fu,4.6+TZ,5.4+TZ):1;   /* TZ : la fusion échelonnée dure 0,6 s de plus (RAM.EGK) */
  const split=ko?E3(win(ku,H0+SPL.from,H0+SPL.to)):0,fall=ko?EIO(win(ku,H0+SPL.fall[0],H0+SPL.fall[1])):0,uu=ku-H0+RI,drop=ko?EIO(win(uu,2.1,3.1)):0;
  const rgm=S.rgE;
  /* l'état du chef : arrivée, fusion, combat ou chute */
  let P,fx={},lash=null,shake=0,hurt=0,gr=null;
  if(arr){const u=ci,wl=3.6;P=Object.assign({},IDLE);
    if(u<wl){P=lp(walkPose(u,1.8),IDLE,E3(win(u,wl-.6,wl)));const st=(u%.9)/.9;shake=bmp(st-.02,.02,.25)*2.2*(1-win(u,wl-.4,wl));fx.step=u<wl-.3?st:-1}
    P=lp(P,PO.lift,bmp(u-3.7,.25,.25)*.8);P=lp(P,PO.plant,bmp(u-4.0,.3,.3)*.5);if(u>4.0&&u<4.6)fx.thud=u-4.0;
    const r=bmp(u-4.6,.35,.8);P=lp(P,PO.roar,r*.75);shake=Math.max(shake,bmp(u-4.0,.02,.3)*4,r*2.2);P.eyes=u<3.6?.25:clp((u-3.6)/.4,.25,1);P.jaw=.2+.5*Bt;P.rg=.25}
  else if(f){P=Object.assign({},IDLE);P.jaw=.2+.5*Bt;P=lp(P,RAISE,bmp(fu-.9,.5,.3));const r=bmp(fu-5.8-TZ,.4,1.0);P=lp(P,ROAR,r*.8);P.rg=Math.max(rgm,bind*.25);shake=bmp(fu-1.0,.02,.3)*4+bmp(fu-5.6-TZ,.3,.8)*2.5+(fu>2.2&&fu<5+TZ?.8:0)}
  else if(ko){P=Object.assign({},IDLE);P.jaw=.2+.5*Bt;P.rg=Math.max(rgm,.25);
    if(ku<H0){shake=Math.max(...BIG.bind.map(b=>bmp(ku-b,.02,.2)*2.5))}
    else{const sg=E3(win(uu,RI,RI+.3))*(1-win(uu,.9,1.3)),kn=EIO(win(uu,1.2,2.9));P=lp(lp(P,PO.stagger,sg),PO.kneel,kn);P.eyes=1-win(uu,1.8,3.6)*.85;P.rg=(1-win(uu,0,.6))*.5;
      shake=bmp(ku-H0,.03,.9)*10+bmp(ku-H0-.85,.04,.4)*5}}
  else{const o=playPose(t);P=o.P;fx=o.fx;lash=o.lash;shake=o.shake;hurt=o.hurt;gr=o.g;P=DY3.chef(P,t);P.rg=Math.max(rgm,.25)}
  P.brk=ramureN(t,ko);
  if(hurt>0){P=lp(P,PO.stagger,.35*hurt);P.eyes=Math.min(P.eyes==null?1:P.eyes,1-.6*hurt)}
  const play=!arr&&!f&&!ko;
  const lift=gather*(1-fall),feetY=lerp(GY,372,lift),sc=ko?lerp(.82,1,fall):arr?.88:lerp(.88,.82,lift),cxh=ko?lerp(CXc,700,fall):arr?CXc+480*(1-EIO(clp(ci/3.6*.9+.1,0,1))):CXc;
  const CN=ctrNow(t),Bs=CN&&CN.K.B?CN.K.B(CN.u):null,ms=CN&&CN.K.ms?CN.K.ms(CN.u,CN.cf):0;   /* contre d'un sort simple : ronces (liens), masse qui tressaille */
  if(CN)shake+=CN.K.hits().reduce((a,[h,,k])=>a+LB.impact.shake(CN.u-h,k),0);   /* coup porté (LB.impact) */
  const land=branchAt(t,ko);
  X.save();if(shake)X.translate(Math.sin(t*71)*shake,Math.cos(t*53)*shake*.6);
  decor(X,W,H,t,BRANCH.broken()?{branch:BRANCH.back}:{});   /* branche maîtresse cassée : le décor la peint en direct (12-da.js) */
  rageUnder(t);RAM.armVide(t);   /* rages : le voile, la ramure (au-dessus de la masse) */
  /* racines qui courent du bâton vers chaque égaré (fusion) */
  if(f&&fu>1&&fu<5.8)RAM.cordes(fu,t,feetY);
  const drawEg=i=>RAM.eg(i,{t,f,fu,arr,gather,split,rgm,Bt,eyes,rz:raiseOf(i,t),B0:X.getTransform()}),EGS=RAM.EGT.map((E,i)=>i);
  const drawChef=clip=>{X.save();
    X.translate(cxh,feetY);X.scale(sc,sc);const o=Object.assign({t},P);
    if(drop<=0){const h=CH.toG(o,o.hN),sn=Math.sin(o.sa);o.staff={a:o.sa,up:205,dn:play?lerp(150,clp(h[1]/sn,60,260),o.pl==null?1:o.pl):lift>.5?150:lerp(150,clp(h[1]/sn,60,260),1-lift)}}
    if(play)tellRoots(tellNow(t),t);
    if(lash)o.lash={k:lash.k,r:lash.r,d:lash.d,tgt:[(VX+92-cxh)/sc,(VY-70-feetY)/sc]};
    o.heap=clip?lift:split>0?lift*(1-split):0;o.clipY=(lerp(GY+40,feetY-92,lift*(1-split))-feetY)/sc;   /* heap : 0 debout, 1 pris dans la souche (jambes cachées sous clipY) */
    const R=CH.draw(X,o);
    if(drop>0)RAM.staffFall(X,CH.toG(PO.kneel,PO.kneel.hN),drop,t);
    if(arr&&fx.step>=0&&fx.step<.35)eclats(X,-50+(Math.floor(ci/.9)%2)*80,0,fx.step,8,EARTH,140,(ci/.9|0)+5,4,600);
    if(fx.thud!=null){const p=[CH.toG(o,o.hN)[0]-20,0];groundRings(X,p,fx.thud/.6,2,140);eclats(X,p[0],0,fx.thud,10,EARTH,180,33,4,600)}
    X.restore();
    const sc2=p=>[cxh+p[0]*sc,feetY+p[1]*sc],cc=sc2(CH.toG(o,[-14,-90]));CR={ch:cc,top:sc2(R.top||[-120,-300]),hand:sc2(CH.toG(o,o.hN)),head:sc2(CH.toG(o,[-40,-170]))};return cc};
  const collar=()=>{if(lift>.2)RAM.collar(clp((lift-.2)/.6,0,1),t,rgm)};
  let ch;
  if(split<=0){X.save();if(ms)X.translate(Math.sin(t*63)*ms,Math.cos(t*47)*ms*.5);
    const vk=TRZ.volK(gather),calme=play&&!Bs&&!ms&&!RAM.EGT.some((E,i)=>raiseOf(i,t)>0);RAM.tasImage(t);
    RAM.tas(0,calme,arr||f,()=>{mound(gather,t,rgm);EGS.forEach(i=>{if(i<7)drawEg(i)});front(gather,t,rgm);RAM.volShade(X,GY,vk)});
    ch=drawChef(true);
    RAM.tas(1,calme,arr||f,()=>{collar();EGS.forEach(i=>{if(i>6)drawEg(i)});TRZ.bindSh(X,bindPts,bind,vk);binds(bind,t,rgm,Bs);RAM.volShade(X,GY,vk)});X.restore()}
  else{/* la masse se déchire en deux : chaque moitié bascule vers l'extérieur et reste au sol */
    TRZ.volIn(X);[-1,1].forEach(sd=>{X.save();X.beginPath();const tear=y=>CXc+Math.sin(y*.09)*10;X.moveTo(sd<0?-50:1010,-50);for(let y=-50;y<=600;y+=12)X.lineTo(tear(y),y);X.lineTo(sd<0?-50:1010,600);X.closePath();X.clip();
      X.translate(CXc+sd*(150+40*(sd>0?1:0))*split,GY+6*split);X.rotate(sd*.42*split);X.scale(1,1-.2*split);X.translate(-CXc,-GY);
      mound(gather,t,rgm*(1-split));EGS.forEach(drawEg);front(gather,t,rgm*(1-split));TRZ.bindSh(X,bindPts,bind,1-.45*split);binds(bind,t,rgm*(1-split));collar();RAM.volShade(X,GY,1-.45*split);
      if(split<1){X.save();X.globalAlpha=1-split;const Q=[];for(let y=GY-200;y<=GY+10;y+=10)Q.push([tear(y),y]);strk(X,Q,[[14,'rgba(255,190,80,.35)'],[6,'#ffe08a'],[2,'#fffbea']]);X.restore()}
      X.restore()});TRZ.volEnd(X);
    if(split<.6)eclats(X,CXc,GY-120,split,26,['#2a1f13','#3a2c1a',AMB[2],'#120c07'],300,91,GY+4,700);
    ch=drawChef(false)}
  /* poussière pendant la fusion */
  if(f&&fu>2.2&&fu<5)for(let i=0;i<3;i++)eclats(X,560+i*150,GY,((fu*1.3+i*.27)%.8),8,['#2a1f13','#3a2c1a','#46513c'],150,(fu*1.3|0)+i*5,GY+4,600);
  /* la branche tombée : devant la masse ; à l'atterrissage, éclats d'écorce et de terre */
  ramureTombe(t,ko);
  BRANCH.front(X);if(land!=null)eclats(X,720,GY,land,16,['#2a1f13','#3a2c1a','#46513c'],220,71,GY+6);
  if(CN&&CN.K.mid)CN.K.mid(X,CN.u,CN.cf);
  rageMid2(t);   /* rages : la masse s'assombrit, la cage de bras de la rage 1 */
  const feet=[cxh-20,GY];
  /* les sorts : impacts, sillons, racines, boule, glands */
  if(play){
    for(const th of S.th){if(th.res==='skip')continue;const d=t-th.ti,cols=th.res==='ok'?[VE[3],BK[2],BK[3]]:[VE[3],'#c33',BK[2]];
      if(th.k==='fouet'){if(th.ser.fin)whipU(th,t);if(d>=0&&d<.5){if(th.res==='miss')missFx(X,[VX+86,VY-70],d,cols,40+th.j);else{shieldHit(X,d);impactV(X,[VX+86,VY-70],d,cols,40+th.j)}}}
      else if(th.k==='racine'&&th.ser.fin){const j=th.j||0,x=VX+46+j*22,ti=th.ti;   /* ultime : il plante son bâton, la sève file sous terre jusqu'à la racine (sillon), la poche de sève s'ouvre, la racine jaillit au coup */
        groundTell(X,x,VY+4,t,ti,30);const q=RGp(t,ti-RGT.furrow[0],ti-RGT.furrow[1]),P=[];if(q>0&&t<ti){for(let k=0;k<=10;k++){const v2=k/10*q;P.push([lerp(CXc-120,x,v2),VY+4+Math.sin(v2*14)*2])}strk(X,P,[[5,'rgba(6,10,4,.9)'],[2.4,'rgba(156,194,58,.9)']])}
        spike2(X,x,VY+4,Math.pow(RGp(t,ti-RGT.grow,ti),2)*(1-RGp(t,ti+.4,ti+.9))*130,24,-.18,0);solImpact(X,x,VY+4,d,90+j,.9,VY+10);
        if(d>=0&&d<.6){if(th.res==='miss')missFx(X,[x,VY-40],d,[cols[0],'#5f8a2a',cols[2]],90+j);else{shieldHit(X,d);impactV(X,[x,VY-40],d,[cols[0],'#5f8a2a',cols[2]],90+j)}}}
      else if(th.k==='racine'||th.k==='trap'){const j=th.j||0,x=VX+46+j*22;ronceJet(HAND_EG(th),[VX+80,VY-50],d,3);spike(x,VY,d+.06,1,j*7);if(d>=0&&d<.6){if(th.res==='miss')missFx(X,[x,VY-40],d,[cols[0],'#5f8a2a',cols[2]],90+j);else{shieldHit(X,d);impactV(X,[x,VY-40],d,[cols[0],'#5f8a2a',cols[2]],90+j)}}}
      else if(th.k==='etr'){if(d>=0&&d<.6){const p=[SHQ[0]+10,SHQ[1]+(th.i%2?-18:14)];if(th.res==='miss')missFx(X,p,d,[cols[0],'#5f8a2a',cols[2]],60+th.i);else{shieldHit(X,d);impactV(X,p,d,[cols[0],'#5f8a2a',cols[2]],60+th.i)}}}   /* le bras plante (rageMid2) et frappe le bouclier */
      else if(th.k==='gland'){const G=GLD,i=th.i,ti=th.ti,p0=[G.from[0]+i*G.dx,G.from[1]],top=[lerp(p0[0],SHQ[0],.35),G.top+i*G.dtop],up=clp((t-(ti-G.up[0]))/(G.up[0]-G.up[1]),0,1),dn=clp((t-(ti-G.up[1]))/G.up[1],0,1);
        if(t>=ti-G.up[0]&&t<ti){const p=dn>0?[lerp(top[0],SHQ[0]+16,dn),lerp(top[1],SHQ[1],dn*dn)]:[lerp(p0[0],top[0],E3(up)),lerp(p0[1],top[1],E3(up))];const T0=ti-G.up[0],vu=v=>{const tt=T0+v*G.up[0],a=E3(clp((tt-T0)/(G.up[0]-G.up[1]),0,1)),b=clp((tt-ti+G.up[1])/G.up[1],0,1);return b>0?[lerp(top[0],SHQ[0]+16,b),lerp(top[1],SHQ[1],b*b)]:[lerp(p0[0],top[0],a),lerp(p0[1],top[1],a)]},q=(t-T0)/G.up[0];RAM.sillage(X,vu,q,G.up[0],i+1);acornQ(X,p[0],p[1],1.6,t*5+i,dn>0?.5+.5*dn:.3)}   /* un gland se détache de la ramure, monte, retombe sur le bouclier */
        if(d>=0&&d<.6&&th.res==='miss'){if(d<HITG){const p=hitGlide([SHQ[0]+16,SHQ[1]],d);acornQ(X,p[0],p[1],1.6,t*5+i,1)}missFx(X,[SHQ[0]+16,SHQ[1]],d,cols,70+i)}
        else if(d>=0&&d<.6){shieldHit(X,d);impactV(X,[SHQ[0]+16,SHQ[1]],d,cols,70+i);eclats(X,SHQ[0]+16,SHQ[1],d,18,['#3a2a16','#5a4126','#1f160d',VE[2]],260,80+i,VY+2)}}}
    if(gr&&gr.sp==='boule'&&!(S.cfx&&S.cfx.kind==='boule'&&t>=S.cfx.t0&&t<S.cfx.t0+S.cfx.len&&S.cfx.ser.th.some(x=>x.k==='ball'&&S.th.includes(x)))){const u=gr.u,bt=S.th.find(x=>x.k==='ball');let B=ballAt(u,CR.top,bt&&bt.res==='ok');
      /* garde lâchée pendant le passage : la boule ne contourne plus le dôme, elle l'écrase sur le Veilleur */
      const ms=S.th.find(x=>(x.k==='pass'||x.k==='ball')&&x.res==='miss'&&x.mT!=null&&t>=x.mT),Cb=P2.boule.contact[0];
      if(ms&&(ms.k==='pass'?B.pass:u>=Cb-.1&&u<Cb+P2.boule.back+.9)){const um=u-(t-ms.mT),B0=ballAt(um,CR.top),q=E3(clp((t-ms.mT)/.14,0,1)),tg=[VX+8,VY-30];B={p:[lerp(B0.p[0],tg[0],q),lerp(B0.p[1],tg[1],q)],r:BR*(1+.25*q),tether:1};if(t-ms.mT>.05)impactV(X,[VX+8,VY-70],t-ms.mT-.05,[VE[3],'#c33',BK[2]],85)}
      B=orb(B,u);if(B.r>1){const sag=(1-B.tether)*90,m2=[(CR.top[0]+B.p[0])/2,Math.max(CR.top[1],B.p[1]-B.r)+sag-20],Q=[];for(let j=0;j<=16;j++)Q.push(bz2(CR.top,m2,[B.p[0],B.p[1]-B.r],j/16));chain(X,Q,.3+.4*B.tether,u*6)}
      ballDraw(B.p[0],B.air?B.p[1]+B.r*.3:B.p[1],B.r,-B.p[0]/BR,t);if(bt&&bt.vy!=null){const rr=rndS(77),R=[];for(let i=0;i<MVN;i++)R.push([rr(),rr()]);miniVortex(bt,t,'fibre',(i,tt)=>[B.p[0]+(R[i][0]-.5)*B.r*1.6,B.p[1]+(R[i][1]-.5)*B.r*1.6])}}
    for(const a of actors(t))a.fn()}
  /* le Veilleur, puis l'aide de geste, puis le contre */
  const L=drawHero(t);
  if(play){drawGesture(t)}
  if(ko)ctrDraw({kind:'ult',u:ku,top:CR.top},L,ch,feet,t);
  else if(S.cfx&&S.mode==='play'&&!CTR2[S.cfx.kind]){const u=t-S.cfx.t0;if(u>=0&&u<=S.cfx.len)ctrDraw({kind:S.cfx.kind,u,top:CR.top,rg:S.cfx.ser.rage,head:CR.head},L,ch,feet,t)}
  if(CN){const H_=CN.K.hits();CN.K.over(X,CN.u,L,CN.cf);H_.forEach(([h,p,k],j)=>LB.impact.draw(X,CN.u-h,p,k,j));
    const fl=H_.reduce((a,[h,,k])=>a+LB.impact.flash(CN.u-h,k),0);if(fl>0){X.fillStyle='rgba(255,240,205,'+Math.min(LB.impact.T.flashMax,fl)+')';X.fillRect(-60,-60,W+120,H+120)}}
  X.restore();return L}
return{draw,IDLE,PO,lp,loc,ctrTime,ctrHits:k=>CTR2[k]?CTR2[k].hits():null,veilK:t=>{const R=rageOf2(t);return R?Math.min(1,R.vk):0}}})();   /* veilK : la nuit d'une rage (drawScene : la lueur verte de rage s'éteint dessous, comme sur la planche c3-rages) */
