/* ================= une chaîne qui pèse : vrais maillons, tous de la même taille, posés dans le lieu =================
   chainR(cle, o) calcule la chaîne une fois, du début à la fin du plan, puis rend at(t) : les joints de ses maillons, [X, h, Z]. Une image ne dépend que de son temps.
   o.n : ses maillons ; o.A : l'anneau du sol ; o.pin(t) : où l'autre bout est tenu, ou null (il tombe) ; o.epaule(t) : les joints qui reposent sur quelqu'un, [[i, [X, h, Z]], …] ; o.d : durée. */
const PASR=9.4,CORDES={};
const chainR=(cle,o)=>CORDES[cle]||(CORDES[cle]=(()=>{const n=o.n,L=PASR,dt=1/120,E=o.pin(0)||[o.A[0],3,o.A[2]],P=[],V=[],T=[];
  for(let i=0;i<=n;i++){const u=i/n;P.push([0,1,2].map(k=>lp(o.A[k],E[k],u)));P[i][1]=Math.max(3,P[i][1]-30*Math.sin(Math.PI*u));V.push(P[i].slice())}
  const pas=(t,av)=>{const fixe=[[0,o.A]],e=o.pin(t);if(e)fixe.push([n,e]);if(o.epaule)fixe.push(...o.epaule(t));
   for(const [i,p] of [P.entries()].flatMap(z=>[...z])){const q=V[i],bas=p[1]<3.4,f=bas?.55:av;for(let k=0;k<3;k++){const v=(p[k]-q[k])*f;q[k]=p[k];p[k]+=v}p[1]-=620*dt*dt}
   for(let it=0;it<36;it++){for(const [i,q] of fixe)for(let k=0;k<3;k++)P[i][k]=q[k];
    for(let j=0;j<n;j++){const i=it%2?n-1-j:j,a=P[i],b=P[i+1],x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],l=Math.sqrt(x*x+y*y+z*z)||1,k=(l-L)/l*.5;a[0]+=x*k;a[1]+=y*k;a[2]+=z*k;b[0]-=x*k;b[1]-=y*k;b[2]-=z*k}
    /* le fer ne se plie pas en épingle : deux joints voisins gardent leurs distances */for(let i=0;i<n-1;i++){const a=P[i],b=P[i+2],x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],l=Math.sqrt(x*x+y*y+z*z)||1,m=L*1.25;if(l<m){const k=(l-m)/l*.5;a[0]+=x*k;a[1]+=y*k;a[2]+=z*k;b[0]-=x*k;b[1]-=y*k;b[2]-=z*k}}
    for(const p of P)if(p[1]<3)p[1]=3}
   for(const [i,q] of fixe)for(let k=0;k<3;k++)P[i][k]=q[k]};
  for(let i=0;i<480;i++)pas(0,.97);const N=Math.ceil((o.d+.2)*30);for(let f=0;f<=N;f++){T.push(P.map(p=>p.slice()));for(let k=0;k<4;k++)pas((f+k/4)/30,.996)}
  return t=>{const x=Math.max(0,Math.min(N-.001,t*30)),i=Math.floor(x),u=x-i;return T[i].map((p,j)=>p.map((v,k)=>lp(v,T[i+1][j][k],u)))}})());
/* le bout suit une main qui respire : l'écart se répartit sur les maillons, sans en étirer un */
const tireR=(N,E)=>{const n=N.length-1,d=[0,1,2].map(k=>E[k]-N[n][k]),P=N.map((p,i)=>p.map((v,k)=>v+d[k]*Math.pow(i/n,3)));for(let it=0;it<14;it++){P[0]=N[0].slice();P[n]=E.slice();for(let j=0;j<n;j++){const a=P[j],b=P[j+1],x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],l=Math.sqrt(x*x+y*y+z*z)||1,k=(l-PASR)/l*.5;a[0]+=x*k;a[1]+=y*k;a[2]+=z*k;b[0]-=x*k;b[1]-=y*k;b[2]-=z*k}for(const p of P)if(p[1]<3)p[1]=3}P[n]=E.slice();return P};
/* peinte : l'ombre au sol, l'ombre sur le corps (o.corps : premier et dernier maillon qui s'y appuient), puis les maillons, un de face, un de champ ; o.de, o.a : une partie seulement */
const dessR=(c,N,o={})=>{const Q=N.map(p=>CA.p(...p)),n=N.length-1,v=o.v||.56,K=LB.chaine?LB.chaine(K6.T):null;
  if(!o.sansSol)for(let i=0;i<n;i++){const X=(N[i][0]+N[i+1][0])/2,h=(N[i][1]+N[i+1][1])/2,Z=(N[i][2]+N[i+1][2])/2;if(h>70)continue;const [x,y,s]=CA.p(X-h*.3,0,Z+h*.15);c.fillStyle=`rgba(4,4,20,${.5*(1-h/70)})`;c.beginPath();c.ellipse(x-1.5*s,y+1.2*s,(6.4+h*.05)*s,(2.1+h*.03)*s,0,0,TAU);c.fill()}
  if(o.corps){const [a,b]=o.corps;c.save();c.lineCap='round';c.lineJoin='round';for(const [dx,dy,e,al] of [[-2.2,4.6,9,.16],[-1.5,3.2,7.4,.24]]){c.strokeStyle=`rgba(6,5,28,${al})`;c.beginPath();for(let i=a;i<=b;i++){const [x,y,s]=Q[i];c.lineWidth=e*s;c[i===a?'moveTo':'lineTo'](x+dx*s,y+dy*s)}c.stroke()}c.restore()}
  const M=[];for(let i=o.de||0;i<(o.a==null?n:o.a);i++){const A=Q[i],B_=Q[i+1];M.push([(A[0]+B_[0])/2,(A[1]+B_[1])/2,Math.atan2(B_[1]-A[1],B_[0]-A[0])])}M.saut=(o.de||0)%2;const s=Q[n>>1][2]*PASR/1.34;
  if(K)K.tresse(c,M,s,v,s>9?K.ferP:null);else{const P=Q.map(q=>q.slice(0,2)),k=n/3;K6.chaine(c,[P[0],P[Math.round(k)],P[Math.round(2*k)],P[n]],s*1.25,n,v)}};
/* le bracelet de fer. Libre : un anneau entier ; fermé sur un poignet (pris) : on n'en voit que le devant, son ombre sur le cuir, son rivet ; la boucle où tient la chaîne est en (0, 0). ax : l'axe du bras, r : son demi-tour */
const braceP=(c,x,y,s,ax,r,pris)=>{const F_=v=>K6.T('fer',v),arc=(d,w_,col,a0,a1,k=1)=>{c.strokeStyle=col;c.lineWidth=w_;c.beginPath();c.ellipse(d,0,r*.36,r*k,0,a0,a1);c.stroke()};c.save();c.translate(x,y);c.scale(s,s);c.rotate(ax);c.translate(-r*.36,0);c.lineCap='butt';const H_=Math.PI/2;
  if(!pris){arc(0,4.4,F_(.12),H_,3*H_);arc(0,1.2,F_(.3),H_,3*H_)}else{c.strokeStyle='rgba(6,4,20,.42)';c.lineWidth=6.6;c.beginPath();c.ellipse(-1.2,1.4,r*.36,r,0,-H_,H_);c.stroke()}
  arc(0,5.4,F_(.2),-H_,H_);arc(0,4.4,F_(.42),-H_,H_);arc(-.5,2,F_(.58),-H_,H_);arc(-1,.8,F_(.86),-H_*.75,H_*.35);arc(1.6,.7,F_(.16),-H_*.9,H_*.9);
  for(const a of [-.8,.8]){const u=r*.36*Math.cos(a),q=r*Math.sin(a);c.fillStyle=F_(.2);c.beginPath();c.arc(u+.2,q+.3,1.25,0,TAU);c.fill();c.fillStyle=F_(.9);c.beginPath();c.arc(u-.2,q-.2,.7,0,TAU);c.fill()}
  c.restore()};
/* les deux chaînes du serment, les mêmes dans les trois fins : leurs anneaux dans la dalle, autour de la place (X0) */
const SERM={n:[16,22],poi:[[0,98.8],[43.5,107.8]],A:X0=>[[X0-118,3,-8],[X0+118,3,-14]]};
/* où sont ses poignets dans le lieu, sur la dernière image peinte */const poiR=(X0,P)=>{const s=CA.p(X0,0,40)[2];return poiP(P).map((m,i)=>[(m[0]-CA.vx)/s+CA.x,CA.h-(m[1]-CA.vy)/s,40-(i?26:18)])};
/* tenue à son poignet : le bracelet, puis la chaîne qui suit la main */
const tenueR=(c,N,E,i)=>{N=tireR(N,E);dessR(c,N);const p=CA.p(...E);braceP(c,p[0],p[1],p[2],i?.5:2.6,8,true)};
/* le Premier les porte ; il se tient en (X0, 40). lache : quand elles tombent, ou null */
const chainesP=(c,t,cle,X0,P,lache)=>{const W_=poiR(X0,P);SERM.A(X0).forEach((A,i)=>{annP(c,A[0],A[2]);const E=W_[i],R=[X0+SERM.poi[i][0],SERM.poi[i][1],E[2]],tl=lache&&lache[i],at=chainR(cle+i,{n:SERM.n[i],A,d:lache?Math.max(...lache)+3:.5,pin:x=>lache&&x>=tl?null:R});
  if(!lache||t<tl){tenueR(c,at(lache?t:0),E,i);return}const N=at(t),e=N[N.length-1],f=N[N.length-2],p=CA.p(...e),q=CA.p(...f);dessR(c,N);braceP(c,p[0],p[1],p[2],Math.atan2(p[1]-q[1],p[0]-q[0]),8,false)})};
