/* ---------- les morceaux du harnois, mêmes tracés que le corps ---------- */
Object.assign(REC,{
  buste:()=>LB.cacheLayer(SB.w,SB.h,c=>{c.translate(SB.ox,SB.oy);const F={far:1},C=cristal;/*DOS*/ /*HAUT*/ /*GIVRE*/},{k:kB()}),
  gel:()=>LB.cacheLayer(SB.w,SB.h,c=>{c.translate(SB.ox,SB.oy);const C=cristal;/*GEL*/},{k:kB()}),
  jambes:()=>{const F={far:1},L=(w,h,ox,oy,f)=>{const im=LB.cacheLayer(w,h,c=>{c.translate(ox,oy);f(c);c.globalCompositeOperation='source-atop';c.fillStyle='rgba(134,207,224,.16)';c.fillRect(-ox,-oy,w,h)},{k:kB()});im.o=[ox,oy,w,h];return im};return{
    cn:L(80,100,40,14,c=>{c.translate(44,158);plaque(c,'M-68 -158L-22 -158Q-17 -122 -27 -94L-59 -94Q-70 -122 -68 -158Z',[-70,-158,53,64],.52);fente(c,[[-66,-130],[-44,-124],[-21,-130]],2);fente(c,[[-64,-112],[-44,-106],[-23,-112]],2)}),
    gn:L(90,110,55,14,c=>{c.translate(45,90);plaque(c,'M-60 -88Q-68 -48 -58 -12L-30 -12Q-19 -44 -20 -66Q-20 -82 -28 -90Z',[-68,-90,49,78],.54);poly(c,[[-50,-84],[-45,-84],[-47,-16],[-52,-16]],T('acier',.84,.75));galon(c,[[-59,-22],[-45,-19],[-28,-23]],2.4)}),
    kn:L(90,70,50,34,c=>{c.translate(45,90);plaque(c,'M-64 -98Q-90 -102 -88 -74Q-72 -72 -58 -82Z',[-90,-102,32,30],.56);plaque(c,'M-70 -94Q-46 -116 -19 -96Q-20 -72 -44 -64Q-68 -72 -70 -94Z',[-70,-116,51,52],.62);ligne(c,[[-46,-108],[-48,-88],[-44,-68]],T('acier',.95,.9),1.6);clous(c,[[-45,-89]])}),
    sn:L(100,40,66,14,c=>{c.translate(42,14);plaque(c,'M-60 -18L-28 -18L-20 1L-98 1Q-94 -12 -60 -18Z',[-98,-18,78,19],.54);for(const x of [-66,-52,-39])fente(c,[[x,-15],[x-5,-1]],1.5)}),
    cl:L(80,100,40,14,c=>{c.translate(-22,158);plaque(c,'M2 -158L42 -158Q44 -122 37 -94L9 -94Q2 -122 2 -158Z',[2,-158,42,64],.36,F)}),
    gl:L(80,110,40,14,c=>{c.translate(-24,90);plaque(c,'M9 -86Q3 -50 13 -12L36 -12Q46 -50 38 -86Z',[3,-86,43,74],.36,F);fente(c,[[24,-80],[25,-46],[24,-16]],1.6)}),
    kl:L(80,70,40,34,c=>{c.translate(-24,90);plaque(c,'M30 -98Q52 -100 50 -80Q38 -78 30 -84Z',[30,-100,22,22],.42,F);plaque(c,'M4 -90Q22 -110 43 -91Q41 -72 23 -66Q6 -72 4 -90Z',[4,-110,39,44],.42,F)}),
    sl:L(80,40,40,14,c=>{c.translate(-25,14);plaque(c,'M10 -16L38 -16L50 1L4 1Z',[4,-16,46,17],.34,F)})}}});
/*=====*/
/* ================= La fin de la Sentinelle ================= */
/* La foudre rompt la glace : elle fait son premier pas depuis des siècles, plante l'épée, met un genou à terre, salue, puis se vide pièce par pièce, de la tête aux pieds. */
const FIN2=(()=>{const TF2={glace:1.0,pas:[1.12,1.62],plante:2.08,genou:2.86,salut:[2.86,3.35],heaume:3.62,ep:4.02,epl:4.12,bras:4.22,brasl:4.32,buste:4.42,cuisse:4.62,cape:[4.46,5.5],carte:6.4};
const pis=L=>t=>{if(t<=L[0][0])return L[0][1];const n=L.length;if(t>=L[n-1][0])return L[n-1][1];let i=1;while(L[i][0]<t)i++;const a=L[i-1],b=L[i],m=b[2];let u=(t-a[0])/(b[0]-a[0]);u=m==='a'?u*u:m==='d'?1-(1-u)*(1-u):m==='l'?u:u*u*(3-2*u);return lp(a[1],b[1],u)};
const am=(t,t0,A,w,k)=>t<t0?0:A*Math.sin((t-t0)*w)*Math.exp(-(t-t0)*k),S1=(t,a,d)=>cl((t-a)/d);
const HA=[-44,-158],HB=[22,-158],PEL=[-10,-160],CU=68,GR=76;
const P={tx:pis([[0,0],[.08,15,'d'],[.5,9],[1.05,8],[1.22,16],[1.62,-34,'a'],[1.72,-30],[2.0,-34],[2.3,-38],[2.86,-66,'a'],[3.3,-66]]),
 ty:pis([[0,0],[.1,9,'d'],[.55,3],[1.1,5],[1.4,1],[1.62,9,'a'],[1.8,5],[2.3,8],[2.86,74,'a'],[2.96,71,'d'],[3.08,74]]),
 r:pis([[0,0],[.08,.15,'d'],[.55,.05],[1.05,.06],[1.3,.1],[1.62,-.09,'a'],[1.85,-.03],[2.08,-.1],[2.3,-.07],[2.86,-.11,'a'],[3.35,-.15]]),
 c:pis([[0,0],[.1,.24,'d'],[.6,-.04],[1.2,.05],[1.66,-.2,'a'],[1.9,-.08],[2.86,-.1],[2.96,-.22,'d'],[3.1,-.14],[3.4,-.4],[3.62,-.46]]),
 nx:pis([[1.12,-42],[1.62,-122],[2.36,-122],[2.7,-150]]),ny:pis([[1.12,-14],[1.36,-44],[1.62,-14,'a'],[2.36,-14],[2.52,-19],[2.7,-14,'a']]),na:pis([[1.1,0],[1.25,-.3],[1.5,.22],[1.62,0,'a']]),
 fa:pis([[1.3,0],[1.62,.12],[2.3,.14],[2.8,.95]]),fy:pis([[2.4,-14],[2.86,-21]]),
 hx:pis([[0,-20],[.08,-6,'d'],[.55,-14],[1.1,-12],[1.5,-60],[1.86,-150],[2.08,-198,'a'],[2.86,-205],[3.35,-206]]),
 hy:pis([[0,-190],[.08,-196,'d'],[.55,-190],[1.1,-191],[1.42,-240],[1.86,-252],[2.08,-206,'a'],[2.16,-208],[2.36,-204],[2.86,-172,'a'],[3.35,-170]]),
 A:pis([[0,1.57],[1.2,1.57],[1.6,1.36],[1.9,1.74],[2.08,1.6,'a'],[2.86,1.53]]),
 /* main du fond : elle quitte l'épée et vient se poser sur la cuirasse */
 m:pis([[1.5,0],[2.0,.55],[2.7,.72],[3.16,1]])};
function etat(e){const f=Math.min(e,4.6),j=e<1?1.6*Math.sin(e*64)*(1-S1(e,.35,.6)):0,X=P.tx(f)+j,Y=P.ty(f)+Math.max(0,am(f,2.86,2,20,6)),r=P.r(f),ca=Math.cos(r),sa=Math.sin(r),R=p=>{const x=p[0]-PEL[0],y=p[1]-PEL[1];return[PEL[0]+X+x*ca-y*sa,PEL[1]+Y+x*sa+y*ca]};
  const H=[P.hx(f),P.hy(f)],A=P.A(f),Hl=[H[0]-Math.cos(A)*PRISE,H[1]-Math.sin(A)*PRISE],co=R([-22,-236]),m=P.m(f),hl=[lp(Hl[0],co[0],m)+Math.sin(m*Math.PI)*-14,lp(Hl[1],co[1],m)+Math.sin(m*Math.PI)*26];
  return{X,Y,r,R,H,A,hl,la:lerpA(A,-2.75,m),c:P.c(f)+r,nA:[P.nx(f),P.ny(f)],na:P.na(f),lA:[25,P.fy(f)],fa:P.fa(f)}}
/* bras de l'épée : la main passe devant l'épaule ; le coude descend sous elle au lieu de faire le tour, le bras se raccourcit vers nous */
const COU_T=[1.24,1.98];
function brasPres(c,e,S){const v=COU_T.map(t=>{const Z=etat(t),s=Z.R(SHN),E=plie(s,Z.H,UA,FA).E;return[E[0]-s[0],E[1]-s[1]]}),s=S.R(SHN),H=S.H,w=S1(e,COU_T[0],COU_T[1]),E=[s[0]+lp(v[0][0],v[1][0],w),s[1]+lp(v[0][1],v[1][1],w)+Math.sin(w*Math.PI)*10],tient=(p,l)=>{const x=E[0]-p[0],y=E[1]-p[1],d=Math.hypot(x,y);if(d>l){E[0]=p[0]+x/d*l;E[1]=p[1]+y/d*l}};
  for(let i=0;i<8;i++){tient(H,FA);tient(s,UA)}
  const os=(i,l,L,a,b)=>{const an=Math.atan2(b[1]-a[1],b[0]-a[0]);c.save();c.translate(a[0],a[1]);c.rotate(an);c.scale(Math.max(.35,Math.hypot(b[0]-a[0],b[1]-a[1])/l),1);membre(c,i,L,[0,0],0);c.restore()};
  os(Q.pres.upper,UA,UA+28,s,E);os(Q.pres.fore,FA,FA+30,E,H);
  const a1=Math.atan2(s[1]-E[1],s[0]-E[0]),a2=Math.atan2(H[1]-E[1],H[0]-E[0]);let b=(a1+a2)/2;if(Math.abs(a1-a2)>Math.PI)b+=Math.PI;c.save();c.translate(E[0],E[1]);c.rotate(b+Math.PI);c.drawImage(Q.pres.cou,-30,-30,60,60);c.restore();return E}
/* genou : toujours vers l'avant (la gauche), longueurs constantes */
function genou(h,a){const dx=a[0]-h[0],dy=a[1]-h[1],d0=Math.hypot(dx,dy),d=Math.min(CU+GR-.5,d0),an=Math.atan2(dy,dx),q=Math.acos(cl((CU*CU+d*d-GR*GR)/(2*CU*d)*.5+.5)*2-1);return[h[0]+Math.cos(an+q)*CU,h[1]+Math.sin(an+q)*CU]}
const im=(c,i,x,y,a)=>{c.save();c.translate(x,y);c.rotate(a);c.drawImage(i,-i.o[0],-i.o[1],i.o[2],i.o[3]);c.restore()};
const dir=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])-Math.PI/2;
function jambe(c,h,a,fa,p,cuisse){const J=Q.jambes,k=genou(h,a);im(c,J['s'+p],a[0],a[1],fa);if(cuisse)im(c,J['c'+p],h[0],h[1],dir(h,k));im(c,J['g'+p],k[0],k[1],dir(k,a));if(!cuisse&&p==='n'){c.save();c.translate(k[0],k[1]);c.rotate(dir(k,a));vide(c,0,-4,19,Math.PI,TAU);c.restore()}else im(c,J['k'+p],k[0],k[1],dir(h,k)*.45+dir(k,a)*.55);return k}
/* pièce qui se détache : elle part de sa place exacte, tombe, rebondit une fois, reste */
function lache(c,e,t0,de,vx,vy,sol,a1,f){const G=1500,d=e-t0,tl=(-vy+Math.sqrt(vy*vy+2*G*Math.max(1,sol-de[1])))/G,v=Math.min(d,tl),q=v/tl,r=d-tl,bo=r>0?-12*Math.abs(Math.sin(r*12))*Math.exp(-r*7):0,x=de[0]+vx*v+(r>0?vx*.14*(1-Math.exp(-r*5)):0);
  c.save();c.translate(x,de[1]+vy*v+.5*G*v*v+bo);c.rotate(lp(de[2],a1,q*q*(3-2*q))+(r>0?.09*Math.sin(r*16)*Math.exp(-r*6):0));f(c);c.restore();return tl+t0}
const BAR=[-14,-196];   /* milieu du buste */
/* le heaume : il glisse du gorgerin, touche, rebondit, roule jusqu'aux pieds du Veilleur et s'arrête sur la joue ; dedans, rien */
const HR=37,FINX=-322,FINA=-TAU-.42;
function heaumeA(e){const S=etat(TF2.heaume),n=S.R(COU),a0=S.c,cx=n[0]+Math.sin(a0)*34,cy=n[1]-Math.cos(a0)*34,G=1500,d=e-TF2.heaume,vx=-105,vy=-30,sol=-HR+3,tl=(-vy+Math.sqrt(vy*vy+2*G*(sol-cy)))/G;let x,y;
  if(d<tl){x=cx+vx*d;y=cy+vy*d+.5*G*d*d}else{const r=d-tl,x1=cx+vx*tl,k=1-Math.pow(1-cl(r/1.15),2.2);x=lp(x1,FINX,k);y=sol-(r<.26?26*Math.sin(r/.26*Math.PI):r<.4?7*Math.sin((r-.26)/.14*Math.PI):0)}
  const x1=cx+vx*tl,k=cl((x-cx)/(FINX-cx));let a=lp(a0,FINA,Math.pow(k,1.05));a+=am(d,tl+1.0,.16,9,3.4);return{x,y,a}}
function heaumeSeul(c,e){const h=heaumeA(e);c.fillStyle='rgba(3,10,28,.42)';c.beginPath();c.ellipse(h.x+4,1,34*(1-.4*cl(-(h.y+HR)/140)),5,0,0,TAU);c.fill();c.save();c.translate(h.x,h.y);c.rotate(h.a);c.scale(.95,.95);c.translate(2,34);c.drawImage(BL?Q.fendu:Q.entier,-HM.ox,-HM.oy,HM.w,HM.h);c.restore()}
let BL=1;
/* la cape : onze lés ; arrachée quand le buste bascule, elle retombe et reste accrochée à la garde de l'épée plantée, comme une bannière */
function toile(c,e,T,S){const n=11,t0=TF2.cape[0],D=TF2.cape[1]-t0,k=S1(e,t0,D),L=[-150,-176,-158,-122,-108,-128,-98,-118,-94,-126,-142,-186],F=[62,96,84,112,90,104,78,98,70,58,34,20],gy=S.H[1]+15,gx=S.H[0]-1;
  /* chaque lé a son retard : le bord droit part le premier, le bas traîne derrière le haut */
  const kh=u=>{const q=cl(k*1.45-.45*(1-u)*.6-.02);return q},kb=u=>cl(k*1.5-.5+.1*Math.sin(u*7)),s=q=>Math.sin(T*.8+q)*3;
  const haut=u=>{const a=S.R([lp(-64,50,u),-268]),q=kh(u),x=es(q),y=q*q*(3-2*q);return[lp(a[0],gx+lp(-35,35,u),x),lp(a[1],gy+4*Math.sin(u*Math.PI)+(u<.1?5:0),y)-26*Math.sin(q*Math.PI)*(1-u)]};
  const bas=(u,i)=>{const a=S.R([lp(-92,88,u)+s(i*.5),L[i]]),q=kb(u),w=k>.7?am(e,t0+D*.7,9,5.2,1.5):0,b=[gx+lp(-44,40,u)+w+1.6*s(i*.6)*k,gy+F[i]+Math.abs(w)*-.2];return[lp(a[0],b[0],es(q))+Math.sin(k*Math.PI)*lp(26,60,u)*(1-q),lp(a[1],b[1],es(cl(k*1.15)))-Math.sin(k*Math.PI)*18]};
  for(let i=0;i<n;i++){const u=i/n,v=(i+1)/n,a=haut(u),b=haut(v),A=bas(u,i),Z=bas(v,i+1),lum=[.62,.34,.5,.2,.32,.14,.26,.4,.2,.5,.3][i],m=(p,q,j)=>[lp(p[0],q[0],lp(.85,.3+.3*((j*5)%3),k)),lp(p[1],q[1],lp(.36,.5,k))],mb=m(b,Z,i+1),ma=m(a,A,i);
    c.fillStyle=T_('cape',lum);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.quadraticCurveTo(mb[0]+.6,mb[1],Z[0]+.6,Z[1]);c.lineTo((A[0]+Z[0])/2,Math.max(A[1],Z[1])+9);c.lineTo(A[0],A[1]);c.quadraticCurveTo(ma[0],ma[1],a[0],a[1]);c.fill();c.strokeStyle=T_('cape',lum+.3,.8);c.lineWidth=1.3;c.beginPath();c.moveTo(lp(a[0],ma[0],.5),lp(a[1],ma[1],.5));c.quadraticCurveTo(ma[0],ma[1],A[0],A[1]);c.stroke();
    poly(c,[[A[0]-2.4,A[1]-2],[A[0]+2.6,A[1]-1],[A[0]+.4,A[1]+8+(i%3)*4]],T_('glace',.8))}}
const T_=T;
/* les chaînes : tendues, puis rompues ; un bout pend au harnois, l'autre retombe au sol */
function chaines(c,e,S,av){const rupt=av?1.34:1.52,an=av?[-150,2]:[160,2],co=S.R(av?[-62,-170]:[42,-156]),d=e-rupt;if(d<0){P1D.chaine(c,an,co,av?14:10,1);return}
  const mi=[lp(an[0],co[0],.5),lp(an[1],co[1],.5)],q=cl(d/.34),bx=lp(mi[0],an[0]+(av?46:-40),q),by=Math.min(4,mi[1]+30*d+.5*1500*d*d);P1D.chaine(c,an,[bx,by],lp(8,1,q),1);
  if(e<TF2.buste+.1){const w=am(d,0,.9,9,2.2)*(av?-1:1);P1D.chaine(c,co,[co[0]+Math.sin(w)*66,Math.min(2,co[1]+Math.cos(w)*66*cl(d*5+.6))],2,1)}}
function dessine(c,e,T,bl){BL=bl;const S=etat(e),J=Q.jambes;c.save();c.translate(SX,GY);const gl=e>TF2.glace;
  const hn=S.R(HA),hl=S.R(HB),B0=e<TF2.buste,dans=f=>{c.save();c.translate(PEL[0]+S.X,PEL[1]+S.Y);c.rotate(S.r);c.translate(-PEL[0],-PEL[1]);f();c.restore()};
  /* ombre au sol */
  c.fillStyle='rgba(3,10,28,.36)';c.beginPath();c.ellipse(lp(0,-60,cl((e-1.2)/1.5)),3,128,8,0,0,TAU);c.fill();
  chaines(c,e,S,0);const der=e<TF2.cape[0]+.3;if(der)toile(c,e,T,S);
  jambe(c,hl,S.lA,S.fa,'l',e<TF2.cuisse-.06);if(e>=TF2.cuisse-.06){const Z=etat(TF2.cuisse-.06),h=Z.R(HB),k=genou(h,Z.lA);lache(c,e,TF2.cuisse-.06,[(h[0]+k[0])/2,(h[1]+k[1])/2,dir(h,k)],46,-30,-13,1.62,x=>im(x,J.cl,0,-32,0))}
  jambe(c,hn,S.nA,S.na,'n',e<TF2.cuisse);
  if(gl){/* la glace rompue : il n'en reste que le pied */c.save();c.beginPath();c.rect(-170,-13,350,40);c.clip();c.drawImage(Q.gel,-SB.ox,-SB.oy,SB.w,SB.h);c.restore()}
  const corpsB=x=>{vide(x,-8,-280,33,Math.PI,TAU);x.drawImage(Q.buste,-SB.ox,-SB.oy,SB.w,SB.h);if(bl>1)for(const P of FENTES){LB.fx.brisure(x,P,1,4,'#020817',.4);LB.fx.brisure(x,P,1,1.4,'#e8fbf6',.4)}};
  if(B0){dans(()=>{corpsB(c);/* la foudre court encore dans les fentes de l'acier */const q=1-S1(e,.7,1.2);if(q>0){for(const P of FENTES){LB.fx.brisure(c,P,1,4.4*q,'#d9702c',.4);LB.fx.brisure(c,P,1,2.4*q,'#ffe2a0',.4)}}
      if(e>=TF2.bras){c.fillStyle='#020817';c.beginPath();c.ellipse(SHN[0]+4,SHN[1]+4,13,16,.2,0,TAU);c.fill();c.strokeStyle=T_('acier',.8,.8);c.lineWidth=1.4;c.stroke()}})}
  else{const Z=etat(TF2.buste),m=Z.R(BAR);c.save();c.beginPath();c.rect(-400,-600,900,609);c.clip();lache(c,e,TF2.buste,[m[0],m[1],Z.r],118,-60,-58,1.5,x=>{x.translate(-BAR[0],-BAR[1]);corpsB(x);x.fillStyle='#020817';x.beginPath();x.ellipse(-11,-116,56,13,0,0,TAU);x.fill();x.strokeStyle=T_('acier',.85,.8);x.lineWidth=1.5;x.beginPath();x.ellipse(-11,-116,56,13,0,0,Math.PI);x.stroke()});c.restore()}
  if(e>=TF2.cuisse){const Z=etat(TF2.cuisse),h=Z.R(HA),k=genou(h,Z.nA);lache(c,e,TF2.cuisse,[(h[0]+k[0])/2,(h[1]+k[1])/2,dir(h,k)],30,-20,-14,1.45,x=>im(x,J.cn,0,-32,0))}
  /* bras du fond, épaulière du fond */
  const coude=(sh,H)=>plie(sh,H,UA,FA),membres=(L,t0,sh,H,la,vs)=>{if(e<t0)return;const Z=etat(t0),s=Z.R(sh),h=H(Z),{E}=coude(s,h);lache(c,e,t0+.05,[(s[0]+E[0])/2,(s[1]+E[1])/2,Math.atan2(E[1]-s[1],E[0]-s[0])],vs[0],-20,-11,vs[1],x=>haut(L)(x));lache(c,e,t0,[(h[0]+E[0])/2,(h[1]+E[1])/2,Math.atan2(h[1]-E[1],h[0]-E[0])],vs[2],-10,-9,vs[3],x=>bas(L)(x))};
  const epau=(k,sh,x0,t0,el,vx,a1)=>{if(e<t0){const lim=k==='ep'?[1.75,-.15,.45,.35]:[1.57,-.35,.2,.3];let ua=Math.atan2(el[1]-S.R(sh)[1],el[0]-S.R(sh)[0]);if(ua<0)ua+=TAU;const gl2=e>t0-.28?(1-Math.cos(S1(e,t0-.28,.28)*Math.PI/2))*.5*(k==='ep'?-1:1):0;dans(()=>autour(c,sh,Math.max(lim[1],Math.min(lim[2],(ua-S.r-lim[0])*lim[3]))+gl2,()=>c.drawImage(Q[k],k==='ep'?PB.x:PB.xl,PB.y,PB.w,PB.h)))}else{const Z=etat(t0),s=Z.R(sh);lache(c,e,t0,[s[0],s[1],Z.r+(k==='ep'?-.5:.5)],vx,-70,-19,a1,x=>paul(x,k,x0))}};
  let el;if(e<TF2.brasl){const s=S.R(SHF);el=brasA(c,Q.loin,s,S.hl);if(e>1.5)poing(c,Q.loin,S.hl,S.la)}else membres('loin',TF2.brasl,SHF,Z=>Z.hl,0,[70,.2,120,2.9]);
  epau('epl',SHF,44,TF2.epl,el||[0,0],150,1.2);
  if(e<TF2.heaume){const n=S.R(COU);c.save();c.translate(n[0],n[1]);c.rotate(S.c);c.scale(.95,.95);c.drawImage(bl?Q.fendu:Q.entier,-HM.ox,-HM.oy,HM.w,HM.h);c.restore()}
  if(bl>1&&e<TF2.bras)dans(()=>{mailles(c,P2('M-90 -246Q-92 -268 -70 -272Q-48 -268 -50 -240Q-60 -226 -78 -230Z'),[-92,-274,46,50],.34)});
  /* bras de devant : l'épaulière glisse, le bras lâche la fusée */
  let ep;if(e<TF2.bras)ep=e>COU_T[0]&&e<COU_T[1]?brasPres(c,e,S):brasA(c,Q.pres,S.R(SHN),S.H);else membres('pres',TF2.bras,SHN,Z=>Z.H,0,[-24,.12,-66,2.95]);
  if(bl<2)epau('ep',SHN,-70,TF2.ep,ep||[0,0],-70,-1.05);
  const lg0=(-3-S.H[1])/Math.sin(S.A),px=S.H[0]+Math.cos(S.A)*lg0;
  /* l'épée, plantée dans la dalle : elle reste debout */
  const lame=haut=>{const vib=am(e,TF2.plante,.03,38,7)+am(e,TF2.bras,.025,26,4);c.save();c.beginPath();if(haut)c.rect(-600,-700,1200,700+S.H[1]+25);else c.rect(-600,-700,1200,699);c.clip();c.translate(px,-3);c.rotate(vib);c.translate(-px,3);c.translate(S.H[0],S.H[1]);c.rotate(S.A);c.drawImage(Q.epee,-SW.ox,-SW.oy,SW.w,SW.h);c.restore()};lame(0);
  if(e<1.62){c.save();c.globalAlpha*=1-cl((e-1.5)/.12);poing(c,Q.loin,S.hl,S.la);c.restore()}if(e<TF2.bras)poing(c,Q.pres,S.H,S.A);
  if(e>TF2.plante||e<1.1)neige(c,px-18,px+18,1,9,7,-1);
  chaines(c,e,S,1);if(!gl){c.drawImage(Q.gel,-SB.ox,-SB.oy,SB.w,SB.h)}
  if(!der){toile(c,e,T,S);if(e>TF2.cape[0]+.45)lame(1)}if(e>=TF2.heaume)heaumeSeul(c,e);
  c.restore();
  /* chocs : glace qui saute, poudre */const X=(x,d,n,v,sd,z)=>{if(d>=0&&d<1.2)SO4.eclats(c,SX+x,GY-8,d,{n,v,s:z||11,seed:sd,sol:VY+8,vie:1.2})},p=(x,d,w,sd)=>G4.poudre(c,SX+x,GY-6,d,w,16,sd,1);
  X(-70,e-TF2.glace,26,430,71,16);X(60,e-TF2.glace-.1,18,380,72,14);X(-122,e-1.62,12,240,73,9);X(-200,e-TF2.plante,16,300,74,10);X(-46,e-TF2.genou,16,260,75,10);p(-122,e-1.62,60,76);p(-46,e-TF2.genou,80,77);p(40,e-TF2.buste-.36,90,78)}
/* le Veilleur : il se garde du pas, puis comprend et baisse sa garde */
const HG=[[1.2,'idle'],[1.45,'block'],[2.95,'idle']];
function heros(e,v){if(!FIN2.on||!(e>1.2))return v;let i=0;while(i<HG.length-1&&e>=HG[i+1][0])i++;return{x:VX,pose:HG[i][1],k:1,bloc:-1,dome:0,o:{id:1,glow:HG[i][1]==='idle'?.6:1,lit:1,dx:-am(e,1.62,5,9,3)-am(e,TF2.genou,3,9,3)}}}
const FIN2={on:false,T:TF2,dessine,heros,etat,zoom:pis([[.9,0],[2.86,.07],[3.6,.1],[4.4,.06],[5.4,.03]]),sec:e=>{let s=0;for(const [t,a] of [[TF2.glace,5],[1.62,6],[TF2.plante,4],[TF2.genou,8],[4.0,3],[TF2.buste+.35,5]])if(e>t&&e<t+.35)s+=a*(1-(e-t)/.35);return s}};return FIN2})();
