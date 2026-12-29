/* ================= blessures de la Voix, v2 : ce qui manque vraiment =================
   Une cassure part d'un bord et montre le dessous : sous la robe, le creux et les cordes de la voix, tendues de la gorge à l'ourlet.
   Points des accrocs : robe [angle, hauteur 0 à 1, écart px] (suivent les plis) ; capuche en px. n : 0 intacte, 1, 2. */
const VB=(()=>{const TAU=Math.PI*2,sin=Math.sin,cos=Math.cos,cl=v=>v<0?0:v>1?1:v,lp=(a,b,k)=>a+(b-a)*k,H=VO.H,ez=VO.ez;
const n=()=>BLC.niv(),u=()=>{const b=S.ble||[],t=b[b[1]!=null?1:0];return t==null?-1:gt-t};
/* une étoffe se déchire le long de ses fils : de longues courses à peine tremblées, et de loin en loin un cran net. Toujours les mêmes */
const dech=(P,g,am,pas)=>{const R=[P[0]];for(let i=1;i<P.length;i++){const A=P[i-1],B=P[i],l=Math.hypot(B[0]-A[0],B[1]-A[1])||1,m=Math.max(1,Math.round(l/pas)),cr=m>2?1+Math.floor(H(i,g+4)*(m-2)):-1,b=(H(i,g)-.5)*am*1.5;for(let j=1;j<=m;j++){const v=j/m,k=j<m?b*sin(v*Math.PI)+(H(i*7+j,g)-.5)*am*.35+(j===cr?am*.75*(H(i,g+6)<.5?-1:1):0):0;R.push([lp(A[0],B[0],v)-(B[1]-A[1])/l*k,lp(A[1],B[1],v)+(B[0]-A[0])/l*k,lp(A[2]||0,B[2]||0,v)])}}return R};
/* l'étoffe n'a pas d'arête : un passage d'arrondi, les deux bouts gardés */
const doux=P=>{const R=[P[0]];for(let i=1;i<P.length-1;i++)for(const v of[.74,.26]){const o=v>.5?P[i-1]:P[i+1],k=v>.5?v:1-v;R.push([lp(o[0],P[i][0],k),lp(o[1],P[i][1],k)])}R.push(P[P.length-1]);return R};
const poly=(c,P)=>{P.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath()},trait=(c,P,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();P.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()};
/* bord d'une vraie déchirure : l'étoffe a une épaisseur. Q la ligne arrachée, sg le côté du trou (+1, -1), ep épaisseur, tons [ombre, étoffe, jour].
   De l'étoffe vers le trou : le pli qui se creuse avant le bord, la tranche (claire là où elle regarde le jour, sombre ailleurs), quelques fils tirés, et des languettes retournées qui montrent la doublure */
const TR=['#33255a','#6b5794','#c6b6dc'],TC=['#1a1033','#43336f','#9a86c8'];
function bord(c,Q,s,g,sg,ep,t,rab){const n=Q.length,E=[],B=[],F=[];t=t||TR;ep=ep||4.4;
  for(let i=0;i<n;i++){const a=Q[Math.max(0,i-1)],b=Q[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,x=-dy/l*sg,y=dx/l*sg,e=ep*(.35+.95*H(i,g+11))*Math.min(1,(i+.25)/1.5,(n-.75-i)/1.5);E.push([x,y]);B.push([Q[i][0]+x*e,Q[i][1]+y*e+e*.25]);F.push([Q[i][0]-x*ep*.8,Q[i][1]-y*ep*.8])}
  const bande=(U,V,col)=>{c.fillStyle=col;c.beginPath();U.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));for(let i=V.length-1;i>=0;i--)c.lineTo(V[i][0],V[i][1]);c.closePath();c.fill()};
  if(t!==TC)bande(F,Q,'rgba(14,5,32,.26)');/* le creux du pli reste sur l'étoffe : seulement là où un tracé le borne */bande(Q,B,t[1]);
  /* la tranche tourne : au jour d'un côté, à l'ombre de l'autre */
  for(const[k,col]of[[1,t[2]],[-1,t[0]]]){c.fillStyle=col;c.beginPath();for(let i=1;i<n;i++){const d=-(E[i][0]+E[i-1][0])*.36-(E[i][1]+E[i-1][1])*.32;if(k>0?d<.12:d>-.3)continue;const v=k>0?.62:1,q=(j)=>[lp(Q[j][0],B[j][0],v),lp(Q[j][1],B[j][1],v)],a=q(i-1),b=q(i);c.moveTo(Q[i-1][0],Q[i-1][1]);c.lineTo(Q[i][0],Q[i][1]);c.lineTo(b[0],b[1]);c.lineTo(a[0],a[1]);c.closePath()}c.fill()}
  /* fils tirés : effilés, peu nombreux, jamais deux pareils */
  c.fillStyle=t[1];c.beginPath();for(let i=2;i<n-2&&ep>3.5;i++){if(H(i,g+21)>.16||Q[i][1]>115)continue;const l=5+10*H(i,g+22),x=B[i][0],y=B[i][1],w=.9,q=(H(i,g+23)-.5)*7+E[i][0]*3+s.L[4]*.05+sin(s.ph+i)*1.4;c.moveTo(x-w,y-1);c.quadraticCurveTo(x-w*.4+q*.2,y+l*.6,x+q,y+l);c.quadraticCurveTo(x+w+q*.3,y+l*.5,x+w,y-1);c.closePath()}c.fill();
  /* languettes retournées sur l'étoffe : l'envers, son ombre dessous, l'arête du pli au jour */
  for(const[v,l,w]of rab||[]){const i=Math.max(1,Math.min(n-2,Math.round((n-1)*v))),q=Q[i],e=E[i],a=[q[0]+e[1]*w*.5,q[1]-e[0]*w*.5],b=[q[0]-e[1]*w*.5,q[1]+e[0]*w*.5],hi=a[1]<b[1]?a:b,lo=a[1]<b[1]?b:a,p=[q[0]-e[0]*l*.62+sin(s.ph*.9+i)*.8,q[1]-e[1]*l*.3+l*.72];
    const P=(o)=>{c.beginPath();c.moveTo(hi[0]+o,hi[1]+o);c.quadraticCurveTo(lp(hi[0],p[0],.62)-e[0]*l*.14+o,lp(hi[1],p[1],.4)+o,p[0]+o,p[1]+o*1.5);c.quadraticCurveTo(lp(lo[0],p[0],.5)+o,lp(lo[1],p[1],.35)+o,lo[0]+o,lo[1]+o);c.closePath()};
    P(2);c.fillStyle='rgba(5,1,14,.4)';c.fill();P(0);c.fillStyle=t[0];c.fill();c.beginPath();c.moveTo(hi[0],hi[1]);c.quadraticCurveTo(lp(hi[0],p[0],.62)-e[0]*l*.14,lp(hi[1],p[1],.4),p[0],p[1]);c.quadraticCurveTo(lp(hi[0],p[0],.5),lp(hi[1],p[1],.5),lp(hi[0],lo[0],.45),lp(hi[1],lo[1],.45));c.closePath();c.fillStyle=t[1];c.fill()}}
/* lambeau qui pend : il ne tient plus que par un coin, s'élargit, puis finit déchiré en deux langues inégales */
function lambeau(c,s,x,y,l,w,g,a0,c1,c2,large){/* large : tenu par tout un bord, pas par un coin */const P=[[x,y]];let A=Math.PI/2+(a0||0);for(let i=1;i<=5;i++){A+=.05*sin(s.ph*1.2-i*.7+g)*(1+s.v)-s.L[3+(i>>1)]*.0016;P.push([P[i-1][0]+cos(A)*l/5,P[i-1][1]+sin(A)*l/5])}
  const L=[large||.16,large||.62,1,.95,.8,.62],G=[],D=[];P.forEach((p,i)=>{const z=w*.56*L[i]*(1+(H(i,g)-.5)*.3);G.push([p[0]+z,p[1]-z*.2]);D.push([p[0]-z*.9,p[1]+z*.3])});const e=P[5],b=[[e[0]+w*.34,e[1]+l*.26],[e[0]+w*.08,e[1]-l*.05],[e[0]-w*.3,e[1]+l*.12]];
  const corps=o=>{c.beginPath();c.moveTo(G[0][0]+o,G[0][1]+o);VO.side(c,o?G.map(q=>[q[0]+o,q[1]+o]):G,6);c.quadraticCurveTo(G[5][0]+o,G[5][1]+l*.12+o,b[0][0]+o,b[0][1]+o);c.quadraticCurveTo(b[1][0]+w*.12+o,b[1][1]+l*.06+o,b[1][0]+o,b[1][1]+o);c.quadraticCurveTo(b[2][0]+w*.08+o,b[2][1]-l*.06+o,b[2][0]+o,b[2][1]+o);c.quadraticCurveTo(D[5][0]+o,D[5][1]+o,D[4][0]+o,D[4][1]+o);for(let i=3;i>=0;i--)c.lineTo(D[i][0]+o,D[i][1]+o);c.closePath()};
  corps(0);c.fillStyle=c1;c.fill();c.save();c.clip();
  /* un pli tourne sur la longueur : une face au jour, le creux à l'ombre */
  c.fillStyle=c2;c.beginPath();c.moveTo(D[0][0],D[0][1]);for(let i=1;i<6;i++)c.lineTo(D[i][0]-1,D[i][1]);c.lineTo(b[2][0],b[2][1]);for(let i=5;i>=0;i--)c.lineTo(lp(D[i][0],G[i][0],.42+.12*sin(i*1.7+g)),lp(D[i][1],G[i][1],.4));c.closePath();c.fill();
  c.fillStyle='rgba(10,3,24,.38)';c.beginPath();for(let i=0;i<6;i++){const q=.42+.12*sin(i*1.7+g);i?c.lineTo(lp(D[i][0],G[i][0],q),lp(D[i][1],G[i][1],.4)):c.moveTo(lp(D[i][0],G[i][0],q),lp(D[i][1],G[i][1],.4))}for(let i=5;i>=0;i--)c.lineTo(lp(D[i][0],G[i][0],.66),lp(D[i][1],G[i][1],.6));c.closePath();c.fill();c.restore()}
/* ---- robe ---- lignes ouvertes, refermées sous l'ourlet */
const RO=[null,[
  dech([[-1.5,1.2,-40],[-1.57,.86,-16],[-1.57,.47,-1],[-1.36,.56],[-1.2,.70],[-1.08,.66],[-.98,.82],[-.90,1.2]],3,.05,.07),
  dech([[-.52,1.2],[-.50,.84],[-.42,.62],[-.36,.44],[-.20,.38],[-.06,.55],[.02,.70],[.16,.86],[.22,1.2]],5,.05,.06)],[
  dech([[-1.5,1.2,-40],[-1.57,.80,-16],[-1.57,.39,-1],[-1.30,.50],[-1.14,.66],[-1.02,.60],[-.90,.80],[-.84,1.2]],3,.05,.07),
  dech([[-.70,1.2],[-.70,.84],[-.62,.62],[-.66,.44],[-.50,.28],[-.24,.16],[.06,.19],[.24,.32],[.30,.52],[.46,.66],[.44,.84],[.50,1.2]],5,.05,.06),
  dech([[.66,1.2],[.70,.88],[.84,.70],[1.0,.74],[1.12,.52],[1.30,.44],[1.57,.33,1],[1.57,.78,17],[1.5,1.2,40]],9,.05,.07)]];
let CAR=null;/* de quel côté de la ligne est le trou */const hors=(c,q)=>{c.beginPath();c.rect(-400,-400,900,900);poly(c,q);c.clip('evenodd')},trou=q=>{let a=0;for(let i=0;i<q.length;i++){const p=q[i],r=q[(i+1)%q.length];a+=p[0]*r[1]-r[0]*p[1]}return a>0?1:-1},RAB=[[[.42,17,11]],[[.24,20,13],[.62,24,14],[.8,15,10]],[[.4,18,12]]];
function robeAv(c,s,T,P,a,N,tour,pt){if(RIP.robe_)N=RIP.robe_(N);
  const U=[0,.2,.45,.72,1],B=[0,1,2,3,4].map(()=>[0,0]),df=(P.defait||0)**2,at=q=>{const th=Math.max(-1.5708,Math.min(1.5708,q[0]+tour*.6)),v=q[1];pt(B,th,0);let j=0;while(j<3&&v>U[j+1])j++;const k=(v-U[j])/(U[j+1]-U[j]);return[lp(B[j][0],B[j+1][0],k)+(q[2]||0),lp(B[j][1],B[j+1][1],k)]};
  const Z=CAR=(N>1?RIP.robe(RO[N]):RO[N]).map(L=>doux(L.map(at)));
  /* dessous : l'envers du dos, puis les cordes ; le bas du dos s'arrête avant l'ourlet, on voit le jour */
  c.save();c.beginPath();Z.forEach(q=>poly(c,q));c.clip();const F=[];for(let i=0;i<=14;i++){const th=-1.45+2.9*i/14;F.push(at([th,((i%2?.93:.80)-.09*H(i,31))*RIP.dos(i)]))}
  const g0=at([0,.1]),g1=at([0,1]);c.beginPath();const h0=at([-1.5,.1]),h1=at([1.5,.1]);c.moveTo(h0[0]+4,h0[1]);F.forEach(q=>c.lineTo(q[0],q[1]-6));c.lineTo(h1[0]-4,h1[1]);c.closePath();const gr=c.createLinearGradient(0,g0[1],0,g1[1]);gr.addColorStop(0,'#0a0414');gr.addColorStop(.55,'#1a0f33');gr.addColorStop(1,'#33225c');c.fillStyle=gr;c.fill();c.save();c.clip();
  for(let i=0;i<9;i++){const th=-1.3+i*.325,A=at([th*.8,.15]),M=at([th,.55]),E=at([th+.03,1]),E2=at([th+.15,1]);c.fillStyle=i%2?'rgba(96,70,158,.5)':'rgba(6,1,16,.5)';c.beginPath();c.moveTo(A[0],A[1]);c.quadraticCurveTo(M[0],M[1],E[0],E[1]);c.lineTo(E2[0],E2[1]);c.quadraticCurveTo(M[0]+5,M[1],A[0],A[1]);c.fill()}
  VO.gl(c,g0[0]-4,g0[1]+58,N>1?66:46,'150,96,245',(N>1?.75:.6)+.25*sin(T*2.1));
  /* l'étoffe du dessus porte son ombre sur le creux */
  c.lineJoin='round';for(const [w,o] of [[16,.22],[8,.3]])Z.forEach(q=>trait(c,q,`rgba(4,0,12,${o})`,w));c.restore();
  cordes(c,s,T,N,at,df);
  /* l'étoffe manque partout où un des trous passe, même là où deux trous se rejoignent */c.restore();c.save();Z.forEach(q=>hors(c,q))}
/* bords des accrocs, coupés à la silhouette de la robe (tracé donné par la robe, vivante) */
function robeB(c,s,sil){c.restore();c.save();c.beginPath();sil();c.clip();const t=c.createLinearGradient(0,-40,0,170);t.addColorStop(0,'#e6dcd8');t.addColorStop(.45,'#b7a7c4');t.addColorStop(1,'#8a76b2');CAR.forEach((q,i)=>{c.save();CAR.forEach(r=>r!==q&&hors(c,r));bord(c,q,s,i*9+3,trou(q),i===1?5.2:4.4,['#2a1d4b','#6f5d92',t],RAB[i]);c.restore()});c.restore();c.save();CAR.forEach(q=>hors(c,q))}
function robeAp(c,s,T,N){if(RIP.robe_)N=RIP.robe_(N);c.restore();const Z=CAR[1],m=q=>Z[Math.round((Z.length-1)*q)];
  /* pans arrachés qui tiennent encore par un coin */
  const p=m(N>1?.34:.44),r=m(N>1?.72:.7);lambeau(c,s,p[0],p[1]-3,N>1?62:40,N>1?15:11,4,.12,'#5b4784','#9d8cb8');lambeau(c,s,r[0]+2,r[1]-3,N>1?46:30,N>1?12:9,8,-.1,'#37285c','#6a5593');
  if(N>1){const e=CAR[2],k=e[Math.round(e.length*.55)];lambeau(c,s,k[0],k[1]-4,54,13,12,-.18,'#231840','#4b3a78')}}
/* cordes de la voix : entières au premier coup, trois sur cinq rompues au second ; les bouts rompus s'enroulent et fouettent */
function cordes(c,s,T,N,at,df){const g=s.sing,w=u(),neuf=N>1&&w>=0&&w<1.6?Math.exp(-w*2.6):0;c.lineCap='round';const bt=[0,0,0];
  for(let i=0;i<5;i++){const x=(i-2)*.13-.06,A=at([x*.5,.08]),rompt=N>1?i!==1&&i!==3:i===4,b=at([x*1.5,.99]);let P;
    if(!rompt){bt[0]+=b[0];bt[1]+=b[1];bt[2]++;const am=1+3*g+(N>1?1.2:0),m=at([x*1.1,.55]);P=k=>[k<.5?lp(A[0],m[0],k*2):lp(m[0],b[0],k*2-1),lp(A[1],b[1],k),sin(k*Math.PI)*am*sin(T*(37+i*7)+k*6)]}
    else{const l=[.34,0,.62,0,.48][i],e=at([x*1.3,l]);P=k=>{const z=Math.max(0,k-.62)/.38,q=z*4.6*(i%2?1:-1)+sin(T*2.2+i)*.3*z,r=11*z*(1-z*.35);return[lp(A[0],e[0],Math.min(1,k/.62))+sin(q)*r*(i>2?1:-1)+s.L[5]*.09*k+neuf*sin(T*38+k*9+i)*26*k,lp(A[1],e[1],Math.min(1,k/.62))+(1-cos(q))*r*.8-neuf*44*k,0]}}
    c.beginPath();for(let k=0;k<=16;k++){const q=P(k/16);k?c.lineTo(q[0]+q[2],q[1]):c.moveTo(q[0],q[1])}
    c.strokeStyle='rgba(128,80,222,.45)';c.lineWidth=4.2;c.stroke();c.strokeStyle=rompt?'#b795f2':'#ecdfff';c.lineWidth=rompt?1.5:1.7;c.stroke();
    if(rompt){const q=P(1);VO.gl(c,q[0],q[1],9,'226,206,255',.7+.3*sin(T*5+i))}}
  /* les cordes descendent plus bas que la robe déchirée : le reflet se pose sous leurs bouts (CV.pied) */const m=c.getTransform(),X=bt[0]/bt[2],Y=bt[1]/bt[2];s.pied=[m.a*X+m.c*Y+m.e,m.b*X+m.d*Y+m.f]}
/* ---- capuche ---- */
const CP=[null,dech([[-2,0],[4,9],[9,3],[15,15],[24,20]],2,2,5),dech([[-6,2],[4,16],[10,12],[13,26],[24,30],[19,44],[31,54],[27,68],[39,78],[31,92],[37,104],[29,114],[34,126]],6,4,6)];
function capuAv(c,s,T,m,tp,N){if(RIP.tete_)N=RIP.tete_(N); /* m : base de la pointe, tp : la pointe. 1, la pointe est partie ; 2, tout le côté droit s'ouvre jusqu'au cou */
  const L=CP[N].map(q=>[m[0]+q[0]-(N>1?4:2),m[1]+q[1]-(N>1?2:0)]);if(N<2){const f=L[0],e=L[L.length-1];L.unshift([f[0]-26,f[1]-9]);L.push([e[0]+30,e[1]+4])}else L.unshift([L[0][0]-14,L[0][1]-10]);
  s.cp=doux(L.slice(1,N>1?undefined:-1));const Q=[...L,[140,L[L.length-1][1]],[140,-300],[L[0][0],-300]];
  if(N>1){/* l'envers du dos de la capuche, en retrait : le vide derrière le miroir */const e=L[L.length-1];c.beginPath();c.moveTo(m[0]-14,m[1]+14);c.lineTo(m[0]+6,m[1]+20);c.lineTo(m[0]+16,m[1]+34);c.lineTo(m[0]+22,m[1]+37);c.quadraticCurveTo(m[0]+34,m[1]+66,m[0]+32,m[1]+94);c.lineTo(m[0]+37,m[1]+108);c.lineTo(e[0]-4,e[1]);c.lineTo(-6,-60);c.closePath();const g=c.createLinearGradient(0,0,46,0);g.addColorStop(0,'#05020b');g.addColorStop(1,'#2b1c50');c.fillStyle=g;c.fill();c.strokeStyle='rgba(150,122,206,.6)';c.lineWidth=1.1;c.stroke()}
  else{c.beginPath();c.ellipse(L[3][0]+3,L[3][1]+3,15,6.5,.55,0,TAU);c.fillStyle='#0a0416';c.fill();c.strokeStyle='#6a539c';c.lineWidth=1.4;c.stroke()}
  c.save();c.beginPath();c.rect(-400,-400,900,900);poly(c,Q);c.clip('evenodd')}
function capuAp(c,s,T,N){if(RIP.tete_)N=RIP.tete_(N);c.restore();bord(c,s.cp,s,N>1?21:14,-1,N>1?4.6:3.4,TC,N>1?[[.2,15,11],[.66,18,12]]:[]);
  if(N>1){const L=s.cp,a=L[Math.round(L.length*.42)],b=L[Math.round(L.length*.86)];lambeau(c,s,a[0]+2,a[1],26,9,31,-.5,'#1d1237','#4a3778');lambeau(c,s,b[0]+3,b[1]-4,36,12,35,-.35,'#1d1237','#4a3778')}}
/* le souffle qui s'échappe du vide derrière le miroir : filets effilés */
function souffle(c,T,N,x0,y0){if(RIP.tete_)N=RIP.tete_(N);if(N<2)return;for(let i=0;i<6;i++){const v=(T*.36+i/6)%1,x=x0+v*(26+9*sin(i*2.1)),y=y0+(i*41%46)-v*62,w=(1-v)*3.4*Math.min(1,v*6);c.globalAlpha=(1-v)*.8;c.fillStyle=i%2?'#b99af5':'#ede2ff';c.beginPath();c.moveTo(x-5-9*v,y+20);c.quadraticCurveTo(x+w+4*sin(T*2+i),y+6,x+6*sin(T*1.7+i),y-13);c.quadraticCurveTo(x-w,y+4,x-5-9*v,y+20);c.fill()}c.globalAlpha=1}
/* ---- bras proche : la manche est arrachée au-dessus du coude, le bras est nu ---- */
function mancheN(c,s,A,T,P){const {S,E}=A,O=A.O||S,z=1-.28*(A.k||0),d=[E[0]-S[0],E[1]-S[1]],l=Math.hypot(d[0],d[1])||1,e=[d[0]/l,d[1]/l];let nn=[-e[1],e[0]];if(nn[1]<0)nn=[-nn[0],-nn[1]];/* nn : le dessous du bras */const q=(k,w)=>[S[0]+d[0]*k+nn[0]*w,S[1]+d[1]*k+nn[1]*w];
  /* la manche, au-dessus du coude ; son ouverture bâille, on voit l'envers derrière le bras */
  const y=s.ph*1.1,f=sin(y)*1.6*(1+s.v),Z=dech([q(.66*z,-11),q(.78*z,-5),q(.70*z,2),q(.84*z,8),q(.74*z,15+f),q(.60*z,20+f)],17,3,5),env=()=>{c.moveTo(O[0]+20,O[1]-18);c.quadraticCurveTo(q(.32,-15)[0],q(.32,-15)[1],Z[0][0],Z[0][1])},bas=()=>{c.quadraticCurveTo(q(.3,25+f)[0],q(.3,25+f)[1],O[0]+20,O[1]+12+14*(A.k||0))};
  c.fillStyle='#120a26';c.beginPath();c.moveTo(Z[0][0],Z[0][1]);const o=q(.80*z,3);c.quadraticCurveTo(o[0]-nn[0]*6,o[1]-nn[1]*6,o[0],o[1]);c.quadraticCurveTo(q(.76*z,12)[0],q(.76*z,12)[1],Z[Z.length-1][0],Z[Z.length-1][1]);c.lineTo(q(.3,4)[0],q(.3,4)[1]);c.closePath();c.fill();
  /* le bras : plein, un muscle maigre, resserré au-dessus du coude */
  VO.limb(c,[q(0,1),q(.4,1),q(.75,.4),E],[8.5,8.6,6.6,5.6]);c.fillStyle='#4a3a78';c.fill();VO.limb(c,[q(.1,-4),q(.5,-4.6),q(.8,-3.4),q(1,-2.6)],[1.6,2.6,2,1]);c.fillStyle='rgba(206,184,246,.7)';c.fill();VO.limb(c,[q(.4,6),q(.7,4.6),q(1,3.6)],[2,2.4,1.4]);c.fillStyle='rgba(16,6,36,.4)';c.fill();
  avant(c,A);
  /* l'ombre de la manche sur le bras nu */c.save();c.beginPath();c.moveTo(q(.5,-9)[0],q(.5,-9)[1]);for(const p of[q(.93*z,-9),q(.97*z,0),q(.95*z,9),q(.5,9)])c.lineTo(p[0],p[1]);c.closePath();c.clip();VO.limb(c,[q(.4,1),q(.75,.4),E],[8.6,6.6,5.6]);c.fillStyle='rgba(8,2,20,.36)';c.fill();c.restore();
  c.beginPath();env();Z.forEach(p=>c.lineTo(p[0],p[1]));bas();c.closePath();c.fillStyle='#4b397b';c.fill();
  c.save();c.clip();c.fillStyle='rgba(182,158,226,.55)';c.beginPath();c.moveTo(q(.12,-24)[0],q(.12,-24)[1]);c.lineTo(Z[0][0],Z[0][1]-4);c.lineTo(q(.74,-3)[0],q(.74,-3)[1]);c.quadraticCurveTo(q(.4,-4)[0],q(.4,-4)[1],q(.12,-13)[0],q(.12,-13)[1]);c.closePath();c.fill();c.fillStyle='rgba(18,8,40,.55)';c.beginPath();c.moveTo(q(.8,10)[0],q(.8,10)[1]);c.quadraticCurveTo(q(.4,8)[0],q(.4,8)[1],S[0]+8,S[1]+12);c.lineTo(S[0]+12,S[1]+34);c.lineTo(q(.6,30)[0],q(.6,30)[1]);c.closePath();c.fill();
  /* plis tendus depuis l'épaule */c.strokeStyle='rgba(8,3,20,.5)';c.lineCap='round';for(const[k,w,z]of[[.7,3,1.3],[.72,11,1.5]]){c.lineWidth=z;c.beginPath();c.moveTo(S[0]+2,S[1]+w*.5);c.quadraticCurveTo(q(.4,w-3)[0],q(.4,w-3)[1],q(k,w)[0],q(k,w)[1]);c.stroke()}c.restore();
  bord(c,Z,s,17,-tour(Z,e),3.6,TC,[[.5,13,9]]);const k=Z[Z.length-1];lambeau(c,s,k[0]+5,k[1]-6,36,14,19,.2,'#33245a','#4b397b',1)}
/* le côté du trou, au bout de la manche : vers le coude */
const tour=(Z,e)=>{const a=Z[0],b=Z[Z.length-1];return -(b[1]-a[1])*e[0]+(b[0]-a[0])*e[1]>0?-1:1};
/* le coude : une articulation ronde, l'os à peine marqué du côté où le bras plie */
function coude(c,A){const{S,E,W}=A,a=[E[0]-S[0],E[1]-S[1]],b=[W[0]-E[0],W[1]-E[1]],u=Math.hypot(a[0],a[1])||1,v=Math.hypot(b[0],b[1])||1,x=a[0]/u-b[0]/v,y=a[1]/u-b[1]/v,m=Math.min(1.4,Math.hypot(x,y)),an=Math.atan2(y,x);
  c.fillStyle='#4a3a78';c.beginPath();c.ellipse(E[0]+x*.9,E[1]+y*.9,5.7+m*.9,5.6,an,0,TAU);c.fill();c.fillStyle='rgba(206,184,246,.5)';c.beginPath();c.ellipse(E[0]-1.4,E[1]-2.6,3,1.6,-.5,0,TAU);c.fill()}
/* l'avant-bras nu, du coude au poignet : plein sous le coude, sec au poignet, son dessous à l'ombre */
function avant(c,A){const{E,W,an}=A,q=(k,w)=>[lp(E[0],W[0],k),lp(E[1],W[1],k)+(w||0)*Math.abs(cos(an))],x=sin(an),y=cos(an);coude(c,A);VO.limb(c,[E,q(.24,1.2),q(.52,1),W],[5.6,8.8,6.6,4.1]);c.fillStyle='#4a3a78';c.fill();
  VO.limb(c,[[E[0]+x*2,E[1]-y*2],[q(.5)[0]+x*3.2,q(.5)[1]-y*3.2],[W[0]+x*2,W[1]-y*2]],[1.4,2.2,1.2]);c.fillStyle='rgba(206,184,246,.75)';c.fill();VO.limb(c,[[q(.08)[0]-x*3,q(.08)[1]+y*3],[q(.4)[0]-x*4.6,q(.4)[1]+y*4.6],[q(.95)[0]-x*2.4,q(.95)[1]+y*2.4]],[1.2,2.2,.8]);c.fillStyle='rgba(16,6,36,.4)';c.fill()}
/* par-dessus la cape : seulement le bout de l'avant-bras, le reste sort de dessous ; mains devant le visage, tout l'avant-bras */
/* mains devant le visage : le bras part plus bas sous la cape, il s'écarte de l'avant-bras et se lit sous lui ; O : la vraie épaule, d'où tombe la manche */
const bas=(A,k)=>({...A,S:[A.S[0]+2*k,A.S[1]+31*k],O:A.S,k});
function avantAp(c,A,P){const{E,W,an}=A;c.save();if(!P.devant){c.save();c.translate(lp(E[0],W[0],.55),lp(E[1],W[1],.55));c.rotate(an);c.beginPath();c.rect(0,-40,200,80);c.restore();c.clip()}
  else{/* il passe devant la capuche : son ombre s'y pose */const q=(k,w)=>[lp(E[0],W[0],k)+w*.6,lp(E[1],W[1],k)+w];VO.limb(c,[q(.3,5),q(.5,6),q(.8,6),q(1,5)],[2,6,5,3]);c.fillStyle='rgba(6,2,18,.45)';c.fill();}
  avant(c,A);c.restore()}
/* le côté où le coude plie (1 à -1) : dehors et vers le bas ; main basse, il passe par devant (le bras se raccourcit) et ressort du côté du dehors, jamais dans la robe */
const plie=(x,y)=>{const w=u(),e=w<0?1:ez(w/.35),k=Math.max(-1,Math.min(1,(-.8*y-.6*x)/.3));return lp(1,k<0?.6*Math.sin(k*1.5708):Math.sin(k*1.5708),e)};
/* griffes de verre rompues */
const griffe=(i,j)=>{const N=n();return N&&(i===0?(j===2||N>1&&j===0):(N>1&&(j===1||j===3)))?.36:1};
const ruban=r=>{const N=n();return N>1?[.30,.44,.62,.38][r]*RIP.rub():N?[.46,1,1,.62][r]:1};
/* mantelet : lambeaux partis ou raccourcis [côté g, d] */
const mant=(Z,g)=>{const N=n();if(!N)return Z;const k=g<0?(N>1?[.0,.42,.75,.55]:[.36,.46,.6,1]):(N>1?[.3,.46,1,.6]:[1,1,.7,1]);return Z.map((z,j)=>k[j]===1?z:k[j]===0?null:[z[0],z[1],lp(z[1],z[2],k[j]),lp(-40,z[3],k[j]),z[4]])};
const calme=(P,i)=>{const V=DYN_T.voix,d=i===0?DYN.voix():0,z=k=>Math.abs(P[k]-(V[k]||0)*d);return 1-Math.min(1,(z('bg')+z('bd')*.6+z('buste')*4+z('tete')*2+z('vent')*.6)*1.7)};
/* ---- posture ---- elle se voûte vers l'avant, descend, porte la main à sa gorge ; les gestes d'attaque reprennent toujours la main (cal) */
const PO=[{b:0,t:0,g:0,d:0,y:0,m:0},{b:-.05,t:-.13,g:-.42,d:.30,y:5,m:0},{b:-.12,t:-.27,g:-1.02,d:.62,y:11,m:0}];
function pose(P,i,cal){const N=n();if(!N)return P;if(i===0&&cal>0){const V=DYN_T.voix,d=DYN.voix()*cal*.8;for(const z of['bg','bd','buste','tete'])P[z]-=V[z]*d}
  const w=u(),k=w<0||w>3?0:Math.sin(Math.min(1,w/.08)*1.5708)*Math.exp(-Math.max(0,w-.12)*2.4),e=w<0?1:ez((w-.4)/.9),A=PO[N-1],B=PO[N],q=z=>lp(A[z],B[z],e)*Math.max(.25,cal),sp=N>1?Math.max(0,sin(rt*1.3))**12*.05:0;
  P.buste+=q('b')+.36*k+sp;P.tete+=q('t')+.5*k-sp*2;P.bg+=q('g')+.8*k;P.bd+=q('d')-1.1*k;P.y+=q('y')-10*k+(N>1?2*sin(rt*2.3):0);P.x+=46*k;P.serre+=.8*k;P.choc=Math.max(P.choc||0,k);P.vent=Math.max(P.vent||0,.9*k);P.plaie=q('m')*(1-k);return P}
/* ---- ce qui part : l'étoffe vole puis tombe en planant, le verre file droit ---- */
/* étoffe : une bande qui ondule sur toute sa longueur ; verre et cadre : des morceaux à facettes */
const TIS=[null,[[-34,-44,-150,-150,62,15,'#4b397b','#9d86cf'],[16,-165,130,-170,48,13,'#33235a','#7d69ae'],[-66,110,-150,-50,70,16,'#655580','#c3b6c6'],[0,96,80,-110,46,12,'#443365','#8f7fb0']],
  [[34,-130,190,-150,82,18,'#1d1237','#5b4788'],[-8,60,-170,-130,84,18,'#655580','#c3b6c6'],[56,90,170,-70,70,16,'#281a49','#64519a'],[90,-40,210,-40,64,10,'#33245a','#8f78c4'],[-44,-30,-190,-120,46,13,'#4b397b','#9d86cf']]];
const VER=[null,[[8,6,-150,-260,11],[14,16,90,-300,8],[4,18,-60,-200,6],[18,8,190,-220,6]],[[14,-24,150,-300,12],[18,4,210,-230,14],[12,24,-90,-280,11],[20,-10,70,-380,9],[10,14,-170,-200,8],[24,18,260,-160,7]]];
/* gerbe d'eau : couronne de langues effilées, gouttes, onde qui s'élargit */
function gicle(c,x,y,v,w,h,g){if(v<=0||v>=1)return;if(RIP.f()){w*=.5;h*=.42}const m=sin(Math.PI*Math.pow(v,.7)),A=c.globalAlpha;c.globalAlpha=A*Math.min(1,(1-v)*2.6);RPR.ride(c,x,y+1,w*(.6+1.5*v),v,'166,227,204',.8,.17,3);
  for(let j=0;j<3;j++){const k=[1,.74,.4][j];c.fillStyle=['#1d5c62','#5fa6a4','#d8fff0'][j];c.beginPath();for(let i=0;i<7;i++){const q=i/3-1,H1=h*m*(.45+.7*H(i,g))*(1-.35*q*q)*k,b=w*.17*k,X=x+q*w*.8,l=q*w*.6*v;c.moveTo(X-b,y+2);c.quadraticCurveTo(X-b*.5+l*.5,y-H1*.6,X+l*1.3,y-H1);c.quadraticCurveTo(X+b*.7+l*.5,y-H1*.5,X+b,y+2)}c.fill()}
  c.fillStyle='#c9f5e6';c.beginPath();for(let i=0;i<8;i++){const q=(i-3.5)/3.5,X=x+q*w*(.6+2*v),Y=y-h*(1+H(i,g+3))*3.6*v*(1-v);c.moveTo(X+2,Y);c.arc(X,Y,(1.2+1.4*H(i,g+5))*(1-v*.6),0,TAU)}c.fill();c.globalAlpha=A}
let D0=null;
function bande(c,x,y,L,w,t,g,al,c1,c2,plat){const n=9,A=[],B=[];let a=.5+g*1.3+t*(g%2?.5:-.5)*1.3,X=x,Y=y;for(let i=0;i<=n;i++){const v=i/n,q=a+.95*sin(t*3.2-v*4.2+g*2)*(.35+v*.65),z=w*.5*(.55+.45*sin(v*Math.PI))*(.35+.65*Math.abs(cos(t*2.1-v*2.6+g)));A.push([X-sin(q)*z,(Y+cos(q)*z*plat)]);B.push([X+sin(q)*z,(Y-cos(q)*z*plat)]);X+=cos(q)*L/n;Y+=sin(q)*L/n*plat}
  /* bouts arrachés, en langues */const bo=(p,q,s)=>[.25,.5,.75].map((v,i)=>[lp(p[0],q[0],v)+s*[5,-3,7][i],lp(p[1],q[1],v)+[3,0,-2][i]*plat]);
  const P=[...A,...bo(A[n],B[n],cos(a)>0?1:-1),...B.slice().reverse(),...bo(B[0],A[0],cos(a)>0?-1:1)];c.save();c.globalAlpha*=al;c.beginPath();poly(c,P);c.fillStyle=c1;c.fill();
  c.beginPath();c.moveTo(A[0][0],A[0][1]);VO.side(c,A,n+1);for(let i=n;i>=0;i--){const m=.45+.25*sin(i*1.3+t*2);c.lineTo(lp(A[i][0],B[i][0],m),lp(A[i][1],B[i][1],m))}c.closePath();c.fillStyle=c2;c.fill();c.restore()}
function choc(){const w=u(),N=n();if(w<0||w>4||!N)return;if(!D0||D0.t!==S.ble[N-1])D0={t:S.ble[N-1],p:voVu(0,'vis')||{x:0,y:0}};const c=ctx,k=VOICE_ART.s,O=D0.p,sol=GY+10;
  if(w<1.3)for(let i=0;i<30;i++){const a=H(i,3)*TAU,v=120+300*H(i,5),x=O.x+cos(a)*v*w*(1-.2*w),y=O.y+(sin(a)*v-90)*w+420*w*w,z=(2+4.5*H(i,7))*(1-w/1.5);if(y>sol)continue;c.save();c.translate(x,y);c.rotate(a+w*9*(H(i,9)-.5)*2);c.globalAlpha=1-cl((w-.8)/.5);c.fillStyle=['#f1e8ff','#8b84b8','#b2ecde','#5a4e8d'][i&3];c.beginPath();c.moveTo(-z,-z*.4);c.lineTo(z*1.3,0);c.lineTo(-z*.3,z*.7);c.fill();c.restore()}
  /* les facettes tombées du miroir : elles basculent, prennent la lumière, crèvent l'eau */
  VER[N].forEach((q,i)=>{const X=O.x+q[0]*k,Y=O.y+q[1]*k,g=880,h=sol-Y,t1=(-q[3]+Math.sqrt(q[3]*q[3]+2*g*h))/g,x=X+q[2]*Math.min(w,t1),y=Y+q[3]*w+.5*g*w*w;if(w>=t1){gicle(c,x,sol,(w-t1)/.62,14+q[4],20+q[4],61+i);return}
    const f=cos(w*7+i*2),z=q[4];c.save();c.translate(x,y);c.rotate(w*(i%2?6:-5)+i);c.scale(1,.35+.65*Math.abs(f));const F=[[[-z*.5,-z*1.5],[z*.55,-z*.5],[z*.35,z*.9],[-z*.1,z*1.7],[-z*.75,z*.2]],[[-z*1.5,-z*.3],[z*.2,-z*.8],[z*1.6,-z*.1],[z*.3,z*.5],[-z*.6,z*.45]],[[-z*.9,-z*.9],[z*.3,-z*.6],[z*1.3,z*.9],[z*.2,z*.55],[-z*.5,z*.3]]][i%3],m=[z*(i%2?.25:-.05),z*(i%2?-.1:.15)];F.forEach((p,j)=>{const e=F[(j+1)%5];c.fillStyle=f>.75?['#ffffff','#e4dcff','#b8aee4','#d5fff2','#c9bff0'][j]:['#a79fd6','#6c62a0','#3b2f68','#5a4e8d','#8b84b8'][j];c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(e[0],e[1]);c.lineTo(m[0],m[1]);c.fill()});c.strokeStyle='#efe8ff';c.lineWidth=.9;c.beginPath();c.moveTo(F[4][0],F[4][1]);c.lineTo(F[0][0],F[0][1]);c.lineTo(F[1][0],F[1][1]);c.lineTo(F[2][0],F[2][1]);c.stroke();c.restore()});
  TIS[N].forEach((t,i)=>{const X=O.x+(t[0]+6)*k,Y=O.y+(t[1]+95)*k,f=1-Math.exp(-w*2.4),x=X+t[2]*f+sin(w*2.6+i)*16*Math.min(1,w),y=Y+t[3]*f+(46+9*i)*w+34*w*w,z=cl((y-sol+16)/16),al=(1-cl((w-3)/.9));if(al<=0)return;bande(c,x,Math.min(sol+1,y),t[4]*k,t[5]*k,z>=1?1.4+i:w,i,al*(1-.25*z),t[6],t[7],1-.8*z)})}
return{n,plie,bas,avantAp,calme,robeAv,robeB,robeAp,capuAv,capuAp,souffle,mancheN,griffe,ruban,mant,pose,choc}})();
