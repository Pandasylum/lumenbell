/* ---------- LB.bois : LE bois du jeu ----------
   Kevin, 27 déc. 2026 : « la qualité du bois, qu'il soit harmoniser partout ». Une seule planche pour les portes, trappes, poutres, roues et meubles ; chaque lieu n'apporte que ses deux gammes et sa lumière.
   LB.bois.de({bois, fer, chaud, chaudFer, jour}) : bois, fer : gammes du sombre au clair ; chaud, chaudFer : les mêmes sous la lumière chaude ; jour(x, y) : sa part, 0 à 1.
   Une surface se donne par P(u, v) -> [x, y] : u suit le fil (0 à 1), v traverse (0 à 1). pose(Q) la tire de quatre coins, en vraie perspective ; un cercle, une coque ou une jante se donnent par leur propre fonction.
   L, l : longueur et largeur vraies, qui règlent la taille des veines : deux planches voisines ont le même grain, même l'une au loin. Tout se cuit une fois dans un calque. */
LB.bois=(()=>{const {TAU,cl,lp,rn,poly,ramp,css,mx}=LB.vol,PI=Math.PI;
/* Q : [début côté 0, début côté 1, fin côté 1, fin côté 0] */
const pose=Q=>{const [a,b,d,e]=Q,X=a[0]-b[0]+d[0]-e[0],Y=a[1]-b[1]+d[1]-e[1],p=b[0]-d[0],q=e[0]-d[0],r=b[1]-d[1],s=e[1]-d[1],D=p*s-q*r||1e-9,g=(X*s-q*Y)/D,h=(p*Y-X*r)/D,
  A=b[0]-a[0]+g*b[0],B=e[0]-a[0]+h*e[0],E=b[1]-a[1]+g*b[1],F=e[1]-a[1]+h*e[1];return(u,v)=>{const w=1/(1+g*v+h*u);return[(a[0]+A*v+B*u)*w,(a[1]+E*v+F*u)*w]}};
const rectP=(x,y,w,h)=>w>h?pose([[x,y],[x,y+h],[x+w,y+h],[x+w,y]]):pose([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]);
const trait=(c,L,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();L.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()};
const de=o=>{const jour=o.jour||(()=>0),ton=(F,C)=>(v,a,p)=>{const k=C&&p?cl(jour(p[0],p[1])):0,z=ramp(F,cl(v+k*.12));return css(k>.01?mx(z,ramp(C,cl(v+k*.2)),cl(k*1.25)):z,a)},W=ton(o.bois,o.chaud),M=ton(o.fer,o.chaudFer||o.chaud);
 const ech=(P,L,u,v)=>{const a=P(cl(u-.02),v),b=P(cl(u+.02),v);return Math.hypot(b[0]-a[0],b[1]-a[1])/(L*Math.max(.001,cl(u+.02)-cl(u-.02)))};
 const bord=(c,P,n)=>{c.beginPath();for(const [f,m] of [[t=>P(0,t),3],[t=>P(t,1),n],[t=>P(1,1-t),3],[t=>P(1-t,0),n]])for(let i=0;i<m;i++){const p=f(i/m);c.lineTo(p[0],p[1])}c.closePath()};
 /* une planche ; v clarté, s graine ; o.j : côté d'où vient le jour (0 ou 1), o.bom : bombé, o.net : sans joint sombre, o.cl(u, v) : ombre en plus, o.noeud : combien */
 const planche=(c,P,L,l,v,s,o)=>{o=o||{};const r=rn(s*37+5),j=o.j||0,bom=o.bom==null?1:o.bom,add=o.cl||(()=>0),n=Math.max(3,Math.min(40,Math.round(L/16))),K=[],nn=o.noeud==null?(r()<.62?1:0)+(L/l>12&&r()<.5?1:0):o.noeud;
  for(let i=0;i<nn;i++)K.push([(i+.15+.7*r())/nn*L,l*(.3+.4*r()),Math.min(l*.17,1.6+1.6*r())]);
  const f0=r()*6,G=(f,x)=>{const y=l*f+Math.sin(x*.013+f0+f*2.2)*l*.055+Math.sin(x*.041+f0*2)*l*.018;let d=0;for(const [a,b,q] of K){const e=(x-a)/(q*4.6);d+=(y<b?-1:1)*q*2*Math.exp(-e*e)*Math.max(0,1-Math.abs(y-b)/(l*.8))}return cl((y+d)/l)},pt=(x,f)=>P(cl(x/L),G(f,x));
  c.save();bord(c,P,n);c.clip();c.lineCap='round';c.lineJoin='round';
  /* le corps : la face un peu bombée, plus claire vers le jour */
  const V=[0,.07,.2,.5,.8,.93,1],D=[.17,.07,.02,0,-.05,-.16];for(let i=0;i<n;i++)for(let k=0;k<6;k++){const u0=i/n,u1=(i+1)/n,q=j?6-k:k,q1=j?q-1:q+1,p=P((u0+u1)/2,(V[q]+V[q1])/2);poly(c,[P(u0,V[q]),P(u0,V[q1]),P(Math.min(1,u1+.004),V[q1]),P(Math.min(1,u1+.004),V[q])],W(v+D[k]*bom+add((u0+u1)/2,(V[q]+V[q1])/2),1,p))}
  /* le fil : larges ondes claires et sombres, puis les veines */
  const m0=Math.max(4,Math.round(L/70)+3);for(let i=0;i<m0;i++){const f=r()*.86,e=.08+.16*r(),a=r()*L*.8,b=Math.min(L,a+L*.12+r()*L*.4),A=[],B=[];for(let k=0;k<=10;k++){const x=lp(a,b,k/10),z=Math.sin(PI*k/10)*e;A.push(pt(x,f));B.push(pt(x,Math.min(1,f+z)))}poly(c,A.concat(B.reverse()),W(v+(i%2?.1:-.1)+add((a+b)/2/L,f),.42,A[5]))}
  const m=Math.max(4,Math.round(l/2.9)),t=Math.min(1.35,.6+l/36);for(let i=0;i<m;i++){const f=(i+.15+.7*r())/m;let x=r()*L*.25-L*.08;while(x<L){const b=x+L*(.12+.4*r()*r())+14,d=r()<.64,A=[];for(let y=Math.max(0,x);y<=Math.min(L,b);y+=6)A.push(pt(y,f));if(A.length>1){const q=A[A.length>>1],u=cl((x+b)/2/L);trait(c,A,W(v+(d?-.24:.2)+add(u,f),.28+.4*r(),q),(.5+.85*r()*r())*t*ech(P,L,u,f))}x=b+4+r()*L*.2}}
  /* les noeuds : l'aubier, les cernes, le coeur fendu */
  for(const [a,b,q] of K){const e=(k,z,w)=>{const A=[];for(let i=0;i<14;i++){const g=i/14*TAU;A.push(P(cl((a+Math.cos(g)*q*1.8*k)/L),cl((b+Math.sin(g)*q*k)/l)))}poly(c,A,W(v+z+add(a/L,b/l),w,A[0]))};e(1.3,-.17,.85);e(1,.06,.9);e(.72,-.22,.9);e(.5,-.1,.8);e(.34,-.36,1);trait(c,[P((a-q*1.2)/L,(b-q*.2)/l),P(a/L,(b+q*.15)/l),P(cl((a+q*1.4)/L),(b-q*.1)/l)],W(.02,.8),.8*ech(P,L,a/L,b/l))}
  /* les bouts se fendent en séchant */
  for(const g of [0,1]){if(r()<.3)continue;const f=.2+.6*r(),h=Math.min(L*.3,l*(.8+1.4*r())),A=[];for(let k=0;k<=5;k++)A.push(P(cl(g?1-h*k/5/L:h*k/5/L),cl(f+.03*Math.sin(k*2+s))));trait(c,A,W(.02,.8),1.1*t*ech(P,L,g?.95:.05,f));trait(c,A.map(p=>[p[0]+.6,p[1]+.7]),W(v+.26,.45,A[2]),.6*t)}
  /* coups et creux de l'usage */
  for(let i=0,z=Math.round(L*l/1500);i<z;i++){const x=r()*L,f=.12+.76*r(),h=3+7*r();trait(c,[pt(x,f),pt(x+h,f+.02)],W(v+(r()<.5?-.22:.24)+add(x/L,f),.55,pt(x,f)),.9*t)}
  if(!o.net){/* l'arête vive, usée par endroits ; de l'autre côté le chant tourne à l'ombre, avec ses éclats */const z=Math.min(.09,1/l);let x=0;while(x<L){const b=Math.min(L,x+12+46*r());if(r()<.78){const A=[];for(let k=0;k<=4;k++)A.push(P(lp(x,b,k/4)/L,j?1-z*.9:z*.9));trait(c,A,W(v+.4+add(x/L,.05),.72,A[2]),Math.min(1.3,l*.07)*ech(P,L,x/L,0))}x=b+3+12*r()}
   {const A=[],B=[];for(let k=0;k<=n;k++){A.push(P(k/n,j?0:1));B.push(P(k/n,j?z*1.1:1-z*1.1))}poly(c,A.concat(B.reverse()),W(.01,.85))}
   for(let i=0,k=Math.round(L/90);i<=k;i++){const x=r()*L,h=2+5*r(),q=Math.min(.14,(1.2+1.6*r())/l),g=r()<.5?0:1;poly(c,[P(x/L,g),P(cl((x+h*.4)/L),g?1-q:q),P(cl((x+h)/L),g?1-q*.7:q*.7),P(cl((x+h*1.4)/L),g)],W(.03,.8))}}
  c.restore()};
 /* un bout scié : les cernes de l'arbre, une fente au coeur ; Q dans le même ordre, v traverse */
 const bout=(c,P,v,s)=>{const r=rn(s*19+3),a=.3+.4*r(),b=-.25-.5*r();c.save();bord(c,P,3);c.clip();for(let i=0;i<4;i++)poly(c,[P(i/4,0),P(i/4,1),P((i+1)/4,1),P((i+1)/4,0)],W(v+.05-.05*i,1,P(i/4,.5)));for(let k=1;k<9;k++){const A=[],q=.22*k+.05*r();for(let i=0;i<=12;i++){const g=i/12*PI;A.push(P(cl(b+Math.sin(g)*q),cl(a+Math.cos(g)*q)))}trait(c,A,W(v+(k%2?-.2:.14),.6,A[6]),.7)}trait(c,[P(0,a),P(.45,a+.06),P(.8,a-.03)],W(.02,.8),.8);trait(c,[P(.05,0),P(.05,1)],W(v+.36,.7,P(0,.5)),.9);c.restore()};
 /* un clou de forgeron, sa tête battue, la rouille qui coule ; a : vers où elle coule */
 const clou=(c,x,y,q,v,s,a)=>{const r=rn(s*53+11),n=6+s%3,P=[];if(a!==0){const h=q*(2.4+4*r()),g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'rgba(70,34,22,.5)');g.addColorStop(1,'rgba(70,34,22,0)');c.fillStyle=g;c.fillRect(x-q*.4,y,q*.8,h)}
  for(const [d,k] of [[1.75,.22],[1.35,.45]]){c.fillStyle='rgba(4,4,10,'+k+')';c.beginPath();c.ellipse(x+q*.35,y+q*.55,q*d,q*d*.92,0,0,TAU);c.fill()}
  for(let i=0;i<n;i++){const g=i/n*TAU+r()*.5,k=q*(.88+.24*r());P.push([x+Math.cos(g)*k,y+Math.sin(g)*k*.95])}const m=[x-q*.12,y-q*.16];for(let i=0;i<n;i++){const A=P[i],B=P[(i+1)%n],w=((A[0]+B[0])/2-x)*-.6+((A[1]+B[1])/2-y)*-.8;poly(c,[A,B,m],M(v+.34*w/q,1,[x,y]))}poly(c,P.map(z=>[lp(z[0],m[0],.6),lp(z[1],m[1],.6)]),M(v+.24,1,[x,y]))};
 /* une bande de fer battu sur la surface P : son ombre, son épaisseur, ses coups de marteau, sa rouille, ses clous ; o.pointe : longueur du bout en fer de lance ; o.ep : épaisseur [dx, dy] ; o.clous : places u */
 const bande=(c,P,L,l,v,s,o)=>{o=o||{};const r=rn(s*31+7),z=(o.pointe||0)/L,H=z?[[0,.08],[1-z,.2],[1-z*.86,-.32],[1,.5],[1-z*.86,1.32],[1-z,.8],[0,.92]]:[[0,0],[.5,.02],[1,0],[1,1],[.5,.97],[0,1]],B=H.map(q=>P(q[0],q[1])),[ex,ey]=o.ep||[.8,1.6],tr=(d,e)=>B.map(p=>[p[0]+d,p[1]+e]);
  for(const [k,a] of [[2.7,.2],[1.9,.3],[1.3,.45]])poly(c,tr(ex*k,ey*k),'rgba(3,3,9,'+a+')');poly(c,tr(ex,ey),M(v-.3,1));poly(c,B,M(v,1,P(.5,.5)));c.save();c.beginPath();B.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.clip();
  const n=Math.max(3,Math.round(L/9));for(let i=0;i<n;i++)for(const [a,b,d] of [[-.4,.3,.1],[.3,.72,0],[.72,1.4,-.13]]){const e=(r()-.5)*.13,x=i/n,y=(i+1)/n+.01;poly(c,[P(x,a),P(x,b+.12*(r()-.5)),P(y,b+.12*(r()-.5)),P(y,a)],M(v+d+e,.9,P(x,.5)))}
  for(let i=0,k=Math.round(L*l/38);i<k;i++){const p=P(r(),r()<.6?.7+.35*r():r()),q=(.4+1*r()*r())*Math.min(1.5,l/7);c.fillStyle=['rgba(86,44,30,.6)','rgba(128,72,46,.5)','rgba(50,28,26,.65)'][i%3];c.beginPath();c.ellipse(p[0],p[1],q*1.5,q*.8,r()*3,0,TAU);c.fill()}
  c.restore();for(let i=0;i<B.length/2-1;i++)trait(c,[B[i],B[i+1]],M(v+.46,.8,B[i]),.9);if(z)trait(c,[B[2],B[3]],M(v+.46,.8,B[2]),.9);
  (o.clous||[]).forEach((u,i)=>{const p=P(u,.5);clou(c,p[0],p[1],(o.q||l*.26)*(.92+.16*r()),v+.12,s*7+i,o.coule)})};
 /* une tige ronde qui suit une ligne : anneaux, axes */
 const tige=(c,L,w,v)=>{c.save();c.lineCap='round';c.lineJoin='round';trait(c,L.map(p=>[p[0]+w*.45,p[1]+w*.6]),'rgba(3,3,9,.4)',w*1.25);trait(c,L,M(v-.24,1,L[0]),w);c.lineCap='butt';for(let i=1;i<L.length;i++){const a=L[i-1],b=L[i],h=Math.hypot(b[0]-a[0],b[1]-a[1])||1,n=[-(b[1]-a[1])/h,(b[0]-a[0])/h],g=(-n[0]*.55-n[1]*.83)>0?1:-1,k=Math.abs(n[0]*.55+n[1]*.83);const e=k=>[a,b].map((p,z)=>[p[0]+n[0]*g*w*k+(z?.3:-.3)*(b[0]-a[0])/h,p[1]+n[1]*g*w*k+(z?.3:-.3)*(b[1]-a[1])/h]);trait(c,e(.13),M(v+.02+.16*k,1,a),w*.6);if(k>.35)trait(c,e(.27),M(v+.3+.18*k,.9,a),w*.2)}c.restore()};
 return{W,M,planche,bout,bande,clou,tige}};
return{pose,rectP,de}})();
