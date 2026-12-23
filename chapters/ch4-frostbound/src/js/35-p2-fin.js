/* ---------- la fin de la Sentinelle (suite de SE4 ; planche docs/planches/c4-defaites.html, décision docs/decisions/2026-12-23-c4-defaites.md) ----------
   Tout est fonction de e, en secondes depuis G.tF ; instants dans P2T.fin. */
/* La foudre rompt la glace : elle fait son premier pas depuis des siècles, plante l'épée, met un genou à terre, salue, puis se vide pièce par pièce, de la tête aux pieds.
   Elle meurt toujours dans son dernier état (PL4, bl = 2) : la blessure de l'ultime est tombée juste avant. Le buste part de sa posture affaissée et se redresse en se dégageant (PLI). */
const FIN2=(()=>{const TF2=P2T.fin;
const pis=piste,am=secousse,S1=avancee,PLI=.7;
/* la foudre court encore dans la poitrine ouverte */
const FENTES=[[[-56,-262],[-44,-246],[-52,-232],[-34,-218],[-42,-200]],[[-44,-246],[-22,-240],[-12,-226]],[[-34,-218],[-14,-206],[-20,-190]]];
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
function etat(e){const f=Math.min(e,4.6),j=e<1?1.6*Math.sin(e*64)*(1-S1(e,.35,.6)):0,X=P.tx(f)+j,Y=P.ty(f)+Math.max(0,am(f,2.86,2,20,6)),r=P.r(f),V=PL4.R(),q=1-es(e/PLI),a=V[0]*q,D=[X-26*Math.sin(a),Y+26*(Math.cos(a)-1)+V[1]*q,r+a],place=(X,Y,r)=>{const ca=Math.cos(r),sa=Math.sin(r);return p=>{const x=p[0]-PEL[0],y=p[1]-PEL[1];return[PEL[0]+X+x*ca-y*sa,PEL[1]+Y+x*sa+y*ca]}},R=place(...D),B=place(X,Y,r);
  const H=[P.hx(f),P.hy(f)],A=P.A(f),Hl=[H[0]-Math.cos(A)*PRISE,H[1]-Math.sin(A)*PRISE],co=R([-22,-236]),m=P.m(f),hl=[lp(Hl[0],co[0],m)+Math.sin(m*Math.PI)*-14,lp(Hl[1],co[1],m)+Math.sin(m*Math.PI)*26];
  return{X:D[0],Y:D[1],r:D[2],R,B,b:[X,Y,r],pli:a,n:R([COU[0]+V[3],COU[1]+V[4]]),H,A,hl,la:lerpA(A,-2.75,m),c:P.c(f)+D[2]+V[2]*q,nA:[P.nx(f),P.ny(f)],na:P.na(f),lA:[25,P.fy(f)],fa:P.fa(f)}}
/* bras de l'épée : la main passe devant l'épaule ; le coude descend sous elle au lieu de faire le tour, le bras se raccourcit vers nous */
const COU_T=[1.24,1.98];
function brasPres(c,e,S){const v=COU_T.map(t=>{const Z=etat(t),s=Z.R(SHN),E=plie(s,Z.H,UA,FA).E;return[E[0]-s[0],E[1]-s[1]]}),s=S.R(SHN),H=S.H,w=S1(e,COU_T[0],COU_T[1]),E=[s[0]+lp(v[0][0],v[1][0],w),s[1]+lp(v[0][1],v[1][1],w)+Math.sin(w*Math.PI)*10],tient=(p,l)=>{const x=E[0]-p[0],y=E[1]-p[1],d=Math.hypot(x,y);if(d>l){E[0]=p[0]+x/d*l;E[1]=p[1]+y/d*l}};
  for(let i=0;i<8;i++){tient(H,FA);tient(s,UA)}
  const os=(i,l,L,a,b)=>{const an=Math.atan2(b[1]-a[1],b[0]-a[0]);c.save();c.translate(a[0],a[1]);c.rotate(an);c.scale(Math.max(.35,Math.hypot(b[0]-a[0],b[1]-a[1])/l),1);membre(c,i,L,[0,0],0);c.restore()};
  os(Q.u2,UA,UA+28,s,E);os(Q.pres.fore,FA,FA+30,E,H);
  const a1=Math.atan2(s[1]-E[1],s[0]-E[0]),a2=Math.atan2(H[1]-E[1],H[0]-E[0]);let b=(a1+a2)/2;if(Math.abs(a1-a2)>Math.PI)b+=Math.PI;c.save();c.translate(E[0],E[1]);c.rotate(b+Math.PI);c.drawImage(Q.pres.cou,-30,-30,60,60);c.restore();return E}
/* genou : toujours vers l'avant (la gauche), longueurs constantes */
function genou(h,a){const dx=a[0]-h[0],dy=a[1]-h[1],d0=Math.hypot(dx,dy),d=Math.min(CU+GR-.5,d0),an=Math.atan2(dy,dx),q=Math.acos(cl((CU*CU+d*d-GR*GR)/(2*CU*d)*.5+.5)*2-1);return[h[0]+Math.cos(an+q)*CU,h[1]+Math.sin(an+q)*CU]}
const im=(c,i,x,y,a)=>{c.save();c.translate(x,y);c.rotate(a);c.drawImage(i,-i.o[0],-i.o[1],i.o[2],i.o[3]);c.restore()};
const dir=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])-Math.PI/2;
function jambe(c,h,a,fa,p,cuisse,J){J=J||Q.jambes;const k=genou(h,a);im(c,J['s'+p],a[0],a[1],fa);if(cuisse)im(c,J['c'+p],h[0],h[1],dir(h,k));im(c,J['g'+p],k[0],k[1],dir(k,a));if(!cuisse&&p==='n'){c.save();c.translate(k[0],k[1]);c.rotate(dir(k,a));vide(c,0,-4,19,Math.PI,TAU);c.restore()}else im(c,J['k'+p],k[0],k[1],dir(h,k)*.45+dir(k,a)*.55);return k}
/* pièce qui se détache : elle part de sa place exacte, tombe, rebondit une fois, reste */
function lache(c,e,t0,de,vx,vy,sol,a1,f){const G=1500,d=e-t0,tl=(-vy+Math.sqrt(vy*vy+2*G*Math.max(1,sol-de[1])))/G,v=Math.min(d,tl),q=v/tl,r=d-tl,bo=r>0?-12*Math.abs(Math.sin(r*12))*Math.exp(-r*7):0,x=de[0]+vx*v+(r>0?vx*.14*(1-Math.exp(-r*5)):0);
  c.save();c.translate(x,de[1]+vy*v+.5*G*v*v+bo);c.rotate(lp(de[2],a1,q*q*(3-2*q))+(r>0?.09*Math.sin(r*16)*Math.exp(-r*6):0));f(c);c.restore();return tl+t0}
const BAR=[-14,-196];   /* milieu du buste */
/* le heaume : il glisse du gorgerin, touche, rebondit, roule jusqu'aux pieds du Veilleur et s'arrête sur la joue ; dedans, rien */
const HR=37,FINX=-322,FINA=-TAU-.42;
function heaumeA(e){const S=etat(TF2.heaume),n=S.n,a0=S.c,cx=n[0]+Math.sin(a0)*34,cy=n[1]-Math.cos(a0)*34,G=1500,d=e-TF2.heaume,vx=-105,vy=-30,sol=-HR+3,tl=(-vy+Math.sqrt(vy*vy+2*G*(sol-cy)))/G;let x,y;
  if(d<tl){x=cx+vx*d;y=cy+vy*d+.5*G*d*d}else{const r=d-tl,x1=cx+vx*tl,k=1-Math.pow(1-cl(r/1.15),2.2);x=lp(x1,FINX,k);y=sol-(r<.26?26*Math.sin(r/.26*Math.PI):r<.4?7*Math.sin((r-.26)/.14*Math.PI):0)}
  const x1=cx+vx*tl,k=cl((x-cx)/(FINX-cx));let a=lp(a0,FINA,Math.pow(k,1.05));a+=am(d,tl+1.0,.16,9,3.4);return{x,y,a}}
function heaumeSeul(c,e){const h=heaumeA(e);c.fillStyle='rgba(3,10,28,.42)';c.beginPath();c.ellipse(h.x+4,1,34*(1-.4*cl(-(h.y+HR)/140)),5,0,0,TAU);c.fill();c.save();c.translate(h.x,h.y);c.rotate(h.a);c.translate(1.9,32.3);PL4.tetiere(c,2);c.restore()}
/* la cape : onze lés, moins ceux de l'épaule arrachée ; arrachée quand le buste bascule, elle retombe et reste accrochée à la garde de l'épée plantée, comme une bannière */
function toile(c,e,T,S){const n=11,t0=TF2.cape[0],D=TF2.cape[1]-t0,k=S1(e,t0,D),L=[-150,-176,-158,-122,-108,-128,-98,-118,-94,-126,-142,-186],F=[62,96,84,112,90,104,78,98,70,58,34,20],gy=S.H[1]+15,gx=S.H[0]-1;
  /* chaque lé a son retard : le bord droit part le premier, le bas traîne derrière le haut */
  const w=u=>(u*n-LES)/(n-LES),kh=u=>{const q=cl(k*1.45-.45*(1-u)*.6-.02);return q},kb=u=>cl(k*1.5-.5+.1*Math.sin(u*7)),s=q=>Math.sin(T*.8+q)*3;
  const haut=u=>{const a=S.R([lp(-64,50,u),-268]),q=kh(u),x=es(q),y=q*q*(3-2*q);return[lp(a[0],gx+lp(-35,35,w(u)),x),lp(a[1],gy+4*Math.sin(u*Math.PI)+(w(u)<.1?5:0),y)-26*Math.sin(q*Math.PI)*(1-u)]};
  const bas=(u,i)=>{const a=S.R([lp(-92,88,u)+s(i*.5),L[i]]),q=kb(u),z=k>.7?am(e,t0+D*.7,9,5.2,1.5):0,b=[gx+lp(-44,40,w(u))+z+1.6*s(i*.6)*k,gy+F[Math.round(w(i/n)*11)]+Math.abs(z)*-.2];return[lp(a[0],b[0],es(q))+Math.sin(k*Math.PI)*lp(26,60,u)*(1-q),lp(a[1],b[1],es(cl(k*1.15)))-Math.sin(k*Math.PI)*18]};
  for(let i=LES;i<n;i++){const u=i/n,v=(i+1)/n,a=haut(u),b=haut(v),A=bas(u,i),Z=bas(v,i+1),lum=[.62,.34,.5,.2,.32,.14,.26,.4,.2,.5,.3][i],m=(p,q,j)=>[lp(p[0],q[0],lp(.85,.3+.3*((j*5)%3),k)),lp(p[1],q[1],lp(.36,.5,k))],mb=m(b,Z,i+1),ma=m(a,A,i);
    c.fillStyle=T_('cape',lum);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.quadraticCurveTo(mb[0]+.6,mb[1],Z[0]+.6,Z[1]);c.lineTo((A[0]+Z[0])/2,Math.max(A[1],Z[1])+9);c.lineTo(A[0],A[1]);c.quadraticCurveTo(ma[0],ma[1],a[0],a[1]);c.fill();c.strokeStyle=T_('cape',lum+.3,.8);c.lineWidth=1.3;c.beginPath();c.moveTo(lp(a[0],ma[0],.5),lp(a[1],ma[1],.5));c.quadraticCurveTo(ma[0],ma[1],A[0],A[1]);c.stroke();
    poly(c,[[A[0]-2.4,A[1]-2],[A[0]+2.6,A[1]-1],[A[0]+.4,A[1]+8+(i%3)*4]],T_('glace',.8))}}
const T_=T;
/* les chaînes : tendues, puis rompues ; un bout pend au harnois, l'autre retombe au sol */
function chaines(c,e,S,av){const rupt=av?1.34:1.52,an=av?[-150,2]:[160,2],co=S.B(av?[-62,-170]:[42,-156]),d=e-rupt;if(d<0){P1D.chaine(c,an,co,av?14:10,1);return}
  const mi=[lp(an[0],co[0],.5),lp(an[1],co[1],.5)],q=cl(d/.34),bx=lp(mi[0],an[0]+(av?46:-40),q),by=Math.min(4,mi[1]+30*d+.5*1500*d*d);P1D.chaine(c,an,[bx,by],lp(8,1,q),1);
  if(e<TF2.buste+.1){const w=am(d,0,.9,9,2.2)*(av?-1:1);P1D.chaine(c,co,[co[0]+Math.sin(w)*66,Math.min(2,co[1]+Math.cos(w)*66*cl(d*5+.6))],2,1)}}
function dessine(c,e,T){const S=etat(e),J={...Q.jambes,...Q.jambesF};c.save();c.translate(SX,GY);const gl=e>TF2.glace;
  const hn=S.B(HA),hl=S.B(HB),B0=e<TF2.buste,dans=(f,b)=>{const [X,Y,r]=b||[S.X,S.Y,S.r];c.save();c.translate(PEL[0]+X,PEL[1]+Y);c.rotate(r);c.translate(-PEL[0],-PEL[1]);f();c.restore()};
  /* ombre au sol */
  c.fillStyle='rgba(3,10,28,.36)';c.beginPath();c.ellipse(lp(0,-60,cl((e-1.2)/1.5)),3,128,8,0,0,TAU);c.fill();
  chaines(c,e,S,0);const der=e<TF2.cape[0]+.3;if(der)toile(c,e,T,S);
  jambe(c,hl,S.lA,S.fa,'l',e<TF2.cuisse-.06,J);if(e>=TF2.cuisse-.06){const Z=etat(TF2.cuisse-.06),h=Z.R(HB),k=genou(h,Z.lA);lache(c,e,TF2.cuisse-.06,[(h[0]+k[0])/2,(h[1]+k[1])/2,dir(h,k)],46,-30,-13,1.62,x=>im(x,J.cl,0,-32,0))}
  jambe(c,hn,S.nA,S.na,'n',e<TF2.cuisse,J);
  if(gl){/* la glace rompue : il n'en reste que le pied */c.save();c.beginPath();c.rect(-170,-13,350,40);c.clip();calque(c,'gelF');c.restore()}
  const corpsB=x=>{vide(x,-8,-280,33,Math.PI,TAU);calque(x,'busteF')};
  /* tant qu'elle est pliée, le haut du buste tourne seul à la ceinture */
  if(B0&&S.pli){dans(()=>{c.beginPath();c.rect(-SB.ox,PL4.COUPE,SB.w,300);c.clip();corpsB(c)},S.b);dans(()=>{c.beginPath();c.moveTo(-SB.ox,-SB.oy);PL4.BAS.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(260,-SB.oy);c.clip();corpsB(c)})}
  if(B0){dans(()=>{if(!S.pli)corpsB(c);const q=1-S1(e,.7,1.2);if(q>0){for(const P of FENTES){LB.fx.brisure(c,P,1,4.4*q,'#d9702c',.4);LB.fx.brisure(c,P,1,2.4*q,'#ffe2a0',.4)}}})}
  else{const Z=etat(TF2.buste),m=Z.R(BAR);c.save();c.beginPath();c.rect(-400,-600,900,609);c.clip();lache(c,e,TF2.buste,[m[0],m[1],Z.r],118,-60,-58,1.5,x=>{x.translate(-BAR[0],-BAR[1]);corpsB(x);x.fillStyle='#020817';x.beginPath();x.ellipse(-11,-116,56,13,0,0,TAU);x.fill();x.strokeStyle=T_('acier',.85,.8);x.lineWidth=1.5;x.beginPath();x.ellipse(-11,-116,56,13,0,0,Math.PI);x.stroke()});c.restore()}
  if(e>=TF2.cuisse){const Z=etat(TF2.cuisse),h=Z.R(HA),k=genou(h,Z.nA);lache(c,e,TF2.cuisse,[(h[0]+k[0])/2,(h[1]+k[1])/2,dir(h,k)],30,-20,-14,1.45,x=>im(x,J.cn,0,-32,0))}
  /* bras du fond, épaulière du fond */
  const coude=(sh,H)=>plie(sh,H,UA,FA),membres=(L,t0,sh,H,la,vs)=>{if(e<t0)return;const Z=etat(t0),s=Z.R(sh),h=H(Z),{E}=coude(s,h);lache(c,e,t0+.05,[(s[0]+E[0])/2,(s[1]+E[1])/2,Math.atan2(E[1]-s[1],E[0]-s[0])],vs[0],-20,-11,vs[1],x=>haut(L)(x));lache(c,e,t0,[(h[0]+E[0])/2,(h[1]+E[1])/2,Math.atan2(h[1]-E[1],h[0]-E[0])],vs[2],-10,-9,vs[3],x=>bas(L)(x))};
  const epau=el=>{const t0=TF2.epl;if(e<t0){const s=S.R(SHF),g=e>t0-.28?(1-Math.cos(S1(e,t0-.28,.28)*Math.PI/2))*.5:0;dans(()=>autour(c,SHF,Math.max(-.35,Math.min(.2,(Math.atan2(el[1]-s[1],el[0]-s[0])-S.r-1.57)*.3))+g,()=>c.drawImage(Q.epl,PB.xl,PB.y,PB.w,PB.h)))}else{const Z=etat(t0),s=Z.R(SHF);lache(c,e,t0,[s[0],s[1],Z.r+.5],150,-70,-19,1.2,x=>paul(x,'epl',44))}};
  let el;if(e<TF2.brasl){const s=S.R(SHF);el=brasA(c,Q.loin,s,S.hl);if(e>1.5)poing(c,Q.loin,S.hl,S.la)}else membres('loin',TF2.brasl,SHF,Z=>Z.hl,0,[70,.2,120,2.9]);
  epau(el);
  if(e<TF2.heaume){c.save();c.translate(S.n[0],S.n[1]);c.rotate(S.c);PL4.tetiere(c,2);c.restore()}
  if(e<TF2.bras)dans(()=>PL4.epaule(c));
  /* bras de devant : il lâche la fusée */
  if(e<TF2.bras)e>COU_T[0]&&e<COU_T[1]?brasPres(c,e,S):brasA(c,PL4.proche(2),S.R(SHN),S.H);else membres('pres',TF2.bras,SHN,Z=>Z.H,0,[-24,.12,-66,2.95]);
  const lg0=(-3-S.H[1])/Math.sin(S.A),px=S.H[0]+Math.cos(S.A)*lg0;
  /* l'épée, plantée dans la dalle : elle reste debout */
  const lame=haut=>{const vib=am(e,TF2.plante,.03,38,7)+am(e,TF2.bras,.025,26,4);c.save();c.beginPath();if(haut)c.rect(-600,-700,1200,700+S.H[1]+25);else c.rect(-600,-700,1200,699);c.clip();c.translate(px,-3);c.rotate(vib);c.translate(-px,3);c.translate(S.H[0],S.H[1]);c.rotate(S.A);c.drawImage(Q.epee,-SW.ox,-SW.oy,SW.w,SW.h);c.restore()};lame(0);
  if(e<1.62){c.save();c.globalAlpha*=1-cl((e-1.5)/.12);poing(c,Q.loin,S.hl,S.la);c.restore()}if(e<TF2.bras)poing(c,Q.pres,S.H,S.A);
  if(e>TF2.plante||e<1.1)neige(c,px-18,px+18,1,9,7,-1);
  chaines(c,e,S,1);if(!gl){calque(c,'gelF')}
  if(!der){toile(c,e,T,S);if(e>TF2.cape[0]+.45)lame(1)}if(e>=TF2.heaume)heaumeSeul(c,e);
  c.restore();
  /* chocs : glace qui saute, poudre */const X=(x,d,n,v,sd,z)=>{if(d>=0&&d<1.2)SO4.eclats(c,SX+x,GY-8,d,{n,v,s:z||11,seed:sd,sol:VY+8,vie:1.2})},p=(x,d,w,sd)=>G4.poudre(c,SX+x,GY-6,d,w,16,sd,1);
  X(-70,e-TF2.glace,26,430,71,16);X(60,e-TF2.glace-.1,18,380,72,14);X(-122,e-1.62,12,240,73,9);X(-200,e-TF2.plante,16,300,74,10);X(-46,e-TF2.genou,16,260,75,10);p(-122,e-1.62,60,76);p(-46,e-TF2.genou,80,77);p(40,e-TF2.buste-.36,90,78)}
/* le Veilleur : il se garde du pas, puis comprend et baisse sa garde */
const HG=[[1.2,'idle'],[1.45,'block'],[2.95,'idle']];
function heros(e,v){if(!(e>1.2))return v;let i=0;while(i<HG.length-1&&e>=HG[i+1][0])i++;return{x:VX,pose:HG[i][1],k:1,bloc:-1,dome:0,o:{id:1,glow:HG[i][1]==='idle'?.6:1,lit:1,dx:-am(e,1.62,5,9,3)-am(e,TF2.genou,3,9,3)}}}
const FIN2={cuisse:(c,h,a,p)=>jambe(c,h,a,0,p,true),dessine,heros,zoom:pis([[.9,0],[2.86,.07],[3.6,.1],[4.4,.06],[5.4,.03]]),sec:e=>{let s=0;for(const [t,a] of [[TF2.glace,5],[1.62,6],[TF2.plante,4],[TF2.genou,8],[4.0,3],[TF2.buste+.35,5]])if(e>t&&e<t+.35)s+=a*(1-(e-t)/.35);return s}};return FIN2})();
