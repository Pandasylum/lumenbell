/* C4, vortex (Kevin, 23 déc. 2026, 21 h 53) : même suite partout. Le sort l'entoure, il tient sous son dôme, le sort coule dans la boule qui grossit avec ce qu'elle prend ; pleine, elle tremble ; il relâche, elle repart dans la tête du boss.
   Une seule anneau pour l'encre et l'étoile du Grand Blanc (phase III) et pour l'ombre de la Sentinelle (phase II) ; seule la matière change.
   Temps en secondes avant le coup : le sort part (vole), touche le sol et jaillit (jaillit), l'anneau est fermé, on tient (ferme). */
const VTX4=(()=>{const TAU=Math.PI*2,PI=Math.PI,sin=Math.sin,cos=Math.cos,{w,sm,lp,HZ,pt,prof,ombre,vents}=ORB,VX4=G4.VX4,cl=ORB.cl;
const TV={encre:{vole:2.36,jaillit:1.9,ferme:1.1},etoile:{vole:2.3,jaillit:1.85,ferme:1.1},ombre:{vole:1.9,jaillit:1.6,ferme:1},
  vol:.36,chute:.2,serre:.24,mini:.3,pese:.5};
const NP=40,NE=26,L=1.86,AS=.3,AB=.02,R0=154,V1=4.4,RB=30,CX=VX+4,SY=VY+2,C=[VX+LB.DOME_FX.r+16,VY-82],BR=[[0,16,1],[1,62,.94],[2,106,.86],[.5,38,.36],[1.5,86,.32],[1.95,128,.26]];   /* les brins : rang sur l'anneau (en tiers de tour), hauteur, épaisseur ; trois gros, trois filets */
/* av : devant lui ; ar : au fond de l'orbite, plus clair et plus froid, pris dans l'air ; e : demi-largeur ; ecl : gouttes du choc */
const MAT={encre:{av:['#1b4a80','#0b2148','#040c20'],ar:['#3f749c','#2a5a86','#1c4672'],fil:'#8fd0e2',e:12.5,ecl:['#0a1d42','#030a1a','#3f88b2'],vent:.5},
  etoile:{av:['#4fa6cc','#a4dfe9','#f6fdf6'],ar:['#3a7fae','#5f9fc4','#93c4d8'],fil:'#ffffff',e:7,ecl:['#5fb4d0','#c9f0f2','#ffffff'],vent:.6},
  ombre:{av:['#2f7aa8','#103262','#04102c'],ar:['#2a5f8c','#173f6c','#0c2850'],fil:'#a6e0ea',e:11.5,ecl:['#0c1f42','#1f4a78','#86cfe0'],vent:.6}};
/* tour de l'anneau depuis le choc au sol : vif quand il jaillit, il freine quand il se ferme */
const tour=(u,Z)=>{const F=Z.jaillit-Z.ferme,A=2*TAU/3+L+.7,v0=2*A/F-V1;return u<=0?0:u<F?v0*u-(v0-V1)*u*u/(2*F):A+V1*(u-F)};
/* un point du sort : brin i, u de la queue (0) à la tête (1), dr et dh l'écart au brin. Rend x, y, z, part sortie du sol, part bue, angle, pointe là où le brin se coupe pour entrer dans la boule */
const point=(o,i,u,dr,dh)=>{const {t,T,Z,q,src}=o,t0=T-Z.jaillit,B=BR[i],lag=B[0]*TAU/3+L*(1-u),bu=q&&t>q.a;let A,k=0,ef=1;const th=tour((bu?q.a:t)-t0,Z),e=cl((th-lag)/.8);if(e<=0)return null;
  A=AS+th-lag;if(bu){const x=w(o.tb,q.a,q.f-.05),ph=(TAU+1.15)*(.42*x+.58*x*x),d=(((AB-A)%TAU)+TAU)%TAU;ef=1-(1-w(Math.min(d,TAU-d),0,.5))*w(o.tb,q.a-.02,q.a+.1);if(ph>=d){k=cl((ph-d)/1.15);A=AB}else A+=ph}
  const s=sm(e),h=B[1]+(u-.5)*24+4*sin(t*5+i*2+u*5)+(dh||0),r=(R0-B[1]*B[1]*.0014+(dr||0))*(1-.035*w(t,T-Z.ferme,T-.2));let [x,y,z]=pt(CX,SY,A,r,h),a=Math.atan2(cos(A)*ORB.pt(0,0,PI/2,1,0)[1],-sin(A));
  if(s<1){x=lp(src[0],x,.25+.75*s);y=lp(src[1],y,s)}
  if(k>0){const dx=x-C[0],dy=y-C[1],D=Math.hypot(dx,dy),g=Math.pow(k,.75),R=lp(D,RB*.45,g),b=Math.atan2(dy,dx)+1.15*TAU*Math.pow(k,1.35);x=C[0]+cos(b)*R;y=C[1]+sin(b)*R*.92;a=b+PI/2;z=1}
  if(o.p>0){const m=o.p*o.p;x=lp(x,VX+8,.76*m);y=lp(y,VY-60,.62*m);z=lp(z,z<0?-.2:.2,m)}
  return[x,y,z,s,k,a,ef]};
/* une masse le long de points [x, y, demi-largeur] : bord vivant, sans contour */
const HX=new Float32Array(160);
const bande=(c,P,col,k,o,t)=>{const n=P.length;if(n<2)return;c.fillStyle=col;c.beginPath();for(const sd of [1,-1])for(let j=0;j<n;j++){const i=sd>0?j:n-1-j,p=P[i],a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,e=p[2]*k*(1+.15*sin(p[3]*13-t*11+sd*1.3)+.06*sin(p[3]*29+t*7)),X=p[0]-dy/l*(e*sd+p[2]*o),Y=p[1]+dx/l*(e*sd+p[2]*o);j||sd<0?c.lineTo(X,Y):c.moveTo(X,Y)}c.closePath();c.fill()};
/* un brin, coupé là où il passe derrière lui */
const brins=(c,o,dos)=>{const M=MAT[o.m];for(let i=0;i<BR.length;i++){const run=[];let R=null;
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
  if(e>.95)return;const u=e/.95,f=LB.fx;for(let j=0;j<3;j++)f.gerbe(c,H[0],H[1],Math.max(.001,u),[20,26,12][j],[150,120,90][j],M.ecl[j],5+j*4);
  const z=(1-w(e,.1,.34))*Math.pow(w(e,-.02,.08),.6);if(z>0)FEU4.masse(c,H[0],H[1],46*z,o.t*2,{tons:[M.av[0],M.av[1],M.av[2],M.av[1]],n:12,fx:-.5,fy:-.5});
  for(let j=0;j<NE;j++){const a=PI+(HZ(j,21)-.5)*3.6,v=150+230*HZ(j,22),x=H[0]+cos(a)*v*e,y=H[1]+sin(a)*v*e*.8+420*e*e-40*e;puce(c,x,y,a+e*8*(HZ(j,23)-.5),.7+.5*HZ(j,9),1-w(e,.45,.9),j,0)}};
/* tout : o = {m matière, t, T coup, q {a, f} la charge, rel instant du relâcher réussi, tot instant du relâcher trop tôt, rate instant où il est touché, tenu, src point de chute, H tête du boss}. Rend [derrière, devant] */
const vortex=(o,puce)=>{const Z=o.Z=TV[o.m],M=MAT[o.m],{t,T}=o,F=T-Z.ferme;o.al=1;o.p=0;
  if(o.rel!=null&&t>=o.rel)return[()=>{},c=>renvoi(c,o,t-o.rel,o.H,puce)];
  const ch=o.tot!=null?[o.tot,TV.chute]:o.rate!=null&&o.tenu?[o.rate-.02,.08]:!o.tenu?[T-TV.serre,TV.serre]:null;if(ch){o.p=w(t,ch[0],ch[0]+ch[1]);o.al=1-w(t,ch[0]+ch[1],ch[0]+ch[1]+.2)}
  o.tb=o.tot!=null?Math.min(t,o.tot):t;if(t<T-Z.jaillit||o.al<=0)return[()=>{},()=>{}];
  const ferme=w(t,T-Z.jaillit+.15,F),n=o.q&&t>o.q.a?compte(o):0,reste=(1-n)*(1-o.p)*o.al,R=R0+8,a=AS+tour(Math.min(t,o.q?o.q.a:t)-T+Z.jaillit,Z)+(o.q&&t>o.q.a?8.5*(o.tb-o.q.a):0);
  const plein=o.plein=o.q&&t>=o.q.f&&o.tot==null,r=RB*Math.pow(n,.5)*(1-o.p)*(plein?1-.12*sm(w(t,o.q.f,o.q.f+.08)):1);o.C=plein?[C[0]+sin(t*70)*1.8,C[1]+cos(t*83)*1.3]:C;
  return[c=>{ombre(c,CX,SY,R0,.34*ferme*reste);vents(c,CX,SY,t,{n:9,R,H:128,a,al:M.vent*ferme*reste},true);brins(c,o,true);elements(c,o,true,puce)},
    c=>{vents(c,CX,SY,t,{n:9,R,H:112,a,al:M.vent*ferme*reste},false);if(r>1)VX4.noyau(c,o.m,o.C[0],o.C[1],r,{seed:7,time:t,gy:SY+6});brins(c,o,false);elements(c,o,false,puce);if(r>1)VX4.noyauDessus(c,o.m,o.C[0],o.C[1],r,plein?.5+.5*w(t,o.q.f,o.q.f+.3):0,7)}]};
/* le début de la charge ne compte qu'une fois l'anneau fermé ; la boule est pleine à l'instant où l'on peut relâcher */
const charge=(h,T,m)=>{if(h==null)return null;const a=Math.max(h,T-TV[m].ferme);return{a,f:Math.max(a+TV.mini,T-LB.hero.dur('dodge').act)}};
const boite=(X,L)=>{X.back.push(()=>L[0]());X.front.push(()=>L[1]())};
/* phase III : la larme d'encre tombe de son œil devant lui, l'étoile volée y plonge */
const p3=(c,b,t,X,U)=>{const m=U.m,T=b.T0||b.t,Z=TV[m],G=S.g3,tj=T-Z.jaillit,src=[CX+R0*cos(AS),SY+R0*sin(AS)*ORB.pt(0,0,PI/2,1,0)[1]],rel=b.res==='ok'?b.tr:null,o={m,t,T,q:charge(b.h1,T,m),rel,tot:b.tot?b.tot-G.t0-TV.chute:null,rate:b.res==='rate'?b.tr:null,tenu:b.h1!=null,src,H:U.sPt(X.S,X.T,.1,-.3)};
  const puce=m==='encre'?(c,x,y,a,s,al,j,z)=>{if(z>0)U.morceau(c,'encre',x,y,7.5*s,a+PI,al*Math.min(1,z*2),j);if(z<1){const g=c.globalAlpha;c.globalAlpha=g*al*(1-z);FEU4.meche(c,x,y,(5+4*(j%4===1))*s,a,j%4?'#081a3c':'#2f77a6');c.globalAlpha=g}}:(c,x,y,a,s,al,j)=>(j*5+(j/3|0))%4?U.morceau(c,'etoile',x,y,5.5*s,a,al,j):U.star8(c,x,y,13*s,a+t*2,al);
  const [ar,av]=vortex(o,puce);X.back.push(()=>ar(c));
  X.front.push(()=>{const k=w(t,T-Z.vole,tj);if(t>=T-Z.vole&&t<tj){if(m==='encre'){const A=[538,192];U.pearl(c,lp(A[0],src[0]-4,k*(.4+.6*k)),lp(A[1],src[1]-14,k*k),16+12*k,X.T)}
        else{const A=U.sPt(X.S,X.T,.06,.5),g=k*k*(1.6-.6*k),x=lp(A[0]-10,src[0],g),y=lp(A[1],src[1]-12,g)-40*sin(PI*g);for(let i=1;i<6;i++){const q=Math.max(0,g-i*.05);U.star8(c,lp(A[0]-10,src[0],q),lp(A[1],src[1]-12,q)-40*sin(PI*q),13-1.6*i,i,.6)}U.star8(c,x,y,30,X.T*3,1)}}
      if(t>=tj&&t<tj+.9){if(m==='encre')U.eclabousse(c,src[0],src[1],t-tj,16,250,63);else MAT.etoile.ecl.forEach((q,i)=>LB.fx.gerbe(c,src[0],src[1]-8,Math.max(.001,(t-tj)/.8),16,[120,96,70][i],q,9+i))}
      av(c);const h=o.rate;if(h!=null&&t>=h){if(m==='encre')U.eclabousse(c,VX+12,VY-62,t-h,20,300,63);else MAT.etoile.ecl.forEach((q,i)=>LB.fx.gerbe(c,VX+12,VY-66,Math.max(.001,(t-h)/.8),22,[150,120,80][i],q,9+i))}})};
/* le Grand Blanc encaisse sa propre encre */
const secoue=(R,sg,t)=>{if(!R||!window.__AP)return;for(const b of sg.beats)if((b.k==='larme'||b.k==='etoile')&&b.res==='ok'){const e=t-b.tr-TV.vol;if(e>0&&e<.8){const k=Math.exp(-e*5.5)*Math.min(1,e/.05);R.X+=26*k;R.Y-=7*k;R.a+=.1*k;R.jaw+=.35*k}}};
/* phase II : son ombre rampe jusqu'à lui, puis se lève et tourne */
const p2=(c,b,s,t,dev)=>{const G=S.g,U=b.t,Z=TV.ombre,B=G.act.find(a=>a.k==='boule'&&a.n===b.n);if(B)b.B=B;const g=b.B,h=g?g.t0-s.t0:null,rel=g&&g.rel!=null&&!b.tot&&b.res!=='rate'?g.rel-s.t0:null,src=[CX+R0*cos(AS),SY+R0*sin(AS)*.3];
  const o={m:'ombre',t,T:U,q:charge(h,U,'ombre'),rel,tot:b.tot?b.tot-s.t0-TV.chute:null,rate:b.res==='rate'?(b.tr2==null?b.tr2=t:b.tr2):null,tenu:g!=null,src,H:[P2G.heaume[0]-8,P2G.heaume[1]+20]};
  const f=w(t,U-Z.jaillit,U-Z.ferme),x=lp(648,src[0]-6,sm(w(t,U-Z.vole,U-Z.jaillit+.05))),a=w(t,U-Z.vole,U-Z.vole+.15)*(1-w(f,.8,1));if(a>0)SE4.rampe(c,x,a,f>0?lp(x-60,x+330,f):null);
  const puce=(c,x,y,r,k,al,j,z)=>{const g=c.globalAlpha;c.globalAlpha=g*al;if(z>.02||j%4===1)SO4.lambeau(c,x,y,r,.3*k);else FEU4.meche(c,x,y,(5+3*(j%3===1))*k,r,j%2?'#0c2850':'#5fa9cc');c.globalAlpha=g},[ar,av]=vortex(o,puce);ar(c);dev.push(()=>{av(c);const q=o.rate;if(q!=null)MAT.ombre.ecl.forEach((m,i)=>LB.fx.gerbe(c,VX+12,VY-66,Math.max(.001,(t-q)/.8),22,[150,120,80][i],m,9+i))})};
return{p3,p2,secoue,TV}})();
