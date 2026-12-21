/* ---------- Phase II · La Ramure : dessin de l'agglomérat (le chef hissé sur la masse des égarés), ses sorts, ses contres, l'entrée et la chute.
   Planches validées par Kevin : c3-boss-p2-agglomerat (skin, fusion, ultime) et c3-boss-p2 v2 (sorts, poses, contres). Le chef (34-p2-boss.js), les égarés (24-p1-boss.js),
   le pinceau des contres (26-fx.js) et le Veilleur (28-p1-render.js) sont ceux du jeu ; la grande foudre est celle de la série (LB.foudre, shared/js/26-foudre.js), teinte ambre.
   Dessin seul : l'état vient de S (20-p1-logic.js, branche S.ph===2). ---------- */
const D2=(()=>{
const GY=474,CXc=712,VX=HXF,VY=HYF,RI=P2.riposte.hit,BIG=P2.big,GF=LB.foudre.make('255,232,170');
const E3=ez,EIO=u=>{u=clp(u,0,1);return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2},win=pg;
const bmp=(d,up,down)=>d<-up?0:d<0?E3((d+up)/up):1-E3(d/down);
const L2=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
/* ---------- poses du chef (planche v2) ---------- */

const loc=(g,P)=>{const a=P.lean,x=g[0]-P.hip[0],y=g[1]-P.hip[1];return[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)]};
const mk=P=>{for(const k of Object.keys(P))if(k.endsWith('G')){P[k.slice(0,-1)]=loc(P[k],P);delete P[k]}return P};
const IDLE={hip:[0,-150],lean:.14,kN:[-40,-76],fN:[-52,0],kF:[26,-80],fF:[36,0],eN:[-70,-44],hN:[-100,-14],eF:[52,-54],hF:[46,6],hd:0,jaw:.3,eyes:1,rg:0,kneel:0,cape:0,sa:-1.72,pl:1};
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
  X.beginPath();X.moveTo(490,GY+12);P.forEach(p=>X.lineTo(p[0],p[1]));X.lineTo(940,GY+12);X.closePath();X.fillStyle='#120c07';X.fill();TRZ.moundVol(X,P,GY);
  for(let i=0;i<14;i++){const y=GY+4-RN(i+2)*170*k,w=60+RN(i+5)*90,x0=lerp(520,880,RN(i+3))-w/2,a=[x0,y],e=[x0+w,y+(RN(i+7)-.5)*30],m=[x0+w/2,y-14-RN(i)*16],Q=[];for(let j=0;j<=10;j++)Q.push(bz(a,m,e,j/10));
    brin(Q,12-RN(i)*5,5,{back:i%2,sap:.5*rg*(.5+.5*beat(t-i*.06))})}}
/* les trois ronces qui ceinturent la masse ; Bs(i) (contre « Les liens ») → {amb : ambre qui court 0 à 1, puis l'embrase ; cut : 0 à 1 rompue ; grow : repousse} */
const BINDS=[[GY-30,540,880,36],[GY-90,570,860,28],[GY-150,610,820,22]];
const bindPts=i=>{const [y,x0,x1,sag]=BINDS[i],Q=[];for(let j=0;j<=16;j++){const u=j/16,x=lerp(x0,x1,u);Q.push([x,y+Math.sin(u*Math.PI)*sag+Math.sin(u*9+i)*3])}return Q};
function binds(g,t,rg,Bs){if(g<=0)return;
  BINDS.forEach((b,i)=>{const s=Bs?Bs(i):{},cut=s.cut||0,grow=s.grow==null?1:s.grow,Q=bindPts(i).slice(0,Math.floor(16*g+1e-6)+1);
    const dr=Q=>{if(Q.length<2)return;brin(Q,13-i*2,8-i*2,{thorn:1,sap:.55*rg*(.6+.4*beat(t-i*.1))})};
    if(cut<=0)dr(Q.slice(0,Math.max(2,Math.round(17*grow))));
    else{/* rompue au milieu : les deux bouts retombent en fouettant */const m=8,k=E3(cut),wh=Math.sin(cut*14)*(1-cut)*14;
      dr(Q.slice(0,m+1).map((q,j)=>[q[0],q[1]+k*28*Math.pow(j/m,2)+wh*(j/m)]));dr(Q.slice(m).map((q,j)=>[q[0],q[1]+k*28*Math.pow(1-j/8,2)-wh*(1-j/8)]))}
    if(s.amb>0){/* l'ambre court le long de la ronce, puis l'embrase */const n=Math.max(2,Math.round(17*Math.min(1,s.amb))),fade=1-clp((s.amb-1)/.6,0,1);
      if(fade>0&&cut<.2)strk(X,Q.slice(0,n),[[9,'rgba(255,190,80,'+.3*fade+')'],[3.4,'rgba(255,214,120,'+fade+')'],[1.3,'rgba(255,251,234,'+fade+')']])}})}


const GREEN=a=>'rgba(185,207,90,'+a+')',EARTH=['#2a1f13','#1a120b','#3a2c1a','#46513c'];
function tellRoots(k,t){if(k<=0)return;/* racines tendues autour de ses pieds (unités du chef) */
  for(let i=0;i<5;i++){const x0=-170+i*58+(i>2?70:0),w=40+RN(i)*20,up=k*(18+RN(i+3)*16)*(.85+.15*Math.sin(t*40+i)),P=[];for(let j=0;j<=10;j++){const v=j/10;P.push([x0+v*w,2-Math.sin(v*Math.PI)*up])}
    rib(P,9,3,'#241a10',GREEN(.25+.6*k))}}
function spike(x,y,u,s,seed){if(u<=0||u>=.14)return;const g=E3(u/.08);/* la racine jaillit puis éclate sur la garde */
  el(x,y+3,34*s,6*s,'rgba(0,0,0,.4)');
  for(let i=0;i<4;i++){const r=RN(seed+i),a=-1.57+(i-1.5)*.32+(r-.5)*.2,h=(60+r*50)*g*s*(i===1||i===2?1.25:.8),b=[x+(i-1.5)*12*s,y+2],e=[b[0]+Math.cos(a)*h,b[1]+Math.sin(a)*h],m=L2(b,e,.5);
    limb(b,[m[0]+(i%2?6:-6),m[1]],e,16*s,1.5,i%2?'#1f160d':'#2e2214','rgba(214,214,160,.45)');line([L2(b,e,.15),L2(b,e,.8)],GREEN(.55*g),1.4)}}
/* racine rampante : une vraie racine d'écorce qui avance en ondulant, grosse à la base, effilée à la pointe, avec ombre au sol, dos clair, nœuds, radicelles et un filet de sève */
/* sort « ronce » (phase II) : un égaré de la masse la jette de la main, une ronce épineuse jaillit en jet dans les airs jusqu'au Veilleur (d : temps avant l'impact ; départ à -0,75, impact à 0) */
/* l'égaré qui la lance : tiré au hasard dans le lot au premier sort de la série, il lève le bras (raise) et la ronce part de sa main (HANDPOS, relevée au dessin) */
const HANDPOS={},THROWERS=[1,2,6];   /* les trois égarés de devant, têtes à gauche de la masse */
const throwerOf=th=>{if(th.eg==null)th.eg=THROWERS[Math.floor(Math.random()*THROWERS.length)];return th.eg};
const raiseOf=(i,t)=>{if(S.ph!==2||S.mode!=='play')return 0;let r=0;for(const th of S.th){if(th.k!=='racine'&&th.k!=='trap'||(th.k==='racine'&&th.ser&&th.ser.fin)||th.res==='skip'||throwerOf(th)!==i)continue;const d=t-th.ti;if(d>-1.2&&d<.4)r=Math.max(r,E3(clp((d+1.2)/.42,0,1))*(1+.05*Math.sin(d*40)*clp((d+1.2)/.4,0,1))*(1-E3(clp((d+.7)/.3,0,1))*.9))   /* annonce : le bras monte en tremblant de -1,2 à -0,8, se détend au jet (-0,7) */}return r};
const HAND_EG=th=>HANDPOS[throwerOf(th)]||[EG[0].to[0]-30,EG[0].to[1]-90];
function ronceJet(src,tgt,d,seed){if(d<-1||d>.35)return;const r=rndS(seed),u=clp((d+.75)/.75,0,1),e=u*(.55+.45*u),ret=d>0?clp(d/.3,0,1):0,a=1-ret;
  const mid=[lerp(src[0],tgt[0],.5),Math.min(src[1],tgt[1])-70];
  if(d<-.7){const g=clp((d+1)/.3,0,1);X.save();X.translate(src[0],src[1]);X.scale(.4*g,.4*g);ronce(X,0,0,g,d*8,seed,0);X.restore();return}
  const Q=[],n=22,tail=ret;for(let i=0;i<=n;i++){const v=lerp(tail,1,i/n)*e,p=bz2(src,mid,tgt,v),w=Math.sin(i*.8+d*26)*4*(1-v*.6);Q.push([p[0],p[1]+w])}
  X.save();X.globalAlpha=a;
  /* même dessin que les ronces qui ceinturent la masse (binds) : brin() du décor (26-fx.js), épines pâles */
  rib(Q.map(q=>[q[0]-2,q[1]+5]),15,8,'rgba(0,0,0,.35)',null);
  brin(Q,14,7,{});
  for(let i=2;i<Q.length-1;i+=3){const p=Q[i],q=Q[i+1],an=Math.atan2(q[1]-p[1],q[0]-p[0]),s2=i%2?1:-1,nx=-Math.sin(an)*s2,ny=Math.cos(an)*s2,L=11+r()*4;
    qp([[p[0]-Math.cos(an)*3+nx*3,p[1]-Math.sin(an)*3+ny*3],[p[0]+nx*L+Math.cos(an)*4,p[1]+ny*L+Math.sin(an)*4],[p[0]+Math.cos(an)*3+nx*3,p[1]+Math.sin(an)*3+ny*3]],RONCE_FX.os[1])}
  const h=Q[Q.length-1],pv=Q[Q.length-2],ah=Math.atan2(h[1]-pv[1],h[0]-pv[0]);for(let k=-1;k<=1;k++){const aa=ah+k*.55;qp([[h[0]-Math.sin(aa)*4,h[1]+Math.cos(aa)*4],[h[0]+Math.cos(aa)*17,h[1]+Math.sin(aa)*17],[h[0]+Math.sin(aa)*4,h[1]-Math.cos(aa)*4]],RONCE_FX.os[1])}
  X.restore()}
function ballDraw(x,y,r,rot,t){if(r<1)return;el(x+6,y+r*.08,r*1.05,r*.22,'rgba(0,0,0,.45)');dt(x,y-r,r,'#140e08');
  for(let i=0;i<9;i++){const a=rot+i*1.7+RN(i)*2,sp=1.6+RN(i+5)*1.8,ex=.35+RN(i+2)*.5,P=[];for(let j=0;j<=12;j++){const v=j/12,q=a+v*sp,rr=r*(ex+(1-ex)*Math.sin(v*Math.PI))*(.85+.15*Math.sin(v*7+i));P.push([x+Math.cos(q)*rr,y-r+Math.sin(q)*rr*.95])}
    brin(P,9-i*.6,3,{back:i%2})}
  for(let i=0;i<10;i++){const a=rot*1.3+i*.63,p=[x+Math.cos(a)*r*.98,y-r+Math.sin(a)*r*.98];qp([[p[0],p[1]],[p[0]+Math.cos(a)*9,p[1]+Math.sin(a)*9],[p[0]+Math.cos(a+.6)*4,p[1]+Math.sin(a+.6)*4]],RONCE_FX.os[1])}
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
const TELL=new Set(['fouet','racine','trap']);
function tellNow(t){let k=0;for(const th of S.th){if(th.res||!TELL.has(th.k))continue;const c=t-(th.ti-1),v=c>0&&c<.8?ezo(c/.5):c>=.8&&c<1?1-ezo((c-.8)/.2):0;if(v>k)k=v}return k}
/* la pose du chef en combat : selon le sort en cours (temps de la planche, calés sur les menaces réelles), le rugissement et le contre encaissé */
function playPose(t){const g=groupAt(t),o={P:Object.assign({},IDLE),fx:{},lash:null,hurt:0,shake:0,g};let P=o.P;P.jaw=.2+.5*beat(t);
  if(g){const u=g.u,H=g.hits,a=H[H.length-1];
    if(g.sp==='marcheur'||g.sp==='vfinal'){P=lp(lp(P,PO.lift,EIO(win(u,.05,.45))*(1-win(u,.5,.62))),PO.plant,bmp(u-.6,.12,.5)*.6);if(u>.6&&u<1.2)o.fx.thud=u-.6;o.shake=bmp(u-.6,.02,.3)*3}
    else if(g.sp==='fouet'&&g.list[0].ser&&g.list[0].ser.fin){const L=P2.ultWhip.lash;let k=0;g.list.forEach(x=>k=Math.max(k,bump(t,x.ti-L[0],x.ti-L[1],x.ti+L[2])));P=lp(P,PO.lash,k)}   /* Double Ramure : il lance le bras, la ronce part de la masse (plus bas) */
    else if(g.sp==='fouet'){const r=EIO(win(u,0,.6))*(1-EIO(win(u,a+.2,a+.65)));let k=0;H.forEach(s=>k=Math.max(k,bmp(u-s,.22,.3)));P=lp(lp(P,PO.raise,r),PO.lash,k);o.lash={k,ph:u*26}}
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
function ctrDraw(C,L,ch,feet,t){const u=C.u;if(u<0||u>3.4)return;const v=u-RI;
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
/* flamme de bougie, aplats (orange, ambre, cœur clair) ; an = direction de la pointe */
function flame2(c,x,y,h,an,al){if(h<1||al<=0)return;c.save();c.globalAlpha*=al;c.translate(x,y);c.rotate((an==null?-Math.PI/2:an)+Math.PI/2);
  for(const [k,col] of [[1,'#ffae2a'],[.7,'#ffe08a'],[.38,'#fffbea']]){const w=h*.32*k,hh=h*k;c.fillStyle=col;c.beginPath();c.moveTo(0,-hh);c.quadraticCurveTo(w*1.3,-hh*.25,w,0);c.arc(0,0,w,0,Math.PI);c.quadraticCurveTo(-w*1.3,-hh*.25,0,-hh);c.fill()}c.restore()}
/* pointe de racine plantée (aplats, arête claire ; amb : liseré d'ambre) */
function spike2(c,x,y,h,w,lean,amb){if(h<2)return;const tip=[x+lean*h,y-h],A=[[x-w,y+2],[x-w*.35+lean*h*.5,y-h*.55],tip,[x+w*.4+lean*h*.5,y-h*.5],[x+w,y+2]];
  c.fillStyle='#1f160d';c.beginPath();A.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill();
  c.fillStyle='#3a2b19';c.beginPath();c.moveTo(x-w*.6,y+2);c.lineTo(A[1][0],A[1][1]);c.lineTo(tip[0],tip[1]);c.lineTo(x,y+2);c.closePath();c.fill();
  c.strokeStyle=amb>0?'rgba(255,214,120,'+amb+')':'rgba(214,214,160,.45)';c.lineWidth=amb>0?2.4:1.3;c.beginPath();c.moveTo(A[0][0],A[0][1]);c.lineTo(A[1][0],A[1][1]);c.lineTo(tip[0],tip[1]);c.stroke()}
/* ronce du fouet : même pinceau que les ronces de la masse ; ambK < 1 : l'ambre la remonte ; ≥ 1 : liseré d'ambre qui s'éteint */
function whip2(c,Q,ambK){if(Q.length<2)return;rib(Q.map(q=>[q[0]-2,q[1]+5]),13,5,'rgba(0,0,0,.3)',null);brin(Q,12,5,{});
  for(let i=2;i<Q.length-1;i+=3){const p=Q[i],q=Q[i+1],an=Math.atan2(q[1]-p[1],q[0]-p[0]),s2=i%2?1:-1,nx=-Math.sin(an)*s2,ny=Math.cos(an)*s2;qp([[p[0]-Math.cos(an)*3+nx*3,p[1]-Math.sin(an)*3+ny*3],[p[0]+nx*11,p[1]+ny*11],[p[0]+Math.cos(an)*3+nx*3,p[1]+Math.sin(an)*3+ny*3]],RONCE_FX.os[1])}
  if(ambK>0&&ambK<1){const n=Q.length,i1=Math.round((n-1)*(1-ambK)),i0=Math.max(0,i1-4),i2=Math.min(n,i1+5);strk(c,Q.slice(i0,i2),[[12,'rgba(255,190,80,.3)'],[4.5,'#ffd27a'],[1.8,'#fffbea']])}
  else if(ambK>=1){const a=Math.min(1,ambK-1);c.save();c.globalAlpha=a;strk(c,Q.map(q=>[q[0],q[1]-3]),[[2.2,'#ffd27a'],[.9,'#fffbea']]);c.restore()}
  const h=Q[Q.length-1],pv=Q[Q.length-2],ah=Math.atan2(h[1]-pv[1],h[0]-pv[0]);for(let k=-1;k<=1;k++){const aa=ah+k*.55;qp([[h[0]-Math.sin(aa)*4,h[1]+Math.cos(aa)*4],[h[0]+Math.cos(aa)*16,h[1]+Math.sin(aa)*16],[h[0]+Math.sin(aa)*4,h[1]-Math.cos(aa)*4]],RONCE_FX.os[1])}}
/* feuilles et écorce qui pleuvent d'une cassure (branche) */
function leafRain(c,x,y,d,n,seed){if(d<0||d>1.6)return;const r=rndS(seed*131+7);for(let i=0;i<n;i++){const vx=(r()-.6)*90,tt=d-r()*.3,k=.5+r();if(tt<0)continue;const px=x+vx*tt+Math.sin(tt*5+i)*10,py=y+40*tt+170*tt*tt*k,a=1-pg(d,1.1,1.6);if(py>GY+8)continue;
  c.save();c.globalAlpha=a;c.translate(px,py);c.rotate(tt*6+i);c.fillStyle=i%3?(i%2?'#2c3a22':'#3d5630'):'#3a2b19';c.beginPath();c.ellipse(0,0,i%3?6:4,i%3?2.6:3,0,0,TAU);c.fill();c.restore()}}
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
    rope:u=>{const Z=CT2.fouet,Bse=[584,408],H0=[VX+92,VY-34],F=[636,136];let tip,ctl;
      if(u<Z.up[0]){tip=H0;ctl=[(Bse[0]+H0[0])/2,Math.max(Bse[1],H0[1])+30]}
      else if(u<Z.hit){const q=Math.pow(pg(u,Z.up[0],Z.hit),1.6);tip=bz2(H0,[300,40],F,q);ctl=L2([(Bse[0]+H0[0])/2,470],[Bse[0]-160,Bse[1]-260],q)}
      else{const q=ez(pg(u,Z.hit,Z.fall[1]));tip=L2(F,[Bse[0]-90,GY+2],q);ctl=L2([Bse[0]-120,Bse[1]-200],[Bse[0]-40,GY-30],q)}
      const ret=pg(u,Z.fall[1],Z.fall[1]+.5),Q=[];for(let j=0;j<=22;j++)Q.push(bz2(Bse,ctl,tip,j/22));return Q.slice(0,Math.max(2,Math.round(23*(1-ret))))},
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
        const dx=Math.cos(an)*len*d.sz,dy=Math.sin(an)*len*d.sz;c.save();c.globalAlpha=al;c.lineCap='round';
        c.strokeStyle='rgba(255,190,80,.45)';c.lineWidth=5*d.sz;c.beginPath();c.moveTo(p[0]-dx,p[1]-dy);c.lineTo(p[0],p[1]);c.stroke();
        c.strokeStyle='#ffd27a';c.lineWidth=2.4*d.sz;c.stroke();c.strokeStyle='#fffbea';c.lineWidth=1*d.sz;c.beginPath();c.moveTo(p[0]-dx*.4,p[1]-dy*.4);c.lineTo(p[0],p[1]);c.stroke();c.restore()});
      rootXs(cf.ser).forEach((x,j)=>eclats(c,x+4,VY-20,u-Z.up[0],10,[AMB[2],AMB[1],'#1f160d'],260,80+j,VY+6))}}};
/* temps du contre d'un sort simple, en secondes depuis son départ (20-p1-logic.js) : hit = le coup porté (1 PV), dur = jusqu'à la suite, len = durée du dessin */
function ctrTime(kind){const K=CTR2[kind];if(!K)return null;return{hit:K.Q.hit-CA2,dur:K.Q.hit-CA2+CT2.tail,len:K.Q.d-CA2}}
/* le contre simple en cours : {K, u, cf} ou null */
function ctrNow(t){const cf=S.cfx;if(!cf||S.mode!=='play')return null;const K=CTR2[cf.kind];if(!K)return null;const u=t-cf.t0+CA2;return u<0||u>K.Q.d?null:{K,u,cf}}
/* ---------- la branche maîtresse (contre de décor, principe du creuset du C1) : son état à l'instant t, d'après les contres de rage (S.brk) et l'ultime ----------
   rage 1 : la foudre la fend, la partie cassée bascule sur la fourche (lui balaie la tête) et pend ; rage 2 (Difficile) : elle tombe sur lui et reste au sol ;
   Facile et Normal : elle tombe pendant l'ultime, quand la masse se déchire. Elle tombe aussi depuis l'arbre si la rage 1 a été ratée. */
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
function armQ(c,a,i,u,sap,amb,fall,t){if(u<=0)return;const Z=RACINE_FX.bras,E=[VX+a.E,GY+2],pts=u2=>{const Pp=[],n=26;for(let j=0;j<=n*u2+1e-6;j++)Pp.push(bz2(a.S,a.C,E,Math.min(u2,j/n)));if(Pp.length<2)Pp.push(bz2(a.S,a.C,E,u2));return Pp}
  let Q=pts(u);const tr=Math.sin(t*30+i)*1.2*(u>=1?1:0);Q=Q.map((q,j)=>[q[0]+tr*j/Q.length,q[1]]);const back=i%2===1;
  if(fall>0){const al=1-RGp(fall,.5,.95);if(al<=0)return;c.save();c.globalAlpha*=al;const half=Math.floor(Q.length/2);[Q.slice(0,half+1),Q.slice(half)].forEach((H,k)=>{const p0=H[k?0:H.length-1];c.save();c.translate(0,520*fall*fall*(k?1:.7));c.translate(p0[0],p0[1]);c.rotate((k?-1:1)*(.6+i*.1)*fall);c.translate(-p0[0],-p0[1]);
    rubanV(c,H,k?22:38,k?10:22,{back:true,epines:1,noeuds:1,amb:amb*.5});
    for(let m=-1;m<=1;m++)P(c,[[p0[0]-5+m*6,p0[1]],[p0[0]+m*8,p0[1]+(k?-1:1)*(9+3*Math.abs(m))],[p0[0]+5+m*6,p0[1]]],RACINE_FX.clair[m?0:1]);c.restore()});c.restore();return}   /* bois clair de la cassure */
  if(u>=.98){const e=Q[Q.length-1];P(c,[[e[0]-44,e[1]+3],[e[0]-20,e[1]-2],[e[0]+22,e[1]-2],[e[0]+46,e[1]+3],[e[0]+20,e[1]+7],[e[0]-22,e[1]+7]],'rgba(3,5,2,.55)');}                          /* ombre de contact */
  rubanV(c,Q,Z.w[0],Z.w[1],{back,epines:1,noeuds:1,seve:sap,sq:u<.72?u/.72*.8:.8+.2*(u-.72)/.28,amb});
  if(u>=.98){const e=Q[Q.length-1],r=rndS(31+i*7);for(let k=-1;k<=1;k++)rubanV(c,[[e[0]+k*3,e[1]-6],[e[0]+k*17,e[1]-3],[e[0]+k*30,e[1]+3],[e[0]+k*38,e[1]+9]],Z.doigt[0],Z.doigt[1],{back,amb});
    for(let k=0;k<5;k++){const x=e[0]+(k-2)*15+(r()-.5)*8,y=e[1]+4+r()*3,s=4+r()*4;P(c,[[x-s,y+2],[x-s*.3,y-s*.8],[x+s*.7,y-s*.5],[x+s,y+2]],RACINE_FX.terre[1]);P(c,[[x-s*.3,y-s*.8],[x+s*.7,y-s*.5],[x+s*.2,y-s*.1]],RACINE_FX.terre[2])}}};   /* mottes soulevées */
/* devant la masse, avant le Veilleur : la nuit sur le chef, la cage de bras de la rage 1 */
function rageMid2(t){const R=rageOf2(t);if(!R)return;RG.dim(X,R.vk);if(R.kind!=='r1')return;
  const E=R.ser.th.filter(x=>x.k==='etr'),v=R.cv==null?-1:t-R.cv;X.save();X.globalAlpha*=R.fade;
  E.forEach((th,i)=>{const a=ETR.arch[i%ETR.arch.length],ti=th.ti,g=E3(clp((t-(ti-ETR.grow[0]))/(ETR.grow[0]-ETR.grow[1]),0,1)),sl=clp((t-(ti-ETR.grow[1]))/ETR.grow[1],0,1),
    uu=t<ti-ETR.grow[0]?0:t<ti-ETR.grow[1]?.12+.6*g:.72+.28*ei3(sl),sap=t<ti?.5+.5*bump(t,ti-.7,ti-.35,ti):.35*(.6+.4*beat(t)),
    burn=v<.3?0:RGc((v-.3-i*.08)/.45,0,1)*(1-RGp(v,BIG.hit+.4,BIG.hit+.9));
    armQ(X,a,i,uu,R.hit!=null&&t>=R.hit?0:sap,burn,R.hit!=null&&t>R.hit?t-R.hit-i*.05:0,t)});X.restore()}
/* gland géant de la ramure : cupule écailleuse, liseré, fente de sève */
function acornQ(c,x,y,s,rot,sap){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);c.fillStyle='#3a2a16';c.beginPath();c.ellipse(0,8,15,19,0,0,TAU);c.fill();c.fillStyle='#5a4126';c.beginPath();c.ellipse(-4,6,9,14,0,0,TAU);c.fill();
  c.fillStyle='#1f160d';c.beginPath();c.ellipse(0,-6,18,10,0,0,TAU);c.fill();c.strokeStyle='rgba(214,214,160,.45)';c.lineWidth=1.4;c.beginPath();c.arc(0,-6,17,Math.PI*1.1,Math.PI*1.9);c.stroke();
  for(let i=-2;i<=2;i++){c.fillStyle='#2b2014';c.beginPath();c.moveTo(i*6-3,-6);c.lineTo(i*6,-11);c.lineTo(i*6+3,-6);c.fill()}
  if(sap>0){c.strokeStyle='rgba(185,207,90,'+sap+')';c.lineWidth=2;c.beginPath();c.moveTo(-2,2);c.lineTo(3,12);c.lineTo(-1,20);c.stroke()}c.fillStyle='#1f160d';c.fillRect(-1.5,-19,3,6);c.restore()}
/* Double Ramure : la ronce-fouet part de la masse et claque sur le bouclier, tour à tour haut et bas (planche c3-rages, whipQ) */
function whipU(th,t){const U=P2.ultWhip,ti=th.ti,q=RGp(t,ti-U.win[0],ti)*(1-RGp(t,ti+U.win[1],ti+U.win[2]));if(q<=0)return;const i=th.ser.th.filter(x=>x.k==='fouet').indexOf(th),s=U.from,
  e=[lerp(s[0],SHQ[0]+18,RGe(q)),lerp(s[1],SHQ[1]+(i%2?-16:12),RGe(q))],Q=[];
  for(let j=0;j<=16;j++){const u=j/16;Q.push([lerp(s[0],e[0],u),lerp(s[1],e[1],u)-Math.sin(u*Math.PI)*(U.arc[0]*(1-q)+U.arc[1])])}whip2(X,Q,0)}
/* ---------- l'image ---------- */
function draw(t){
  const intro=S.mode==='intro',ko=S.mode==='ko'||(S.mode==='card'&&S.cleared),I=P2.intro,ci=intro?t-S.cineT0:0,arr=intro&&ci<I.arrive,fu=intro&&!arr?ci-I.arrive:-1,f=fu>=0,Bt=beat(t);
  const ku=ko?Math.min(t-S.koT,P2.ko.end):-1,H0=BIG.hit,SPL=P2.split;
  const TZ=.6,reach=arr?0:f?win(fu,1.2,2.4):1,gather=arr?0:f?EIO(win(fu,2.2+TZ*.5,5.0+TZ)):1,bind=arr?0:f?E3(win(fu,4.2+TZ,5.6+TZ)):1,eyes=arr?0:f?win(fu,4.6+TZ,5.4+TZ):1;   /* TZ : la fusion échelonnée dure 0,6 s de plus (TRZ.gq) */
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
    else{const sg=E3(win(uu,RI,RI+.3))*(1-win(uu,.9,1.3)),kn=EIO(win(uu,1.2,2.9));P=lp(lp(P,PO.stagger,sg),PO.kneel,kn);P.eyes=1-win(uu,1.8,3.6)*.85;P.rg=(1-win(uu,0,.6))*.5;P.brk=true;
      shake=bmp(ku-H0,.03,.9)*10+bmp(ku-H0-.85,.04,.4)*5}}
  else{const o=playPose(t);P=o.P;fx=o.fx;lash=o.lash;shake=o.shake;hurt=o.hurt;gr=o.g;P=DY3.chef(P,t);P.rg=Math.max(rgm,.25)}
  if(hurt>0){P=lp(P,PO.stagger,.35*hurt);P.eyes=Math.min(P.eyes==null?1:P.eyes,1-.6*hurt)}
  const play=!arr&&!f&&!ko;
  const lift=gather*(1-fall),feetY=lerp(GY,372,lift),sc=ko?lerp(.82,1,fall):arr?.88:lerp(.88,.82,lift),cxh=ko?lerp(CXc,700,fall):arr?CXc+480*(1-EIO(clp(ci/3.6*.9+.1,0,1))):CXc;
  const CN=ctrNow(t),Bs=CN&&CN.K.B?CN.K.B(CN.u):null,ms=CN&&CN.K.ms?CN.K.ms(CN.u,CN.cf):0;   /* contre d'un sort simple : ronces (liens), masse qui tressaille */
  if(CN)shake+=CN.K.hits().reduce((a,[h,,k])=>a+LB.impact.shake(CN.u-h,k),0);   /* coup porté (LB.impact) */
  const land=branchAt(t,ko);
  X.save();if(shake)X.translate(Math.sin(t*71)*shake,Math.cos(t*53)*shake*.6);
  decor(X,W,H,t,BRANCH.broken()?{branch:BRANCH.back}:{});   /* branche maîtresse cassée : le décor la peint en direct (12-da.js) */
  rageUnder(t);   /* rages : le voile, la ramure (au-dessus de la masse) */
  /* racines qui courent du bâton vers chaque égaré (fusion) */
  if(f&&fu>1.0&&fu<5+TZ){const a=1-win(fu,4.2+TZ,5+TZ);EG.forEach((E,i)=>{const q=E3(win(fu,1.0+i*.06,1.9+i*.06)),Q=[],s=[CXc-80,GY+2],e=[E.from[0],E.from[1]-4];for(let j=0;j<=12;j++){const v=j/12*q;Q.push([lerp(s[0],e[0],v),lerp(s[1],e[1],v)-Math.sin(v*Math.PI)*8])}if(Q.length>1){X.save();X.globalAlpha=a;rib(Q,7,3,'#1f160d',GREEN(.6));X.restore()}})}
  const drawEg=(E,i)=>{const q=f?TRZ.gq(fu,i,EG):gather,fr=E.from,to=E.to,x=lerp(fr[0],to[0],q),y=lerp(fr[1],to[1],q)-Math.sin(q*Math.PI)*40,r=lerp(fr[2],to[2],q),s=lerp(fr[3],to[3],q);
    const lie=1-q,B0=X.getTransform(),rz=raiseOf(i,t);X.save();X.translate(x,y);X.scale(1,lerp(1-LIE_SQ,1,q));X.rotate(r+Math.sin(t*1.2+i)*.02*(1+rgm*3)*(1-split));X.scale(s*(E.m===1?1:lerp(1,E.m,clp(q*6,0,1))),s);HZ=0;if(f){const z=1+.14*TRZ.hoist(q);X.scale(z,z)}TRZ.egShadow(X,q,split,E);HZ=TRZ.egHz(E,q);
    egareG({pc:play,t,k:E.k,beat:Bt,mouth:Bt*(1-split),rage:rgm,raise:Math.max(rz,f?TRZ.hoist(q)*.85:0),reach:((E.reach||0)*Math.max(reach*.35,q)*(.85+.15*Math.sin(t*2+i))+rgm*.3)*(1-split*.7),spk:lerp(.12,.35,q),lie,bow:f?-.32*TRZ.hoist(q):0,nod:lie*.5,eyes:Math.max(.15,eyes*(1-split*.8))});if(rz>.05){const pt=B0.inverse().multiply(X.getTransform()).transformPoint({x:lerp(-56,-40,rz),y:lerp(-64,-176,rz)});HANDPOS[i]=[pt.x,pt.y]}X.restore()};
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
    const sc2=p=>[cxh+p[0]*sc,feetY+p[1]*sc],cc=sc2(CH.toG(o,[-14,-90]));CR={ch:cc,top:sc2(R.top||[-120,-300]),hand:sc2(CH.toG(o,o.hN)),head:sc2(CH.toG(o,[-40,-170]))};return cc};
  /* la collerette de racines sous le chef, quand il est hissé */
  const collar=()=>{if(lift<=.2)return;const a=clp((lift-.2)/.6,0,1),y=feetY-96;X.save();X.globalAlpha=a;
    X.beginPath();X.moveTo(CXc-120,y+70);X.quadraticCurveTo(CXc-100,y-4,CXc-40,y-10);X.lineTo(CXc+50,y-12);X.quadraticCurveTo(CXc+110,y-2,CXc+130,y+70);X.closePath();X.fillStyle='#120c07';X.fill();
    for(let i=0;i<7;i++){const w=70+i*9,yy=y-8+i*9,Q=[];for(let j=0;j<=12;j++){const u2=j/12;Q.push([CXc+5-w+2*w*u2,yy-Math.sin(u2*Math.PI)*(12-i)+Math.sin(u2*8+i)*2])}brin(Q,11-i*.6,7,{back:i%2,sap:.5*rgm})}
    X.restore()};
  let ch;
  if(split<=0){X.save();if(ms)X.translate(Math.sin(t*63)*ms,Math.cos(t*47)*ms*.5);
    TRZ.volIn(X);mound(gather,t,rgm);EG.forEach((E,i)=>{if(!E.top)drawEg(E,i)});TRZ.volOut(X,GY,TRZ.volK(gather));ch=drawChef(true);TRZ.volIn(X);collar();EG.forEach((E,i)=>{if(E.top)drawEg(E,i)});TRZ.bindSh(X,bindPts,bind,TRZ.volK(gather));binds(bind,t,rgm,Bs);TRZ.volOut(X,GY,TRZ.volK(gather));X.restore()}
  else{/* la masse se déchire en deux : chaque moitié bascule vers l'extérieur et reste au sol */
    TRZ.volIn(X);[-1,1].forEach(sd=>{X.save();X.beginPath();const tear=y=>CXc+Math.sin(y*.09)*10;X.moveTo(sd<0?-50:1010,-50);for(let y=-50;y<=600;y+=12)X.lineTo(tear(y),y);X.lineTo(sd<0?-50:1010,600);X.closePath();X.clip();
      X.translate(CXc+sd*(150+40*(sd>0?1:0))*split,GY+6*split);X.rotate(sd*.42*split);X.scale(1,1-.2*split);X.translate(-CXc,-GY);
      mound(gather,t,rgm*(1-split));EG.forEach((E,i)=>drawEg(E,i));TRZ.bindSh(X,bindPts,bind,1-.45*split);binds(bind,t,rgm*(1-split));collar();TRZ.volShade(X,GY,1-.45*split);
      if(split<1){X.save();X.globalAlpha=1-split;const Q=[];for(let y=GY-200;y<=GY+10;y+=10)Q.push([tear(y),y]);strk(X,Q,[[14,'rgba(255,190,80,.35)'],[6,'#ffe08a'],[2,'#fffbea']]);X.restore()}
      X.restore()});TRZ.volEnd(X);
    if(split<.6)eclats(X,CXc,GY-120,split,26,['#2a1f13','#3a2c1a',AMB[2],'#120c07'],300,91,GY+4,700);
    ch=drawChef(false)}
  /* poussière pendant la fusion */
  if(f&&fu>2.2&&fu<5)for(let i=0;i<3;i++)eclats(X,560+i*150,GY,((fu*1.3+i*.27)%.8),8,['#2a1f13','#3a2c1a','#46513c'],150,(fu*1.3|0)+i*5,GY+4,600);
  /* la branche tombée : devant la masse ; à l'atterrissage, éclats d'écorce et de terre */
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
        if(t>=ti-G.up[0]&&t<ti){const p=dn>0?[lerp(top[0],SHQ[0]+16,dn),lerp(top[1],SHQ[1],dn*dn)]:[lerp(p0[0],top[0],E3(up)),lerp(p0[1],top[1],E3(up))];acornQ(X,p[0],p[1],1.6,t*5+i,dn>0?.5+.5*dn:.3)}   /* un gland se détache de la ramure, monte, retombe sur le bouclier */
        if(d>=0&&d<.6&&th.res==='miss'){if(d<HITG){const p=hitGlide([SHQ[0]+16,SHQ[1]],d);acornQ(X,p[0],p[1],1.6,t*5+i,1)}missFx(X,[SHQ[0]+16,SHQ[1]],d,cols,70+i)}
        else if(d>=0&&d<.6){shieldHit(X,d);impactV(X,[SHQ[0]+16,SHQ[1]],d,cols,70+i);eclats(X,SHQ[0]+16,SHQ[1],d,18,['#3a2a16','#5a4126','#1f160d',VE[2]],260,80+i,VY+2)}}}
    if(gr&&gr.sp==='boule'&&!(S.cfx&&S.cfx.kind==='boule'&&t>=S.cfx.t0&&t<S.cfx.t0+S.cfx.len&&S.cfx.ser.th.some(x=>x.k==='ball'&&S.th.includes(x)))){const u=gr.u,bt=S.th.find(x=>x.k==='ball');let B=ballAt(u,CR.top,bt&&bt.res==='ok');
      /* garde lâchée pendant le passage : la boule ne contourne plus le dôme, elle l'écrase sur le Veilleur */
      const ms=S.th.find(x=>(x.k==='pass'||x.k==='ball')&&x.res==='miss'&&x.mT!=null&&t>=x.mT),Cb=P2.boule.contact[0];
      if(ms&&(ms.k==='pass'?B.pass:u>=Cb-.1&&u<Cb+P2.boule.back+.9)){const um=u-(t-ms.mT),B0=ballAt(um,CR.top),q=E3(clp((t-ms.mT)/.14,0,1)),tg=[VX+8,VY-30];B={p:[lerp(B0.p[0],tg[0],q),lerp(B0.p[1],tg[1],q)],r:BR*(1+.25*q),tether:1};if(t-ms.mT>.05)impactV(X,[VX+8,VY-70],t-ms.mT-.05,[VE[3],'#c33',BK[2]],85)}
      if(B.r>1&&!B.air){const sag=(1-B.tether)*90,m2=[(CR.top[0]+B.p[0])/2,Math.max(CR.top[1],B.p[1]-B.r)+sag-20],Q=[];for(let j=0;j<=16;j++)Q.push(bz2(CR.top,m2,[B.p[0],B.p[1]-B.r],j/16));rib(Q,6,4,'#1f160d',GREEN(.35+.4*B.tether))}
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
