/* Les bras et la cape du Premier, en volume. Il regarde à gauche ; la lune vient du même côté que son regard. À placer après K6, K7 et MN, avant PR.
   Un membre est un fuseau : bandes dans sa longueur, chacune à la lumière de sa pente, puis lames et bagues qui en font le tour. Même longueur d'os des deux côtés ; pr (proche) ou loin ne change que l'échelle et le ton. */
const BR7=(()=>{const {T,lp,cl,bz,TAU,poly}=K6;
 const LX=-.62,LY=-.5,LZ=.6,PR_=1.1,LO=.94,HAUT=33,BAS=31;
 /* la pose : le poignet reste à portée, le coude plie vers le bas et l'arrière */
 const tend=(S,H,k)=>{const m=(HAUT+BAS)*k*.985,d=Math.hypot(H[0]-S[0],H[1]-S[1]);return d<=m?H:[S[0]+(H[0]-S[0])*m/d,S[1]+(H[1]-S[1])*m/d]};
 const coude=(S,H,k,pli=-1)=>{const a=HAUT*k,b=BAS*k,d=Math.max(Math.abs(a-b)+.5,Math.min(a+b-.01,Math.hypot(H[0]-S[0],H[1]-S[1]))),g=Math.atan2(H[1]-S[1],H[0]-S[0])+pli*Math.acos(cl((a*a+d*d-b*b)/(2*a*d)*.5+.5)*2-1);return[S[0]+Math.cos(g)*a,S[1]+Math.sin(g)*a]};
 const axe=(A,Z)=>{const l=Math.hypot(Z[0]-A[0],Z[1]-A[1])||1,u=[(Z[0]-A[0])/l,(Z[1]-A[1])/l],n=[-u[1],u[0]];return{l,u,n,p:(k,s)=>[A[0]+u[0]*l*k+n[0]*s,A[1]+u[1]*l*k+n[1]*s]}};
 /* ton d'un point du tour d'un fuseau : s de -1 à 1 */
 const jour=(n,s)=>{const z=Math.sqrt(Math.max(0,1-s*s));return Math.max(0,(n[0]*s*LX+n[1]*s*LY)+z*LZ)};
 /* un fuseau de u0 à u1, demi-largeur w(u) ; ses bouts bombés de b */
 function fuseau(c,X,u0,u1,w,r,v,o={}){const N=o.n||9,M=8,b=o.b||0,pt=(u,s)=>{const q=X.p(u,s*w(u));const e=b*(1-s*s);return[q[0]+X.u[0]*e,q[1]+X.u[1]*e]},bout=[];
  for(let i=0;i<=M;i++)bout.push(pt(lp(u0,u1,i/M),-1));for(let i=1;i<=6;i++)bout.push(pt(u1,-1+i/3));for(let i=M;i>=0;i--)bout.push(pt(lp(u0,u1,i/M),1));for(let i=5;i>0;i--)bout.push(pt(u0,-1+i/3));
  c.lineJoin='round';c.strokeStyle=T(r,.03,.9);c.lineWidth=1.6;c.beginPath();bout.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.stroke();c.save();c.clip();
  for(let i=0;i<N;i++){const s0=-1+2*i/N-.02,s1=-1+2*(i+1)/N+.02,j=jour(X.n,(s0+s1)/2),A=[],Z=[];for(let k=0;k<=M;k++){const u=lp(u0,u1,k/M);A.push(pt(u,s0*1.04));Z.push(pt(u,s1*1.04))}poly(c,A.concat(Z.reverse()),T(r,v-.13+.4*j))}
  c.restore()}
 /* ce qui fait le tour : une bague en arc */
 function bague(c,X,u,w,h,r,v,b){const N=8;for(let i=0;i<N;i++){const s0=-1+2*i/N,s1=-1+2*(i+1)/N+.03,q=(s,d)=>{const p=X.p(u,s*w),e=b*(1-s*s)+d;return[p[0]+X.u[0]*e,p[1]+X.u[1]*e]};poly(c,[q(s0,0),q(s1,0),q(s1,h),q(s0,h)],T(r,v-.24+.7*jour(X.n,(s0+s1)/2)))}}
 const lame=(c,X,u,w,b)=>{bague(c,X,u,w,1.5,'acier7',.02,b);const X2={...X,p:(k,s)=>{const p=X.p(k,s);return[p[0]+X.u[0]*1.5,p[1]+X.u[1]*1.5]}};bague(c,X2,u,w,1.1,'acier7',.62,b)};
 /* le haut : la manche, puis la plate du bras, deux lames */
 function haut(c,S,E,k,v){const X=axe(S,E);fuseau(c,X,0,1.04,u=>k*(10.8-1.6*u+.9*Math.sin(u*Math.PI)),'nuit',v-.1,{b:2});
  fuseau(c,X,.3,.86,u=>k*(11.4-1.4*u),'acier7',v,{b:2.6*k});lame(c,X,.46,k*10.8,2.6*k);lame(c,X,.66,k*10.5,2.6*k)}
 /* la cubitière : une coque qui suit la pointe du coude, son aile en éventail, un rivet */
 function cubitiere(c,S,E,H,k,v){const a=Math.atan2(E[1]-S[1],E[0]-S[0]),b=Math.atan2(H[1]-E[1],H[0]-E[0]),d=Math.atan2(Math.sin(b-a),Math.cos(b-a)),m=a+d/2,dehors=d>=0?-1:1,R=k*10;c.save();c.translate(E[0],E[1]);c.rotate(m);const n=[Math.cos(m+Math.PI/2),Math.sin(m+Math.PI/2)];
  const lum=(x,y)=>{const l=Math.hypot(x,y)||1;return((x*Math.cos(m)-y*Math.sin(m))*LX+(x*Math.sin(m)+y*Math.cos(m))*LY)/l},D=dehors;
  /* la plaque : une pointe au coude, deux ailes qui couvrent le haut et le bas du bras ; pans francs, une arête au milieu */
  const C=[[-1.06,.2],[-.8,-.62],[0,-.86],[.8,-.62],[1.06,.2],[.62,.86],[0,1.3],[-.62,.86]].map(p=>[p[0]*R*.92,p[1]*R*.86*D]),O=[0,.16*R*D];
  poly(c,C.map(p=>[p[0]*1.12,p[1]*1.12]),T('acier7',.02));C.forEach((a,i)=>{const b=C[(i+1)%C.length];poly(c,[O,a,b],T('acier7',v-.02+.3*lum((a[0]+b[0])/2,(a[1]+b[1])/2)));c.strokeStyle=T('acier7',v-.02+.3*lum((a[0]+b[0])/2,(a[1]+b[1])/2));c.lineWidth=.5;c.stroke()});
  /* le dôme au centre, fondu dans la plaque */const K=C.map(p=>[O[0]+(p[0]-O[0])*.52,O[1]+(p[1]-O[1])*.52]);K.forEach((a,i)=>{const b=K[(i+1)%K.length];poly(c,[O,a,b],T('acier7',v+.12+.2*lum((a[0]+b[0])/2,(a[1]+b[1])/2)))});
  /* l'arête prise par la lune */c.lineCap='round';c.strokeStyle=T('acier7',v+.34,.8);c.lineWidth=1.1;c.beginPath();c.moveTo(-R*.6,O[1]*.6);c.quadraticCurveTo(0,O[1]*2.2,R*.6,O[1]*.6);c.stroke();c.strokeStyle=T('or7',v+.04);c.lineWidth=1.3;c.beginPath();C.slice(4).concat([C[0]]).forEach((p,i)=>i?c.lineTo(p[0]*.96,p[1]*.96):c.moveTo(p[0]*.96,p[1]*.96));c.stroke();c.restore()}
 /* l'avant-bras : plus fort près du coude, le galon au poignet */
 function canon(c,E,H,k,v){const X=axe(E,H),w=u=>k*(9.7-2.9*u+.9*Math.sin(Math.min(1,u*1.5)*Math.PI));fuseau(c,X,.06,.94,w,'acier7',v,{b:2.2*k});lame(c,X,.34,w(.34),2.2*k);lame(c,X,.58,w(.58),2.2*k);bague(c,X,.86,w(.86)*1.09,1,'acier7',.02,2.2*k);bague(c,X,.88,w(.88)*1.1,3.4*k,'or7',v-.02,2.2*k)}
 /* la main au bout, souple : un petit squelette dans l'espace, x vers les doigts, y vers le pouce, z vers le dos.
    Le bras dit s'il est proche (s 1) ou lointain (s -1), donc quelle main c'est ; r, le tour de l'avant-bras, dit la face que l'on voit : 0 le dos, ±PI la paume, PI/2 la tranche côté pouce, -PI/2 la tranche côté petit doigt.
    La place du pouce s'en déduit, jamais réglée à la main ; les jointures ne se voient que sur le dos, les plis que sur la paume.
    d : le pli du pouce, de l'index, du majeur, de l'annulaire, du petit doigt (0 tendu, 1 à demi fermé, 1,9 fermé, négatif renversé) ; g : le poignet ; ec : l'écart des doigts */
 const YD=[7.2,2.5,-2.6,-7.4],LD=[1,1.13,1.06,.86],PAUME=[[-4,5.8],[5,8.6],[14,10],[18.6,7],[19.6,0],[17.6,-7.6],[13,-9.8],[4,-8],[-4,-5.8]];
 const os3=(d,ec)=>{const L=[];for(let i=0;i<4;i++){const q=d[i+1],l=9.4*LD[i],e=(1.5-i)*ec*(1-Math.min(1,Math.abs(q)*.7));let p=[16.2-.5*Math.abs(i-1.2),YD[i],.4];const P=[p];for(const [b,n] of [[.62,1],[1.45,.68],[2.05,.46]]){const a=q*b;p=[p[0]+l*n*Math.cos(a)*Math.cos(e),p[1]+l*n*Math.sin(e)*Math.abs(Math.cos(a)),p[2]-l*n*Math.sin(a)];P.push(p)}L.push(P)}
  /* le pouce : ouvert, il s'écarte ; plié, il passe devant la paume */const q=Math.max(-1,Math.min(1.3,d[0])),A=[3.8,7,-1.4],di=(u,l,P)=>{const n=Math.hypot(...u);return P.map((x,k)=>x+u[k]/n*l)},B=di([.66,.74-.36*q,-.22-.4*q],9.4,A),C=di([.88-.1*q,.4-.6*q,-.12-.46*q],8.2,B);return{L,pouce:[A,B,C]}};
 const tourne=r=>{const C=Math.cos(r),S=Math.sin(r);return p=>[p[0],p[1]*C-p[2]*S,p[1]*S+p[2]*C]};
 const coque=P=>{const L=P.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]),x=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),m=Q=>{const R=[];for(const p of Q){while(R.length>1&&x(R[R.length-2],R[R.length-1],p)<=0)R.pop();R.push(p)}R.pop();return R};return m(L).concat(m(L.slice().reverse()))};
 const defR=s=>s>0?.15:-2.75;
 function main(c,E,H,k,v,s,o){const a=Math.atan2(H[1]-E[1],H[0]-E[0]),K=k*.84,D=o.d||[.4,.5,.62,.74,.9],m='peau7',r=o.r==null?defR(s):o.r,R=tourne(r),{L,pouce}=os3(D,o.ec||.09),dosV=Math.cos(r),lum=1;c.save();c.translate(H[0]-Math.cos(a)*2,H[1]-Math.sin(a)*2);c.rotate(a+(o.g||0)*s);c.scale(K,K*s);
  const I=[],pro=P=>P.map(R),moy=P=>P.slice(1).reduce((q,p)=>q+p[2],0)/(P.length-1);
  L.forEach((P,i)=>{const Q=pro(P);I.push({z:moy(Q),f(){MN.doigt(c,Q.map(p=>[p[0],p[1]]),2.72-.12*(i===3),m,v+.05+.012*Math.max(-7,Math.min(7,moy(Q)))+.02*dosV*(1.5-i));
   /* l'ongle, si le dos du bout regarde vers nous */const [A,B]=[P[2],P[3]],n=[-(B[2]-A[2]),0,B[0]-A[0]],l=Math.hypot(...n)||1,w=R(n.map(x=>x/l))[2];if(w>.45){const z=Q[3],y=Q[2];c.save();c.translate(lp(y[0],z[0],.85),lp(y[1],z[1],.85));c.rotate(Math.atan2(z[1]-y[1],z[0]-y[0]));c.fillStyle=T(m,Math.min(1,v+.3),.75);c.beginPath();c.ellipse(0,0,1.7,1.35*w,0,0,TAU);c.fill();c.restore()}}})});
  {const Q=pro(pouce);I.push({z:moy(Q)+.6*Q[0][2],f(){MN.doigt(c,Q.map(p=>[p[0],p[1]]),3,m,v+.02+.012*Math.max(-7,Math.min(7,moy(Q))))}})}
  I.push({z:.9,f(){const h=coque(PAUME.flatMap(([x,y])=>[R([x,y*.96,3.2]),R([x,y*.9,-3.4])])),n=h.length;let p='';for(let i=0;i<n;i++){const A=h[i],B=h[(i+1)%n],M=[(A[0]+B[0])/2,(A[1]+B[1])/2],Z=h[(i+n-1)%n];if(!i)p+=`M${((Z[0]+A[0])/2).toFixed(2)} ${((Z[1]+A[1])/2).toFixed(2)}`;p+=`Q${A[0].toFixed(2)} ${A[1].toFixed(2)} ${M[0].toFixed(2)} ${M[1].toFixed(2)}`}
   K6.piece(c,p+'Z',v,{r:m,w:2,n:4,t:.3,e:1});
   if(dosV>.3)L.forEach((P,i)=>{const q=R([P[0][0]+.3,P[0][1],3.2]);c.fillStyle=T(m,Math.min(1,v+.24),.75*Math.min(1,dosV*1.6));c.beginPath();c.ellipse(q[0],q[1],1.6,1.25*dosV+.2,0,0,TAU);c.fill()});
   if(dosV<-.25){const al=Math.min(1,-dosV*1.5),t_=(P,w,q)=>{c.strokeStyle=T(m,v+q,al);c.lineWidth=w;c.lineCap='round';c.beginPath();P.map(x=>R([...x,-3.4])).forEach((x,i)=>i?c.quadraticCurveTo(...(i===1?[x[0],x[1]]:[0,0]),...(()=>{const y=P.length>2&&i===1?R([...P[2],-3.4]):x;return[y[0],y[1]]})()):c.moveTo(x[0],x[1]));c.stroke()};
    /* le gras du pouce, le creux, deux plis */c.fillStyle=T(m,Math.min(1,v+.13),.8*al);{const q=R([4.6,4.4,-3.6]);c.beginPath();c.ellipse(q[0],q[1],6,3.4*-dosV+.3,.22*-1,0,TAU);c.fill()}c.fillStyle=T(m,v-.12,.7*al);{const q=R([10.5,-1.4,-3.4]);c.beginPath();c.ellipse(q[0],q[1],4.6,3.6*-dosV+.2,0,0,TAU);c.fill()}
    t_([[1.4,-.4],[10,.2],[11.6,7.6]],1,-.26);t_([[8.4,-7.6],[13.6,-4],[14.4,4.6]],1,-.24)}}});
  I.sort((x,y)=>x.z-y.z).forEach(x=>x.f());c.restore()}
 /* le poing sur un manche : le même squelette, refermé. Le manche passe en (0, 0), le long de y ; x va vers les doigts, y vers le pouce. dos : on voit le dos de la main, les doigts passent derrière le manche ; sinon la paume, et ils reviennent par-dessus, ongles vers nous.
    psi : la main tourne autour du manche (0 de face) ; ou : de combien chaque doigt s'ouvre, du pouce au petit doigt ; manche(c) repeint le manche entre les deux moitiés de la main */
 const PG=[15,0,-6.2];
 function poing(c,K,sx,sy,dos,psi,v,ou,manche,s){const m='peau7',o=i=>Array.isArray(ou)?ou[i]:ou||0,D=[0,1,2,3,4].map(i=>lp([1,1.42,1.52,1.6,1.7][i],i?.3:-.5,cl(o(i)))),{L}=os3(D,.05),z_=dos?1:-1,C=Math.cos(psi),S=Math.sin(psi)*(s>0?1:-1),q=o(0),
   R=p=>{const x=p[0]-PG[0],z=(p[2]-PG[2])*z_;return[x*C+z*S,p[1]+(dos?0:.12*z),z*C-x*S]},xy=P=>P.map(p=>{const r=R(p);return[r[0],r[1]]}),ton=P=>{const z=P.reduce((a,p)=>a+R(p)[2],0)/P.length;return v+.02+.013*Math.max(-9,Math.min(9,z))},pouce=[[3.4,7,-1.6],[lp(10,12,q),lp(10.6,15,q),lp(-8.6,-4,q)],[lp(17.6,18,q),lp(6.4,20,q),lp(-14.6,-6,q)]],
   doigt=(P,w,d=0)=>MN.doigt(c,xy(P),w,m,ton(P)+d),r_=i=>2.75-.14*(i===3)+.06*(i===1),
   main_=()=>{const h=coque(PAUME.flatMap(([x,y])=>[R([x,y*.94,3]),R([x,y*.88,-3])]).map(p=>[p[0],p[1]])),n=h.length;let p='';for(let i=0;i<n;i++){const A=h[i],B=h[(i+1)%n],Z=h[(i+n-1)%n];if(!i)p+=`M${((Z[0]+A[0])/2).toFixed(2)} ${((Z[1]+A[1])/2).toFixed(2)}`;p+=`Q${A[0].toFixed(2)} ${A[1].toFixed(2)} ${((A[0]+B[0])/2).toFixed(2)} ${((A[1]+B[1])/2).toFixed(2)}`}K6.piece(c,p+'Z',v+(dos?.04:-.1),{r:m,w:2,n:4,t:.3,e:1})};
  c.save();c.scale(K*sx,K*sy);
  if(dos){/* au loin le pouce et le bout des doigts, puis le manche, la première phalange, et le dos par-dessus */doigt(pouce,3);for(const i of [3,2,1,0])doigt(L[i].slice(1),r_(i),-.08);c.restore();manche(c);c.save();c.scale(K*sx,K*sy);for(const i of [3,2,1,0])doigt([L[i][0],L[i][1],[lp(L[i][1][0],L[i][2][0],.3),L[i][1][1],lp(L[i][1][2],L[i][2][2],.3)]],r_(i)+.1,.05);main_();
   L.forEach((P,i)=>{/* la jointure : une bosse claire, son pli dessous, le tendon qui remonte vers le poignet */const a=R([P[0][0]+.2,P[0][1],3.4]),b=R([P[0][0]-7.5-.6*i,P[0][1]*.72,3.2]);c.lineCap='round';c.strokeStyle=T(m,v-.13,.75);c.lineWidth=1.1;c.beginPath();c.arc(a[0],a[1],2.7,-1.15,1.15);c.stroke();c.strokeStyle=T(m,v+.17,.55);c.lineWidth=1.3;c.beginPath();c.moveTo(a[0]-1.4,a[1]);c.lineTo(b[0],b[1]);c.stroke();for(const [r,q,al] of [[2.5,.09,.6],[1.5,.17,.6]]){c.fillStyle=T(m,Math.min(1,v+q),al);c.beginPath();c.ellipse(a[0]-.5,a[1]-.5*sy,r*.8*Math.max(.4,C),r,0,0,TAU);c.fill()}})}
  else{main_();for(const i of [3,2,1,0])doigt(L[i].slice(0,2),r_(i),-.06);c.restore();manche(c);c.save();c.scale(K*sx,K*sy);
   for(const i of [3,2,1,0]){const P=L[i];doigt([[lp(P[0][0],P[1][0],.72),P[1][1],lp(P[0][2],P[1][2],.72)],...P.slice(1)],r_(i));/* le pli de la phalange, l'ongle */const j=R(P[2]),e=R(P[3]);c.lineCap='round';c.strokeStyle=T(m,v-.12,.7);c.lineWidth=.9;c.beginPath();c.moveTo(j[0]+.4,j[1]-1.7);c.lineTo(j[0]+.4,j[1]+1.7);c.stroke();c.fillStyle=T(m,Math.min(1,v+.3),.8);c.beginPath();c.ellipse(lp(j[0],e[0],.86),lp(j[1],e[1],.86),1.7*Math.max(.4,C),1.35,0,0,TAU);c.fill()}
   /* le pouce se referme par-dessus l'index */doigt(pouce,3.1,.05);const e=R(pouce[2]),j=R(pouce[1]);c.save();c.translate(lp(j[0],e[0],.9),lp(j[1],e[1],.9));c.rotate(Math.atan2(e[1]-j[1],e[0]-j[0]));c.fillStyle=T(m,Math.min(1,v+.3),.8);c.beginPath();c.ellipse(0,0,2,1.6,0,0,TAU);c.fill();c.restore()}
  c.restore()}
 /* ce que l'on voit, dit en mots : pour la planche de contrôle. miroir : la figure est retournée (elle regarde à droite) */
 const nom=(E,H,s,o,miroir)=>{const r=o.r==null?defR(s):o.r,C=Math.cos(r),S=Math.sin(r),R=tourne(r),a=Math.atan2(H[1]-E[1],H[0]-E[0])+(o.g||0)*s,P=os3(o.d||[.4,.5,.62,.74,.9],.09).pouce[2],q=R([0,P[1],P[2]]),y=q[1]*s,x_=-Math.sin(a)*y*(miroir?-1:1),y_=Math.cos(a)*y,dr=(s>0)===!!miroir;
  return(dr?'droite':'gauche')+', '+(C>.6?'dos':C<-.6?'paume':S>0?'tranche côté pouce':'tranche côté petit doigt')+', pouce '+(q[2]>5.5?'vers nous':q[2]<-5.5&&Math.abs(y)<4.5?'derrière':Math.abs(y_)>Math.abs(x_)?(y_<0?'en haut':'en bas'):(x_>0)===!!miroir?"vers l'avant":"vers l'arrière")};
 const der=[];/* la dernière main lointaine, pour poser son ombre sur ce qu'elle touche */
 const vu={};/* pour la planche de contrôle : épaule, coude, poignet de chaque bras */
 const bas=(c,S,E,H,k,v,s,o)=>{vu[s]=[c.getTransform(),S,E,H,k,s,o];if(s<0)der.splice(0,9,c.getTransform(),E,H,k,v,s,o);main(c,E,H,k,v+.14,s,o);canon(c,E,H,k,v);cubitiere(c,S,E,H,k,v)};
 /* l'épaulière accompagne le bras : r, l'angle du bras au repos */
 const suit=(S,E,r)=>{const a=Math.atan2(E[1]-S[1],E[0]-S[0])-r;return Math.max(-.6,Math.min(.6,Math.atan2(Math.sin(a),Math.cos(a))*.36))};
 /* la cape : une nappe. L : trois courbes, de l'intérieur au bord ; ses plis naissent serrés à l'épaule et s'ouvrent vers l'ourlet, chacun à la lumière de sa pente */
 function cape(c,L,t,r,vent,sol,cl_=0){const NU=66,NV=10,G=[],q3=(a,b,d,u)=>{const m=2*b-.5*(a+d);return(1-u)*(1-u)*a+2*u*(1-u)*m+u*u*d},ph=u=>TAU*(3.7*u+.3*Math.sin(u*7.1+1)+.12*Math.sin(u*17));
  for(let i=0;i<=NU;i++){const u=i/NU,C=[];for(let j=0;j<=NV;j++){const v=j/NV,P=L.map(l=>bz(l,v)),f=ph(u)+.5*Math.sin(v*2.4+u*6)+.25*Math.sin(t*1.1-v*3+u*4)*(.4+vent),am=(1.4+11*Math.pow(v,1.15))*(1-.9*Math.pow(u,7));C.push([q3(P[0][0],P[1][0],P[2][0],u)+Math.cos(f)*am*.55,q3(P[0][1],P[1][1],P[2][1],u)+Math.sin(f)*am*.42*v,f]);if(sol){/* elle se couche sur ce qu'elle rencontre */const p=C[j],h=-sol(p[0])-.8+1.6*Math.sin(f);if(p[1]>h){p[0]+=(p[1]-h)*.3;p[1]=h+.12*(p[1]-h)}}}G.push(C)}
  /* l'envers, vu sous l'ourlet */{const E=G.map(C=>C[NV]);poly(c,E.map(p=>[p[0],p[1]-3-3*Math.max(0,-Math.sin(p[2]))]).concat(G.map(C=>C[NV-3]).reverse()),T('nuit',.2))}
  /* de dedans en dehors, les creux d'abord, les crêtes devant */const O=[...Array(NU).keys()].sort((a,b)=>Math.sin(G[a][NV][2])-Math.sin(G[b][NV][2]));
  for(const i of O){const A=G[i],Z=G[i+1],u=(i+.5)/NU,f=(A[NV][2]+Z[NV][2])/2,p=Math.cos(f),cr=Math.sin(f),g=c.createLinearGradient(A[0][0],A[0][1],A[NV][0],A[NV][1]),d=Math.abs(Z[NV][0]-A[NV][0])>.01?1:1;
   /* paliers : la peinture du jeu, pas un dégradé lisse */const n=v=>Math.round(cl(.6+cl_+.2*p*Math.min(1,.35+v)+.13*cr*v-.2*Math.pow(1-u,3)*(.5+v)-.1*v)*11)/11;for(const v of [0,.25,.5,.75,1])g.addColorStop(v,T(r,n(v)));c.fillStyle=g;c.beginPath();A.forEach((q,j)=>j?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));for(let j=NV;j>=0;j--)c.lineTo(Z[j][0]+(Z[j][0]>=A[j][0]?.7:-.7),Z[j][1]);c.closePath();c.fill()}}
 /* le pan de cape qu'il tient : une laine lourde. Une poignée d'étoffe pincée, puis de gros plis ronds, opaques, qui tombent presque droit ; à l'ourlet on voit l'épaisseur et la doublure */
 const PLI=[[3,50,7,.0],[35,38,7.5,.9],[27,49,9,1.7],[-2,57,8.6,2.6],[13,58,10.5,3.3]];
 const pan=(c,H,t,r,sol)=>{const X=H[0]-7,Y=H[1]+11,F=PLI.map(([dx,L,w,f],i)=>{const q=Math.sin(t*2.1-f)*1.6,bx=X+dx+q,by=Math.min(Y+L,sol?-sol(bx)-1.5:1e9),x0=X+dx*.16;return{q,w,i,f,by,bx,C:u=>[lp(x0,bx,Math.pow(u,.72))+Math.sin(u*3+f)*1.2*u,lp(Y-3,by,u)],W:u=>lp(2.1,w,Math.pow(u,.6))*(1+.07*Math.sin(u*7+f))}});
  /* le fond, entre les plis */{const G=[],D=[];for(let k=0;k<=8;k++){const u=k/8*.95,a=F[0].C(u),z=F[1].C(u);G.push([a[0]-F[0].W(u)*.5,a[1]]);D.push([z[0]+F[1].W(u)*.5,z[1]])}poly(c,G.concat(D.reverse()),T(r,.13))}
  for(const {C,W,w,bx,by,i,f} of F){const N=7,M=9,e=(s,u)=>{const p=C(u);return[p[0]+s*W(u),p[1]+(1-s*s)*w*.3*u]},A=[],Z=[];
   /* l'ombre qu'il pose sur ses voisins */if(i>1){const L_=[],R_=[];for(let k=0;k<=M;k++){L_.push(e(-1.0,k/M*.98));R_.push(e(1.34,k/M*.98))}poly(c,L_.concat(R_.reverse()),T(r,.08,.55))}
   /* la doublure, dans le creux de l'ourlet */{const P=[];for(let k=0;k<=8;k++){const s=-1+k/4;P.push([bx+Math.sin(3+f)*1.2+s*w*.94,by-(1-s*s)*w*.26])}for(let k=8;k>=0;k--)P.push(e(-1+k/4,1));poly(c,P,T('nuit',.22))}
   for(let k=0;k<N;k++){const s0=-1+2*k/N,s1=-1+2*(k+1)/N+.05,m=(s0+s1)/2,P=[],Q=[];for(let l=0;l<=M;l++){P.push(e(s0,l/M));Q.push(e(Math.min(1,s1),l/M))}poly(c,P.concat(Q.reverse()),T(r,cl(.12+.74*Math.pow(jour([1,0],m),1.25)+(i>1?.06:-.12))))}
   /* l'ourlet : un rouleau d'étoffe, clair dessus, sombre dessous */for(const [d,h,v] of [[-1.6,1.8,.86]]){const P=[],Q=[];for(let k=0;k<=8;k++){const s=-1+k/4,p=e(s,1);P.push([p[0],p[1]+d]);Q.push([p[0],p[1]+d+h])}poly(c,P.concat(Q.reverse()),T(r,v+(i>1?.06:-.04)))}}
  /* ce qui dépasse au-dessus du poing : l'étoffe repliée sur elle-même */for(const [x,y,w,h,v] of [[9,-19,6,10,.3],[3,-22,6,12,.6],[6,-19,3.6,10,.8]])poly(c,[[X+x-w,Y+y+h],[X+x-w*.9,Y+y+h*.3],[X+x-w*.2,Y+y-1.4],[X+x+w*.6,Y+y+.2],[X+x+w,Y+y+h*.5],[X+x+w*.8,Y+y+h]],T(r,v))};
 const serre=(L,bx,k)=>L.map((p,j)=>j<2?p:[bx+(p[0]-bx)*lp(1,k,j/3),p[1]]);
 return{os3,tourne,coque,nom,vu,der,pan,PR:PR_,LO,tend,coude,haut,bas,suit,cape,serre,main,poing,canon,cubitiere}})();
