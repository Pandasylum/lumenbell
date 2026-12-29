/* ---------- VTX4 : les trois vortex du chapitre (planche docs/planches/audit-c4-vortex.html ; docs/decisions/2026-12-23-c4-tenirs.md) ----------
   Même suite partout (Kevin, 23 déc. 2026, 21 h 53) : Le sort l'entoure, il tient sous son dôme, le sort coule dans la boule qui grossit avec ce qu'elle prend ; pleine, elle tremble ; il relâche, elle repart dans la tête du boss.
   L'étoile du Grand Blanc (phase III) et l'ombre de la Sentinelle (phase II) tournent autour de lui ; l'encre du requin passe par-dessus (voir encre).
   Temps en secondes avant le coup : le sort part (vole), touche le sol et jaillit (jaillit), l'anneau est fermé, on tient (ferme). */
const VTX4=(()=>{const TAU=Math.PI*2,PI=Math.PI,sin=Math.sin,cos=Math.cos,{w,sm,lp,HZ,pt,prof,ombre,vents}=ORB,VX4=G4.VX4,cl=ORB.cl;
const TV={encre:{vole:2.36,jaillit:1.9,ferme:1.1},etoile:{vole:2.3,jaillit:1.85,ferme:1.1},ombre:{vole:1.9,jaillit:1.5,ferme:.95,sens:-1,de:-.62,R:198},
  vol:.36,serre:.24,mini:.3};
const NP=40,NE=26,L=1.86,AS=.3,AB=.02,R0=154,V1=4.4,RB=30,CX=VX+4,SY=VY+2,AP=ORB.pt(0,0,PI/2,1,0)[1],C=[VX+LB.DOME_FX.r+16,VY-82],BR=[[0,16,1],[1,62,.94],[2,106,.86],[.5,38,.36],[1.5,86,.32],[1.95,128,.26]];   /* les brins : rang sur l'anneau (en tiers de tour), hauteur, épaisseur ; trois gros, trois filets */
/* av : devant lui ; ar : au fond de l'orbite, plus clair et plus froid, pris dans l'air ; e : demi-largeur ; ecl : gouttes du choc */
const MAT={encre:{av:['#1b4a80','#0b2148','#040c20'],ar:['#3f749c','#2a5a86','#1c4672'],fil:'#8fd0e2',e:12.5,ecl:['#0a1d42','#030a1a','#3f88b2'],vent:.5},
  etoile:{av:['#4fa6cc','#a4dfe9','#f6fdf6'],ar:['#3a7fae','#5f9fc4','#93c4d8'],fil:'#ffffff',e:7,ecl:['#5fb4d0','#c9f0f2','#ffffff'],vent:.6},
  ombre:{av:['#0c2850','#04102c','#020817'],e:13,ecl:['#01040e','#0c1f42','#1f4a78'],vent:.35}};
/* tour de l'anneau depuis le choc au sol : vif quand il jaillit, il freine quand il se ferme */
const tour=(u,Z)=>{const F=Z.jaillit-Z.ferme,A=2*TAU/3+L+.7,v0=2*A/F-V1;return u<=0?0:u<F?v0*u-(v0-V1)*u*u/(2*F):A+V1*(u-F)};
/* un point du sort : brin i, u de la queue (0) à la tête (1), dr et dh l'écart au brin. Rend x, y, z, part sortie du sol, part bue, angle, pointe là où le brin se coupe pour entrer dans la boule */
const point=(o,i,u,dr,dh)=>{const B=BR[i];return place(o,B[0]*TAU/3+L*(1-u),B[1],(u-.5)*24+4*sin(o.t*5+i*2+u*5)+(dh||0),dr)};
const place=(o,lag,hb,dh,dr)=>{const {t,T,Z,q,src}=o,t0=T-Z.jaillit,bu=q&&t>q.a;let A,k=0,ef=1;const th=tour((bu?q.a:t)-t0,Z),e=cl((th-lag)/.8);if(e<=0)return null;
  const D=Z.sens||1;A=(Z.de==null?AS:Z.de)+D*(th-lag);if(bu){const x=w(o.tb,q.a,q.f-.05),ph=(TAU+1.15)*(.42*x+.58*x*x),d=(((D*(AB-A))%TAU)+TAU)%TAU;ef=1-(1-w(Math.min(d,TAU-d),0,.5))*w(o.tb,q.a-.02,q.a+.1);if(ph>=d){k=cl((ph-d)/1.15);A=AB}else A+=D*ph}
  const s=sm(e),h=hb+dh,r=((Z.R||R0)-hb*hb*.0014+(dr||0))*(1-.035*w(t,T-Z.ferme,T-.2));let [x,y,z]=pt(CX,SY,A,r,h),a=Math.atan2(D*cos(A)*AP,-D*sin(A));
  if(s<1){x=lp(src[0],x,.25+.75*s);y=lp(src[1],y,s)}
  if(k>0){const dx=x-C[0],dy=y-C[1],D=Math.hypot(dx,dy),g=Math.pow(k,.75),R=lp(D,RB*.45,g),b=Math.atan2(dy,dx)+1.15*TAU*Math.pow(k,1.35);x=C[0]+cos(b)*R;y=C[1]+sin(b)*R*.92;a=b+PI/2;z=1}
  if(o.p>0){const m=o.p*o.p;x=lp(x,VX+8,.76*m);y=lp(y,VY-60,.62*m);z=lp(z,z<0?-.2:.2,m)}
  return[x,y,z,s,k,a,ef]};
/* une masse le long de points [x, y, demi-largeur] : bord vivant, sans contour */

const bande=(c,P,col,k,o,t)=>{const n=P.length;if(n<2)return;c.fillStyle=col;c.beginPath();for(const sd of [1,-1])for(let j=0;j<n;j++){const i=sd>0?j:n-1-j,p=P[i],a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,e=p[2]*k*(1+.15*sin(p[3]*13-t*11+sd*1.3)+.06*sin(p[3]*29+t*7)),X=p[0]-dy/l*(e*sd+p[2]*o),Y=p[1]+dx/l*(e*sd+p[2]*o);j||sd<0?c.lineTo(X,Y):c.moveTo(X,Y)}c.closePath();c.fill()};
/* l'ombre de la Sentinelle : sa silhouette, plate, sans reflet ni liseré. Elle est trois autour de lui ; on voit le décor au travers */
const FIG={w:360,h:340,ox:215,oy:326,k:1.1,s:.44,mur:.96,n:3},FC={},NOIR='#020a1c',BUEE=['#357aa8','#6fb1cd'];
const figure=()=>FC.f||(FC.f=LB.cacheLayer(FIG.w,FIG.h,x=>{x.translate(FIG.ox,FIG.oy);x.fillStyle=NOIR;const P=d=>x.fill(new Path2D(d));
  P('M58 -222Q104 -176 96 -120Q92 -70 122 -34L98 -44L92 -14L70 -46L52 -8L36 -60Z');                       /* cape */
  P('M-40 -232Q0 -250 42 -232Q52 -190 34 -138L50 -92L30 -98L18 -84L4 -98L-12 -84L-26 -98L-48 -90L-32 -138Q-52 -190 -40 -232Z');   /* buste, tassettes */
  P('M-36 -100L-8 -98L-12 -50L-18 0L-42 0L-34 -50Z');P('M8 -98L34 -100L36 -50L44 0L20 0L14 -50Z');        /* jambes */
  P('M-22 -246L-27 -268Q-26 -298 2 -300Q27 -298 25 -266L20 -242Q0 -230 -22 -246Z');P('M-4 -296Q6 -318 30 -312Q18 -304 16 -292Z');   /* heaume, cimier */
  P('M-34 -204Q-44 -246 -72 -240Q-96 -228 -86 -196Q-60 -184 -34 -204Z');P('M32 -206Q42 -248 72 -242Q98 -228 86 -196Q60 -184 32 -206Z');   /* épaulières */
  P('M-84 -226L-108 -274L-68 -240Z');P('M-66 -240L-64 -292L-46 -238Z');P('M50 -240L70 -300L70 -240Z');P('M72 -240L112 -276L88 -222Z');   /* sa glace */
  P('M-82 -204L-94 -164Q-84 -146 -66 -142L-58 -156Q-70 -166 -66 -200Z');                                   /* bras */
  P('M-50 -166L-60 -128L-68 -131L-60 -148L-204 -86L-214 -74L-198 -76L-54 -138L-66 -150Z');P('M-62 -146L-206 -84L-216 -72L-200 -75L-56 -134Z');P('M-46 -174L-52 -128L-62 -126L-58 -172Z');   /* épée */
  const g=x.createLinearGradient(0,-104,0,-4);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'#000');x.globalCompositeOperation='destination-out';x.fillStyle=g;x.fillRect(-FIG.ox,-104,FIG.w,130);
  x.fillStyle='#000';x.fill(new Path2D('M-25 -272L4 -270L4 -265L-24 -266Z'));x.globalCompositeOperation='source-over'},{k:FIG.k}));   /* la fente du heaume : le jour passe au travers */
/* debout : la tête en avant, les pieds qui traînent ; sx : de profil sur les côtés de l'orbite */
const debout=(c,x,y,s,sx,sy,al,t,rot)=>{if(al<=.01||s<=.01||sy<=.01)return;const g=c.globalAlpha;c.globalAlpha=g*al;c.save();c.translate(x,y);if(rot)c.rotate(rot);c.transform(s*sx,0,s*(.09+.05*sin(t*6))*Math.sign(sx),s*sy*(1+.025*sin(t*9)),0,0);c.drawImage(figure(),-FIG.ox,-FIG.oy,FIG.w,FIG.h);c.restore();c.globalAlpha=g};
/* la ronde (Z.R, plus large que le dôme) : elles le contournent, pieds devant son bord quand elles passent devant, jamais dedans */
/* la buée froide qu'elle traîne : c'est sur elle que l'ombre se détache */
const buee=(c,x,y,r,i,al)=>FEU4.volute(c,x,y,r,i,al,BUEE);
const ombres=(c,o,dos)=>{const al=o.al*(1-.5*(o.p||0));for(let i=0;i<30;i++){const h=HZ(i,31),p=place(o,.1+i*.2,8+86*h*h,0,(HZ(i,33)-.5)*20);if(!p||p[4]>.8||(p[2]<0&&p[4]<=0)!==dos)continue;const z=p[2];buee(c,p[0],z>0?lp(p[1],SY+z*R0*AP,.8*z):p[1],(20+16*HZ(i,35))*(1-.3*z)*(1-p[4]),i+o.t*.4,al*(dos?.62:.34)*p[3])}
  for(let i=FIG.n-1;i>=0;i--)for(let e=1;e>=0;e--){const p=place(o,i*TAU/3+e*.2,2,0,0);if(!p||p[4]>=.97)continue;const z=p[2],k=p[4];if((z<0&&k<=0)!==dos)continue;const m=(1+(z>0?.3:.16)*z)*(1-.88*Math.pow(k,.8))*(1-.4*(o.p||0)),sx=Math.max(.4,Math.pow(Math.abs(z),.6));
    /* le dôme levé, elles restent dehors (docs/GRAMMAIRE-SORTS.md) : elles arrivent à son bord, montent dès le contact, courent au ras de la coupole et retombent de l'autre côté, les pieds sur le verre */
    const D=LB.DOME_FX.r,up=levee(o,o.t)*(1-Math.min(1,k*3)),dx=Math.max(-1.3,Math.min(1.3,(p[0]-VX)/(D+6))),sur=up*(1-w(Math.abs(dx),1,1.3)),a=Math.asin(Math.max(-1,Math.min(1,dx))),x=lp(p[0],VX+(D-20)*sin(a),sur),y=lp(p[1],VY-(D-20)*cos(a),sur);
    debout(c,x,y+(k>0?40*(1-k):0)*Math.min(1,k*3),FIG.s*m*(1-.34*sur*Math.max(0,1-dx*dx)),(z<0?1:-1)*sx,i?sm(p[3]):1,al*[1,.22][e]*(z>0?.88:.9),o.t+i*.4,(k>0?-k*4:0)+.75*sur*a)}};
/* elle quitte la Sentinelle, glisse sur le mur et la rosace, et arrive derrière lui */
const glisse=(c,t,U,Z,src)=>{const k=w(t,U-Z.vole,U-Z.jaillit+.02);if(k<=0||t>=U-Z.jaillit+.02)return;const e=k*k*(1.5-.5*k),x=lp(640,src[0],e),y=lp(VY+4,src[1],e),s=lp(FIG.mur,FIG.s*.92,e);for(let i=0;i<4;i++)buee(c,x+40+i*34*(1-.4*k),y-30-22*HZ(i,41),(30-4*i)*Math.min(1,k*4),i+t,.5);for(let q=1;q>=0;q--)debout(c,x+q*30,y,s,1,1,[.78,.22][q]*Math.min(1,k*6),t,0)};
/* un brin, coupé là où il passe derrière lui */
const brins=(c,o,dos)=>{const M=MAT[o.m];if(o.m==='ombre')return ombres(c,o,dos);for(let i=0;i<BR.length;i++){const run=[];let R=null;
    for(let j=0;j<=NP;j++){const u=j/NP,p=point(o,i,u),ok=p&&p[4]<.985,face=ok&&(p[2]<0&&p[4]<=0)===dos,W=ok?M.e*BR[i][2]*Math.pow(sin(PI*(.015+.97*Math.pow(u,1.25))),.95)*prof(p[2])*p[6]*lp(.36+.64*Math.min(1,Math.abs(p[2])*1.4),.62,w(p[4],0,.25))*(1-.62*p[4])*(.35+.65*p[3])*(1-.5*(o.p||0)):0,Q=ok?[p[0],p[1],W,u,p[4]]:null;
      if(R&&Q&&Math.hypot(Q[0]-R[R.length-1][0],Q[1]-R[R.length-1][1])>90)R=null;
      if(face){if(!R)run.push(R=run.prev&&Math.hypot(Q[0]-run.prev[0],Q[1]-run.prev[1])<60?[run.prev]:[]);R.push(Q)}else{if(R&&Q)R.push(Q);R=null}run.prev=Q}
    const g=c.globalAlpha;c.globalAlpha=g*o.al*(dos?.86:1);const T=dos?M.ar:M.av;[1,.7,.4].forEach((k,l)=>{for(const r of run)bande(c,r,T[l],k,l*.1,o.t+i)});
    /* un reflet mouillé court sur le bord du haut, devant seulement */
    if(!dos)for(const r of run)if(BR[i][2]>.5)for(let s=0;s<2;s++){const f=((o.t*.7+s*.5+i*.3)%1),A=r.filter(p=>Math.abs(p[3]-f)<.13).map(p=>[p[0],p[1],Math.max(.5,p[2]*(1-Math.abs(p[3]-f)/.14)),p[3]]);bande(c,A,M.fil,.13,-.5,0)}
    c.globalAlpha=g}};
/* les éléments : ils tournent avec les brins, puis ce sont eux, un à un, qui font la boule */
const elements=(c,o,dos,puce)=>{const X=o.C;let n=0;for(let j=0;j<NE;j++){const i=j%3,u=.06+.88*HZ(j,3),p=point(o,i,u,(HZ(j,5)-.5)*30,(HZ(j,7)-.5)*44);if(!p)continue;const k=p[4];n+=sm(w(k,.6,1));if((p[2]<0&&k<=0)!==dos)continue;
    const rr=RB*.86*Math.sqrt((j+.5)/NE),a=j*2.39996+(o.t-o.T)*3.4*(o.plein?.2:1),z=sm(w(k,.7,1)),x=lp(p[0],X[0]+cos(a)*rr,z),y=lp(p[1],X[1]+sin(a)*rr*.86,z);puce(c,x,y,lp(p[5],a+1.6,z),(.75+.5*HZ(j,9))*(z>0?lp(prof(p[2]),1,z):prof(p[2])),o.al*Math.min(1,p[3]*3)*(dos?.8:1),j,z)}return n/NE};
const compte=o=>{let n=0;for(let j=0;j<NE;j++){const p=point(o,j%3,.06+.88*HZ(j,3));if(p)n+=sm(w(p[4],.6,1))}return n/NE};
const TETE=(A,B,k)=>{const m=[lp(A[0],B[0],.45),Math.min(A[1],B[1])-46],v=1-k;return[v*v*A[0]+2*v*k*m[0]+k*k*B[0],v*v*A[1]+2*v*k*m[1]+k*k*B[1]]};
/* relâchée : la boule entière file dans la tête du boss, traînée derrière elle, et s'y écrase */
const renvoi=(c,o,d,H,puce)=>{const M=MAT[o.m],k=w(d,0,TV.vol),q=Math.pow(k,1.5),P=TETE(C,H,q),e=d-TV.vol;
  if(e<0){if(q>.02)for(let j=0;j<3;j++){const T=[];for(let i=0;i<=16;i++){const v=lp(Math.max(0,q-.42),q,i/16),p=TETE(C,H,v);T.push([p[0],p[1]+3*sin(v*22-d*40),RB*.8*Math.pow(i/16,1.3),i/16])}bande(c,T,M.av[j],[1,.7,.4][j],0,o.t)}
    VX4.noyau(c,o.m,P[0],P[1],RB,{seed:7,time:o.t*3});for(let j=0;j<NE;j++){const rr=RB*.86*Math.sqrt((j+.5)/NE),a=j*2.39996+d*16;puce(c,P[0]+cos(a)*rr,P[1]+sin(a)*rr*.86,a+1.6,.75+.5*HZ(j,9),1,j,1)}VX4.noyauDessus(c,o.m,P[0],P[1],RB,1,7);return}
  if(e>.95)return;const u=e/.95,f=LB.fx;for(let j=0;j<3;j++)f.gerbe(c,H[0],H[1],Math.max(.001,u),[20,26,12][j]*(o.m==='encre'?.35:1),[150,120,90][j],M.ecl[j],5+j*4);
  const z=(1-w(e,.1,.34))*Math.pow(w(e,-.02,.08),.6);if(o.m==='encre')LB.matiere.creve(c,'encre',H[0],H[1],e,50,7,.6);else if(z>0)FEU4.masse(c,H[0],H[1],46*z,o.t*2,{tons:[M.av[0],M.av[1],M.av[2],M.av[1]],n:12,fx:-.5,fy:-.5});
  for(let j=0;j<NE;j++){const a=PI+(HZ(j,21)-.5)*3.6,v=150+230*HZ(j,22),x=H[0]+cos(a)*v*e,y=H[1]+sin(a)*v*e*.8+420*e*e-40*e;puce(c,x,y,a+e*8*(HZ(j,23)-.5),.7+.5*HZ(j,9),1-w(e,.45,.9),j,0)}};
/* tout : o = {m matière, t, T coup, q {a, f} la charge, rel instant du relâcher réussi, tot instant du relâcher trop tôt, rate instant où il est touché, tenu, src point de chute, H tête du boss}. Rend [derrière, devant] */
const vortex=(o,puce)=>{const Z=o.Z=TV[o.m],M=MAT[o.m],{t,T}=o,F=T-Z.ferme;o.al=1;o.p=0;
  if(o.rel!=null&&t>=o.rel)return[()=>{},c=>renvoi(c,o,t-o.rel,o.H,puce)];
  const ch=o.tot!=null?[o.tot,CASSE.boule]:o.rate!=null&&o.tenu?[o.rate-.02,.08]:!o.tenu?[T-TV.serre,TV.serre]:null;if(ch){o.p=w(t,ch[0],ch[0]+ch[1]);o.al=1-w(t,ch[0]+ch[1],ch[0]+ch[1]+.2)}
  o.tb=o.tot!=null?Math.min(t,o.tot):t;if(t<T-Z.jaillit||o.al<=0)return[()=>{},()=>{}];
  const ferme=w(t,T-Z.jaillit+.15,F),n=o.q&&t>o.q.a?compte(o):0,reste=(1-n)*(1-o.p)*o.al,Rz=Z.R||R0,R=Rz+8,a=AS+tour(Math.min(t,o.q?o.q.a:t)-T+Z.jaillit,Z)+(o.q&&t>o.q.a?8.5*(o.tb-o.q.a):0);
  const plein=o.plein=o.q&&t>=o.q.f&&o.tot==null,r=RB*Math.pow(n,.5)*(1-o.p)*(plein?1-.12*sm(w(t,o.q.f,o.q.f+.08)):1);o.C=plein?[C[0]+sin(t*70)*1.8,C[1]+cos(t*83)*1.3]:C;
  return[c=>{ombre(c,CX,SY,Rz,.34*ferme*reste);vents(c,CX,SY,t,{n:9,R,H:128,a,al:M.vent*ferme*reste},true);brins(c,o,true);elements(c,o,true,puce)},
    c=>{vents(c,CX,SY,t,{n:9,R,H:112,a,al:M.vent*ferme*reste},false);if(r>1)VX4.noyau(c,o.m,o.C[0],o.C[1],r,{seed:7,time:t,gy:SY+6});brins(c,o,false);elements(c,o,false,puce);if(r>1)VX4.noyauDessus(c,o.m,o.C[0],o.C[1],r,plein?.5+.5*w(t,o.q.f,o.q.f+.3):0,7)}]};
/* le début de la charge ne compte qu'une fois l'anneau fermé ; la boule est pleine à l'instant où l'on peut relâcher */
const charge=(h,T,m)=>{if(h==null)return null;const a=Math.max(h,T-TV[m].ferme);return{a,f:Math.max(a+TV.mini,T-LB.hero.dur('dodge').act)}};

/* l'encre du requin (Kevin, 23 déc., 22 h 33) : elle ne tourne plus autour de lui, elle passe par-dessus, pour ne plus ressembler à l'étoile. La larme gonfle à son œil, crève, et un torrent d'encre s'abat sur le bord du dôme, l'épouse et s'en va derrière (LB.flot, shared/js/39-flot.js) ;
   le dôme en détourne une part de plus en plus grande dans la boule ; relâchée, elle repart dans son œil. Sans dôme, le torrent le traverse et le touche tout de suite.
   BRE : couloir, demi-largeur, part de la tenue où le brin est détourné vers la boule (9 : jamais) */
const EN={vole:2.36,creve:.07,D:[.36,.4,.42],ep:66,passe:.1,reste:.6,vrille:.26,n:46},BRE=[[.0,15,.8],[.2,14,.12],[.42,13,.36],[.64,11,.58],[.92,7.5,9],[.1,5,9],[.32,4.5,9],[.78,4,9]],FE=LB.flot(VX,VY,LB.DOME_FX.r,EN.D);
const levee=(o,t)=>{if(o.rel!=null)return 1;if(o.rate!=null&&!o.tenu)return 0;const b=eclateC4();if(b>=0)return 1-sm(w(b,0,.16));return S.held?sm(w(gt,S.pressT,S.pressT+.13)):0};
const torrent=(c,o,puce,dos)=>{const M=MAT.encre,{t,T}=o,hs=T-TV.encre.ferme,f0=hs-EN.D[0],act=LB.hero.dur('dodge').act,f1=T-act*EN.reste-EN.D[0],pl=T-act,q=o.q&&o.tot==null?o.q:null,k=levee(o,t),sil=o.rel!=null?1-w(t,o.rel,o.rel+.24):1;
  if(sil<=0||t<f0||t>f1+FE.fin+.05)return;const g0=c.globalAlpha;c.globalAlpha=g0*sil;const L=[];
  BRE.forEach(([l,e,part],i)=>{if((k<.5&&i%2===0)!==dos)return;const a0=Math.max(0,t-f1-HZ(i,71)*.08),a1=Math.min(FE.fin,t-f0-HZ(i,72)*.1);if(a1-a0<.03)return;const lim=q?lp(q.a,pl-.1,part)-EN.D[0]*.9:1e9,flot=[],boit=[];
    for(let j=0;j<=EN.n;j++){const a=lp(a0,a1,j/EN.n),em=t-a,lw=Math.max(0,l+(.05+.05*l)*sin(a*15-t*7+i*2.1)),gros=e*(1+.18*sin(a*23-t*9+i))*(t>f1?Math.pow(w(a,a0-.01,a0+.3),.75):1)*(em<=lim&&t>lim?Math.pow(w(lim-em,-.01,.16),.6):1)*Math.pow(1-w(a,a1-.22,a1+.02),.6)*lp(.45,1,w(a,0,.14))*lp(1,.55,w(a,FE.D[0]+FE.D[1],FE.fin));
      if(em>lim&&a>=EN.D[0]*.9){const z=w(a,EN.D[0]*.9,EN.D[0]*.9+EN.vrille);if(z<1){const p=FE.happe(FE.chemin(o.src,lw,EN.ep,a,k),C,C,z);boit.push([p[0],p[1],e*(1-.7*z),a*2])}continue}
      const p=FE.chemin(o.src,lw,EN.ep,a,k);flot.push([p[0],p[1],gros,a*2]);if(em>lim&&boit.length===0)boit.push([p[0],p[1],gros,a*2])}
    if(flot.length>1&&boit.length>1&&t-lim<EN.D[0]*.9+.02)boit.length=0;
    /* le brin détourné : ce qui vient de l'œil entre dans la boule, ce qui avait déjà passé le dôme continue */
    const cou=[];if(q&&t-lim>0){const A=flot.filter(p=>p[3]/2<Math.min(EN.D[0]*.9,t-lim)),B=flot.filter(p=>p[3]/2>=t-lim);if(A.length)cou.push(A.concat(boit));else if(boit.length>1)cou.push(boit);if(B.length)cou.push(B)}else cou.push(flot);L.push([cou,i])});
  /* corps mat en trois tons, un reflet mouillé court dessus */
  /* chaque brin est une coulée d'encre de la matière commune : pelures, filets, gouttes, sans bord découpé */for(const [cou,i]of L)for(const r of cou){const n=r.length-1;if(n>0)LB.matiere.coule(c,r,u=>{const q=u*n,k=Math.min(n-1,q|0);return lp(r[k][2],r[k+1][2],q-k)*1.05},1,t*1.4+i,'encreV',30)}
  /* les gouttes qu'il arrache et projette */
  if(!dos)for(let i=0;i<34;i++){const tb=lp(f0,f1,(i+.5)/34),a=t-tb;if(a<0||a>FE.fin)continue;const h=Math.max(0,a-FE.D[0])*(20+60*HZ(i,61)),p=FE.chemin(o.src,.1+1.15*HZ(i,62),EN.ep,a,k);puce(c,p[0]+8*HZ(i,63)-4,p[1]-h*.55+70*Math.pow(Math.max(0,a-FE.D[0]-FE.D[1]*.7),2),Math.atan2(1,-1)+a*2,.55+.6*HZ(i,64),1-w(a,FE.fin-.12,FE.fin),i,0)}
  /* là où il frappe le bord : l'écume d'encre */
  const F0=t-hs;if(!dos&&F0>-.02&&t<f1+EN.D[0]){const e=k>.5?FE.chemin(o.src,.12,EN.ep,FE.D[0],1):[VX+22,VY-74];for(let i=0;i<9;i++){const u=((t*2.6+HZ(i,81))%1),a=-PI*(.1+.75*HZ(i,82)),v=30+44*HZ(i,83);puce(c,e[0]+cos(a)*v*u+6,e[1]+sin(a)*v*u*1.2+34*u*u,a,.6*(1-u*.6),1-u,i,0)}}
  c.globalAlpha=g0};
const encre=(c,b,t,X,U)=>{const T=b.T0||b.t,hs=T-TV.encre.ferme,f0=hs-EN.D[0],G=S.g3,H=U.sPt(X.S,X.T,.1,-.3),rel=b.res==='ok'?b.tr:null,o={m:'encre',t,T,q:charge(b.h1,T,'encre'),rel,tot:b.tot?b.tot-G.t0-CASSE.boule:null,rate:b.res==='rate'?b.tr:null,tenu:b.h1!=null,src:H,H};
  const goutte=(c,x,y,a,s,al,j,z)=>{if(z>0)U.morceau(c,'encre',x,y,7.5*s,a+PI,al*Math.min(1,z*2),j);if(z<1){const g=c.globalAlpha;c.globalAlpha=g*al*(1-z);FEU4.meche(c,x,y,(5+4*(j%4===1))*s,a,j%4?'#081a3c':'#2f77a6');c.globalAlpha=g}};
  X.back.push(()=>torrent(c,o,goutte,true));X.front.push(()=>{if(t>=T-EN.vole&&t<f0+EN.creve){const k=w(t,T-EN.vole,f0),z=w(t,f0,f0+EN.creve);U.pearl(c,H[0]-4+sin(t*60)*1.6*w(k,.7,1),H[1]+6+10*k,(5+17*sm(k))*(1+.5*z)*(1-w(z,.6,1)),X.T)}
    torrent(c,o,goutte,false);
    if(rel!=null){renvoi(c,o,t-rel,H,goutte);return}
    /* la boule : elle grossit avec ce que le dôme détourne ; pleine, elle tremble */
    const q=o.q;if(q&&t>=q.a&&o.rate==null){const n=o.tot!=null?w(Math.min(t,o.tot),q.a,q.f):w(t,q.a+.06,q.f),ch=o.tot!=null?w(t,o.tot,o.tot+CASSE.boule):0,m=ch*ch,plein=t>=q.f&&o.tot==null,r=RB*Math.pow(n,.5)*(1-.45*m)*(plein?1-.12*sm(w(t,q.f,q.f+.08)):1),x=lp(C[0]+(plein?sin(t*70)*1.8:0),VX+8,.8*m),y=lp(C[1]+(plein?cos(t*83)*1.3:0),VY-62,.7*m);
      if(r>1){VX4.noyau(c,'encre',x,y,r,{seed:7,time:t,gy:SY+6});for(let j=0;j<NE;j++){if(j/NE>n)break;const d=r*.86*Math.sqrt((j+.5)/NE),a=j*2.39996+(t-T)*3.4*(plein?.2:1);goutte(c,x+cos(a)*d,y+sin(a)*d*.86,a+1.6,(.75+.5*HZ(j,9))*r/RB,1,j,1)}VX4.noyauDessus(c,'encre',x,y,r,plein?.5+.5*w(t,q.f,q.f+.3):0,7)}}
    const h=o.rate;if(h!=null&&t>=h)U.eclabousse(c,VX+12,VY-62,t-h,20,300,63)})};
/* phase III : l'encre passe par-dessus ; l'étoile volée plonge devant lui, éclate et tourne */
const p3=(c,b,t,X,U)=>{if(U.m==='encre')return encre(c,b,t,X,U);const m=U.m,T=b.T0||b.t,Z=TV[m],G=S.g3,tj=T-Z.jaillit,src=[CX+R0*cos(AS),SY+R0*sin(AS)*ORB.pt(0,0,PI/2,1,0)[1]],rel=b.res==='ok'?b.tr:null,o={m,t,T,q:charge(b.h1,T,m),rel,tot:b.tot?b.tot-G.t0-CASSE.boule:null,rate:b.res==='rate'?b.tr:null,tenu:b.h1!=null,src,H:U.sPt(X.S,X.T,.1,-.3)};
  const puce=(c,x,y,a,s,al,j)=>(j*5+(j/3|0))%4?U.morceau(c,'etoile',x,y,5.5*s,a,al,j):U.star8(c,x,y,13*s,a+t*2,al);
  const [ar,av]=vortex(o,puce);X.back.push(()=>ar(c));
  X.front.push(()=>{const k=w(t,T-Z.vole,tj);if(t>=T-Z.vole&&t<tj){const A=U.sPt(X.S,X.T,.06,.5),g=k*k*(1.6-.6*k),x=lp(A[0]-10,src[0],g),y=lp(A[1],src[1]-12,g)-40*sin(PI*g);for(let i=1;i<6;i++){const q=Math.max(0,g-i*.05);U.star8(c,lp(A[0]-10,src[0],q),lp(A[1],src[1]-12,q)-40*sin(PI*q),13-1.6*i,i,.6)}U.star8(c,x,y,30,X.T*3,1)}
      if(t>=tj&&t<tj+.9){MAT.etoile.ecl.forEach((q,i)=>LB.fx.gerbe(c,src[0],src[1]-8,Math.max(.001,(t-tj)/.8),16,[120,96,70][i],q,9+i))}
      av(c);const h=o.rate;if(h!=null&&t>=h){MAT.etoile.ecl.forEach((q,i)=>LB.fx.gerbe(c,VX+12,VY-66,Math.max(.001,(t-h)/.8),22,[150,120,80][i],q,9+i))}})};
/* le Grand Blanc encaisse sa propre encre */
const secoue=(R,sg,t)=>{if(!R)return;for(const b of sg.beats)if((b.k==='larme'||b.k==='etoile')&&b.res==='ok'){const e=t-b.tr-TV.vol;if(e>0&&e<.8){const k=Math.exp(-e*5.5)*Math.min(1,e/.05);R.X+=26*k;R.Y-=7*k;R.a+=.1*k;R.jaw+=.35*k}}};
/* phase II : l'ombre quitte la Sentinelle, passe sur la rosace, arrive derrière lui et tourne. DOS : à peindre après la rosace, avant la Sentinelle */
const DOS=[];
const p2=(c,b,s,t,dev)=>{const G=S.g,U=b.t,Z=TV.ombre,B=G.act.find(a=>a.k==='boule'&&a.n===b.n);if(B)b.B=B;const g=b.B,h=g?g.t0-s.t0:null,rel=g&&g.rel!=null&&!b.tot&&b.res!=='rate'?g.rel-s.t0:null,de=pt(CX,SY,Z.de,Z.R,2);
  const o={m:'ombre',t,T:U,q:charge(h,U,'ombre'),rel,tot:b.tot?b.tot-s.t0-CASSE.boule:null,rate:b.res==='rate'?(b.tr2==null?b.tr2=t:b.tr2):null,tenu:g!=null,src:de,H:[P2G.heaume[0]-8,P2G.heaume[1]+20]};
  const puce=(c,x,y,r,k,al,j,z)=>{const g=c.globalAlpha;c.globalAlpha=g*al;if(z>.02)SO4.lambeau(c,x,y,r,.3*k*Math.min(1,z*2));c.globalAlpha=g},[ar,av]=vortex(o,puce);DOS.push(()=>{glisse(c,t,U,Z,de);ar(c)});dev.push(()=>{av(c);const q=o.rate;if(q!=null)MAT.ombre.ecl.forEach((m,i)=>LB.fx.gerbe(c,VX+12,VY-66,Math.max(.001,(t-q)/.8),22,[150,120,80][i],m,9+i))})};
return{p3,p2,secoue,TV,DOS,EN}})();
