/* ---------- Phase II · La Ramure : dessin de l'agglomérat (le chef hissé sur la masse des égarés), ses sorts, ses contres, l'entrée et la chute.
   Planches validées par Kevin : c3-boss-p2-agglomerat (skin, fusion, ultime) et c3-boss-p2 v2 (sorts, poses, contres). Le chef (10-chef.js), les égarés (08-boss.js),
   le pinceau des contres (38-fx.js) et le Veilleur (40-draw.js) sont ceux du jeu ; la grande foudre est celle de la série (LB.foudre, shared/js/26-foudre.js), teinte ambre.
   Dessin seul : l'état vient de S (30-p1.js, branche S.ph===2). ---------- */
const D2=(()=>{
const GY=474,CXc=712,VX=HXF,VY=HYF,RI=P2.riposte.hit,BIG=P2.big,GF=LB.foudre.make('255,232,170');
const E3=ez,EIO=u=>{u=clp(u,0,1);return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2},win=pg;
const bmp=(d,up,down)=>d<-up?0:d<0?E3((d+up)/up):1-E3(d/down);
const L2=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
/* ---------- poses du chef (planche v2) ---------- */

const loc=(g,P)=>{const a=P.lean,x=g[0]-P.hip[0],y=g[1]-P.hip[1];return[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)]};
const mk=P=>{for(const k of Object.keys(P))if(k.endsWith('G')){P[k.slice(0,-1)]=loc(P[k],P);delete P[k]}return P};
const IDLE={hip:[0,-150],lean:.14,kN:[-40,-76],fN:[-52,0],kF:[26,-80],fF:[36,0],eN:[-70,-44],hN:[-100,-14],eF:[62,-56],hF:[64,4],hd:0,jaw:.3,eyes:1,rg:0,kneel:0,cape:0,sa:-1.72,pl:1};
const PO={
  raise:mk({hip:[0,-152],lean:.04,kN:[-44,-76],fN:[-52,0],eN:[-30,-160],hN:[20,-226],eF:[60,-70],hF:[44,-12],hd:-.12,jaw:.5,sa:-.75,pl:0}),
  lash:mk({hip:[-8,-138],lean:.34,kN:[-56,-70],fN:[-62,0],eN:[-100,-80],hN:[-150,-40],eF:[70,-40],hF:[84,10],hd:.1,jaw:.85,cape:1,sa:-2.55,pl:0}),
  roar:mk({hip:[0,-158],lean:-.08,kN:[-42,-78],fN:[-56,0],fF:[40,0],eN:[-70,-150],hN:[-96,-220],eF:[84,-150],hF:[120,-208],hd:-.4,jaw:1,cape:1,sa:-1.75,pl:0}),
  lift:mk({hip:[0,-154],lean:.06,eN:[-64,-90],hN:[-86,-110],hd:-.05,jaw:.5,sa:-1.6,pl:0}),
  plant:mk({hip:[-8,-128],lean:.42,kN:[-58,-64],fN:[-62,0],kF:[30,-72],fF:[40,0],eNG:[-104,-130],hNG:[-130,-120],eF:[60,-30],hF:[70,30],hd:.2,jaw:.95,cape:1,sa:-1.75,pl:1}),
  twirl:mk({hip:[0,-156],lean:0,eN:[-40,-150],hN:[-10,-232],hd:-.2,jaw:.7,sa:-1.57,pl:0}),
  fling:mk({hip:[-14,-140],lean:.32,kN:[-60,-70],fN:[-64,0],eN:[-104,-110],hN:[-160,-110],hd:.05,jaw:.9,cape:1,sa:-2.3,pl:0}),
  kneel:mk({hip:[16,-80],lean:.46,kN:[-42,-10],fN:[24,-2],kF:[42,-12],fF:[100,-2],kneel:1,eNG:[-66,-80],hNG:[-90,-8],eFG:[40,-70],hFG:[30,-10],hd:.6,jaw:.12,eyes:.15,pl:0,sa:-1.9}),
  stagger:mk({hip:[10,-156],lean:-.16,kN:[-36,-80],fN:[-48,0],kF:[30,-82],fF:[44,0],eN:[-60,-100],hN:[-90,-130],eF:[80,-120],hF:[100,-170],hd:-.5,jaw:1,cape:1,sa:-1.3,pl:0})};
for(const k in PO)PO[k]=Object.assign({},IDLE,PO[k]);
const lp=(a,b,u)=>{const r={};for(const k in a){const x=a[k],y=b[k]==null?x:b[k];r[k]=Array.isArray(x)?[x[0]+(y[0]-x[0])*u,x[1]+(y[1]-x[1])*u]:typeof x==='number'?x+(y-x)*u:x}return r};


const tellK=(u,first)=>win(u,first-1.0,first-.85)*(1-win(u,first-.22,first-.12));       /* racines tendues 0,8 s, enfoncées 0,2 s avant le coup */
const hurtK=(u,at)=>bmp(u-at,.04,.8);


const BR=36,DOME=LB.DOME_FX.r+BR;
function ballAt(u,top){
  /* la chaîne traverse par-dessus le Veilleur (passage), le chef rappelle la boule vers le haut, puis la relance au ras du sol : choc sur le dôme à P2.boule.contact, retour au bout de la chaîne */
  const R=[VX+DOME,VY],Lf=[VX-DOME,VY],T=[top[0],top[1]],[pa,pb]=P2.boule.pass[0],C=P2.boule.contact[0],F=P2.boule.fly,K=P2.boule.back,tm=pa-.6;
  if(u<tm)return{p:T,r:BR*E3(u/(tm-.1)),tether:0,air:1};
  if(u<pa){const q=(u-tm)/(pa-tm);return{p:L2(T,R,q*q),r:BR,tether:.3}}
  if(u<pb){const a=Math.PI*(u-pa)/(pb-pa);return{p:[VX+Math.cos(a)*DOME,VY-Math.sin(a)*DOME*.95],r:BR,tether:.2,pass:1}}
  if(u<C-F){const q=E3((u-pb)/(C-F-pb));return{p:[lerp(Lf[0],T[0],q),lerp(Lf[1],T[1],q)-Math.sin(Math.PI*q)*70],r:BR,tether:1,air:q>.85}}
  if(u<C){const q=(u-(C-F))/F,x=lerp(T[0],R[0],q*q*(2.2-1.2*q)),y=lerp(T[1],VY,E3(Math.min(1,q*2.4)));return{p:[x,y],r:BR,tether:Math.min(1,.3+q*.7)}}
  if(u<C+K){const q=E3((u-C)/K);return{p:L2(R,T,q),r:BR*(1-q*.3),tether:1}}
  return{p:T,r:BR*.7*(1-clp((u-C-K)/.3,0,1)),tether:1,air:1}}
/* ---------- état de l'instant ---------- */
function walkPose(u,len){const ph=u/len*Math.PI*2,s=Math.sin(ph),cN=Math.max(0,-Math.cos(ph)),cF=Math.max(0,Math.cos(ph));
  const P=Object.assign({},IDLE);P.hip=[0,-148-5*Math.abs(Math.cos(ph))];P.lean=.2;
  P.fN=[-30-34*s,-16*cN];P.kN=[-40-26*s,-76-8*cN];P.fF=[20+34*s,-16*cF];P.kF=[24+24*s,-80-8*cF];P.hd=.08;P.jaw=.15;P.sa=-1.66+.2*s;P.pl=.5+.5*s;return P}


/* ---------- égarés de la masse (agglomérat) : couchés (fin de la phase I) -> place dans la masse ---------- */

const EG=[
 {k:0,from:[470,488,-1.5,.9],to:[556,494,-1.45,.82],m:1,reach:1},
 {k:3,from:[930,490,1.5,.9],to:[884,494,1.45,.8],m:-1,reach:.6},
 {k:1,from:[560,500,-1.52,.95],to:[606,472,-.45,.86],m:1,reach:1},
 {k:4,from:[840,500,1.52,.95],to:[822,470,.42,.82],m:-1,reach:.4},
 {k:6,from:[640,480,-1.48,.8],to:[702,474,-.12,.9],m:1,reach:1},
 {k:2,from:[520,470,-1.5,.75],to:[648,422,-.7,.72],m:1,reach:1},
 {k:5,from:[900,470,1.5,.75],to:[780,416,.66,.72],m:-1,reach:.5},
 {k:7,from:[760,476,1.5,.7],to:[676,372,-.95,.6],m:1,reach:1,top:1},
 {k:8,from:[600,476,-1.5,.7],to:[752,366,.9,.6],m:-1,reach:.7,top:1}];

/* départ = leur place couchée à la fin de la phase I (SL, poussée du bouclier, rotation et écrasement de drawBoss) : l'enchaînement est exact */
EG.forEach(E=>{const q=SL[E.k];E.from=[q.x+SP.p1.end.push*q.s/1.3,q.y,E.k%2?-1.5:1.5,q.s*SZ[E.k]]});
const RAISE={eN:[-30,-150],hN:[-10,-226],sa:-1.57,hd:-.15,jaw:.7};
const ROAR={eN:[-70,-150],hN:[-96,-220],eF:[84,-150],hF:[120,-208],hd:-.4,jaw:1,lean:-.05};

/* la masse de racines qui comble les vides (derrière les corps) */
function mound(k,t,rg){if(k<=0)return;const B=beat(t),P=[];
  for(let i=0;i<=24;i++){const u=i/24,x=lerp(500,930,u),h=Math.pow(Math.sin(u*Math.PI),.8)*(196+RN(i)*26)*k+Math.sin(t*1.4+i)*2;P.push([x,GY+8-h])}
  X.beginPath();X.moveTo(490,GY+12);P.forEach(p=>X.lineTo(p[0],p[1]));X.lineTo(940,GY+12);X.closePath();X.fillStyle='#120c07';X.fill();
  for(let i=0;i<14;i++){const y=GY+4-RN(i+2)*170*k,w=60+RN(i+5)*90,x0=lerp(520,880,RN(i+3))-w/2,a=[x0,y],e=[x0+w,y+(RN(i+7)-.5)*30],m=[x0+w/2,y-14-RN(i)*16],Q=[];for(let j=0;j<=10;j++)Q.push(bz(a,m,e,j/10));
    rib(Q,12-RN(i)*5,5,i%2?'#1f160d':'#2b2014','rgba(214,214,160,.2)');line(Q.filter((q,j)=>j%2===0),GREEN((.12+.5*rg)*(.5+.5*beat(t-i*.06))),1.2)}}
function binds(g,t,rg){if(g<=0)return;const B=beat(t);/* racines qui ceinturent la masse */
  [[GY-30,540,880,36],[GY-90,570,860,28],[GY-150,610,820,22]].forEach(([y,x0,x1,sag],i)=>{const Q=[];for(let j=0;j<=16;j++){const u=j/16;if(u>g)break;const x=lerp(x0,x1,u);Q.push([x,y+Math.sin(u*Math.PI)*sag+Math.sin(u*9+i)*3])}if(Q.length<2)return;
    rib(Q,13-i*2,8-i*2,'#241a10','rgba(214,214,160,.35)');line(Q,GREEN((.25+.55*rg)*(.6+.4*beat(t-i*.1))),1.6);for(let j=2;j<Q.length;j+=3)qp([[Q[j][0],Q[j][1]-4],[Q[j][0]+4,Q[j][1]-13],[Q[j][0]+6,Q[j][1]-3]],'#3a2b19')})}


const GREEN=a=>'rgba(185,207,90,'+a+')',EARTH=['#2a1f13','#1a120b','#3a2c1a','#46513c'];
function tellRoots(k,t){if(k<=0)return;/* racines tendues autour de ses pieds (unités du chef) */
  for(let i=0;i<5;i++){const x0=-170+i*58+(i>2?70:0),w=40+RN(i)*20,up=k*(18+RN(i+3)*16)*(.85+.15*Math.sin(t*40+i)),P=[];for(let j=0;j<=10;j++){const v=j/10;P.push([x0+v*w,2-Math.sin(v*Math.PI)*up])}
    rib(P,9,3,'#241a10',GREEN(.25+.6*k))}}
function spike(x,y,u,s,seed){if(u<=0||u>=.14)return;const g=E3(u/.08);/* la racine jaillit puis éclate sur la garde */
  el(x,y+3,34*s,6*s,'rgba(0,0,0,.4)');
  for(let i=0;i<4;i++){const r=RN(seed+i),a=-1.57+(i-1.5)*.32+(r-.5)*.2,h=(60+r*50)*g*s*(i===1||i===2?1.25:.8),b=[x+(i-1.5)*12*s,y+2],e=[b[0]+Math.cos(a)*h,b[1]+Math.sin(a)*h],m=L2(b,e,.5);
    limb(b,[m[0]+(i%2?6:-6),m[1]],e,16*s,1.5,i%2?'#1f160d':'#2e2214','rgba(214,214,160,.45)');line([L2(b,e,.15),L2(b,e,.8)],GREEN(.55*g),1.4)}}
/* racine rampante : une vraie racine d'écorce qui avance en ondulant, grosse à la base, effilée à la pointe, avec ombre au sol, dos clair, nœuds, radicelles et un filet de sève */
/* sort « ronce » (phase II) : un gland noir tombe du bâton, germe au pied de la masse, et la ronce court au sol jusqu'au Veilleur (d : temps avant l'impact ; chute de -1 à -0,55, pousse jusqu'à -0,45, course jusqu'à 0) */
function acornFall(top,gx,d,seed){if(d<-1||d>-.4)return;const gy=GY+4;
  if(d<-.55){const q=clp((d+1)/.45,0,1),e=q*q,x=lerp(top[0],gx,q)+Math.sin(q*9)*3,y=lerp(top[1],gy-8,e);
    X.save();X.translate(x,y);X.rotate(q*7);X.scale(1.5,1.5);el(0,3,6.2,8.2,'rgba(214,214,160,.6)');el(0,3,5.2,7.2,'#140e08');qp([[-6,-2],[-4,-7],[0,-9],[4,-7],[6,-2]],'#070503','rgba(214,214,160,.6)',1);line([[-3,-6],[2,-7]],'rgba(185,207,90,.8)',1.2);X.restore();return}
  const v=clp((d+.55)/.15,0,1);if(v<1&&d<-.5)eclats(X,gx,gy,d+.55,7,['#2a1f13','#3a2c1a','#5f8a2a'],110,seed,gy+4);
  X.save();X.translate(gx,gy);X.scale(.6*E3(v),.6*E3(v));ronce(X,0,0,E3(v),d*6,seed,0);X.restore()}
function ronceRun(x0,x1,u,y,seed){if(u<=0)return;const a=u>1?1-clp((u-1)/.5,0,1):1;if(a<=0)return;const xe=lerp(x0,x1,E3(clp(u,0,1))),n=Math.max(3,Math.ceil((xe-x0)/6)),Q=[],r=rndS(seed);
  for(let k=0;k<=n;k++){const x=lerp(x0,xe,k/n),lift=Math.max(0,Math.sin(x*.045+seed))*14;Q.push([x,y-3-lift+Math.sin(x*.16+u*4)*1.6])}
  if(Q.length<2)return;X.save();X.globalAlpha=a;
  rib(Q.map(q=>[q[0]-2,q[1]+6]),20,10,'rgba(0,0,0,.45)',null);
  rib(Q,20,9,'#0a0704',null);rib(Q,16,6.6,BK[1],null);rib(Q.map(q=>[q[0],q[1]-2.2]),8,3.4,BK[2],'rgba(185,207,90,.8)');
  for(let k=1;k<Q.length-1;k+=3){const p=Q[k],q=Q[k+1],L=(14+r()*8)*(1-k/Q.length*.4),s2=k%6?-1:1,tx=p[0]+s2*3,ty=p[1]-L;
    P(X,[[p[0]-4,p[1]-5],[tx+(s2>0?5:-5),ty],[p[0]+4,p[1]-4]],VE[1]);diamond(X,tx+(s2>0?5:-5),ty,2.2,VE[3])}
  for(let k=8;k<Q.length-2;k+=14){const p=Q[k],h=30+r()*18,sd=k%2?1:-1,pts=[];for(let i=0;i<=8;i++){const v=i/8;pts.push([p[0]+sd*(Math.sin(v*2.6)*16),p[1]-h*v*(1+.2*Math.sin(u*6+k))])}
    strk(X,pts,[[8,'#0a0704'],[5.4,BK[1]],[1.8,'rgba(185,207,90,.8)']]);diamond(X,pts[8][0],pts[8][1]-3,3,VE[3])}
  X.save();X.translate(xe,y+1);X.scale(.62,.62);ronce(X,0,0,.6+.15*Math.sin(u*10),u*8,seed+3,0);X.restore();X.restore()}
function furrow(x0,x1,u,y){if(u<=0)return;const xe=lerp(x0,x1,clp(u,0,1)),a=u>1?1-clp((u-1)/.5,0,1):1;if(a<=0)return;const dir=x1<x0?-1:1,n=Math.max(2,Math.ceil(Math.abs(xe-x0)/7)),P=[],B=[];
  for(let i=0;i<=n;i++){const x=lerp(x0,xe,i/n),h=Math.sin(x*.075+u*5)*4.5+Math.sin(x*.19)*1.2;P.push([x,y-8+h*.5-Math.abs(h)*.9]);B.push([x,y+Math.sin(x*.075+u*5)*1.5])}
  if(P.length<2)return;const w0=17,w1=8;
  X.save();X.globalAlpha=a;
  rib(B.map(q=>[q[0]-4*dir,q[1]+5]),w0*.9,w1,'rgba(0,0,0,.4)',null);                       /* ombre portée sur la mousse */
  rib(P,w0,w1,'#1d140b','rgba(214,214,160,.28)');                                           /* masse sombre, liseré clair */
  rib(P.map(q=>[q[0],q[1]-1.5]),w0*.62,w1*.6,'#33261a',null);                               /* écorce, ton moyen */
  rib(P.map(q=>[q[0],q[1]-3.4]),w0*.26,w1*.24,'#5a4630',null);                              /* dos éclairé */
  for(let i=1;i<P.length-1;i+=2){const q=P[i],wd=lerp(w0,w1,i/(P.length-1))*.5;line([[q[0]-1.5,q[1]-wd*.8],[q[0]+2,q[1]+wd*.7]],'rgba(10,6,3,.7)',1.2)}   /* stries d'écorce en travers */
  for(let i=3;i<P.length-2;i+=5){const q=P[i],sg=i%2?1:-1,l=(9+RN(i)*7)*(1-i/P.length*.5);limb([q[0],q[1]+2],[q[0]+dir*l*.4,q[1]+sg*3+4],[q[0]+dir*l*.2,q[1]+8+RN(i+2)*3],4,1,'#2a1d11',null)}   /* radicelles plantées dans la mousse */
  for(let i=4;i<P.length-1;i+=7){const q=P[i];el(q[0],q[1]-3,5,3.2,'#46371f')}              /* nœuds */
  line(P.filter((q,i)=>i>P.length*.55),'rgba(156,194,58,.55)',1.3);                         /* sève au bout, fine */
  const t=P[P.length-1];qp([[t[0],t[1]-w1*.5],[t[0]+dir*10,t[1]+1],[t[0],t[1]+w1*.5]],'#1d140b');
  for(let i=0;i<P.length;i+=5)el(P[i][0],P[i][1]+w0*.2,4,2,'#3a522c');
  X.restore();
  if(u<1){eclats(X,t[0],t[1]+4,(u*3)%.8,5,EARTH,120,(u*10)|0,y+4,500)}}
function ballDraw(x,y,r,rot,t){if(r<1)return;el(x+6,y+r*.08,r*1.05,r*.22,'rgba(0,0,0,.45)');dt(x,y-r,r,'#140e08');
  for(let i=0;i<9;i++){const a=rot+i*1.7+RN(i)*2,sp=1.6+RN(i+5)*1.8,ex=.35+RN(i+2)*.5,P=[];for(let j=0;j<=12;j++){const v=j/12,q=a+v*sp,rr=r*(ex+(1-ex)*Math.sin(v*Math.PI))*(.85+.15*Math.sin(v*7+i));P.push([x+Math.cos(q)*rr,y-r+Math.sin(q)*rr*.95])}
    rib(P,9-i*.6,3,i%2?'#2e2214':'#3a2b19','rgba(214,214,160,.35)')}
  for(let i=0;i<10;i++){const a=rot*1.3+i*.63,p=[x+Math.cos(a)*r*.98,y-r+Math.sin(a)*r*.98];qp([[p[0],p[1]],[p[0]+Math.cos(a)*9,p[1]+Math.sin(a)*9],[p[0]+Math.cos(a+.6)*4,p[1]+Math.sin(a+.6)*4]],'#3a2b19')}
  line([[x+r*.3,y-r*1.75],[x+r*.75,y-r*1.4],[x+r*.95,y-r*.9]],'rgba(214,214,160,.55)',2);dt(x-r*.2,y-r*1.1,2,GREEN(.6+.4*beat(t)))}
/* ---------- contres (écran ; ambre du Veilleur, pinceau des contres de la P1) ---------- */


function bindRoots(cxC,gy,ch,u,t0s,fade){t0s.forEach((b0,i)=>{const d=u-b0;if(d<0||fade<=0)return;const sd=i%2?1:-1,q=E3(clp(d/.3,0,1));
  const base=[cxC+sd*(90+i*8),gy],pts=[],N=22;for(let j=0;j<=N*q;j++){const s=j/N,ang=(sd<0?Math.PI:0)+sd*s*Math.PI*2.2,r=lerp(95,52,s);
    pts.push(s<.18?L2(base,[cxC+Math.cos(ang)*r,gy-s*300],s/.18):[cxC+Math.cos(ang)*r,lerp(gy,ch[1]-70-i*16,s)+Math.sin(ang)*r*.18])}
  if(pts.length>1){X.save();X.globalAlpha=fade;strk(X,pts,[[16,'rgba(255,190,80,.32)'],[7,'#ffae2a'],[4,'#ffe08a'],[1.6,'#fffbea']]);for(let j=2;j<pts.length;j+=3)diamond(X,pts[j][0],pts[j][1]-5,4,'#fffbea');X.restore()}
  if(d<.45){hitStar(X,[base[0],base[1]-10],d,70);eclats(X,base[0],base[1]-4,d,12,[AMB[2],AMB[1],BK[2]],260,30+i,gy+4)}})}


/* ---------- le sort en cours : le dernier démarré, tant que ses menaces sont à l'écran (th.st = départ du sort, posé par plan()) ---------- */
function groupAt(t){let best=null;
  for(const th of S.th){if(th.st==null||th.st>t)continue;if(!best||th.st>=best.st)best={st:th.st,sp:th.sp}}
  if(!best)return null;
  best.list=S.th.filter(x=>x.st===best.st&&x.sp===best.sp);
  const last=Math.max(...best.list.map(x=>x.ti));if(t>last+(best.sp==='boule'?.9:.8))return null;
  best.u=t-best.st;best.hits=best.list.map(x=>x.ti-best.st).sort((a,b)=>a-b);return best}
const TELL=new Set(['fouet','racine','etr','trap']);
function tellNow(t){let k=0;for(const th of S.th){if(th.res||!TELL.has(th.k))continue;const c=t-(th.ti-1),v=c>0&&c<.8?ezo(c/.5):c>=.8&&c<1?1-ezo((c-.8)/.2):0;if(v>k)k=v}return k}
/* la pose du chef en combat : selon le sort en cours (temps de la planche, calés sur les menaces réelles), le rugissement et le contre encaissé */
function playPose(t){const g=groupAt(t),o={P:Object.assign({},IDLE),fx:{},lash:null,hurt:0,shake:0,g};let P=o.P;P.jaw=.2+.5*beat(t);
  if(g){const u=g.u,H=g.hits,a=H[H.length-1];
    if(g.sp==='marcheur'||g.sp==='vfinal'){P=lp(lp(P,PO.lift,EIO(win(u,.05,.45))*(1-win(u,.5,.62))),PO.plant,bmp(u-.6,.12,.5)*.6);if(u>.6&&u<1.2)o.fx.thud=u-.6;o.shake=bmp(u-.6,.02,.3)*3}
    else if(g.sp==='fouet'){const r=EIO(win(u,0,.6))*(1-EIO(win(u,a+.2,a+.65)));let k=0;H.forEach(s=>k=Math.max(k,bmp(u-s,.22,.3)));P=lp(lp(P,PO.raise,r),PO.lash,k);o.lash={k,ph:u*26}}
    else if(g.sp==='racine'){let pk=0;H.forEach(h=>pk=Math.max(pk,bmp(u-(h-.45),.25,.35)));P=lp(lp(P,PO.lift,EIO(win(u,.1,.5))*(1-win(u,a-.25,a+.05))),PO.plant,pk);o.shake=H.reduce((m,h)=>Math.max(m,bmp(u-(h-.45),.02,.25)*3),0)}
    else if(g.sp==='boule'){const [pa,pb]=P2.boule.pass[0],c=P2.boule.contact[0],F=P2.boule.fly;P=lp(P,PO.twirl,EIO(win(u,0,.4))*(1-win(u,pa-.7,pa-.55)));P=lp(P,PO.fling,bmp(u-(pa-.5),.15,.5));P=lp(P,PO.lift,bmp(u-(pb+.4),.3,.3)*.7);P=lp(P,PO.fling,bmp(u-(c-F+.1),.15,.6))}
    else if(g.sp==='etreinte'||g.sp==='glands'){const R=g.sp==='etreinte'?PO.plant:PO.fling;g.list.filter(x=>x.g==='tap').forEach(x=>{const k=bmp(u-(x.ti-g.st-.45),.16,.4);if(k>0)P=lp(P,R,k*.7)})}}
  if(S.roar){const ru=t-S.roar.t0,dur=S.roar.t1-S.roar.t0,r=EIO(win(ru,0,.45))*(1-EIO(win(ru,dur-.35,dur)));P=lp(P,PO.roar,r);o.shake=Math.max(o.shake,r*(.6+.4*Math.sin(t*40))*2.6)}
  const c=S.cnt;if(c){if(c.cn==='rage'||c.cn==='ult'){const bd=t-c.t0;o.hurt=Math.max(...BIG.bind.map(b=>hurtK(bd,b)*.5),hurtK(bd,BIG.hit));if(bd>0)o.shake=Math.max(o.shake,...BIG.bind.map(b=>bmp(bd-b,.02,.2)*2.5),bmp(bd-BIG.hit,.02,.8)*9)}
    else o.hurt=hurtK(t-c.t0,c.hitAt)}
  o.P=P;return o}
/* ---------- contres (écran ; ambre du Veilleur, pinceau des contres de la phase I) ---------- */
function ctrDraw(C,L,ch,feet,t){const u=C.u;if(u<0||u>3.4)return;const v=u-RI;
  if(C.kind==='ray'){groundRay(X,[[VX+40,VY+4],[lerp(VX+40,feet[0]-40,.5),VY+16],[feet[0]-40,feet[1]]],u);if(v>=0){column(X,feet[0]-20,feet[1],v);hitStar(X,ch,v,150);eclats(X,feet[0]-30,feet[1]-6,v,20,[AMB[2],'#5f8a2a',AMB[1]],260,71,feet[1]+4)}}
  if(C.kind==='eclats'){const src=[[VX+46,VY-40],[VX+68,VY-40]];src.forEach((p,i)=>{if(u<.18){diamond(X,p[0],p[1]-30*E3(u/.18),8,AMB[2]);diamond(X,p[0],p[1]-30*E3(u/.18),4,'#fffbea')}else if(u<RI){for(let j=0;j<3;j++){const q=clp((u-.18-j*.02)/(RI-.2),0,1),m=[lerp(p[0],ch[0],.5),Math.min(p[1],ch[1])-80-j*30-i*24],a=bz2(p,m,ch,q),b=bz2(p,m,ch,Math.max(0,q-.16));amberLine(X,[b,a],4,1);diamond(X,a[0],a[1],j?5:8,'#fffbea')}}});
    if(v>=0){hitStar(X,ch,v,140);eclats(X,ch[0],ch[1],v,22,[AMB[2],AMB[1],BK[2]],300,41,feet[1]+4)}}
  if(C.kind==='onde'){const x0=VX+40,x1=feet[0]-30,f=E3(clp(u/RI,0,1)),xf=lerp(x0,x1,f),fade=1-clp((u-RI)/.7,0,1);
    for(let k=0;k<3;k++){const xx=xf-k*26,r=lerp(70,120,f)-k*12;if(xx<x0||fade<=0)continue;X.save();X.globalAlpha=fade*(1-k*.2);X.translate(xx,VY+4);X.scale(1,1.15);croissant(X,0,-r*.55,0,r,'rgba(255,190,80,.4)',.55);croissant(X,0,-r*.55,0,r*.88,'rgba(255,224,138,.85)',.45);croissant(X,0,-r*.55,0,r*.62,'rgba(255,251,234,.9)',.32);X.restore()}
    if(v>=0){X.save();X.globalAlpha=1-clp(v/.8,0,1);for(let i=0;i<3;i++){const q=clp((v-i*.12)/.7,0,1);X.strokeStyle='rgba(255,226,150,'+(1-q)+')';X.lineWidth=4;X.beginPath();X.arc(ch[0],ch[1],24+110*E3(q),0,TAU);X.stroke()}X.restore();petalsFall(X,ch[0],ch[1]-40,v,77,['#ffe08a','#fffbea','#ffae2a'])}}
  if(C.kind==='boule'){const W0=.1,T0=C.top,A=[VX+DOME,VY-BR*.4],Hh=[ch[0],ch[1]-14];   /* la boule repoussée revient violemment : arrachée de la garde, elle fend l'air au bout de sa chaîne et s'écrase sur la tête du chef, puis rebondit dans le tas */
    let p,r=BR,al=1;
    if(u<W0){p=[A[0]+Math.sin(u*90)*3,A[1]]}
    else if(u<RI){const q=clp((u-W0)/(RI-W0),0,1),e=q*q*q;p=[lerp(A[0],Hh[0],e),lerp(A[1],Hh[1],e)-Math.sin(Math.PI*e)*60];r=BR*(1+.2*e);
      for(let g=1;g<=4;g++){const e2=Math.max(0,(q-g*.07))**3,pg=[lerp(A[0],Hh[0],e2),lerp(A[1],Hh[1],e2)-Math.sin(Math.PI*e2)*60];amberLine(X,[pg,[lerp(pg[0],p[0],.5),lerp(pg[1],p[1],.5)]],5-g,.7*(1-g/5))}}
    else{const w=clp(v/.45,0,1),e=E3(w);p=[lerp(Hh[0],T0[0]-30,e),lerp(Hh[1],T0[1]+40,e)-Math.sin(Math.PI*w)*40];r=BR*(1.2-.5*w);al=1-clp((v-.3)/.35,0,1)}
    X.save();X.globalAlpha=al;const Q=[];for(let j=0;j<=14;j++)Q.push(bz2(T0,[(T0[0]+p[0])/2,Math.max(T0[1],p[1])+(v>=0?30:4)],[p[0],p[1]-r*.6],j/14));rib(Q,6,4,'#1f160d',GREEN(.7));
    ballDraw(p[0],p[1]+r*.3,r,-p[0]/BR*2,t);X.restore();
    if(v>=0){hitStar(X,Hh,v,200);eclats(X,Hh[0],Hh[1],v,26,['#5a3d1c','#2b1e12',AMB[2]],340,53,feet[1]+4);X.save();X.globalAlpha=1-clp(v/.6,0,1);for(let i=0;i<2;i++){const q=clp((v-i*.1)/.5,0,1);X.strokeStyle='rgba(255,226,150,'+(1-q)+')';X.lineWidth=5*(1-q)+1;X.beginPath();X.arc(Hh[0],Hh[1],20+120*E3(q),0,TAU);X.stroke()}X.restore()}}
  if(C.kind==='rage'||C.kind==='ult'){const ult=C.kind==='ult',cxC=CXc,gy=GY,p=[cxC,Math.min(ch[1],330)-10];
    GF.charge(X,u,L,BIG.run);if(u<BIG.hit+.5)bindRoots(cxC,gy,[cxC,300],u,BIG.bind,1-clp((u-BIG.hit-.1)/.4,0,1));
    if(u<BIG.hit){const q=clp((u-BIG.run+.1)/(BIG.hit-BIG.run+.1),0,1);if(q>0)LB.lanternBeam(X,L,L2(L,p,E3(q)),ult?9:6,1)}
    GF.apotheose(X,u,BIG.hit,p,gy);GF.foudre(X,u,BIG.hit,p,ult,gy);
    if(ult&&u>BIG.hit&&u<BIG.hit+.6){const al=1-clp((u-BIG.hit)/.6,0,1);bolt(X,p,[feet[0]-20,gy],79,7,al)}}}
/* glands de la Pluie (rage 2) : un gland tombe du ciel sur la garde */
function gland(x,y,ang){X.save();X.translate(x,y);X.rotate(ang);el(0,3,6.5,8.5,'#5a3d1c');qp([[-7,-2],[-5,-8],[0,-10],[5,-8],[7,-2]],'#2b1e12','#120c07',1);line([[-4,-7],[3,-8]],'rgba(214,214,160,.45)',1.2);qp([[-1,-10],[0,-14],[1.6,-10]],'#3a2b19');X.restore()}
/* ---------- l'image ---------- */
function draw(t){
  const intro=S.mode==='intro',ko=S.mode==='ko'||(S.mode==='card'&&S.cleared),I=P2.intro,ci=intro?t-S.cineT0:0,arr=intro&&ci<I.arrive,fu=intro&&!arr?ci-I.arrive:-1,f=fu>=0,Bt=beat(t);
  const ku=ko?Math.min(t-S.koT,P2.ko.end):-1,H0=BIG.hit,SPL=P2.split;
  const reach=arr?0:f?win(fu,1.2,2.4):1,gather=arr?0:f?EIO(win(fu,2.2,5.0)):1,bind=arr?0:f?E3(win(fu,4.2,5.6)):1,eyes=arr?0:f?win(fu,4.6,5.4):1;
  const split=ko?E3(win(ku,H0+SPL.from,H0+SPL.to)):0,fall=ko?EIO(win(ku,H0+SPL.fall[0],H0+SPL.fall[1])):0,uu=ku-H0+RI,drop=ko?EIO(win(uu,1.25,1.95)):0;
  const rgm=S.rgE;
  /* l'état du chef : arrivée, fusion, combat ou chute */
  let P,fx={},lash=null,shake=0,hurt=0,gr=null;
  if(arr){const u=ci,wl=3.6;P=Object.assign({},IDLE);
    if(u<wl){P=lp(walkPose(u,1.8),IDLE,E3(win(u,wl-.6,wl)));const st=(u%.9)/.9;shake=bmp(st-.02,.02,.25)*2.2*(1-win(u,wl-.4,wl));fx.step=u<wl-.3?st:-1}
    P=lp(P,PO.lift,bmp(u-3.7,.25,.25)*.8);P=lp(P,PO.plant,bmp(u-4.0,.3,.3)*.5);if(u>4.0&&u<4.6)fx.thud=u-4.0;
    const r=bmp(u-4.6,.35,.8);P=lp(P,PO.roar,r*.75);shake=Math.max(shake,bmp(u-4.0,.02,.3)*4,r*2.2);P.eyes=u<3.6?.25:clp((u-3.6)/.4,.25,1);P.jaw=.2+.5*Bt;P.rg=.25}
  else if(f){P=Object.assign({},IDLE);P.jaw=.2+.5*Bt;P=lp(P,RAISE,bmp(fu-.9,.5,.3));const r=bmp(fu-5.8,.4,1.0);P=lp(P,ROAR,r*.8);P.rg=Math.max(rgm,bind*.25);shake=bmp(fu-1.0,.02,.3)*4+bmp(fu-5.6,.3,.8)*2.5+(fu>2.2&&fu<5?.8:0)}
  else if(ko){P=Object.assign({},IDLE);P.jaw=.2+.5*Bt;P.rg=Math.max(rgm,.25);
    if(ku<H0){shake=Math.max(...BIG.bind.map(b=>bmp(ku-b,.02,.2)*2.5))}
    else{const sg=E3(win(uu,RI,RI+.3))*(1-win(uu,.9,1.3)),kn=EIO(win(uu,.9,1.9));P=lp(lp(P,PO.stagger,sg),PO.kneel,kn);P.eyes=1-win(uu,1.8,3.6)*.85;P.rg=(1-win(uu,0,.6))*.5;P.brk=true;
      shake=bmp(ku-H0,.03,.9)*10+bmp(ku-H0-.85,.04,.4)*5}}
  else{const o=playPose(t);P=o.P;fx=o.fx;lash=o.lash;shake=o.shake;hurt=o.hurt;gr=o.g;P.rg=Math.max(rgm,.25)}
  if(hurt>0){P=lp(P,PO.stagger,.35*hurt);P.eyes=Math.min(P.eyes==null?1:P.eyes,1-.6*hurt)}
  const play=!arr&&!f&&!ko;
  const lift=gather*(1-fall),feetY=lerp(GY,372,lift),sc=ko?lerp(.82,1,fall):arr?.88:lerp(.88,.82,lift),cxh=ko?lerp(CXc,700,fall):arr?CXc+480*(1-EIO(clp(ci/3.6*.9+.1,0,1))):CXc;
  X.save();if(shake)X.translate(Math.sin(t*71)*shake,Math.cos(t*53)*shake*.6);
  decor(X,W,H,t,{});
  /* racines qui courent du bâton vers chaque égaré (fusion) */
  if(f&&fu>1.0&&fu<5){const a=1-win(fu,4.2,5);EG.forEach((E,i)=>{const q=E3(win(fu,1.0+i*.06,1.9+i*.06)),Q=[],s=[CXc-80,GY+2],e=[E.from[0],E.from[1]-4];for(let j=0;j<=12;j++){const v=j/12*q;Q.push([lerp(s[0],e[0],v),lerp(s[1],e[1],v)-Math.sin(v*Math.PI)*8])}if(Q.length>1){X.save();X.globalAlpha=a;rib(Q,7,3,'#1f160d',GREEN(.6));X.restore()}})}
  const drawEg=(E,i)=>{const q=gather,fr=E.from,to=E.to,x=lerp(fr[0],to[0],q),y=lerp(fr[1],to[1],q)-Math.sin(q*Math.PI)*40,r=lerp(fr[2],to[2],q),s=lerp(fr[3],to[3],q);
    const lie=1-q;X.save();X.translate(x,y);X.scale(1,lerp(1-LIE_SQ,1,q));X.rotate(r+Math.sin(t*1.2+i)*.02*(1+rgm*3)*(1-split));X.scale(s*(E.m===1?1:lerp(1,E.m,clp(q*6,0,1))),s);HZ=0;
    egareG({t,k:E.k,beat:Bt,mouth:Bt*(1-split),rage:rgm,raise:0,reach:((E.reach||0)*Math.max(reach*.35,q)*(.85+.15*Math.sin(t*2+i))+rgm*.3)*(1-split*.7),spk:lerp(.12,.35,q),lie,bow:0,nod:lie*.5,eyes:Math.max(.15,eyes*(1-split*.8))});X.restore()};
  let CR={ch:[CXc,300],top:[CXc-100,200],hand:[CXc-80,330]};
  const drawChef=clip=>{X.save();if(clip&&lift>.05){X.beginPath();X.rect(0,0,960,lerp(GY+40,feetY-96,lift));X.clip()}
    X.translate(cxh,feetY);X.scale(sc,sc);const o=Object.assign({t},P);
    if(drop<=0){const h=CH.toG(o,o.hN),sn=Math.sin(o.sa);o.staff={a:o.sa,up:205,dn:play?lerp(150,clp(h[1]/sn,60,260),o.pl==null?1:o.pl):lift>.5?150:lerp(150,clp(h[1]/sn,60,260),1-lift)}}
    if(play)tellRoots(tellNow(t),t);
    if(lash)o.lash={k:lash.k,ph:lash.ph,tgt:[(VX+92-cxh)/sc,(VY-70-feetY)/sc]};
    const R=CH.draw(X,o);
    if(drop>0){const h=CH.toG(PO.kneel,PO.kneel.hN),b=[h[0]-20,-2],a=lerp(-1.75,-3.1,drop*drop),tp=[b[0]+Math.cos(a)*390,Math.min(-6,b[1]+Math.sin(a)*390)];CH.staffDown(X,b,tp,t)}
    if(ko&&ku>H0+.05){const st=[-150,-410],en=[-200,-6],q=E3(clp((ku-H0-.05)/1.1,0,1));CH.brokenTine(X,lerp(st[0],en[0],q),lerp(st[1],en[1],q*q),lerp(-.9,.12,q)+(q<1?Math.sin(ku*9)*.2:0),1)}
    if(arr&&fx.step>=0&&fx.step<.35)eclats(X,-50+(Math.floor(ci/.9)%2)*80,0,fx.step,8,EARTH,140,(ci/.9|0)+5,4,600);
    if(fx.thud!=null){const p=[CH.toG(o,o.hN)[0]-20,0];groundRings(X,p,fx.thud/.6,2,140);eclats(X,p[0],0,fx.thud,10,EARTH,180,33,4,600)}
    X.restore();
    const sc2=p=>[cxh+p[0]*sc,feetY+p[1]*sc],cc=sc2(CH.toG(o,[-14,-90]));CR={ch:cc,top:sc2(R.top||[-120,-300]),hand:sc2(CH.toG(o,o.hN))};return cc};
  /* la collerette de racines sous le chef, quand il est hissé */
  const collar=()=>{if(lift<=.2)return;const a=clp((lift-.2)/.6,0,1),y=feetY-96;X.save();X.globalAlpha=a;
    X.beginPath();X.moveTo(CXc-120,y+70);X.quadraticCurveTo(CXc-100,y-4,CXc-40,y-10);X.lineTo(CXc+50,y-12);X.quadraticCurveTo(CXc+110,y-2,CXc+130,y+70);X.closePath();X.fillStyle='#120c07';X.fill();
    for(let i=0;i<7;i++){const w=70+i*9,yy=y-8+i*9,Q=[];for(let j=0;j<=12;j++){const u2=j/12;Q.push([CXc+5-w+2*w*u2,yy-Math.sin(u2*Math.PI)*(12-i)+Math.sin(u2*8+i)*2])}rib(Q,11-i*.6,7,i%2?'#1f160d':'#2b2014','rgba(214,214,160,.3)');line(Q.filter((q,j)=>j%2===0),GREEN(.2+.5*rgm),1.2)}
    X.restore()};
  let ch;
  if(split<=0){mound(gather,t,rgm);EG.forEach((E,i)=>{if(!E.top)drawEg(E,i)});ch=drawChef(true);collar();EG.forEach((E,i)=>{if(E.top)drawEg(E,i)});binds(bind,t,rgm)}
  else{/* la masse se déchire en deux : chaque moitié bascule vers l'extérieur et reste au sol */
    [-1,1].forEach(sd=>{X.save();X.beginPath();const tear=y=>CXc+Math.sin(y*.09)*10;X.moveTo(sd<0?-50:1010,-50);for(let y=-50;y<=600;y+=12)X.lineTo(tear(y),y);X.lineTo(sd<0?-50:1010,600);X.closePath();X.clip();
      X.translate(CXc+sd*(150+40*(sd>0?1:0))*split,GY+6*split);X.rotate(sd*.14*split);X.scale(1,1-.55*split);X.translate(-CXc,-GY);
      mound(gather,t,rgm*(1-split));EG.forEach((E,i)=>drawEg(E,i));binds(bind,t,rgm*(1-split));collar();
      if(split<1){X.save();X.globalAlpha=1-split;const Q=[];for(let y=GY-200;y<=GY+10;y+=10)Q.push([tear(y),y]);strk(X,Q,[[14,'rgba(255,190,80,.35)'],[6,'#ffe08a'],[2,'#fffbea']]);X.restore()}
      X.restore()});
    if(split<.6)eclats(X,CXc,GY-120,split,26,['#2a1f13','#3a2c1a',AMB[2],'#120c07'],300,91,GY+4,700);
    ch=drawChef(false)}
  /* poussière pendant la fusion */
  if(f&&fu>2.2&&fu<5)for(let i=0;i<3;i++)eclats(X,560+i*150,GY,((fu*1.3+i*.27)%.8),8,['#2a1f13','#3a2c1a','#46513c'],150,(fu*1.3|0)+i*5,GY+4,600);
  const feet=[cxh-20,GY];
  /* les sorts : impacts, sillons, racines, boule, glands */
  if(play){
    for(const th of S.th){if(th.res==='skip')continue;const d=t-th.ti,cols=th.res==='ok'?[VE[3],BK[2],BK[3]]:[VE[3],'#c33',BK[2]];
      if(th.k==='fouet'){if(d>=0&&d<.5){shieldHit(X,d);impactV(X,[VX+86,VY-70],d,cols,40+th.j)}}
      else if(th.k==='racine'||th.k==='trap'){const j=th.j||0,x=VX+46+j*22;acornFall(CR.top,cxh-215,d,3);ronceRun(cxh-215,VX+70,(d+.45)/.45,VY+2,3);spike(x,VY,d+.06,1,j*7);if(d>=0&&d<.6){shieldHit(X,d);impactV(X,[x,VY-40],d,[cols[0],'#5f8a2a',cols[2]],90+j)}}
      else if(th.k==='etr'){const x=VX+(th.side<0?-34:112);acornFall(CR.top,cxh-215,d,5+th.i);ronceRun(cxh-215,x,(d+.45)/.45,VY+4+th.i,5+th.i);spike(x,VY,d+.06,1.05,20+th.i*5);if(d>=0&&d<.6){shieldHit(X,d);impactV(X,[x,VY-50],d,[cols[0],'#5f8a2a',cols[2]],60+th.i)}}
      else if(th.k==='gland'){const x0=VX+10+((th.i*47)%110),x1=VX+60+(th.i%2?18:-18),q=clp((t-(th.ti-.5))/.5,0,1);
        if(q>0&&d<0)gland(lerp(x0,x1,q),lerp(-20,VY-150,q*q),q*5+th.i);
        if(d>=0&&d<.6){shieldHit(X,d);impactV(X,[x1,VY-150],d,cols,70+th.i);eclats(X,x1,VY-150,d,8,['#5a3d1c','#2b1e12',AMB[2]],200,17+th.i,VY+2)}}}
    if(gr&&gr.sp==='boule'){const u=gr.u;let B=ballAt(u,CR.top);
      /* garde lâchée pendant le passage : la boule ne contourne plus le dôme, elle l'écrase sur le Veilleur */
      const ms=S.th.find(x=>x.k==='pass'&&x.res==='miss'&&x.mT!=null&&t>=x.mT);
      if(ms&&B.pass){const um=u-(t-ms.mT),B0=ballAt(um,CR.top),q=E3(clp((t-ms.mT)/.14,0,1)),tg=[VX+8,VY-30];B={p:[lerp(B0.p[0],tg[0],q),lerp(B0.p[1],tg[1],q)],r:BR*(1+.25*q),tether:1};if(t-ms.mT>.05)impactV(X,[VX+8,VY-70],t-ms.mT-.05,[VE[3],'#c33',BK[2]],85)}
      if(B.r>1&&!B.air){const sag=(1-B.tether)*90,m2=[(CR.top[0]+B.p[0])/2,Math.max(CR.top[1],B.p[1]-B.r)+sag-20],Q=[];for(let j=0;j<=16;j++)Q.push(bz2(CR.top,m2,[B.p[0],B.p[1]-B.r],j/16));rib(Q,6,4,'#1f160d',GREEN(.35+.4*B.tether))}
      ballDraw(B.p[0],B.air?B.p[1]+B.r*.3:B.p[1],B.r,-B.p[0]/BR,t)}
    for(const a of actors(t))a.fn()}
  /* le Veilleur, puis l'aide de geste, puis le contre */
  const L=drawHero(t);
  if(play){drawGesture(t)}
  if(ko)ctrDraw({kind:'ult',u:ku,top:CR.top},L,ch,feet,t);
  else if(S.cfx&&S.mode==='play'){const u=t-S.cfx.t0;if(u>=0&&u<=S.cfx.len)ctrDraw({kind:S.cfx.kind,u,top:CR.top},L,ch,feet,t)}
  X.restore();return L}
return{draw,IDLE,PO,lp,loc}})();
