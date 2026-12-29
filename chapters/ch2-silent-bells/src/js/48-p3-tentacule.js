/* Phase III : la recette de tentacule, commune aux deux formes.
   Une chair pleine, dessinée au trait : encre, base, ombre et bande claire qui suivent la lumière quand le bras tourne, ventouses en coupes d'un seul côté.
   Le mouvement voyage de la racine à la pointe (onde qui grandit), jamais un balancement d'un bloc. */
(function(){
const{TAU,PI,lp}=NV;
const CH=NV.CH={encre:'#08222e',nuit:'#0a2730',ombre:'#124254',base:'#1f666f',clair:'#349088',vif:'#74d2bd',lis:'#d6fff0',vent:'#c8aaa4',ventO:'#583c52',ventL:'#f4d9c4',os:'#e9dfc3',osO:'#9b8c74',osB:'#231a1c'};
const CF={...CH,ombre:'#4a9a94',nuit:'#2c6d70',base:'#7fd0c2',clair:'#bdf2e2',vif:'#fffbe6'};
const TX_=new Float32Array(96);for(let i=0;i<96;i++)TX_[i]=Math.max(0,Math.min(1,.5+.38*Math.sin(i*1.9)+.34*Math.sin(i*.83+2)));
const M=64,N=new Float32Array(M*2),EP=new Float32Array(M),KL=new Float32Array(M),LA=new Float32Array(M*2),LB_=new Float32Array(M*2);
/* dans un virage serré, le bord intérieur s'arrête au centre du virage : au-delà, la chair se retournerait */
const VI=new Float32Array(M),VB=new Float32Array(M),plie=(i,k)=>k*VI[i]>.7?.7/VI[i]:k;
const virage=(p,n)=>{for(let i=2;i<n-2;i++){const ax=p[i*2]-p[i*2-4],ay=p[i*2+1]-p[i*2-3],bx=p[i*2+4]-p[i*2],by=p[i*2+5]-p[i*2+1];VB[i]=Math.atan2(ax*by-ay*bx,ax*bx+ay*by)*2/(Math.hypot(ax,ay)+Math.hypot(bx,by)||1)}VB[0]=VB[1]=VB[2];VB[n-1]=VB[n-2]=VB[n-3];/* le plus serré du voisinage, pour que le pli s'ouvre et se ferme en douceur */for(let i=0;i<n;i++){let v=VB[i];for(let j=Math.max(0,i-3);j<=Math.min(n-1,i+3);j++){const q=VB[j]*(1-.12*Math.abs(j-i));if(Math.abs(q)>Math.abs(v))v=q}VI[i]=v}};
const bord=(p,n,f,out)=>{for(let i=0;i<n;i++){const k=plie(i,f(i)*EP[i]);out[i*2]=p[i*2]+N[i*2]*k;out[i*2+1]=p[i*2+1]+N[i*2+1]*k}return out};
const forme=(c,n,suite)=>{if(!suite)c.beginPath();c.moveTo(LA[0],LA[1]);NV.lisse(c,LA,n);NV.lisse(c,LB_,n,true);c.closePath()};
/* une bande d'ombre le long d'un bord, tracée seulement là où elle a une épaisseur */
const TM=new Float32Array(96),cote=(c,p,n,s0,f)=>{for(const sg of[1,-1]){let i=0;while(i<n){if(-sg*KL[i]<=s0){i++;continue}let a=Math.max(0,i-1),b=i;while(b<n-1&&-sg*KL[b]>s0)b++;const m=b-a+1;i=b+1;if(m<2)continue;for(let j=0;j<m;j++){const q=a+j,k=plie(q,sg*EP[q]),h=plie(q,sg*(1-Math.max(0,-sg*KL[q]-s0)*f*(.72+.5*TM[q+(sg>0?5:15)]))*EP[q]);LA[j*2]=p[q*2]+N[q*2]*k;LA[j*2+1]=p[q*2+1]+N[q*2+1]*k;LB_[j*2]=p[q*2]+N[q*2]*h;LB_[j*2+1]=p[q*2+1]+N[q*2+1]*h}forme(c,m,1)}}};
/* p : [x0,y0,x1,y1,…] ; n points ; w0 épaisseur à la racine, w1 à la pointe ; o = {v côté des ventouses (1/-1), crocs, al, pw loi d'affinage, t2 tons, racine : évasement, file : ce morceau continue un autre au même endroit, ni bout ni saut de pinceau à la reprise, fine : finit en pointe, vd : longueur sans ventouse à la racine} */
NV.tentacule=(c,p,n,w0,w1,o={})=>{if(n<3||(o.al??1)<=0)return;RIP.racine(p,n);if(o.om)RIP.ombre(c,p,n,(w0+w1)/2);const v=o.v||1,C=(NV.flash>.25||NV.flash2>.25)?CF:o.t2||CH,pw=o.pw||1;
  for(let i=0;i<n;i++){const a=Math.max(0,i-1),b=Math.min(n-1,i+1),dx=p[b*2]-p[a*2],dy=p[b*2+1]-p[a*2+1],l=Math.hypot(dx,dy)||1,u=i/(n-1);N[i*2]=-dy/l;N[i*2+1]=dx/l;
    EP[i]=.5*lp(w0,w1,Math.pow(u,pw))*(1+(o.racine||0)*Math.pow(Math.max(0,1-u/.16),2))*(o.ep?o.ep(u):1);KL[i]=N[i*2]*-.55+N[i*2+1]*-.83}
  /* les touches de pinceau s'apaisent vers une reprise */for(let i=0;i<96;i++)TM[i]=TX_[i];if(o.file)for(let i=0;i<n;i++){const k=Math.min(1,i/7,(n-1-i)/7);if(k<1)for(const j of[0,3,5,7,11,15])TM[i+j]=lp(.5,TX_[i+j],Math.min(k,1))}
  if(o.file||o.serre)virage(p,n);else VI.fill(0);
  const g=c.globalAlpha;c.globalAlpha=g*(o.al??1);c.lineJoin='round';c.lineCap='round';
  const E=o.enc??Math.max(.7,Math.min(1.25,w0*.055));
  /* ventouses : la moitié dépasse de la silhouette, comme vues de côté */
  const vent=!o.sansVent&&w0>7,cs=o._cs||(o._cs=[]);let m=0;
  if(vent){let d=0,next=o.vd||w0*.5;for(let i=1;i<n-1;i++){const ax=p[i*2]-p[i*2-2],ay=p[i*2+1]-p[i*2-1],l=Math.hypot(ax,ay);d+=l;if(d>=next){const e=EP[i],r=e*.40;/* au creux d'un pli serré, les ventouses sont cachées : jamais entassées */if(v*(N[i*2+2]*ax+N[i*2+3]*ay-N[i*2-2]*ax-N[i*2-1]*ay)*-.5*e>.62*l*l)continue;if(r<1.1)break;const q=cs[m]||(cs[m]=[]);m++;q[0]=p[i*2]+N[i*2]*e*.9*v;q[1]=p[i*2+1]+N[i*2+1]*e*.9*v;q[2]=r;q[3]=Math.atan2(N[i*2+1]*v,N[i*2]*v);next=r*2.5;d=0}}
  }
  if(o.crocs){c.beginPath();for(let i=3;i<n-2;i+=3){const e=EP[i],s=-v,h=e*1.0+3.5,nx=N[i*2]*s,ny=N[i*2+1]*s,ax=N[i*2+1],ay=-N[i*2],bx=p[i*2]+nx*e*.8,by=p[i*2+1]+ny*e*.8,k=e*.42;
      c.moveTo(bx+ax*k,by+ay*k);c.quadraticCurveTo(bx+nx*h*.8+ax*k*.3,by+ny*h*.8+ay*k*.3,bx+nx*h-ax*h*.55,by+ny*h-ay*h*.55);c.quadraticCurveTo(bx+nx*h*.35-ax*k*.5,by+ny*h*.35-ay*k*.5,bx-ax*k,by-ay*k);c.closePath()}
    c.strokeStyle=C.encre;c.lineWidth=E*2;c.stroke();c.fillStyle=C.os;c.fill()}
  /* le contour d'encre : la même forme, plus large (un remplissage coûte bien moins qu'un trait) */
  const EN=w1<=1||o.fine?i=>E*Math.min(1,.3+EP[i]*.45):()=>E;/* une pointe fine finit en pointe, pas en bout carré */bord(p,n,i=>1+EN(i)/Math.max(.3,EP[i]),LA);bord(p,n,i=>-1-EN(i)/Math.max(.3,EP[i]),LB_);if(!o.file){const i=n-1,tx=N[i*2+1]*E,ty=-N[i*2]*E;LA[i*2]+=tx;LA[i*2+1]+=ty;LB_[i*2]+=tx;LB_[i*2+1]+=ty}forme(c,n);
  /* le cerne des ventouses entre dans le même remplissage (tourné dans le même sens que la chair) */
  if(vent)for(let j=0;j<m;j++){const[x,y,r,a]=cs[j];c.moveTo(x+Math.cos(a)*(r*.62+E),y+Math.sin(a)*(r*.62+E));c.ellipse(x,y,r*.62+E,r+E,a,0,-TAU,true)}c.fillStyle=C.encre;c.fill();
  /* bout rond : le bras tourne derrière la fonte */const rond=(k,col,a0=0,a1=TAU)=>{if(!o.rond)return;c.fillStyle=col;c.beginPath();c.arc(p[0],p[1],EP[0]*k+(k>1?E:0),a0,a1);c.fill()};rond(1.0001,C.encre);const b2=(k,col,a0=0,a1=TAU)=>{if(!o.rond2)return;c.fillStyle=col;c.beginPath();c.arc(p[n*2-2],p[n*2-1],EP[n-1]*k+(k>1?E:0),a0,a1);c.fill()};b2(1.0001,C.encre);
  bord(p,n,()=>1,LA);bord(p,n,()=>-1,LB_);forme(c,n);c.fillStyle=C.base;c.fill();rond(1,C.base);b2(1,C.base);b2(1,C.ombre,.15,PI-.15);rond(1,C.ombre,.15,PI-.15);
  /* l'ombre : le côté opposé à la lumière, qui passe d'un bord à l'autre sans saut */
  if(w0>=6){c.beginPath();cote(c,p,n,0,.95);c.fillStyle=C.ombre;c.fill()}
  if(w0>10){c.beginPath();cote(c,p,n,.2,.5);c.fillStyle=C.nuit;c.fill()}
  bord(p,n,i=>KL[i]*.62+.16+.24*TM[i+3],LA);bord(p,n,i=>KL[i]*.62-.16-.24*TM[i+11],LB_);forme(c,n);c.fillStyle=C.clair;c.fill();
  if(w0<6)return void(c.globalAlpha=g);
  const k=Math.max(3,Math.ceil(n*.82));/* reflet posé au pinceau : il s'épaissit, se casse, repart */const pl=i=>VI[i]*EP[i]>.55||VI[i]*EP[i]<-.55?0:.15;/* pas de reflet dans un pli */bord(p,k,i=>KL[i]*.72+pl(i)*TM[i],LA);bord(p,k,i=>KL[i]*.72-pl(i)*TM[i+7],LB_);forme(c,k);c.fillStyle=C.vif;c.fill();
  /* liseré : les bandes fines s'en passent */
  if(w0>=10){c.beginPath();let f=1;for(let i=1;i<n-1;i++){const s=KL[i]>=0?1:-1;if(Math.abs(KL[i])<.25||Math.abs(VI[i]*EP[i])>.55){f=1;continue}const x=p[i*2]+N[i*2]*EP[i]*.93*s,y=p[i*2+1]+N[i*2+1]*EP[i]*.93*s;f?c.moveTo(x,y):c.lineTo(x,y);f=0}c.lineJoin='bevel';c.lineCap='butt';c.strokeStyle=C.lis;c.globalAlpha=g*(o.al??1)*.75;c.lineWidth=Math.max(.7,w0*.05);c.stroke();c.globalAlpha=g*(o.al??1)}
  if(vent&&m){c.beginPath();for(let j=0;j<m;j++){const[x,y,r,a]=cs[j];c.moveTo(x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62);c.ellipse(x,y,r*.62,r,a,0,TAU)}c.fillStyle=C.vent;c.fill();
    c.beginPath();for(let j=0;j<m;j++){const[x,y,r,a]=cs[j],q=x+Math.cos(a)*r*.12,z=y+Math.sin(a)*r*.12;c.moveTo(q+Math.cos(a)*r*.34,z+Math.sin(a)*r*.34);c.ellipse(q,z,r*.34,r*.58,a,0,TAU)}c.fillStyle=C.ventO;c.fill()}
  c.globalAlpha=g};
/* bras qui se tient par la racine : cap a0, longueur L, courbure k(u) (radians par longueur) ; le cap s'intègre, la pointe peut s'enrouler */
const TB=[];for(let i=0;i<14;i++)TB.push(new Float32Array(M*2));let it=0;NV.tampon=()=>TB[it=(it+1)%14];
NV.pousse=(x,y,a0,L,n,k,out)=>{const p=out||NV.tampon(),d=L/(n-1);let a=a0;p[0]=x;p[1]=y;for(let i=1;i<n;i++){const u=i/(n-1);a+=k(u)/(n-1);p[i*2]=p[i*2-2]+Math.cos(a)*d;p[i*2+1]=p[i*2-1]+Math.sin(a)*d}return p};
/* échantillonne une Bézier, avec une onde qui voyage et reste nulle aux deux bouts */
NV.courbe=(q,n,amp,f,ph,out)=>{const p=out||NV.tampon();for(let i=0;i<n;i++){const u=i/(n-1),v=1-u,a=v*v*v,b=3*v*v*u,d=3*v*u*u,e=u*u*u,x=a*q[0][0]+b*q[1][0]+d*q[2][0]+e*q[3][0],y=a*q[0][1]+b*q[1][1]+d*q[2][1]+e*q[3][1];
    let tx=3*v*v*(q[1][0]-q[0][0])+6*v*u*(q[2][0]-q[1][0])+3*u*u*(q[3][0]-q[2][0]),ty=3*v*v*(q[1][1]-q[0][1])+6*v*u*(q[2][1]-q[1][1])+3*u*u*(q[3][1]-q[2][1]);const l=Math.hypot(tx,ty)||1,w=amp?amp*Math.sin(PI*u)*Math.sin(u*f-ph):0;p[i*2]=x-ty/l*w;p[i*2+1]=y+tx/l*w}return p};
})();
