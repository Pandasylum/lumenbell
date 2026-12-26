/* ================= Le Premier, en grand : ses pas, son manteau, sa chaîne =================
   Tout vit dans la perspective de la salle : une unité = son unité à lui (il mesure 190), X à droite, h en hauteur, Z vers nous.
   Le manteau et la chaîne sont calculés une fois, par petits pas, depuis le début de la scène (poids, retard, sol, marches, siège), puis relus : on peut toujours s'arrêter et revenir. */
const MA=(()=>{const {T,cl,lp,poly,ligne}=K6,U=1.18/.924,TAU=Math.PI*2,HZ=(i,s)=>{const v=Math.sin(i*127.1+s*311.7)*43758.5453;return v-Math.floor(v)},sm=x=>{x=cl(x);return x*x*(3-2*x)},w=(t,a,b)=>cl((t-a)/(b-a));
const ecran=p=>SL.pj(p[0]*U,p[1]*U,p[2]*U);/* → [x, y, échelle] */
const EST=SL.EC.map(v=>v/U),sol=(x,z)=>{const d=Math.hypot(x-EST[0],z-EST[1])*U;return(d<112?28:d<150?14:0)/U};
/* ---------- ses pas ---------- pl : [t départ, t pose, x, z] pour un pied ; il décolle le talon, passe, pose le talon, déroule */
const TOE=-28,TAL=12,tour=th=>{const p=th<0?TOE:TAL;return[p-p*Math.cos(th),-p*Math.sin(th)]};
const courbe=(K,t)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0])return lp(K[i-1][1],K[i][1],sm((t-K[i-1][0])/(K[i][0]-K[i-1][0])));return K[K.length-1][1]};
function pied(L,t){let q=L[0],th=0,x=q[0],z=q[1],h=sol(x,z);const N=L.length;for(let i=1;i<N;i++){const [a,b,X,Z,lev]=L[i],d=b-a,x0=i>1?L[i-1][2]:L[0][0],z0=i>1?L[i-1][3]:L[0][1],fort=(L.roule||1)*Math.min(1,Math.hypot(X-x0,Z-z0)/45);
  if(t<a-.36)break;const ha=sol(x0,z0),hb=sol(X,Z);if(t<a){th=-.5*fort*sm(w(t,a-.36,a));x=x0;z=z0;h=ha;break}
  if(t<b){const u=(t-a)/d,e=sm(Math.pow(u,1.05));x=lp(x0,X,e);z=lp(z0,Z,e);h=lp(ha,hb,ha>hb?sm(w(u,.42,1)):sm(w(u,0,.5)))+(lev||6)*Math.sin(Math.PI*u);th=fort*courbe([[0,-.5],[.34,-.3],[.68,.06],[1,.24]],u);break}
  x=X;z=Z;h=hb;if(t<b+.17)th=.24*fort*(1-sm(w(t,b,b+.17)))}
 return{x,z,h,th}}
/* ---------- un corps qui avance ---------- F.L : pieds loin et près ; F.B(t) : le bassin quand il se lève, sinon porté par les jambes ; F.q(t) : le reste de la pose */
function bake(F){const HZ_=60,n=Math.ceil((F.len+.1)*HZ_),brut=[];for(let i=0;i<=n;i++){const t=i/HZ_,A=pied(F.L[0],t),Z=pied(F.L[1],t);brut.push([A,Z,(A.x+Z.x)/2,(A.z+Z.z)/2])}
 /* le corps ne s'arrête jamais tout à fait entre deux pas : son poids le porte */const moy=(k,i,r)=>{let s=0,g=0;for(let j=-r;j<=r;j++){const v=1+Math.cos(Math.PI*j/(r+1));s+=v*brut[Math.max(0,Math.min(n,i+j))][k];g+=v}return s/g};
 const R=[];for(let i=0;i<=n;i++){const [A,Z]=brut[i];R.push({A,Z,x:moy(2,i,17),z:moy(3,i,17)})}
 for(const r of R){let H=-1e9;for(const [f,dh] of [[r.A,-8],[r.Z,11]]){const o=tour(f.th),dx=f.x+o[0]-(r.x+dh+3),y=(f.h)+14-o[1];H=Math.max(H,-(y+Math.sqrt(Math.max(400,95*95-dx*dx))))}r.hb=H-6}
 for(let i=0;i<=n;i++){let s=0,g=0;for(let j=-7;j<=7;j++){const v=1+Math.cos(Math.PI*j/8);s+=v*R[Math.max(0,Math.min(n,i+j))].hb;g+=v}R[i].by=s/g}
 return{HZ:HZ_,n,R}}
const lire=(b,t)=>{const f=cl(t*b.HZ/b.n)*b.n,i=Math.min(b.n-1,Math.floor(f)),k=f-i,a=b.R[i],z=b.R[i+1];return{x:lp(a.x,z.x,k),z:lp(a.z,z.z,k),by:lp(a.by,z.by,k)}};
/* la pose complète à l'instant t : bassin (monde), buste, pieds dans son repère, mains */
function pose(F,t){const g=lire(F.b,t),A=pied(F.L[0],t),Z=pied(F.L[1],t),q=F.q(t),k=q.siege,bx=lp(3+q.bx,q.sx,k),by=lp(g.by+q.by,q.sy-sol(F.L[0][0],F.L[0][1]),k),a=lp(-.1,-.03,k)+q.a;
 const O=ecran([g.x,0,g.z]),s=O[2]*U,loc=f=>{const p=ecran([f.x,f.h,f.z]),o=tour(f.th);return[(p[0]-O[0])/s+o[0],(p[1]-O[1])/s+o[1],f.th]};
 return{t,q,g,O,s,bx,by,a,S:k,pl:loc(A),pp:loc(Z),V:(x,y,z)=>{const e=q.ec||0,h=Math.min(68,Math.max(0,-y)),r=-y-h,m=a+e*h/136,n=a+e*h/68;return[g.x+bx+h*Math.sin(m)+r*Math.sin(n)+x*Math.cos(n),-(by-h*Math.cos(m)-r*Math.cos(n)+x*Math.sin(n)),g.z+(z||0)]}}}
/* ---------- le manteau ---------- NB brins, NN points par brin, de l'épaule loin, par le dos, à l'épaule près */
const NB=21,NN=22,DT=1/120;
const col=v=>{const a=lp(-2.75,1.05,v);/* tour des épaules, vu de dessus */const x=8+24*Math.cos(a*.5-.05)*(1-.55*Math.abs(a/2.75)**3),z=lp(-23,19,Math.pow(v,.9));return[lp(lp(-15,x,sm(v*2.2)),15,sm((v-.72)/.28)),-66-4*Math.sin(Math.PI*v),z+3*v*v]};
const longueur=v=>lp(172,268,Math.pow(Math.sin(Math.PI*cl(v*.86+.07)),1.4));/* la traîne est au milieu du dos */
function tisse(F){const pts=NB*NN,X=new Float64Array(pts*3),P=new Float64Array(pts*3),id=(i,j)=>(i*NN+j)*3,ancre=(t)=>{const p=pose(F,t);p.C=[];for(let i=0;i<NB;i++){const c=col(i/(NB-1));p.C.push(p.V(c[0],c[1],c[2]))}return p};
 const L=[];for(let i=0;i<NB;i++)L.push(longueur(i/(NB-1))/(NN-1));const larg=(i,j)=>{const a=col(i/(NB-1)),b=col((i+1)/(NB-1)),d=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);return lp(d*1.05,23,Math.pow(j/(NN-1),.85))};
 let p=ancre(0);for(let i=0;i<NB;i++)for(let j=0;j<NN;j++){const k=id(i,j),c=p.C[i];/* assis, il l'a étalé : du siège sur les marches, vers nous et derrière lui */const v=i/(NB-1),d=j*L[i];X[k]=P[k]=c[0]+Math.min(d*.34,34);X[k+1]=P[k+1]=c[1]-Math.max(0,d-30)*.55;X[k+2]=P[k+2]=c[2]+Math.min(d*.3,16)*v}
 /* la chaîne */const NC=46,cx=new Float64Array(NC*3),cp=new Float64Array(NC*3),bout=[SL.TROU[0]/U,2,(1100-1100*132/(SL.TROU[1]-330))/U],ep=q=>q.V(31,-74,8);{const e=ep(p);for(let i=0;i<NC;i++)for(let d=0;d<3;d++)cx[i*3+d]=cp[i*3+d]=lp(e[d],bout[d],i/(NC-1))}
 const PRE=2.5,n=Math.round((F.len+PRE)/DT),FR=30,out=[],G=760;
 for(let s=0;s<=n;s++){const t=s*DT-PRE;p=ancre(Math.max(0,t));const siege=p.S>.02,ouvre=sm(w(t,F.debout-.4,F.debout+2.4)),hx=p.V(0,0,0),dais=28/U,air=.9972;
  for(let k=0;k<pts*3;k+=3){for(let d=0;d<3;d++){const v=Math.max(-4,Math.min(4,(X[k+d]-P[k+d])*air));P[k+d]=X[k+d];X[k+d]+=v}X[k+1]-=G*DT*DT;/* l'air de la salle */X[k]+=Math.sin(t*1.1+k*.013)*2.2*DT*DT*(k/3%NN)}
  for(let it=0;it<9;it++){for(let i=0;i<NB;i++){let k=id(i,0);X[k]=p.C[i][0];X[k+1]=p.C[i][1];X[k+2]=p.C[i][2];for(let j=1;j<NN;j++){const a=id(i,j-1),b=id(i,j),x=X[b]-X[a],y=X[b+1]-X[a+1],z=X[b+2]-X[a+2],d=Math.hypot(x,y,z)||1,e=(d-L[i])/d*(j===1?1:.5),f=j===1?0:e;X[b]-=x*e;X[b+1]-=y*e;X[b+2]-=z*e;X[a]+=x*f;X[a+1]+=y*f;X[a+2]+=z*f}}
   for(let i=0;i<NB-1;i++)for(let j=1;j<NN;j++){const a=id(i,j),b=id(i+1,j),x=X[b]-X[a],y=X[b+1]-X[a+1],z=X[b+2]-X[a+2],d=Math.hypot(x,y,z)||1,l=larg(i,j),e=d>l?(d-l)/d*.4:d<l*.82?(d-l*.82)/d*.22:0;X[a]+=x*e;X[a+1]+=y*e;X[a+2]+=z*e;X[b]-=x*e;X[b+1]-=y*e;X[b+2]-=z*e}
   for(let k=0;k<pts*3;k+=3){/* le corps, le siège, le sol */const y=X[k+1],top=hx[1]+58,bas=ouvre*cl((hx[1]+30-y)/130),x0=hx[0]+lp(6,36,bas),dx=(X[k]-x0)/lp(21,56,bas),dz=(X[k+2]-hx[2])/lp(17,30,bas),r=dx*dx+dz*dz;if(y<top&&r<1){const e=1/Math.sqrt(r||1e-4);const ex=(X[k]-x0)*(Math.min(e,3)-1),ez=(X[k+2]-hx[2])*(Math.min(e,3)-1);X[k]+=ex;X[k+2]+=ez;P[k]+=ex*.9;P[k+2]+=ez*.9}
    if(siege||p.t<F.debout){const a=EST[0]-30,b=EST[0]+46,c=EST[1]-34,e=EST[1]+22,H=dais+44;if(X[k]>a&&X[k]<b&&X[k+2]>c&&X[k+2]<e&&y<H&&y>dais){/* il sort par la face la plus proche */const u=H-y,v=e-X[k+2],w_=X[k]-a;if(u<=v&&u<=w_){X[k+1]=H;P[k+1]=H;P[k]+=(X[k]-P[k])*.2;P[k+2]+=(X[k+2]-P[k+2])*.2}else if(v<=w_){X[k+2]=e;P[k+2]=e}else{X[k]=a;P[k]=a}}}
    {/* lourd, tenu aux épaules : le dos du manteau reste dans son dos */const v=(k/3/NN|0)/(NB-1),q=k/3%NN;if(q>1){const m=hx[0]+lp(-32,8+40*bas,sm(v/.4)),d=m-X[k];if(d>0){X[k]+=d*.3;P[k]+=d*.29}}}
    const h=sol(X[k],X[k+2])+.6+.9*((k/3/NN|0)%2);if(X[k+1]<h){X[k+1]=h;if(it===6){P[k]=lp(P[k],X[k],.16);P[k+2]=lp(P[k+2],X[k+2],.16);P[k+1]=h}}}}
  /* chaîne : elle glisse dans le collier, la bête en garde le mou */const e=ep(p);{/* elle passe sur le bord du collier, du côté où il est */const r=(SL.TROU[2]-4)/U;bout[0]=SL.TROU[0]/U+Math.max(-r,Math.min(r,(e[0]-SL.TROU[0]/U)*.5))}const D=(Math.hypot(e[0]-bout[0],e[1]-bout[1],e[2]-bout[2])*1.03+lp(74,2,sm(w(t,F.debout+1,F.arrive))))/(NC-1);for(let i=0;i<NC*3;i+=3){for(let d=0;d<3;d++){const v=(cx[i+d]-cp[i+d])*.993;cp[i+d]=cx[i+d];cx[i+d]+=v}cx[i+1]-=G*1.3*DT*DT}
  for(let it=0;it<26;it++){for(let d=0;d<3;d++){cx[d]=e[d];cx[(NC-1)*3+d]=bout[d]}for(let q=1;q<NC;q++){const i=it%2?NC-q:q,a=i*3-3,b=i*3,x=cx[b]-cx[a],y=cx[b+1]-cx[a+1],z=cx[b+2]-cx[a+2],d=Math.hypot(x,y,z)||1,f=(d-D)/d,wa=i===1?0:i===NC-1?1:.5;cx[a]+=x*f*wa;cx[a+1]+=y*f*wa;cx[a+2]+=z*f*wa;cx[b]-=x*f*(1-wa);cx[b+1]-=y*f*(1-wa);cx[b+2]-=z*f*(1-wa)}
   for(let i=3;i<NC*3-3;i+=3){const h=sol(cx[i],cx[i+2])+1.6;if(cx[i+1]<h){cx[i+1]=h;if(it===25){cp[i]=lp(cp[i],cx[i],.12);cp[i+2]=lp(cp[i+2],cx[i+2],.12);cp[i+1]=h}}}/* elle ne se plie pas en paquet : un maillon garde ses distances avec le second */for(let i=1;i<NC-2;i++){const a=i*3-3,b=i*3+3,x=cx[b]-cx[a],y=cx[b+1]-cx[a+1],z=cx[b+2]-cx[a+2],d=Math.hypot(x,y,z)||1,f=d<D*1.75?(d-D*1.75)/d*.3:0;if(i>1){cx[a]+=x*f;cx[a+1]+=y*f;cx[a+2]+=z*f}if(i<NC-3){cx[b]-=x*f;cx[b+1]-=y*f;cx[b+2]-=z*f}}}
  if(t>=-1e-6&&Math.round(t/DT)%(120/FR)===0)out.push([Float32Array.from(X),Float32Array.from(cx)])}
 return{FR,out,NC}}
const image=(b,t,q)=>{const f=Math.max(0,Math.min(b.out.length-1.001,t*b.FR)),i=Math.floor(f),k=f-i,A=b.out[i][q],Z=b.out[i+1][q],n=A.length/3,R=[];for(let j=0;j<n;j++)R.push(ecran([lp(A[j*3],Z[j*3],k),lp(A[j*3+1],Z[j*3+1],k),lp(A[j*3+2],Z[j*3+2],k)]));return R};
const monde=(b,t)=>{const i=Math.max(0,Math.min(b.out.length-1,Math.round(t*b.FR)));return b.out[i][0]};
/* hauteur d'un point de l'étoffe au-dessus de la pierre */
const haut=(M,i,j)=>{const q=(i*NN+j)*3;return M[q+1]-sol(M[q],M[q+2])};
/* la traîne couchée : une seule nappe épaisse, bordée d'or, au lieu de plis écrasés vus par la tranche */
function traine(c,E,M,sc){const P=[];for(let i=0;i<NB;i++)for(let j=NN>>1;j<NN;j++){const k=1-cl((haut(M,i,j)-3)/6);if(k>0){const p=E[i*NN+j];P.push([p[0],p[1]+1.2*sc],[p[0],p[1]-3.4*sc*k])}}
 if(P.length<8)return;P.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const bord=L=>{const H=[];for(const p of L){while(H.length>1){const a=H[H.length-2],b=H[H.length-1];if((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])>0)break;H.pop()}H.push(p)}return H};
 const haute=bord(P),basse=bord(P.slice().reverse()),y0=Math.min(...haute.map(p=>p[1])),y1=Math.max(...basse.map(p=>p[1])),g=c.createLinearGradient(0,y0,0,y1+.01);g.addColorStop(0,T('ivoire',.74));g.addColorStop(.55,T('ivoire',.56));g.addColorStop(1,T('ivoire',.3));
 c.lineJoin='round';poly(c,haute.concat(basse),g);ligne(c,basse,T('or7',.3),2.8*sc);ligne(c,basse.map(p=>[p[0],p[1]-.6*sc]),T('or7',.76),1.4*sc)}
/* peindre le manteau : la doublure d'abord (ce qui nous tourne le dos), l'étoffe ensuite ; chaque lé prend la lumière selon son sens */
/* près du sol l'étoffe est lourde : aucune pointe ne tient debout, chaque point rejoint ses voisins */
function pose_(E,M){for(let n=0;n<4;n++){const R=E.map(p=>p.slice());for(let i=0;i<NB;i++)for(let j=NN>>1;j<NN;j++){const k=sm(1-(haut(M,i,j)-8)/26);if(k<=0)continue;let y=0,g=0;for(const [a,b] of [[i-1,j],[i+1,j],[i,j-1],[i,j+1],[i-2,j],[i+2,j]])if(a>=0&&a<NB&&b>=0&&b<NN){y+=R[a*NN+b][1];g++}E[i*NN+j][1]=lp(R[i*NN+j][1],Math.max(R[i*NN+j][1],y/g),k*.8)}}return E}
function peint(c,F,t){const M=monde(F.t,t),E=pose_(image(F.t,t,0),M),e=(i,j)=>E[i*NN+j],sc=e(8,0)[2],ench=[],envers=[];
 for(let i=0;i<NB-1;i++){/* chaque lé, coupé là où il se retourne : pendu on voit la doublure, couché on voit l'étoffe */const S=[];for(let j=0;j<NN-1;j++){const A=e(i,j),B_=e(i+1,j),C=e(i,j+1),D=e(i+1,j+1);S.push((B_[0]-A[0])*(C[1]-A[1])-(B_[1]-A[1])*(C[0]-A[0])+(B_[0]-D[0])*(D[1]-C[1])-(B_[1]-D[1])*(D[0]-C[0]));/* couché, on n'en voit que le dessus */if(S[j]>0&&Math.max(haut(M,i,j),haut(M,i,j+1),haut(M,i+1,j),haut(M,i+1,j+1))<12)S[j]=-S[j]}
  const run=[];let a=0;for(let j=1;j<=NN-1;j++)if(j===NN-1||(S[j]>0)!==(S[a]>0)){let s=0;for(let k=a;k<j;k++)s+=S[k];if(s>0){/* couché au sol, on n'en voit que le dessus */let H=0;for(let k=a;k<=j;k++){const q=(i*NN+k)*3;H=Math.max(H,M[q+1]-sol(M[q],M[q+2]))}if(H<5)s=-s}run.push([a,j,s]);a=j}/* un repli minuscule suit son voisin */for(let k=run.length-1;k>=0;k--)if(run.length>1&&(run[k][1]-run[k][0]<3||Math.abs(run[k][2])<24*sc)){const v=k?k-1:1,r=run[k],n=run[v];run[v]=[Math.min(r[0],n[0]),Math.max(r[1],n[1]),Math.abs(r[2])>Math.abs(n[2])?r[2]:n[2]];run.splice(k,1)}
  for(const [a,b,s] of run)ench.push({i,a,b,dos:s>0});envers.push(run.length?run[run.length-1][2]>0:false)}
 for(const pass of [1,0]){if(!pass)traine(c,E,M,sc);for(const {i,a,b,dos} of ench){if((dos?1:0)!==pass)continue;const D=[],G=[];for(let j=a;j<=b;j++){D.push(e(i,j));G.push(e(i+1,j))}
  const n=b-a,m=[(D[0][0]+G[0][0])/2,(D[0][1]+G[0][1])/2],z=[(D[n][0]+G[n][0])/2,(D[n][1]+G[n][1])/2],g=c.createLinearGradient(m[0],m[1],z[0]+.01,z[1]+.01),s=dos?-1:1;
  for(let k=0;k<=n;k+=Math.max(1,Math.min(2,n-k||1))){const J=Math.min(a+k,NN-2),u=k/n,p=(i*NN+J)*3,q=((i+1)*NN+J)*3,d=(i*NN+J+1)*3,ux=M[q]-M[p],uy=M[q+1]-M[p+1],uz=M[q+2]-M[p+2],vx=M[d]-M[p],vy=M[d+1]-M[p+1],vz=M[d+2]-M[p+2];let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;
   const pl=(i%2?.09:-.07)*Math.min(1,J/NN*2.5),li=Math.max(0,s*(-.42*nx+.84*nz)+.5*Math.abs(ny)),v=.1*J/NN;g.addColorStop(cl(u),dos?T('nuit',cl(.2+.26*li+pl)):T('ivoire',cl(.3+.52*li+pl-v)))}
  c.fillStyle=g;c.strokeStyle=g;c.lineWidth=.8*sc;c.lineJoin='round';c.beginPath();D.forEach((p,j)=>j?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));for(let j=n;j>=0;j--)c.lineTo(G[j][0],G[j][1]);c.closePath();c.fill();c.stroke();
  const LI=dos?[]:D.slice(a?0:2).filter((p,k)=>{const q=(i*NN+a+(a?0:2)+k)*3;return M[q+1]-sol(M[q],M[q+2])>3});if(LI.length>1)ligne(c,LI,T('ivoire',i%2?.96:.2,i%2?.5:.42),(i%2?1:1.3)*sc)}}
 /* l'ourlet : galon d'or dans l'étoffe, un liseré bleu au bord */const b0=[],b1=[],b2=[];for(let i=0;i<NB;i++){const A=e(i,NN-1),B_=e(i,NN-2);b0.push(A);b1.push([lp(A[0],B_[0],.5),lp(A[1],B_[1],.5)]);b2.push([lp(A[0],B_[0],.85),lp(A[1],B_[1],.85)])}
 for(let i=0;i<NB-1;i++){if(envers[i]||haut(M,i,NN-1)<5||haut(M,i+1,NN-1)<5)continue;poly(c,[b1[i],b1[i+1],b2[i+1],b2[i]],T('or7',i%2?.72:.44));ligne(c,[b0[i],b0[i+1]],T('nuit',.4),1.6*sc)}
 const P=[];for(let j=0;j<NN;j++)P.push(e(NB-1,j));ligne(c,P,T('or7',.3),2.6*sc);ligne(c,P.map(p=>[p[0]-.5*sc,p[1]]),T('or7',.78),1.3*sc)}
/* l'ombre du manteau et de l'homme, couchée sur la pierre */
function ombre(c,F,t){const E=image(F.t,t,0),M=monde(F.t,t),L=[];for(let i=0;i<NB;i++){const k=(i*NN+NN-1)*3;L.push(ecran([M[k]+M[k+1]*.25,sol(M[k],M[k+2]),M[k+2]+M[k+1]*.5]))}const p=pose(F,t);c.fillStyle='rgba(8,9,28,.42)';c.beginPath();c.ellipse(p.O[0]+p.bx*.4*p.s,ecran([p.g.x,sol(p.g.x,p.g.z),p.g.z])[1]+1,58*p.s,6.5*p.s,0,0,TAU);c.fill();for(const f of [pied(F.L[0],t),pied(F.L[1],t)]){/* chaque semelle a son ombre, sur la marche où elle est */const y=sol(f.x,f.z),e=ecran([f.x-7,y,f.z]),k=1-cl((f.h-y)/16)*.6;c.fillStyle=`rgba(14,10,34,${.62*k})`;c.beginPath();c.ellipse(e[0]+2,e[1]+1.5,31*p.s*k,4.6*p.s*k,0,0,TAU);c.fill()}if(t<F.debout+1.9)return;c.fillStyle='rgba(18,12,46,.34)';c.beginPath();L.forEach((q,i)=>i?c.lineTo(q[0],q[1]+2):c.moveTo(q[0],q[1]+2));c.closePath();c.fill()}
const file=(F,t)=>image(F.t,t,1);
/* la lanterne : un vrai balancier, poussé par sa main */
function balance(F){const n=Math.round(F.len*120),A=[];let a=0,v=0,m1=null,m2=null;for(let i=0;i<=n;i++){const p=pose(F,i/120),x=p.g.x+p.q.x;if(m2!=null){const acc=(x-2*m1+m2)*14400;v+=(-26*Math.sin(a)-cl(Math.abs(acc)/500)*Math.sign(acc)*2.9-1.8*v)/120;a+=v/120}m2=m1;m1=x;A.push(a)}return t=>A[Math.max(0,Math.min(n,Math.round(t*120)))]}
function monter(F){F.b=bake(F);F.t=tisse(F);F.bal=balance(F);return F}
return{U,ecran,sol,pied,pose,monter,peint,ombre,file,EST,sm,w,courbe}})();
