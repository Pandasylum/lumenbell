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
 /* la main au bout, souple : d, le pli du pouce puis des quatre doigts (0 tendu, 1 à demi fermé, 1,9 fermé, négatif renversé) ; g, le poignet */
 function main(c,E,H,k,v,s,o){const a=Math.atan2(H[1]-E[1],H[0]-E[0]),K=k*.84,D=o.d||[.4,.5,.62,.74,.9],m='peau7',ec=.09;c.save();c.translate(H[0]-Math.cos(a)*2,H[1]-Math.sin(a)*2);c.rotate(a+(o.g||0)*s);c.scale(K,K*s);
  const YD=[-7.6,-2.6,2.5,7.2],LD=[1,1.13,1.06,.86],ph=(x,y,b,l)=>[x+l*Math.cos(b),y+l*Math.sin(b)],pou=()=>{const q=D[0],A=[4.5,6],B=ph(A[0],A[1],.95-.35*q,8.2),C=ph(B[0],B[1],.5-1.0*q,7);MN.doigt(c,[A,B,C],2.9,m,v+(q>.8?.05:-.03))};
  if(D[0]<=.8)pou();const M=[];for(let i=0;i<4;i++){const q=D[i+1],y=YD[i],l=9.4*LD[i],e=(i-1.5)*ec*(1-Math.min(1,Math.abs(q))),A=[16.5-.4*Math.abs(i-1.5),y],B=ph(A[0],y,e+q*.62,l),C=ph(B[0],B[1],e+q*1.45,l*.66),Z=ph(C[0],C[1],e+q*2.05,l*.42);M.push([A,B,C,Z,i])}
  /* les plus pliés derrière */for(const [A,B,C,Z,i] of M)MN.doigt(c,[A,B,C,Z],2.72-.12*(i===3),m,v+.05-.03*i);
  K6.piece(c,'M-3.5 -6.2Q7 -10.2 17 -10Q20.400 -4 19.600 3Q18.800 8.600 15.500 9.800Q7 10.200 -3.500 6.400Q-5.200 0 -3.500 -6.200Z',v,{r:m,w:2,n:4,t:.3,e:1});
  for(const [A,,,,i] of M){c.fillStyle=T(m,Math.min(1,v+.24),.75);c.beginPath();c.ellipse(A[0]+.4,A[1]-.5,1.9,1.5,0,0,TAU);c.fill()}if(D[0]>.8)pou();c.restore()}
 const bas=(c,S,E,H,k,v,s,o)=>{main(c,E,H,k,v+.14,s,o);canon(c,E,H,k,v);cubitiere(c,S,E,H,k,v)};
 /* l'épaulière accompagne le bras : r, l'angle du bras au repos */
 const suit=(S,E,r)=>{const a=Math.atan2(E[1]-S[1],E[0]-S[0])-r;return Math.max(-.6,Math.min(.6,Math.atan2(Math.sin(a),Math.cos(a))*.36))};
 /* la cape : une nappe. L : trois courbes, de l'intérieur au bord ; ses plis naissent serrés à l'épaule et s'ouvrent vers l'ourlet, chacun à la lumière de sa pente */
 function cape(c,L,t,r,vent,sol,cl_=0){const NU=66,NV=10,G=[],q3=(a,b,d,u)=>{const m=2*b-.5*(a+d);return(1-u)*(1-u)*a+2*u*(1-u)*m+u*u*d},ph=u=>TAU*(3.7*u+.3*Math.sin(u*7.1+1)+.12*Math.sin(u*17));
  for(let i=0;i<=NU;i++){const u=i/NU,C=[];for(let j=0;j<=NV;j++){const v=j/NV,P=L.map(l=>bz(l,v)),f=ph(u)+.5*Math.sin(v*2.4+u*6)+.25*Math.sin(t*1.1-v*3+u*4)*(.4+vent),am=(1.4+11*Math.pow(v,1.15))*(1-.9*Math.pow(u,7));C.push([q3(P[0][0],P[1][0],P[2][0],u)+Math.cos(f)*am*.55,q3(P[0][1],P[1][1],P[2][1],u)+Math.sin(f)*am*.42*v,f]);if(sol){/* elle se couche sur ce qu'elle rencontre */const p=C[j],h=-sol(p[0])-.8+1.6*Math.sin(f);if(p[1]>h){p[0]+=(p[1]-h)*.3;p[1]=h+.12*(p[1]-h)}}}G.push(C)}
  /* l'envers, vu sous l'ourlet */{const E=G.map(C=>C[NV]);poly(c,E.map(p=>[p[0],p[1]-3-3*Math.max(0,-Math.sin(p[2]))]).concat(G.map(C=>C[NV-3]).reverse()),T('nuit',.2))}
  /* de dedans en dehors, les creux d'abord, les crêtes devant */const O=[...Array(NU).keys()].sort((a,b)=>Math.sin(G[a][NV][2])-Math.sin(G[b][NV][2]));
  for(const i of O){const A=G[i],Z=G[i+1],u=(i+.5)/NU,f=(A[NV][2]+Z[NV][2])/2,p=Math.cos(f),cr=Math.sin(f),g=c.createLinearGradient(A[0][0],A[0][1],A[NV][0],A[NV][1]),d=Math.abs(Z[NV][0]-A[NV][0])>.01?1:1;
   /* paliers : la peinture du jeu, pas un dégradé lisse */const n=v=>Math.round(cl(.6+cl_+.2*p*Math.min(1,.35+v)+.13*cr*v-.2*Math.pow(1-u,3)*(.5+v)-.1*v)*11)/11;for(const v of [0,.25,.5,.75,1])g.addColorStop(v,T(r,n(v)));c.fillStyle=g;c.beginPath();A.forEach((q,j)=>j?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));for(let j=NV;j>=0;j--)c.lineTo(Z[j][0]+(Z[j][0]>=A[j][0]?.7:-.7),Z[j][1]);c.closePath();c.fill()}}
 /* le pan de cape qu'il tient : l'étoffe sort du poing et retombe */
 const pan=(c,H,t,r,sol)=>{const q=Math.sin(t*1.9)*2,X=H[0]+3,Y=H[1]+4;cape(c,[[[X-3,Y],[X-4,Y+20],[X+4+q*.4,Y+42],[X+2+q,Y+62]],[[X,Y-1],[X+8,Y+18],[X+22+q*.6,Y+36],[X+26+q,Y+58]],[[X+3,Y],[X+20,Y+12],[X+40+q*.6,Y+28],[X+52+q,Y+48]]],t,r,.1,sol,.14)};
 const serre=(L,bx,k)=>L.map((p,j)=>j<2?p:[bx+(p[0]-bx)*lp(1,k,j/3),p[1]]);
 return{pan,PR:PR_,LO,tend,coude,haut,bas,suit,cape,serre,main,canon,cubitiere}})();
