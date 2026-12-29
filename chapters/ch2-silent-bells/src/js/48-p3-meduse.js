/* Phase III : la Sans-Fond. Le corps, la gueule, les bras et les liaisons, redessinés au trait. Tout est vivant : chaque forme passe par la même déformation D,
   donc le manteau se gonfle, se resserre et traîne d'un seul geste (nage), les bras suivent avec du retard. La lueur volée reste fixe. */
(function(){
const{TAU,PI,cl,lp,es,rnd,H1,lueur,tentacule,pousse,courbe,tampon}=NV;
const P={};const PN={encre:'#0a1e30',nuit:'#13213a',ombre:'#1a3b52',base:'#256a70',clair:'#3f9d8f',vif:'#86dcc2',lis:'#dcfff2',tache:'#1a565c',tacheC:'#5fbfa9',doubl:'#5d3a54',doublC:'#94606e',doublV:'#d3a99e',levre:'#6a3e58',levreC:'#9c6673',levreV:'#dfb9a8',levreO:'#4a2140',gorge:'#260f26',gorgeN:'#0a050f',os:'#f1e6c6',osO:'#b59f7e',osB:'#2a1a1e',CY:'111,240,230'},PF={...PN,nuit:'#3d6f86',ombre:'#5fa9a8',base:'#8fdccd',clair:'#c9f6e6',vif:'#fffdec',tache:'#6fc0b4',levre:'#c98a92',levreC:'#eab8a8',levreO:'#8d5468'};Object.assign(P,PN);let pale=false;const teinte=()=>{const f=NV.flash2>.25;if(f!==pale){pale=f;Object.assign(P,f?PF:PN)}};
/* déformation commune : (x, y) en rayons -> px ; q = {r, t, pli, w (écart de nage)} */
const nage=t=>Math.sin(t*TAU/2.4);
function D(q,x,y){const b=y+.95,s=nage(q.t-.16*b),w=1+.05*s*(.35+.65*b)+.012*Math.sin(q.t*1.7+y*5),h=1-.028*nage(q.t-.05);const X=x*w*lp(1,.52,q.pli)+.045*Math.sin(q.t*1.25-b*1.5)*b,Y=y*h*lp(1,1.34,q.pli);const g=q.r>=44?NV.G2:null;if(g)return[(X*(1-.55*g.et)*(1+Math.max(0,y+.35)*g.ev*1.15)-g.pen*(y-.14)*(1-.12*y))*q.r,(.14+(Y-.14)*(1+g.et)-Math.max(0,y)*g.ev*.35)*q.r];if(q.def){const p=q.def(X,Y);return[p[0]*q.r,p[1]*q.r]}return[X*q.r,Y*q.r]}
NV.projD=D;NV.peau=(c,q)=>{/* tout ce que couvre la peau : le dôme, puis la jupe */c.beginPath();dome(c,q);c.closePath();c.rect(-3*q.r,D(q,0,.02)[1],6*q.r,3*q.r);c.clip()};
const M2=(c,q,x,y)=>{const p=D(q,x,y);c.moveTo(p[0],p[1])},L2=(c,q,x,y)=>{const p=D(q,x,y);c.lineTo(p[0],p[1])},C2=(c,q,a,b,d,e,f,g)=>{const A=D(q,a,b),B=D(q,d,e),E=D(q,f,g);c.bezierCurveTo(A[0],A[1],B[0],B[1],E[0],E[1])};
/* le dôme : crâne bosselé, plus haut à l'arrière */
const ND=30,DO=[];for(let i=0;i<=ND;i++){const th=PI+i/ND*PI,k=1+.045*Math.sin(th*6+.4)+.02*Math.sin(th*11+1.3);DO.push([Math.cos(th)*1.28*k,.14+Math.sin(th)*1.36*k])}
const PTS=new Float32Array((ND+1)*2);
function dome(c,q,k=1,ox=0,oy=0){for(let i=0;i<=ND;i++){const p=D(q,DO[i][0]*k+ox,DO[i][1]*k+oy);PTS[i*2]=p[0];PTS[i*2+1]=p[1]}c.moveTo(PTS[0],PTS[1]);NV.lisse(c,PTS,ND+1)}
/* la jupe : bord ondulé du manteau ; face : devant (1) ou derrière (-1) ; l'onde court le long du bord */
const NL=10;
function jupe(c,q,face){const J=[],n=NL*2;for(let i=0;i<=n;i++){const a=lp(-PI/2,PI/2,i/n),x=1.29*Math.sin(a),z=Math.cos(a)*face,lob=i%2?.13+.05*H1(i,face+3):.0,on=.045*Math.sin(q.t*2.6-i*.85+(face<0?2:0));J.push([x*(1+(i%2?.02:0)),.14+z*.17+(face>0?lob:lob*.55)+on*(i%2?1:.4)])}return J}
function trace(c,q,J,rev){const n=J.length,g=i=>D(q,J[rev?n-1-i:i][0],J[rev?n-1-i:i][1]);let a=g(0);c.lineTo(a[0],a[1]);for(let i=1;i<n-1;i++){const b=g(i),d=g(i+1);c.quadraticCurveTo(b[0],b[1],(b[0]+d[0])/2,(b[1]+d[1])/2)}a=g(n-1);c.lineTo(a[0],a[1])}
function jupeFace(c,q){const J=jupe(c,q,1),E=Math.max(.7,Math.min(1.4,q.r*.014));const f=()=>{c.beginPath();M2(c,q,-1.27,.02);trace(c,q,J);L2(c,q,1.27,.02);C2(c,q,.8,.16,-.8,.16,-1.27,.02);c.closePath()};
  c.lineJoin='round';c.lineCap='round';c.beginPath();M2(c,q,-1.28,.1);trace(c,q,J);L2(c,q,1.28,.1);c.strokeStyle=P.encre;c.lineWidth=E*2;c.stroke();f();c.fillStyle=P.base;c.fill();c.save();f();c.clip();
  c.fillStyle=P.ombre;c.beginPath();M2(c,q,.25,-.1);C2(c,q,.35,.2,.3,.5,.2,.7);L2(c,q,1.6,.7);L2(c,q,1.6,-.1);c.closePath();c.fill();
  c.fillStyle=P.clair;c.beginPath();M2(c,q,-1.4,0);C2(c,q,-1,.2,-.6,.24,-.2,.25);L2(c,q,-.25,.34);C2(c,q,-.7,.33,-1.1,.26,-1.4,.1);c.closePath();c.fill();
  c.strokeStyle=P.tache;c.lineWidth=q.r*.05;c.beginPath();M2(c,q,-1.24,.06);C2(c,q,-.8,.19,.8,.19,1.24,.06);c.stroke();
  /* plis : du manteau vers chaque creux */
  c.lineCap='round';c.lineWidth=Math.max(.8,q.r*.022);for(let i=2;i<J.length-1;i+=2){const a=J[i];c.strokeStyle=a[0]<.2?P.ombre:P.nuit;c.beginPath();M2(c,q,a[0]*.94,.1);const m=D(q,a[0]*.98,.2),e=D(q,a[0],a[1]);c.quadraticCurveTo(m[0],m[1],e[0],e[1]);c.stroke()}
  c.restore();
  /* ourlet mauve, liseré, points de lumière volée (fixes) */
  c.strokeStyle=P.doublC;c.lineWidth=Math.max(1,q.r*.036);c.beginPath();{const K=J.slice(1,-1).map(p=>[p[0]*.985,p[1]-.028]);const a=D(q,...K[0]);c.moveTo(a[0],a[1]);trace(c,q,K)}c.stroke();
  c.strokeStyle=P.doublV;c.lineWidth=Math.max(.7,q.r*.014);c.beginPath();{const K=J.slice(1,Math.ceil(J.length*.55)).map(p=>[p[0]*.98,p[1]-.036]);const a=D(q,...K[0]);c.moveTo(a[0],a[1]);trace(c,q,K)}c.stroke();
  if(q.r>40)for(let i=1;i<J.length;i+=2){const p=D(q,J[i][0]*.95,J[i][1]-.10);lueur(c,p[0],p[1],q.r*.07,P.CY,.55*q.lum);c.fillStyle='#d8fff8';c.globalAlpha*=q.lum;c.beginPath();c.arc(p[0],p[1],q.r*.016,0,TAU);c.fill();c.globalAlpha/=q.lum||1}}
/* dessous du manteau : doublure mauve, abysse piqué de lueurs */
const ET=[];{const R=rnd(31);for(let i=0;i<26;i++)ET.push([(R()*2-1)*1.05,(R()*2-1)*.8,.5+R()])}
function dessous(c,q){const J=jupe(c,q,-1),E=Math.max(.7,Math.min(1.4,q.r*.014));c.beginPath();M2(c,q,-1.27,.0);trace(c,q,J);L2(c,q,1.27,.0);c.closePath();
  const f=()=>{c.beginPath();const a=D(q,-1.27,.12);c.moveTo(a[0],a[1]);C2(c,q,-1.1,.44,1.1,.44,1.27,.12);C2(c,q,1.1,-.1,-1.1,-.1,-1.27,.12);c.closePath()};
  f();c.strokeStyle=P.encre;c.lineWidth=E*2;c.stroke();c.fillStyle=P.doubl;c.fill();c.save();f();c.clip();c.fillStyle='#38183a';c.beginPath();{const p=D(q,.05,.17);c.ellipse(p[0],p[1],q.r*1.08*lp(1,.52,q.pli),q.r*.2,0,0,TAU)}c.fill();c.fillStyle='#07060f';c.beginPath();{const p=D(q,.05,.15);c.ellipse(p[0],p[1],q.r*.9*lp(1,.52,q.pli),q.r*.15,0,0,TAU)}c.fill();
  c.fillStyle='#8ff5ea';c.beginPath();for(const[x,y,s]of ET){const p=D(q,x*.85,.17+y*.13);c.moveTo(p[0]+q.r*.012*s,p[1]);c.arc(p[0],p[1],q.r*.012*s,0,TAU)}c.fill();c.restore()}
/* l'œil : la fente d'origine, taillée dans la peau, sans paupière (validé par Kevin, 29 déc. 2026 : « mais oui la c'est bien ») ; o : ouverture ; bl : l'œil touché, lueur éteinte */
function oeil(c,x,y,s,a,o,vx,vy,k,bl){c.save();c.translate(x,y);c.rotate(a);c.lineJoin='round';c.lineCap='round';const h=.62*o,al=(m,d=0)=>{c.beginPath();c.moveTo(-s*m,d);c.quadraticCurveTo(-s*.2,-s*h*1.7*m+d,s*m,-s*.06+d);c.quadraticCurveTo(s*.1,s*h*1.35*m+d,-s*m,d);c.closePath()};
  /* taillée dans la peau : une arête de lumière au-dessus, un trait d'ombre dessous, rien d'autre (« c'est les paupières le souci », Kevin, 29 déc. 2026) */
  c.strokeStyle=k<0?P.vif:P.clair;c.lineWidth=s*.07;c.beginPath();c.moveTo(-s*1.06,-s*.13);c.quadraticCurveTo(-s*.2,-s*(h*1.7*1.1+.13),s*1.02,-s*.2);c.stroke();
  c.strokeStyle=P.nuit;c.lineWidth=s*.12;c.beginPath();c.moveTo(-s*1.02,s*.12);c.quadraticCurveTo(s*.1,s*(h*1.35*1.1+.14),s*1.04,s*.06);c.stroke();
  al(1.12);c.fillStyle=P.encre;c.fill();
  if(o>.06){al(1);c.fillStyle='#0d3942';if(bl)c.fillStyle='#071c26';c.fill();c.save();al(1);c.clip();const ix=vx*s*.34,iy=vy*s*.2,d=(X,Y,R,f)=>{c.fillStyle=f;c.beginPath();c.arc(X,Y,s*R,0,TAU);c.fill()};
    if(bl){d(ix,iy,.5,'#134a52');d(ix-s*.04,iy-s*.02,.34,'#1f6a6c')}else{d(ix,iy,.56,'#1ea39f');d(ix-s*.04,iy-s*.02,.42,'#7ff3e2');d(ix-s*.08,iy-s*.06,.25,'#e9fffb')}
    c.fillStyle='#04121a';c.beginPath();c.ellipse(ix,iy,s*.09,s*.4,0,0,TAU);c.fill();if(!bl)d(ix-s*.24,iy-s*.2,.09,'#fff');c.restore()}
  if(bl){/* une balafre : un seul coup de griffe, du crâne jusque dans l'œil ; fine en haut, elle s'ouvre en descendant et finit dans l'œil. [le long, écart, demi-largeur haute, basse] */const AX=.62,AY=-.785,L=[[2.75,0,0,0],[2.2,.05,.05,.07],[1.65,-.02,.09,.08],[1.2,.04,.1,.15],[.72,-.03,.18,.16],[.3,.03,.21,.24],[-.08,0,.14,.17],[-.42,.05,0,0]],f=(m,X=0,Y=0)=>{const p=(l,g)=>[(AX*l-AY*g+X)*s,(AY*l+AX*g+Y)*s];c.beginPath();L.forEach(([l,g,a],i)=>{const z=p(l,g-a*m);i?c.lineTo(z[0],z[1]):c.moveTo(z[0],z[1])});for(let i=L.length-2;i>0;i--){const[l,g,,b]=L[i],z=p(l,g+b*m);c.lineTo(z[0],z[1])}c.closePath()};c.rotate(-a);
    f(1.4,.05,.1);c.fillStyle='rgba(8,18,36,.35)';c.fill();f(1);c.strokeStyle=P.encre;c.lineWidth=s*.17;c.stroke();c.strokeStyle=P.levreO;c.lineWidth=s*.1;c.stroke();c.strokeStyle=P.levre;c.lineWidth=s*.035;c.stroke();c.fillStyle='#3a1a34';c.fill();c.save();f(1);c.clip();f(.8,.05,.05);c.fillStyle='#0c0512';c.fill();c.restore()}
  c.restore()}
/* une vraie déchirure dans la chair (« toujours une vraie déchirure », Kevin, 29 déc. 2026) : la peau s'écarte, ses bords se retroussent, on voit son épaisseur puis le creux, quelques fibres tiennent encore ; la lueur, s'il y en a une, reste au fond.
   P : points de l'axe à l'écran ; h : demi-largeur au milieu ; o.k : part ouverte (0 à 1) ; o.feu : lueur du fond (0 à 1) ; o.bout : 1, le départ reste ouvert (il touche un bord) */
NV.dechire=(c,P0,h,sd,o={})=>{const k=o.k==null?1:cl(o.k);if(k<=0||h<=.05||P0.length<2)return;const n=P0.length-1,M=Math.max(10,n*6),A=[],pt=i=>P0[Math.max(0,Math.min(n,i))];
  for(let j=0;j<=M;j++){const u=j/M*k*n,i=Math.min(n-1,Math.floor(u)),f=u-i,a=pt(i-1),b=pt(i),d=pt(i+1),e=pt(i+2),g=q=>.5*(2*b[q]+(d[q]-a[q])*f+(2*a[q]-5*b[q]+4*d[q]-e[q])*f*f+(3*b[q]-a[q]-3*d[q]+e[q])*f*f*f);A.push([g(0),g(1)])}
  const W=[[],[]];A.forEach((p,j)=>{const a=A[Math.max(0,j-1)],b=A[Math.min(M,j+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,u=j/M,pr=o.fin?Math.pow(u,.55):o.bout?Math.pow(1-u,.6)*(.75+.25*Math.min(1,u*5)):Math.pow(Math.sin(PI*Math.min(1,u*.96+.02)),.72);for(const s of[0,1]){const r=(H1(j*1.7,sd+s*7)+H1(Math.floor(j/2),sd+3+s*5))*.5,m=h*pr*(.8+.36*r)*(s?.82:1.12)*(.55+.45*k);W[s].push([p[0]+(s?1:-1)*dy/l*m,p[1]-(s?1:-1)*dx/l*m,dy/l*(s?1:-1),-dx/l*(s?1:-1),m])}});
  const f=(e,dx=0,dy=0)=>{c.beginPath();const q=(p,j)=>{const z=e*Math.min(1,p[4]/h*1.5);const X=p[0]+p[2]*z+dx,Y=p[1]+p[3]*z+dy;j?c.lineTo(X,Y):c.moveTo(X,Y)};W[0].forEach(q);for(let j=M;j>=0;j--)q(W[1][j],1);c.closePath()};
  c.save();c.lineJoin='round';
  /* la peau tirée autour, puis le bourrelet retroussé : jour en haut, ombre en bas */f(h*.95,h*.12,h*.3);c.fillStyle='rgba(8,18,36,.30)';c.fill();f(h*.52,h*.06,h*.16);c.fillStyle=P.levreO;c.fill();f(h*.36,-h*.05,-h*.08);c.fillStyle=P.levre;c.fill();f(h*.2,-h*.13,-h*.19);c.fillStyle=P.levreC;c.fill();f(h*.1,-h*.05,-h*.08);c.fillStyle=P.levreO;c.fill();
  /* l'épaisseur, puis le creux */f(-h*.02);c.fillStyle='#4a1a36';c.fill();c.save();c.clip();f(-h*.12,h*.1,h*.26);c.fillStyle='#14071a';c.fill();
  if(o.feu>0){const s=c.globalAlpha;for(const u of[.3,.52,.7]){const p=A[Math.round(u*M)],R=h*(1.15+.5*H1(u*50,sd)),g=c.createRadialGradient(p[0],p[1]+h*.3,0,p[0],p[1]+h*.3,R);g.addColorStop(0,`rgba(150,246,232,${.62*o.feu})`);g.addColorStop(.35,`rgba(52,170,170,${.3*o.feu})`);g.addColorStop(1,'rgba(30,110,120,0)');c.fillStyle=g;c.fillRect(p[0]-R,p[1]-R,2*R,2*R)}c.globalAlpha=s}c.restore();
  /* des fibres tendues d'un bord à l'autre */if(h>1.2)for(let i=0;i<Math.min(4,Math.round(M/9));i++){const j=Math.round(M*(.2+.62*(i+.5*H1(i,sd))/Math.max(1,Math.min(4,Math.round(M/9))))),a=W[0][j],b=W[1][Math.min(M,j+(i%2?1:2))];c.strokeStyle=i%2?P.levre:P.levreC;c.lineWidth=h*.16;c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2+h*.3,b[0],b[1]);c.stroke()}
  c.restore()};
/* ouvre : une plaie large, qui part d'un bord ; la peau se retrousse en ourlet rose comme au sommet arraché, mince, la chair est au fond, tendue dans le sens de la plaie. o.l : largeur de l'ourlet ; o.col : part de la largeur au départ, quand le bord est étroit */
NV.ouvre=(c,P0,h,sd,o={})=>{const k=cl(o.k??1),l=o.l||h*.6;if(k<=0||h<=.5)return;const n=P0.length-1,M=16,A=[],pt=i=>P0[Math.max(0,Math.min(n,i))];
  for(let j=0;j<=M;j++){const u=j/M*k*n,i=Math.min(n-1,Math.floor(u)),f=u-i,a=pt(i-1),b=pt(i),d=pt(i+1),e=pt(i+2);A.push([0,1].map(q=>.5*(2*b[q]+(d[q]-a[q])*f+(2*a[q]-5*b[q]+4*d[q]-e[q])*f*f+(3*b[q]-a[q]-3*d[q]+e[q])*f*f*f)))}
  /* un bord : v, part de la demi-largeur (négatif : l'autre côté) ; e, débord de l'ourlet, qui s'affine jusqu'à la pointe */
  const B=(v,e=0)=>A.map((p,j)=>{const a=A[Math.max(0,j-1)],b=A[Math.min(M,j+1)],dx=b[0]-a[0],dy=b[1]-a[1],g=Math.hypot(dx,dy)||1,u=j/M,s=v<0?-1:1,m=h*(.35+.65*k)*Math.pow(1-u,.8)*(o.col?o.col+(1-o.col)*Math.min(1,u*3.4):1)*(1.05+.24*Math.sin(u*8+sd+s)+.17*Math.sin(u*19+sd*2+s*2))*(s<0?1.2:.8)*v+s*e*Math.min(1,(1-u)*3.2)*(1+.28*Math.sin(u*13+sd*3+s));return[p[0]-dy/g*m,p[1]+dx/g*m]});
  const voie=(v,e,x=0,y=0)=>{const G=B(v,e).concat(B(-v,e).reverse().slice(1)),N=G.length;c.beginPath();for(let i=0;i<N;i++){const p=G[i],q=G[Math.min(N-1,i+1)];i?c.quadraticCurveTo(p[0]+x,p[1]+y,(p[0]+q[0])/2+x,(p[1]+q[1])/2+y):c.moveTo(p[0]+x,p[1]+y)}c.closePath()};
  c.save();c.lineJoin=c.lineCap='round';
  /* la peau tirée, puis l'ourlet retroussé : le jour en haut à gauche */for(const[e,x,y,col]of[[1.6,.2,.5,'rgba(8,18,36,.36)'],[.8,0,0,P.encre],[.56,0,0,P.levreO],[.26,-.06,-.08,P.levre]]){voie(1,l*e,l*x,l*y);c.fillStyle=col;c.fill()}
  /* la chair, sombre au fond */voie(1,0);c.strokeStyle=P.encre;c.lineWidth=l*.22;c.stroke();c.fillStyle='#4a1a36';c.fill();c.clip();voie(.62,0,h*.12,h*.16);c.fillStyle='#1a0818';c.fill();
  if(o.feu>0){const p=A[4],R=h*1.7,g=c.createRadialGradient(p[0],p[1],0,p[0],p[1],R);g.addColorStop(0,`rgba(96,214,206,${.42*o.feu})`);g.addColorStop(1,'rgba(40,130,140,0)');c.fillStyle=g;c.fillRect(p[0]-R,p[1]-R,2*R,2*R)}
  for(const[v,w,col]of[[-.8,.16,P.levre],[-.42,.1,'#4a1a36'],[.5,.13,P.levreO]]){c.beginPath();B(v).forEach((p,j)=>j?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.strokeStyle=col;c.lineWidth=h*w;c.stroke()}
  c.restore()};
/* la gueule verticale : lèvres charnues, gencive, deux rangs de crocs, gorge qui déglutit, lueur au fond */
/* jour (0 à 1) : la gorge s'éclaire derrière les crocs, avant le crachat */
function gueule(c,r,o,clos,lum,t=0,jour=0){const gy=-.34*r,k=(.3+.7*o)*(1-.96*clos),ry=.4*r,rx=.3*r*k,N=14,E=Math.max(1,Math.min(1.9,r*.024));
  const hw=u=>Math.pow(Math.sin(PI*u),.8),Y=u=>gy+(u*2-1)*ry,tr=(u,sg)=>.014*r*Math.sin(t*3.1+u*6+sg);
  const bord=(sg,u,a,b=1)=>sg*(rx*hw(u)+a*r*Math.pow(Math.sin(PI*u),.62))+tr(u,sg)*b;
  const A=new Float32Array((N+1)*2),B=new Float32Array((N+1)*2);
  const forme=(a,sy=1,s2=null)=>{for(let i=0;i<=N;i++){const u=i/N;A[i*2]=s2===1?bord(1,u,0):bord(-1,u,a);A[i*2+1]=gy+(u*2-1)*ry*(s2===1?1:sy);B[i*2]=s2===-1?bord(-1,u,0):bord(1,u,a);B[i*2+1]=gy+(u*2-1)*ry*(s2===-1?1:sy)}c.beginPath();c.moveTo(A[0],A[1]);NV.lisse(c,A,N+1);NV.lisse(c,B,N+1,true);c.closePath()};
  c.lineJoin='round';forme(.225,1.16);c.strokeStyle=P.encre;c.lineWidth=E*2;c.stroke();c.fillStyle=P.levre;c.fill();
  c.save();forme(.225,1.16);c.clip();c.fillStyle=P.levreO;c.beginPath();c.moveTo(.06*r,gy-ry*1.4);c.quadraticCurveTo(rx+.16*r,gy,.02*r,gy+ry*1.4);c.lineTo(r,gy+ry*1.4);c.lineTo(r,gy-ry*1.4);c.fill();
  c.fillStyle=P.levreC;c.beginPath();c.moveTo(-.03*r,gy-ry*1.2);c.quadraticCurveTo(-rx-.42*r,gy-ry*.1,-.1*r,gy+ry*1.05);c.quadraticCurveTo(-rx-.2*r,gy,-.03*r,gy-ry*1.2);c.fill();
  c.lineCap='round';for(let j=0;j<7;j++){const u=.14+j*.12;for(const sg of[-1,1]){const x0=bord(sg,u,.03),x1=bord(sg,u,.215),y=Y(u);c.strokeStyle=sg<0?P.levre:P.encre;c.lineWidth=r*.02;c.beginPath();c.moveTo(x0,y);c.quadraticCurveTo((x0+x1)/2,y+(u-.5)*.1*r,x1,y+(u-.5)*.2*r);c.stroke();if(sg<0){c.strokeStyle=P.levreV;c.lineWidth=r*.011;c.beginPath();c.moveTo(x0-.01*r,y-.018*r);c.quadraticCurveTo((x0+x1)/2,y+(u-.5)*.1*r-.018*r,x1*.96,y+(u-.5)*.18*r-.018*r);c.stroke()}}}
  c.restore();
  if(k<.05){c.strokeStyle=P.encre;c.lineWidth=r*.034;c.beginPath();c.moveTo(tr(0,0),Y(.02));c.quadraticCurveTo(tr(.5,0)*3,gy,tr(1,0),Y(.98));c.stroke();return}
  forme(.034+Math.min(.016,1.3/r));c.fillStyle=P.encre;c.fill();forme(.034);c.fillStyle=P.levreC;c.fill();forme(0);c.fillStyle=P.gorge;c.fill();
  c.save();forme(0);c.clip();for(let i=0;i<5;i++){const f=1-((i+(t*.32)%1)/5);c.fillStyle=i%2?P.gorgeN:'#34163a';c.globalAlpha=.9;c.beginPath();c.ellipse(0,gy+(1-f)*.05*r,Math.max(.1,rx*f*.98),ry*f*.94,0,0,TAU);c.fill()}c.globalAlpha=1;
  c.fillStyle=P.gorgeN;c.beginPath();c.ellipse(0,gy+.05*r,rx*.5,ry*.5,0,0,TAU);c.fill();if(lum>0){lueur(c,0,gy+.1*r,.24*r,P.CY,.95*lum);c.globalAlpha=lum;c.fillStyle='#f2fffc';c.beginPath();c.ellipse(0,gy+.1*r,.022*r*(.5+.5*o),.04*r*(.5+.5*o),0,0,TAU);c.fill();c.globalAlpha=1}if(jour>0){c.save();c.translate(0,gy);c.scale(Math.max(.05,rx/ry),1);for(let i=0;i<2;i++)lueur(c,0,0,ry*1.5*jour,'56,190,180',.95);LB.fx.foyer(c,0,0,ry*1.12*jour,t,['#17626e','#4fc4bb','#dafff0']);c.restore()}if(RPR.dedans)RPR.dedans(c,gy,r);c.restore();
  /* crocs (Kevin, 29 déc. 2026) : chacun est planté d'équerre dans la gencive, base large prise dans un bourrelet, pointe vers le dedans ; un côté tombe entre les dents de l'autre, si bien qu'ils s'emboîtent sans se croiser quand la gueule se ferme */
  const fin=r>=40,rang=(fd,n,len,b0)=>{const L=[];for(const sg of[-1,1])for(let i=0;i<n-!!fd;i++){const v=(i+(fd?1:.5))/n,u=.06+.88*(v+sg*.25/n*Math.min(1,1.6*Math.sin(PI*v))),e=fd?-.03*k:.004,X=v=>bord(sg,v,e),d=.02,tx=X(u+d)-X(u-d),ty=2*d*2*ry,g=Math.hypot(tx,ty),nx=-sg*ty/g,ny=sg*tx/g,mi=Math.sin(PI*u),h=H1(i*3+(sg>0?1:0),fd?71:37),w=rx*hw(u),b=b0*r*(.66+.34*mi)*(.9+.2*h),
      l=Math.min(len*r*(.55+.45*mi)*(.82+.36*h),w/Math.max(.3,Math.abs(nx))*(fd?.6:.72+.4*Math.pow(Math.abs(nx),6))+.012*r);if(l>1.2)L.push({x:X(u),y:Y(u),nx,ny,tx:-ny,ty:nx,b,l,h,ca:fd||!fin?1:FB.croc(sg,i),cb:(u<.5?1:-1)*(nx>0?1:-1)})}return L};
  const dent=(d,fd)=>{const{x,y,nx,ny,tx,ty,b,l}=d,Q=(a,z)=>[x+nx*l*a+tx*b*z,y+ny*l*a+ty*b*z],q=(m,e)=>{const M=Q(...m),E_=Q(...e);c.quadraticCurveTo(M[0],M[1],E_[0],E_[1])},ln=e=>{const E_=Q(...e);c.lineTo(E_[0],E_[1])},mv=e=>{const E_=Q(...e);c.moveTo(E_[0],E_[1])},cb=d.cb*.34,K=d.ca;
    /* entière : une pointe un peu courbe ; cassée : un tronçon au bord ébréché */const f=()=>{c.beginPath();mv([-.12,-1]);if(K<1){q([K*.6,-.95],[K*.86,-.72]);ln([K*1.12,-.3]);ln([K*.8,.02]);ln([K,.36]);ln([K*.72,.7]);q([K*.4,.98],[-.12,1])}else{q([.52,-.86],[1,cb]);q([.52,.86],[-.12,1])}c.closePath()};
    f();c.strokeStyle=P.osB;c.lineWidth=Math.max(1,r*.02);c.stroke();if(fd){c.fillStyle='#92795f';c.fill();return}if(!fin){c.fillStyle=P.os;c.fill();return}
    const g=c.createLinearGradient(x,y,x+nx*l,y+ny*l);g.addColorStop(0,'#5a3440');g.addColorStop(.2,'#7a5a4e');g.addColorStop(.42,P.osO);g.addColorStop(.7,P.os);g.addColorStop(1,'#fff8e2');c.fillStyle=g;c.fill();
    /* le côté à l'ombre, puis l'arête qui prend le jour */const s=ty>0?1:-1;c.save();f();c.clip();c.fillStyle='rgba(92,62,62,.5)';c.beginPath();mv([-.2,s*.2]);q([.5,s*.3],[1.1,cb]);ln([1.1,s*1.2]);ln([-.2,s*1.2]);c.fill();c.strokeStyle='rgba(255,252,236,.75)';c.lineWidth=b*.2;c.beginPath();mv([.3,-s*.5]);q([.55,-s*.42],[K<1?K*.7:.86,cb*.8-s*.04]);c.stroke();if(K<1){c.strokeStyle='#5e3440';c.lineWidth=b*.5;c.beginPath();mv([K*.86,-.72]);ln([K*1.12,-.3]);ln([K*.8,.02]);ln([K,.36]);ln([K*.72,.7]);c.stroke()}c.restore()};
  /* la gencive : un bourrelet continu, bombé autour de chaque racine */
  const gencive=(L,fd)=>{const E_=(d,k1,k2,o=0)=>{const a=Math.atan2(d.ty,d.tx),m=fd?-r*.004:d.b*.16,X=d.x+d.nx*m+o,Y_=d.y+d.ny*m+o;c.moveTo(X+Math.cos(a)*d.b*k1,Y_+Math.sin(a)*d.b*k1);c.ellipse(X,Y_,d.b*k1,Math.min(d.b,d.l)*k2,a,0,TAU)},T=(kx,ky,o,col)=>{c.beginPath();for(const d of L)E_(d,kx,ky,o);c.fillStyle=col;c.fill()},bo=(w,col,o=0)=>{forme((fd?-.03*k:.004)+o);c.strokeStyle=col;c.lineWidth=r*w;c.stroke()};
    if(fd){T(1.25,.62,0,P.gorge);T(1.1,.46,0,P.levreO);return}
    T(1.3,.74,0,P.encre);bo(.05,P.encre);T(1.16,.6,0,P.levre);bo(.034,P.levre);if(fin){T(.92,.4,-r*.005,P.levreC);bo(.017,P.levreC,.004);T(.34,.13,-r*.011,P.doublV)}};
  const F1=rang(1,8,.15,.036),F2=rang(0,8,.185,.046);if(rx>.09*r){c.save();forme(.004);c.clip();for(const d of F1)dent(d,1);gencive(F1,1);c.restore()}
  for(const d of F2)dent(d,0);gencive(F2,0);
  /* reflet mouillé */c.strokeStyle=P.levreV;c.lineWidth=r*.022;c.lineCap='round';c.beginPath();for(let i=2;i<=6;i++){const u=i/N,x=bord(-1,u,.13),y=gy+(u*2-1)*ry*1.08;i===2?c.moveTo(x,y):c.lineTo(x,y)}c.stroke()}
/* états du visage : clignement lent, yeux plissés au coup reçu, grands ouverts pendant un sort */
const regard=(t,i)=>{const u=(t+i*.07)%4.4;let o=.86;if(u<.2)o*=Math.abs(u/.1-1);const h=gt-S.bossFlash;if(S.phase===3&&h>=0&&h<.8)o*=lp(.12,1,es((h-.25)/.5));if(S.threats&&S.threats.length&&S.form===2)o*=1.12;return Math.min(1.05,o)};
/* bras : racine sous la jupe, élan vers le dehors, pointe enroulée ; le mouvement voyage de la racine à la pointe */
function bras(c,q,u,L,w,ph,o,crocs,rec=1){const zc=q.r>=44&&FB.coupe(u);if(zc)return FB.moignon(c,q,u,L,w,ph,zc);const sg=Math.sign(u)||1,p0=D(q,u,.2),n=26,a=PI/2-sg*(.15+.75*Math.abs(u)+(NV.G2&&q.r>=44?NV.G2.ou*.9:0))+(NV.G2&&q.r>=44?NV.G2.tr:0),en=nage(q.t-.35)*.35;
  const p=pousse(p0[0],p0[1],a,L*q.r,n,x=>sg*(1.1*Math.sin(x*2.6)+en)*rec-(x>.5?sg*(x-.5)*(33+5*Math.sin(q.t*.8+ph)):0)+(.35+1.5*x)*Math.sin(q.t*1.45-x*4.4+ph));
  const nu=q.r>=44&&FB.nu(u);tentacule(c,p,n,w*q.r,Math.max(.8,w*q.r*.035),{v:sg>0?1:-1,crocs,pw:.9,racine:.25,vd:nu?w*q.r:0});if(nu)FB.col(c,p,w*q.r)}
/* le bras qui tient le harpon : il descend jusqu'à l'anneau, passe dedans, ressort derrière et s'enroule par-dessus (« Sir le harpon », Kevin, 29 déc. 2026). H : la pose du harpon, k : la prise (0 libre, 1 tenu). Il lâche si le corps s'éloigne : le harpon, lui, reste planté */
const BH=new Float32Array(104);
function brasH(c,q,x,y,rot,o){const H=NV.tenirH,A=H&&NV.harponAnneau(H.q);if(!A)return 0;const C=Math.cos(-rot),S_=Math.sin(-rot),dx=A[0]-x,dy=A[1]-y,ax=dx*C-dy*S_,ay=dx*S_+dy*C,r=q.r,p0=D(q,-.95,.2),d=Math.hypot(ax-p0[0],ay-p0[1]),k=es(H.k)*(1-es((d/r-3.1)/.5));if(k<.02||ax>p0[0]+r*.3)return 0;
  const n=52,s=H.q.sy,w=r*.29,sw=Math.sin(q.t*1.3)*r*.07,B=[[p0[0],p0[1]],[p0[0]-r*.2,p0[1]+r*.75+sw],[ax+r*.75,ay+r*.5+sw],[ax+12*s,ay+2.5*s]],T=[[ax+12*s,ay+2.5*s],[ax+3*s,ay-.5*s],[ax-8*s,ay-.5*s],[ax-19*s,ay-4*s],[ax-20*s,ay-15*s],[ax-9*s,ay-20*s],[ax-1*s,ay-13*s],[ax+1*s,ay-6*s]],
   a=PI/2+.15+.7125,F=pousse(p0[0],p0[1],a,2.7*(.5+.5*o)*r,n,u=>-(1.1*Math.sin(u*2.6)+nage(q.t-.35)*.35)+(u>.5?(u-.5)*(33+5*Math.sin(q.t*.8)):0)+(.35+1.5*u)*Math.sin(q.t*1.45-u*4.4));
  for(let i=0;i<n;i++){let X,Y;if(i<28){const u=i/27,v=1-u,e=j=>v*v*v*B[0][j]+3*v*v*u*B[1][j]+3*v*u*u*B[2][j]+u*u*u*B[3][j];X=e(0);Y=e(1)}else{const z=(i-27)/24*(T.length-1),j=Math.min(T.length-2,z|0),f=z-j,g=m=>T[Math.max(0,Math.min(T.length-1,m))],e=m=>{const a=g(j-1)[m],b=g(j)[m],c=g(j+1)[m],d=g(j+2)[m];return .5*(2*b+(c-a)*f+(2*a-5*b+4*c-d)*f*f+(3*b-a-3*c+d)*f*f*f)};X=e(0);Y=e(1)}BH[i*2]=lp(F[i*2],X,k);BH[i*2+1]=lp(F[i*2+1],Y,k)}
  const nu=FB.nu(-.95);tentacule(c,BH,n,w,2.6,{v:-1,crocs:0,pw:.55,racine:.25,serre:1,vd:nu?w:0});if(nu)FB.col(c,BH,w);
  if(k>.97){c.save();c.rotate(-rot);c.translate(-x,-y);NV.harponDevant(c,H.q,PI*.78,PI*1.22);c.restore()}return 1}
function filament(c,q,u,L,ph){const p0=D(q,u,.18),n=20,p=pousse(p0[0],p0[1],PI/2-u*.4,L*q.r,n,x=>1.6*Math.sin(q.t*1.2-x*5+ph)*(.3+x));tentacule(c,p,n,q.r*.1,.5,{sansVent:1,enc:.8,pw:.8,racine:.4})}
/* ================= blessures de la Sans-Fond, v2 (dans NV) =================
   Niveau n = 0, 1, 2. 1 : le manteau est arraché depuis l'ourlet, on voit la doublure et l'abysse ; deux bras tranchés, des crocs cassés, un œil poché.
   2 : le dôme a cédé, tout un quart manque ; quatre bras tranchés, l'ourlet en lanières. Rien de sanglant : chair d'eau, lumière volée qui s'échappe. */
const FB=NV.FB=(()=>{const H=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
const n=()=>{if(S.phase!==3||S.form!==2)return 0;return Math.min(2,(S.woundTs||[]).filter(a=>gt>=a).length)};
const dep=()=>{const W=S.woundTs||[],k=n();return k?gt-W[k-1]:9};
/* bords arrachés, en rayons ; F : le dehors */
/* la peau se déchire en éclats inégaux : chaque côté est recassé en points irréguliers, jamais une vague */const casse=([B,F],sd)=>{const o=[];B.forEach((p,i)=>{o.push(p);const b=B[i+1];if(!b)return;const dx=b[0]-p[0],dy=b[1]-p[1],l=Math.hypot(dx,dy),m=l>.16?3:2;for(let j=1;j<m;j++){const u=(j+(H(i*5+j,sd)-.5)*.7)/m,e=(H(i*7+j,sd+3)-.5)*.42*Math.min(l,.2);o.push([p[0]+dx*u-dy/l*e,p[1]+dy*u+dx/l*e])}});return[o,F]};
const T1=casse([[[-1.0,.5],[-1.0,.32],[-.93,.24],[-.95,.12],[-.84,.06],[-.8,-.06],[-.7,-.04],[-.62,-.16],[-.52,-.13],[-.47,-.02],[-.38,.03],[-.36,.16],[-.28,.24],[-.27,.44]],[[-.3,.62],[-1.0,.62]]],21),
 T2=casse([[[-.12,-1.46],[-.03,-1.2],[.09,-1.12],[.13,-.98],[.25,-.92],[.32,-.8],[.47,-.77],[.58,-.7],[.72,-.72],[.86,-.67],[1.0,-.68],[1.12,-.62],[1.42,-.62]],[[1.6,-1.7],[-.12,-1.7]]],33),
 T3=casse([[[.62,.46],[.68,.2],[.77,.1],[.84,.17],[.93,.02],[1.02,.08],[1.13,-.04],[1.4,-.02]],[[1.6,.7],[.6,.7]]],45);
const TR=k=>k?k>1?[T1,T2,T3]:[T1]:[];
const lisse=(c,q,L,suite)=>L.forEach((p,i)=>{const a=D(q,p[0],p[1]);i||suite?c.lineTo(a[0],a[1]):c.moveTo(a[0],a[1])});
const trou=(c,q,[B,F])=>{c.beginPath();lisse(c,q,B);for(const p of F){const a=D(q,p[0],p[1]);c.lineTo(a[0],a[1])}c.closePath()};
/* ce qu'il y a sous le manteau : une poche de chair mauve à lamelles, puis l'abysse piqué de lumières volées */
const dedans=(c,q,z=.86)=>{const r=q.r;c.save();c.beginPath();dome(c,q,z,.03,.02);C2(c,q,.8,.36,-.8,.36,-1.06,.14);c.closePath();c.strokeStyle=P.encre;c.lineWidth=r*.03;c.stroke();c.fillStyle='#3a1c38';c.fill();c.clip();
  c.fillStyle='#22102a';c.beginPath();M2(c,q,-1.3,.2);C2(c,q,-.9,-.9,.6,-1.3,1.2,-.3);L2(c,q,1.3,.5);L2(c,q,-1.3,.5);c.fill();
  /* lamelles : du sommet vers l'ourlet, une arête claire du côté de la lune */
  c.lineCap='round';for(const i of[1,4,8,10]){const u=-1.12+i*.19,o=.02*Math.sin(q.t*2-i*.7);for(const[w,col,d]of[[.06,'#120818',.012],[.036,P.levreO,0],[.012,P.levre,-.01]]){c.strokeStyle=col;c.lineWidth=r*w;c.beginPath();M2(c,q,u*.34+.04+d,-1.05);C2(c,q,u*.8+d,-.85,u*1.0+o+d,-.4,u*.94+o*2+d,.3);c.stroke()}}
  /* l'abysse */const g=D(q,.2,-.42);c.fillStyle='#07060f';c.beginPath();c.ellipse(g[0],g[1],r*.66,r*.42,-.2,0,TAU);c.fill();c.fillStyle='#8ff5ea';c.beginPath();for(const[x,y,s]of ET){const p=D(q,x*.9,-.45+y*.75);c.moveTo(p[0]+r*.015*s,p[1]);c.arc(p[0],p[1],r*.015*s,0,TAU)}c.fill();c.restore()};
/* le dedans est cuit une fois par état (rayon 80) : seul le bord arraché vit */
const PO_=NV.reserve(new Map()),poche=z=>{const k=z+P.base;let e=PO_.get(k);if(!e){PO_.set(k,e=NV.toile(512,416));const x=e.getContext('2d');x.setTransform(2,0,0,2,256,304);dedans(x,{r:80,t:0,pli:0,lum:1},z)}return e};
/* la chair vue par une plaie, du bord vers le fond : la tranche, le gras, le muscle, l'abysse. Chaque couche a son propre bord, inégal ; puis l'ombre de la peau et deux ou trois fibres encore tendues. fib : [départ, arrivée] sur le bord (rang dans T[0]), ou un point du fond */
const FIB=()=>[[T1,[[9,[-.72,.24]],[17,[-.6,.26]]]],[T2,[[7,[.42,-1.02]],[15,[.9,-.98]],[21,[1.06,-.84]]]],[T3,[]]];
const couches=(c,q,T)=>{const r=q.r,B=T[0],n=B.length;
  c.save();c.lineJoin=c.lineCap='round';
  for(const[w,v]of T===T2?[[.46,.2],[.33,.32],[.2,.44]]:/* un trou : la chair est en retrait, noire sous le bord, éclairée plus bas */[[.62,.3],[.44,.2],[.27,.09]]){/* une bande le long du bord, son arête basse à l'ombre */for(const[dw,k]of[[.035,.04],[0,v]]){c.strokeStyle=RCH(k);c.lineWidth=r*(w+dw);c.beginPath();B.forEach((p,i)=>{const e=.05*(H(i*3,w*100|0)-.5),z=D(q,p[0]+e,p[1]+e*1.3);i?c.lineTo(z[0],z[1]):c.moveTo(z[0],z[1])});c.stroke()}}
  /* le grain du muscle, dans le sens où la peau a tiré */B.forEach((p,i)=>{if(i%2||i<2||i>n-3)return;const a=B[i-1],b=B[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,g=T===T2?1:-1,nx=g*(b[1]-a[1])/l,ny=-g*(b[0]-a[0])/l,L=.1+.12*H(i,8),A=D(q,p[0]+nx*.05,p[1]+ny*.05),Z=D(q,p[0]+nx*L+.03,p[1]+ny*L+.03);c.strokeStyle=RCH(i%4?.2:.6,.75);c.lineWidth=r*.013;c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(Z[0],Z[1]);c.stroke()});
  /* l'ombre portée du manteau */c.strokeStyle='rgba(6,4,16,.5)';c.lineWidth=r*.1;c.beginPath();B.forEach((p,i)=>{const z=D(q,p[0],p[1]);i?c.lineTo(z[0]+r*.02,z[1]+r*.035):c.moveTo(z[0]+r*.02,z[1]+r*.035)});c.stroke();
  /* les fibres : larges aux deux bouts, minces au milieu */for(const[t,L]of FIB())if(t===T)for(const[i,z]of L){const a=B[Math.min(n-1,i)],A=D(q,a[0],a[1]),Z=D(q,z[0],z[1]),mx=(A[0]+Z[0])/2+r*.02,my=(A[1]+Z[1])/2+r*.05,w=r*.045,dx=Z[0]-A[0],dy=Z[1]-A[1],l=Math.hypot(dx,dy)||1,nx=-dy/l*w,ny=dx/l*w;for(const[e,col]of[[1.5,RCH(.03)],[1,RCH(.5)],[.4,RCH(.74)]]){c.fillStyle=col;c.beginPath();c.moveTo(A[0]+nx*e,A[1]+ny*e);c.quadraticCurveTo(mx+nx*.12*e,my+ny*.12*e,Z[0]+nx*e,Z[1]+ny*e);c.lineTo(Z[0]-nx*e,Z[1]-ny*e);c.quadraticCurveTo(mx-nx*.12*e,my-ny*.12*e,A[0]-nx*e,A[1]-ny*e);c.fill()}}
  c.restore()};
/* mord : la matière part, le dedans paraît, la tranche de chair est épaisse et mouillée */
const mord=(c,q,T,z)=>{const r=q.r;c.save();c.globalCompositeOperation='destination-out';trou(c,q,T);c.fillStyle='#000';c.fill();c.restore();
  if(z!==0){c.save();c.globalCompositeOperation='destination-over';trou(c,q,T);c.clip();
    const z0=.95;/* même galbe que la peau : pas de creux dans la silhouette, qui dessinait un visage */if(q.def)dedans(c,q,z0);else{const e=poche(z0),k=r/80;c.drawImage(e,-128*k,-152*k,256*k,208*k)}
    /* l'ombre du manteau sur ce qu'il découvre */c.globalCompositeOperation='source-atop';couches(c,q,T);/* le cerne du corps suit aussi la chair à nu */c.globalCompositeOperation='source-atop';c.beginPath();if(T===T2)dome(c,q,z0,.03,.02);c.strokeStyle=P.encre;c.lineWidth=r*.045;c.stroke();c.restore()}
  c.save();c.lineJoin=c.lineCap='round';for(const[w,col,o]of[[.075,P.encre,0],[.045,P.levreO,0],[.02,P.levre,-.004]]){c.globalCompositeOperation='source-atop';c.strokeStyle=col;c.lineWidth=r*w;c.beginPath();lisse(c,q,T[0].map((p,i)=>[p[0]+o*.6,p[1]+o]));c.stroke()}c.restore()};
const manteau=(c,q)=>{const k=n();if(!k||q.pli)return;const m=c.getTransform(),z=Math.min(3,Math.hypot(m.a,m.b));for(const T of TR(k))mord(c,q,T,z)};
const jupeT=(c,q)=>{const k=n();if(!k||q.pli)return;for(const T of TR(k))if(T!==T2)mord(c,q,T,0)};
/* lanières qui pendent des bords, et bras tranchés : un moignon rond, la chair claire au bout */
const laniere=(c,q,x,y,L,w,ph)=>{const p0=D(q,x,y+.018),N=14,p=pousse(p0[0],p0[1],PI/2+.2*Math.sin(q.t*1.1+ph),L*q.r,N,u=>1.5*Math.sin(q.t*1.6-u*4+ph)*(.4+u));tentacule(c,p,N,w*q.r,1.2,{sansVent:1,enc:.8,rond:1,t2:{...NV.CH,base:P.levre,ombre:P.levreO,clair:P.levreC,vif:P.doublV,nuit:P.levreO}})};
/* l'ourlet déchiré repasse par-dessus ce qui en sort, du côté du corps seulement */
const ourlet=(c,q)=>{const k=n(),r=q.r;if(!k||q.pli)return;for(const T of TR(k)){if(T===T2)continue;c.save();trou(c,q,T);c.rect(-3*r,-3*r,6*r,6*r);c.clip('evenodd');c.lineJoin=c.lineCap='round';for(const[w,col,o]of[[.045,P.levreO,0],[.02,P.levre,-.004]]){c.strokeStyle=col;c.lineWidth=r*w;c.beginPath();lisse(c,q,T[0].filter(p=>Math.abs(p[0])<1.15).map(p=>[p[0]+o*.6,p[1]+o]));c.stroke()}c.restore()}};
/* un seul lambeau : la peau du manteau, encore tenue par le haut ; courte et large, jamais une trompe (la Direction, 29 déc. 2026). x0..x1 : où elle tient ; L : longueur */
const pan=(c,q,x0,x1,L,ph,T)=>{const r=q.r,yb=x=>{const B=T[0];for(let i=1;i<B.length;i++)if(B[i][0]>=x&&B[i-1][0]<=x)return lp(B[i-1][1],B[i][1],(x-B[i-1][0])/(B[i][0]-B[i-1][0]||1));return 0},a=D(q,x0,yb(x0)),b=D(q,x1,yb(x1)),w=(b[0]-a[0])/2,mx=(a[0]+b[0])/2,yh=Math.max(a[1],b[1]),l=L*r,ba=r*.05*Math.sin(q.t*1.3+ph),X=(u,v)=>mx+v*w*(1-.34*u*u)+ba*u*u-.1*r*u*u,Y=(u,v)=>lp(v<0?a[1]:b[1],yh,Math.min(1,u*3))+u*l+v*.05*r*u;
  /* plus large que long ; le bas est arraché en trois pointes inégales */const PT_=[[0,-1],[.3,-.97],[.62,-1.04],[1.02,-.86],[.78,-.62],[.6,-.42],[.86,-.2],[1.34,.02],[1.0,.24],[.7,.38],[.78,.56],[.98,.74],[.6,.95],[.28,.98],[0,1]],bord=()=>{c.beginPath();PT_.forEach(([u,v],i)=>i?c.lineTo(X(u,v),Y(u,v)):c.moveTo(X(u,v),Y(u,v)))};
  c.save();c.lineCap=c.lineJoin='round';c.save();c.translate(.05*r,.05*r);bord();c.closePath();c.fillStyle='rgba(6,4,16,.5)';c.fill();c.restore();
  bord();c.strokeStyle=P.encre;c.lineWidth=r*.06;c.stroke();
  const y0=Math.min(a[1],b[1])-.22*r,K=[1,3,5].map(m=>parseInt(P.base.slice(m,m+2),16)).join(),g=c.createLinearGradient(0,y0,0,yh+l);g.addColorStop(0,`rgba(${K},0)`);g.addColorStop(.22*r/(yh+l-y0),`rgba(${K},1)`);g.addColorStop(.6,P.base);g.addColorStop(1,P.ombre);
  c.save();bord();c.lineTo(b[0],y0);c.lineTo(a[0],y0);c.closePath();c.clip();c.fillStyle=g;c.fillRect(mx-r,y0,2*r,yh+l-y0+r*.2);
  /* elle est bombée : le flanc droit à l'ombre, un pli qui tombe de l'attache */c.fillStyle=P.ombre;c.beginPath();c.moveTo(X(.05,.7),Y(.05,.7));c.bezierCurveTo(X(.4,.2),Y(.4,.2),X(.7,.35),Y(.7,.35),X(1,.05),Y(1,.05));c.lineTo(X(1.1,1.4),Y(1.1,1));c.lineTo(X(0,1.4),Y(0,1));c.fill();c.fillStyle=P.nuit;c.beginPath();c.moveTo(X(.1,-.1),Y(.1,0));c.quadraticCurveTo(X(.4,-.32),Y(.4,0),X(.72,-.12),Y(.72,0));c.quadraticCurveTo(X(.4,-.2),Y(.4,0),X(.1,-.1),Y(.1,0));c.fill();
  c.restore();
  /* la tranche de la peau, mince */c.save();bord();c.closePath();c.clip();bord();c.strokeStyle=P.levreO;c.lineWidth=r*.055;c.stroke();c.strokeStyle=P.levre;c.lineWidth=r*.02;c.stroke();c.restore();c.restore()};
const pendent=(c,q)=>{const k=n();if(!k||q.pli)return;const h=q.def?Math.max(.12,Math.min(1,(D(q,0,.14)[1]-D(q,0,-1.2)[1])/(1.2*q.r))):1;/* affaissée au sol, elles se tassent */ourlet(c,q);pans(c,q,h)};
const pans=(c,q,h=Math.max(.12,Math.min(1,(D(q,0,.14)[1]-D(q,0,-1.2)[1])/(1.2*q.r))))=>{const k=n();if(!k||q.pli)return;pan(c,q,-.6,-.37,.15*h,0,T1);if(k>1)pan(c,q,.66,.92,.15*h,2,T3)};
/* les bras ±.95 restent entiers : à sa mort, l'un tient le toit du Phare, l'autre rampe */
const CO={'-0.68':[1,.5],'-0.55':[1,.42],'0.3':[2,.46],'0.55':[2,.4]};
/* bras tranché : longueur gardée, bout rond, tranche ouverte, un filet de lumière */
const coupe=u=>{const z=CO[String(u)];return z&&n()>=z[0]?z[1]:0};
/* ---- d'où partent les bras quand la jupe est arrachée (Kevin, 29 décembre 2026) : sous la doublure, une couronne de chair, un muscle bombé par bras ; chaque bras découvert en sort par LB.racine ---- */
const nu=u=>{const k=n();return k>0&&u<-.4||k>1&&u>.58},
 rampe=L=>{const R=L.map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)));return(v,al=1)=>{const z=cl(v)*(R.length-1),i=Math.min(R.length-2,z|0),f=z-i;return`rgba(${[0,1,2].map(j=>Math.round(lp(R[i][j],R[i+1][j],f))).join()},${al})`}},
 RCH=rampe(['#1d0c20','#4a2140','#6a3e58','#9c6673','#dfb9a8']),RBR=rampe(['#08222e','#124254','#1f666f','#349088','#74d2bd']);
/* p : le bras déjà dessiné, W : sa largeur à la racine */
const col=(c,p,W)=>{const a=Math.atan2(p[5]-p[1],p[4]-p[0]),k=Math.min(1,17/W),w=W*.62;c.save();c.translate(p[0],p[1]);c.rotate(a);c.scale(k,1);c.lineJoin=c.lineCap='round';
  /* un manchon de muscle qui s'évase vers le corps et s'y perd ; devant, trois langues inégales mordent sur le bras */const F=()=>{c.beginPath();c.moveTo(-w*.95,-w*1.1);c.quadraticCurveTo(-w*.6,-w*1.02,w*.1,-w*.9);c.lineTo(w*.62,-w*.62);c.lineTo(w*.24,-w*.34);c.lineTo(w*.86,-w*.02);c.lineTo(w*.3,w*.22);c.lineTo(w*.52,w*.6);c.lineTo(w*.04,w*.88);c.quadraticCurveTo(-w*.6,w*1.02,-w*.95,w*1.1)},g=(v,A)=>{const G=c.createLinearGradient(-w*.45,0,w*.8,0);G.addColorStop(0,RCH(v,0));G.addColorStop(.3,RCH(v,A));G.addColorStop(1,RCH(v+.1,A));return G};
  F();c.strokeStyle=g(.02,1);c.lineWidth=w*.2;c.stroke();c.closePath();c.fillStyle=g(.32,1);c.fill();c.save();c.clip();
  for(const[y,b,v]of[[-.62,.16,.6],[-.3,.1,.16],[.02,.2,.5],[.34,.1,.14],[.62,.14,.3]]){c.strokeStyle=g(v,.9);c.lineWidth=w*b;c.beginPath();c.moveTo(-w*.95,y*w*1.3);c.quadraticCurveTo(-w*.4,y*w*1.15,w*.9,y*w*.95);c.stroke()}c.restore();c.restore()};
const ourle=(x,m)=>{const z=Math.sqrt(Math.max(0,1-x*x/1.66));let b=0;for(const u of m)b=Math.max(b,1-Math.pow((x-u)/.15,2));return .13+.17*z+.085*Math.sqrt(Math.max(0,b))};
const couronne=(c,q)=>{const k=n();if(!k||q.pli)return;const r=q.r,E=Math.max(.7,Math.min(1.4,r*.014));for(const[x0,x1,m,T]of[[-1.08,-.24,[-.84,-.62,-.42],T1],[1.09,.5,[.95,.7,.45],T3]].slice(0,k)){
  const N=22,bas=(e=0)=>{for(let i=0;i<=N;i++){const x=lp(x0,x1,i/N),b=D(q,x,ourle(x,m)-e);c.lineTo(b[0],b[1])}},f=()=>{c.beginPath();M2(c,q,x1,-.16);L2(c,q,x0*.93,-.16);C2(c,q,x0*1.03,-.1,x0*1.04,.02,x0,ourle(x0,m));bas();c.closePath()},a=D(q,lp(x0,x1,.5),-.14),b=D(q,lp(x0,x1,.5),.36),g=(...L)=>{const G=c.createLinearGradient(a[0],a[1],b[0],b[1]);for(const[u,o]of L)G.addColorStop(u,o);return G};
  c.save();/* rien au-dessus de la déchirure */trou(c,q,T.map(L=>L.map(p=>[p[0],p[1]+.05])));c.clip();c.lineJoin=c.lineCap='round';
  /* le bord : encre, seulement en bas */c.strokeStyle=P.encre;c.lineWidth=E*2;c.beginPath();{const z=D(q,x0,ourle(x0,m));c.moveTo(z[0],z[1])}bas();c.stroke();
  /* elle naît de l'ombre du manteau */f();c.beginPath();M2(c,q,x1,.06);C2(c,q,lp(x0,x1,.6),-.02,lp(x0,x1,.3),.03,x0*1.03,-.02);L2(c,q,x0*1.05,.1);L2(c,q,x0,ourle(x0,m));bas();c.closePath();c.fillStyle=RCH(.14);c.fill();f();c.clip();
  /* un muscle par bras : son corps bombé, ses faisceaux tendus vers la racine, le jour en haut à gauche */
  for(const u of m){const o=ourle(u,m),F=(dx,dy,w,v,al)=>{const A=D(q,u*.86+dx,-.1+dy),B=D(q,u+dx-w,.1+dy),C=D(q,u+dx-w*.9,o-.02+dy),G=D(q,u+dx+w*.9,o-.02+dy),H_=D(q,u+dx+w,.1+dy);c.fillStyle=RCH(v,al);c.beginPath();c.moveTo(A[0],A[1]);c.quadraticCurveTo(B[0],B[1],C[0],C[1]);c.lineTo(G[0],G[1]);c.quadraticCurveTo(H_[0],H_[1],A[0],A[1]);c.fill()};
   F(.02,.02,.17,.08,.8);F(0,0,.14,.26,1);F(-.03,.01,.085,.36,1);F(-.055,.03,.03,.52,.8);
   for(const[d,v]of[[-.1,.3],[.02,.34],[.07,.22],[.11,.16]]){const A=D(q,u*.88+d*.3,0),B=D(q,u+d*1.1,.14),C=D(q,u+d,o);c.strokeStyle=RCH(v,.8);c.lineWidth=r*.014;c.beginPath();c.moveTo(A[0],A[1]);c.quadraticCurveTo(B[0],B[1],C[0],C[1]);c.stroke()}}
  c.restore()}};
/* le bout arraché d'un bras : UNE déchirure, en biais ; la peau s'arrête sur un bord inégal, la chair paraît dessous, rosée au bord, sombre au cœur, et un ou deux lambeaux pendent, de longueurs différentes. Jamais une tranche nette, jamais des pointes régulières (une patte) */
const arrache=(c,x,y,a,R,t,ph)=>{const s=Math.round(ph*10)+3,h=k=>H(s,k),cote=h(1)<.5?-1:1;c.save();c.translate(x,y);c.rotate(a);c.scale(1,cote);c.lineJoin=c.lineCap='round';
  const bal=.06*Math.sin(t*1.9+ph),L1=1.7+.8*h(2),L2=.55+.4*h(3),bosse=k=>(h(k)-.5)*.2;
  /* bord de devant (la peau du bras) et bord du fond, du haut vers le bas, en part de R */
  const dv=[[.62,-1],[.4+bosse(4),-.72],[.44+bosse(5),-.46],[.1+bosse(6),-.2],[.14+bosse(7),.1],[-.14+bosse(8),.36],[-.1+bosse(9),.66],[-.3,.98]],fd=[[.15,1.06],[.72+bosse(10),.84],[.86+bosse(11),.42],[1.16+bosse(12),.06],[1.14+bosse(13),-.38],[1.2+bosse(14),-.76],[.62,-1]];
  const voie=P_=>{c.beginPath();P_.forEach((q,i)=>i?c.lineTo(q[0]*R,q[1]*R):c.moveTo(q[0]*R,q[1]*R));c.closePath()};
  const lamb=(p,q,L,b,f,in_)=>{/* un ruban de peau mou, large à la base, arrondi au bout, qui se tord un peu */const w=(q[1]-p[1])/2,x0=(p[0]+q[0])/2-.3,y0=(p[1]+q[1])/2,H_=[],G_=[];for(let k=0;k<=10;k++){const u=k/10,X=x0+(L+.3)*u,Y=y0+b*u*u+.1*Math.sin(u*4.2+ph+t*1.3)*u,z=w*(1-.45*u)*(u>.8?Math.sqrt(Math.max(0,1-((u-.8)/.2)**2)):1)*(1+.12*Math.sin(u*9+s));H_.push([X,Y-z]);G_.unshift([X,Y+z])}const V=H_.concat(G_);voie(V);c.strokeStyle=P.encre;c.lineWidth=Math.max(1.2,R*.14);c.stroke();c.fillStyle=f;c.fill();c.strokeStyle=in_;c.lineWidth=R*.12;c.beginPath();G_.slice(1,9).forEach((q,k)=>k?c.lineTo(q[0]*R,(q[1]-.06)*R):c.moveTo(q[0]*R,(q[1]-.06)*R));c.stroke()};
  /* le lambeau long, derrière */if(h(14)<.55)lamb([.55,-.98],[.62,-.36],L1*.62,.42+bal,P.ombre,P.levre);if(h(15)<.5)lamb([.3,.42],[.2,.94],L2+.5,.12-bal,P.ombre,P.levreO);
  /* la chair */const F=dv.concat(fd);voie(F);c.strokeStyle=P.encre;c.lineWidth=Math.max(1.4,R*.16);c.stroke();c.fillStyle=RCH(.62);c.fill();c.save();c.clip();
  const el=(X,Y,A,B_,k,al)=>{c.fillStyle=RCH(k,al);c.beginPath();c.ellipse(X*R,Y*R,A*R,B_*R,-.42*1,0,TAU);c.fill()};el(.56,.0,.42,.82,.42,1);el(.52,.04,.29,.58,.18,1);el(.5,.08,.16,.34,0,1);
  /* faisceaux inégaux, tirés dans le sens du bras */c.lineWidth=R*.07;for(const[Y,l,k]of[[-.74,.3,.86],[-.5,.42,.3],[-.12,.3,.7],[.3,.34,.34],[.62,.3,.8]]){c.strokeStyle=RCH(k,.8);c.beginPath();c.moveTo((.12-Y*.36)*R,Y*R);c.quadraticCurveTo((.3-Y*.36)*R,(Y+.05)*R,(.12+l-Y*.36)*R,(Y+.02)*R);c.stroke()}
  /* l'épaisseur de la peau, au fond */c.strokeStyle=P.levreC;c.lineWidth=R*.12;c.beginPath();fd.forEach((q,i)=>i?c.lineTo(q[0]*R,q[1]*R):c.moveTo(q[0]*R,q[1]*R));c.stroke();c.restore();
  /* la peau de devant, son bord retroussé */c.beginPath();c.moveTo(-R*1.1,-R*.86);c.quadraticCurveTo(-R*.2,-R*.88,dv[0][0]*R,dv[0][1]*R);dv.forEach(q=>c.lineTo(q[0]*R,q[1]*R));c.quadraticCurveTo(-R*.6,R*.88,-R*1.1,R*.86);c.closePath();const K=[1,3,5].map(m=>parseInt(P.base.slice(m,m+2),16)).join(),g=c.createLinearGradient(-R*1.1,0,-R*.1,0);/* elle naît dans la peau du bras, sans couture */g.addColorStop(0,`rgba(${K},0)`);g.addColorStop(1,`rgba(${K},1)`);c.fillStyle=g;c.fill();
  c.beginPath();dv.forEach((q,i)=>i?c.lineTo(q[0]*R,q[1]*R):c.moveTo(q[0]*R,q[1]*R));c.strokeStyle=P.encre;c.lineWidth=R*.2;c.stroke();c.strokeStyle=P.levreC;c.lineWidth=R*.1;c.stroke();
  c.restore();goutte(c,x+Math.cos(a)*R*.4,y+Math.sin(a)*R*.4+R*.4,t,ph,60,R*.26)};
/* le bras arraché : il s'étrangle un peu avant la déchirure */
const tronc=(c,p,N,w,w1,v,t,ph,decouvert)=>{tentacule(c,p,N,w,w1,{v,pw:.9,racine:.25,vd:decouvert?w:0,ep:u=>1-.16*Math.pow(Math.max(0,(u-.7)/.3),2)+.05*Math.sin(u*17+ph)*u});const a=Math.atan2(p[N*2-1]-p[N*2-5],p[N*2-2]-p[N*2-6]);arrache(c,p[N*2-2],p[N*2-1],a,w1*.45,t,ph);if(decouvert)col(c,p,w)};
const moignon=(c,q,u,L,w,ph,v)=>{const sg=Math.sign(u)||1,p0=D(q,u,.2),N=18,tr=dep()<2?Math.exp(-dep()*2.4)*Math.sin(dep()*30):0,p=pousse(p0[0],p0[1],PI/2-sg*(.15+.75*Math.abs(u)),L*v*q.r,N,x=>sg*.8*Math.sin(x*2.4)+(.4+1.1*x)*Math.sin(q.t*2.1-x*3+ph)+tr*3);tronc(c,p,N,w*q.r,w*q.r*.66,sg,q.t,ph,nu(u))};
const goutte=(c,x,y,t,f,h,s)=>{const u=(t*.5+f*.31)%1,g=u<.4?u/.4:1,yy=y+(u<.4?0:Math.pow((u-.4)/.6,2)*h),A=c.globalAlpha;c.globalAlpha=A*(u>.8?(1-u)/.2:1);c.fillStyle='#4fc4bb';c.beginPath();c.moveTo(x,yy-s*1.8*g);c.quadraticCurveTo(x+s*g,yy+s*.3,x,yy+s*g);c.quadraticCurveTo(x-s*g,yy+s*.3,x,yy-s*1.8*g);c.fill();c.fillStyle='#e6fffa';c.fillRect(x-s*.3,yy-s*.2,s*.35,s*.5);c.globalAlpha=A};
/* la lumière volée s'échappe des plaies et monte : des points fixes de ton, qui s'éloignent */
const fuite=(c,q)=>{const k=n();if(!k||q.pli)return;const A=c.globalAlpha;for(const[x,y,m]of k>1?[[-.85,0,7],[.6,-.95,12]]:[[-.85,0,8]])for(let i=0;i<m;i++){const v=(q.t*.16+H(i,m))%1,b=D(q,x+(H(i,3)-.5)*.6,y+(H(i,7)-.5)*.25),X_=b[0]+Math.sin(v*6+i)*q.r*.13*v,Y_=b[1]-v*q.r*1.25,s=q.r*(.011+.016*H(i,5));c.globalAlpha=A*Math.min(1,v*8)*(1-v)*.95;lueur(c,X_,Y_,s*4.5,P.CY,.5);c.fillStyle='#d8fff8';c.beginPath();c.arc(X_,Y_,s,0,TAU);c.fill()}c.globalAlpha=A};
/* visage : l'œil emporté avec le dôme n'est plus dessiné */
const oeilN=(i,o)=>{const k=n();if(i===0&&k)return o*.62;if(i===2&&k>1)return o*.8;return o},sansOeil=i=>i===3&&n()>1;
/* crocs cassés : part gardée ; clé : rang dans la mâchoire, du haut vers le bas, puis côté */
const CR=[null,{'2-1':.56},{'2-1':.56,'41':.5}];
const croc=(sg,i)=>{const k=n();return k?CR[k][i+''+sg]??1:1};
/* ---- posture : elle penche du côté ouvert, s'affaisse sur la tour, respire par à-coups ; ce qu'elle tient descend avec elle ---- */
const PO=[[0,0,0,1],[-.1,-7,9,.985],[.13,5,20,.965]];
/* part : 1 en l'air, 0 posée sur sa cloche (le Glas) */
const med=(m,part)=>{const k=n();if(!k)return;const u=dep(),e=es((u-.25)/1.2),A=PO[k-1],B=PO[k],g=i=>lp(A[i],B[i],e)*part,t=gt,tr=u<2?Math.exp(-u*2.6)*Math.sin(u*24):0,sp=Math.pow(Math.max(0,Math.sin(t*1.05)),12)*Math.sin(t*22)*(k>1?1:.5)*part;
  m.rot=(m.rot||0)+g(0)+.03*Math.sin(t*.9)*part+.06*tr;m.x+=g(1)+sp*1.6;m.y+=g(2)+5*Math.sin(t*1.3)*(k-.4)*.5*part;m.r*=lp(1,lp(A[3],B[3],e),part)*(1+.012*sp)};
/* les pièces qu'elle porte descendent avec elle ; fixe(nom) : celles qui tiennent à la tour */
const pieces=(p,mx,part,fixe)=>{const k=n();if(!k||part<=0)return;const u=dep(),e=es((u-.25)/1.2),t=gt,tr=u<2?Math.exp(-u*2.6)*Math.sin(u*24):0;let i=0;
  for(const m in p){if(fixe(m))continue;i++;const z=p[m],s=z.x<mx?-1:1,bas=(k===1?(s<0?13:4):(s<0?15:24))*(k===1?e:lp(.6,1,e))*part;z.y+=bas+3*Math.sin(t*1.7+i)*part;z.x-=s*bas*.3;z.r=(z.r||0)+(s*.1*(k===1?e:1)+.05*tr*(i%2?1:-1))*part}};
/* hors(c, q) : ne peint plus que ce qui reste du manteau (corps déformé de la mort, fissures) */
const hors=(c,q)=>{for(const T of TR(n())){c.beginPath();c.rect(-q.r*9,-q.r*9,q.r*18,q.r*18);lisse(c,q,T[0]);for(const p of T[1]){const a=D(q,p[0],p[1]);c.lineTo(a[0],a[1])}c.closePath();c.clip('evenodd')}};
/* ---- le choc : lambeaux du manteau, bouts de bras qui se tordent, crocs ---- */
const lamb=(c,s,g,t)=>{const L=[[-1,-.2],[-.72,-.62],[-.2,-.7],[.3,-.86],[.86,-.5],[1,.1],[.66,.34],[.5,.76],[.12,.46],[-.2,.8],[-.5,.4],[-.86,.44]].map(([x,y],i)=>[x*s*(1+.1*H(i,g)),y*s*(.8+.25*H(i,g+2))+2.4*Math.sin(t*9+i*1.3)]),tr=(k,o)=>{c.beginPath();const m=(a,b)=>[(a[0]+b[0])/2*k+o,(a[1]+b[1])/2*k+o],z=m(L[L.length-1],L[0]);c.moveTo(z[0],z[1]);L.forEach((p,i)=>{const w=m(p,L[(i+1)%L.length]);c.quadraticCurveTo(p[0]*k+o,p[1]*k+o,w[0],w[1])});c.closePath()};
  tr(1.08,0);c.fillStyle=P.encre;c.fill();tr(1,0);c.fillStyle=P.levreC;c.fill();c.save();tr(1,0);c.clip();tr(.93,-s*.1);c.fillStyle=P.ombre;c.fill();tr(.88,-s*.14);c.fillStyle=P.base;c.fill();tr(.5,-s*.34);c.fillStyle=P.clair;c.fill();c.fillStyle=P.tacheC;for(const[x,y,q]of[[-.3,-.1,.13],[.25,-.3,.1],[.1,.1,.08]]){c.beginPath();c.ellipse(x*s,y*s,q*s,q*s*.7,.4,0,TAU);c.fill()}c.restore()};
const bout=(c,s,g,t,v)=>{const N=18,p=pousse(-s*.5,0,-.2,s*1.5,N,u=>(2.2+3.4*u)*(g%2?1:-1)+2.6*v*Math.sin(t*9-u*5+g));tentacule(c,p,N,s*.34,1.2,{v:g%2?1:-1,crocs:1});arrache(c,p[0],p[1],PI-.2,s*.155,t,g)};
const dent=(c,s)=>{c.beginPath();c.moveTo(-s,-s*.42);c.quadraticCurveTo(s*.4,-s*.4,s*1.3,s*.25);c.quadraticCurveTo(s*.1,s*.3,-s,s*.4);c.closePath();c.strokeStyle=P.osB;c.lineWidth=2.4;c.stroke();c.fillStyle=P.os;c.fill();c.beginPath();c.moveTo(-s,0);c.lineTo(s*1.3,s*.25);c.lineTo(-s,s*.4);c.fillStyle=P.osO;c.fill()};
const JET=[[['l',-.95,.15,-190,-260,-5,26],['l',-.6,.2,-90,-330,6,17],['b',-.9,.7,-230,-180,4,44],['b',-.6,.8,-120,-240,-5,38],['d',-.1,-.3,-160,-300,11,9],['d',.05,-.2,-60,-360,-12,7]],
 [['l',.5,-1.1,210,-330,5,34],['l',.2,-1.2,-120,-400,-6,20],['l',.9,-.8,260,-220,7,22],['b',.4,.8,90,-230,5,42],['b',1,.7,230,-200,-4,44],['d',-.1,-.3,-190,-280,11,9],['d',.1,-.4,-90,-380,-12,8],['d',.1,-.2,120,-320,10,7]]];
let D0={};
const choc=(c,sol)=>{if(S.phase!==3||S.form!==2)return;const g=950;teinte();(S.woundTs||[]).forEach((a,k)=>{const u=gt-a;if(k>1||u<0||u>4.6)return;const id=k+'|'+a;if(!D0[id]){if(!SF.M)return;D0={[id]:{...SF.M}}}const M=D0[id],A=c.globalAlpha;
  if(u<1)for(let i=0;i<30;i++){const an=H(i,k+3)*TAU,v=120+330*H(i,5),x=M.x+(k?.5:-.8)*M.r+Math.cos(an)*v*u,y=M.y+(k?-.9:0)*M.r+(Math.sin(an)*v-130)*u+.5*g*u*u;if(y>sol)continue;const s=(2+4*H(i,8))*(1-u*.8);c.globalAlpha=A*(1-u);c.fillStyle=['#8ff5ea','#4fc4bb',P.levreC,'#d8fff8'][i%4];c.beginPath();c.ellipse(x,y,s,s*.7,an,0,TAU);c.fill()}
  JET[k].forEach(([ty,ox,oy,vx,vy,w,s],i)=>{const x0=M.x+ox*M.r,y0=M.y+oy*M.r,pl=ty==='l'?s*.35:ty==='b'?s*.2:s*.4,s0=sol+4+(i*7)%16,h=s0-pl-y0,t1=(-vy+Math.sqrt(vy*vy+2*g*Math.max(1,h)))/g,al=1-cl((u-3.6)/.9),mou=ty==='d'?.3:.14,vb=(vy+g*t1)*mou,t2=2*vb/g;let x,y,an,ec=1;
    if(u<t1){x=x0+vx*u;y=y0+vy*u+.5*g*u*u;an=w*u}else{const z=Math.min(u-t1,t2),f=Math.round(w*t1/PI)*PI;x=x0+vx*t1+vx*.25*z;y=s0-pl-(vb*z-.5*g*z*z);an=lp(w*t1,f,es(z/t2));ec=ty==='l'?1-.42*es((u-t1)/.25):1}
    c.save();c.globalAlpha=A*al;if(u>=t1){c.fillStyle='rgba(1,6,12,.5)';c.beginPath();c.ellipse(x,s0+1,s*1.1,4,0,0,TAU);c.fill()}c.translate(x,y+(1-ec)*pl*2);c.scale(1/Math.sqrt(ec),ec);c.rotate(an);if(ty==='l')lamb(c,s,i+k*3,u<t1?gt:t1);else if(ty==='b')bout(c,s,i,gt,Math.max(.12,1-u/2.6));else dent(c,s);c.restore()});c.globalAlpha=A})};
return{ourlet,pans,n,nu,col,couronne,tronc,hors,med,pieces,manteau,jupeT,pendent,coupe,moignon,fuite,oeilN,sansOeil,croc,choc}})();
function corps(c,x,y,r,t,a,o,Q){teinte();const q={def:Q.def,r,t,pli:Q.pli||0,lum:Q.lum??1},clos=Q.clos||0,grand=r>=44,E=Math.max(.7,Math.min(1.4,r*.014));
  c.save();c.globalAlpha*=a;c.translate(x,y);c.rotate(Q.rot||0);
  if(Q.bras)Q.bras(c,0);else if(grand){for(let k=0;k<5;k++)filament(c,q,(k-2)*.42,2.1+(k%3)*.3,k*1.7);for(const[u,L,w,ph]of[[-.95,2.7,.29,0],[.95,2.6,.29,1.4],[-.55,2.5,.27,2.6],[.55,2.55,.27,4]])if(u!==-.95||!brasH(c,q,x,y,Q.rot||0,o))bras(c,q,u,L*(.5+.5*o),w,ph,o,1)}
  if(q.pli)dessous(c,q);   /* déployée, la jupe et les bras le cachent entièrement */
  /* les bras de devant sortent du dessous, la jupe couvre leur racine */
  const avant=()=>{if(Q.bras)Q.bras(c,1);else if(grand)for(const[u,L,w,ph]of[[-.68,1.75,.2,.7],[.7,1.7,.2,3.1],[-.26,2.05,.21,2.0],[.3,1.95,.21,5.0]])bras(c,q,u,L*(.55+.45*o),w,ph,o,0,.55);else for(const[u,ph]of[[-.6,.7],[-.2,2],[.25,3.1],[.65,5]])bras(c,q,u,1.0,.2,ph,o,0,.5);};
  /* blessée, ils passent après le manteau et la couronne de chair d'où ils sortent ; la jupe, plus bas, couvre les autres racines */const plaie=grand&&!q.pli&&FB.n()>0;if(!plaie)avant();
  /* le manteau */
  
  NV.cale('manteau',c,...(q.def?[-2.5*r,-2.3*r,5*r,3.1*r]:NV.G2&&grand?[-1.85*r,-1.95*r,3.7*r,2.6*r]:q.pli?[-1.62*r,-1.95*r,3.24*r,2.6*r]:[-1.5*r,-1.5*r,3*r,1.96*r]),c=>{const f=()=>{c.beginPath();dome(c,q);C2(c,q,.8,.3,-.8,.3,-1.28,.14);c.closePath()};
  c.lineJoin='round';f();c.fillStyle=P.ombre;c.fill();c.globalCompositeOperation='source-atop';
  c.fillStyle=P.nuit;c.beginPath();M2(c,q,1.0,-1.3);C2(c,q,1.25,-.8,1.18,-.2,.7,.35);L2(c,q,1.7,.4);L2(c,q,1.7,-1.3);c.closePath();c.fill();
  /* la chair fond de la lune vers la nuit, sans marche */if(grand){const g=c.createLinearGradient(-1.1*r,-1.1*r,1.05*r,.25*r);g.addColorStop(0,P.clair);g.addColorStop(.42,P.base);g.addColorStop(.72,P.base);g.addColorStop(1,P.ombre);c.fillStyle=g}else c.fillStyle=P.base;c.beginPath();dome(c,q,.93,-.17,-.02);L2(c,q,.75,.3);L2(c,q,-1.6,.3);c.closePath();c.fill();
  c.fillStyle=P.clair;c.beginPath();M2(c,q,-1.22,.02);C2(c,q,-1.3,-.7,-.85,-1.3,.1,-1.25);C2(c,q,-.05,-1.1,-.4,-1.12,-.62,-.86);C2(c,q,-.95,-.72,-1.05,-.35,-.98,.05);c.closePath();c.fill();
  c.fillStyle=P.vif;c.beginPath();M2(c,q,-1.12,-.35);C2(c,q,-1.05,-.8,-.7,-1.12,-.2,-1.17);C2(c,q,-.6,-1.02,-.88,-.75,-1.12,-.35);c.closePath();c.fill();
  /* longs plis du manteau : en pointe au sommet, ouverts vers la jupe, une arête claire du côté de la lune (comme la robe de la Voix) */
  for(const[u0,v0,u1,l,col,al,ar]of[[-.62,-.98,-1.12,.15,P.vif,.42,0],[-.40,-1.16,-.80,.16,P.ombre,.75,1],[-.16,-1.2,-.52,.13,P.vif,.30,0],[.10,-1.22,.10,.15,P.ombre,.60,1],[.32,-1.18,.52,.13,P.clair,.55,0],[.50,-1.1,.80,.17,P.nuit,.70,1],[.80,-.86,1.12,.11,P.base,.85,1]]){const A=D(q,u0,v0),B=D(q,lp(u0,u1,.75),-.55),E1=D(q,u1,.24),E2=D(q,u1+l,.24),B2=D(q,lp(u0,u1,.75)+l*.5,-.55);c.globalAlpha=al;c.fillStyle=col;c.beginPath();c.moveTo(A[0],A[1]);c.quadraticCurveTo(B[0],B[1],E1[0],E1[1]);c.lineTo(E2[0],E2[1]);c.quadraticCurveTo(B2[0],B2[1],A[0],A[1]);c.fill();
    if(ar&&grand){c.globalAlpha=.8;c.strokeStyle=u0<.3?P.vif:P.clair;c.lineWidth=Math.max(.7,r*.011);c.beginPath();c.moveTo(A[0],A[1]);c.quadraticCurveTo(B[0],B[1],E1[0],E1[1]);c.stroke()}}c.globalAlpha=1;
  /* taches de peau */
  if(grand)for(const g of[true,false])for(const h of[0,1]){c.fillStyle=h?(g?P.tacheC:P.ombre):g?P.tache:P.nuit;c.beginPath();for(const[u,v,s]of[[-.12,-1.04,.07],[.14,-1.0,.05],[.93,-.5,.055],[-.96,-.62,.055],[.9,-.1,.06],[-.78,-.08,.06],[-.55,-.02,.04]]){if(u<.35!==g||u===-.78&&FB.n())continue;const p=D(q,u,v),x=p[0]-(h?s*r*.15:0),y=p[1]-(h?s*r*.1:0),a=s*r*(h?.6:1.15),b=s*r*(h?.4:.85);c.moveTo(x+a*Math.cos(u*.6),y+a*Math.sin(u*.6));c.ellipse(x,y,a,b,u*.6,0,TAU)}c.fill()}
  /* ombre de la gueule et bourrelet du bord */
  c.fillStyle='rgba(12,20,44,.42)';c.beginPath();{const p=D(q,.055,-.31);c.ellipse(p[0],p[1],r*.56*lp(1,.6,q.pli),r*.465,0,0,TAU)}c.fill();c.globalCompositeOperation='destination-over';f();c.strokeStyle=P.encre;c.lineWidth=E*2;c.stroke();if(grand){c.globalCompositeOperation='source-over';FB.manteau(c,q)}});if(plaie){FB.couronne(c,q);avant()}if(grand)FB.pendent(c,q);c.lineCap='round';
  c.save();const fn=grand?FB.n():0;if(fn&&!q.pli)FB.hors(c,q);c.strokeStyle=P.lis;c.lineWidth=Math.max(1,r*.02);c.beginPath();for(let i=fn?5:2;i<=(fn>1?13:15);i++){const p=D(q,DO[i][0]*.982,DO[i][1]*.982);i===(fn?5:2)?c.moveTo(p[0],p[1]):c.lineTo(p[0],p[1])}c.stroke();c.restore();
  if(grand&&!q.def&&COR&&COR.r===r){const J=jupeCalque(c,COR),z=J.z;c.drawImage(J,-J.ox/z,-J.oy/z,J.width/z,J.height/z)}else if(grand&&q.def&&FB.n()){c.save();FB.hors(c,q);jupeFace(c,q);c.restore();FB.ourlet(c,q);FB.pans(c,q)}else jupeFace(c,q);
  /* le visage */
  /* tous les yeux ensemble sur le Veilleur ; ils montent avec lui quand il saute */const vx=Q.vise?Q.vise[0]+.06*Math.sin(t*2.1):-.72+.18*Math.sin(t*.7),vy=Q.vise?Q.vise[1]:.5;for(const[i,u,v,s,an]of[[0,-.9,-.46,.155,-.5],[1,.8,-.48,.165,.5],[2,-.5,-.94,.105,-.32],[3,.42,-.95,.11,.3]]){if(grand&&FB.sansOeil(i))continue;const po=grand&&i===0&&FB.n()>0,p=D(q,po?-.8:u,po?-.56:v);if(grand)lueur(c,p[0],p[1],s*r*2.2,P.CY,.28*q.lum);if(Q.yeux){c.save();c.translate(p[0],p[1]);c.scale(1,Q.ys);c.translate(-p[0],-p[1]);oeil(c,p[0],p[1],s*r,an,FB.oeilN(i,Q.yeux[i]),u>0?vx*.8:vx,vy,u,grand&&i===0&&FB.n()>0);c.restore()}else oeil(c,p[0],p[1],s*r,an,grand?FB.oeilN(i,regard(t,i)):regard(t,i),u>0?vx*.8:vx,vy,u,grand&&i===0&&FB.n()>0)}if(grand)FB.fuite(c,q);
  if(Q.sur){c.save();if(FB.n())FB.hors(c,q);Q.sur(c,q);c.restore()}c.save();if(Q.face)c.transform(...Q.face);else c.scale(lp(1,.62,q.pli),lp(1,1.2,q.pli));c.translate(.045*r*Math.sin(t*1.25-.9)*.7,0);if(NV.G2&&grand){const g=NV.G2;c.transform(1-.4*g.et,0,-g.pen,1+g.et,g.pen*.10*r,0)}if(!(grand&&RPR.bouche(c,r,o,clos,q.lum,t,gueule)))gueule(c,r,o,clos,q.lum,t);c.restore();c.restore()}
let COR=null;NV.jupe=c=>{if(COR&&!COR.Q.clos)recouvre(c,COR.x,COR.r)};
NV.corps=(c,x,y,r,t,a=1,o=1,Q={})=>{RPR.m0=c.getTransform();if(a<=0||r<2)return;SF.M=r>=60?{x,y,r}:null;COR=r>=60?{t,Q,x,y,r}:COR;corps(c,x,y,r,t,a,o,Q)};
NV.gouffre=(c,t,r,a,M,jour)=>{const R=r*1.45;c.save();c.globalAlpha*=cl(a);c.translate(M[0],M[1]+.34*R);gueule(c,R,cl(a),0,1,t,jour);c.restore()};
/* racine d'un bras qui part de la jupe arrachée : sur la couronne de chair, là où le corps l'a emmenée */
const decouvert=x=>!!COR&&!COR.Q.pli&&!!SF.M&&FB.nu((x-SF.M.x)/SF.M.r),ancre=(x,y)=>{if(!decouvert(x)||COR.Q.def)return null;const Q=COR,u=Math.max(-.92,Math.min(.92,(x-Q.x)/Q.r)),p=D({r:Q.r,t:Q.t,pli:0},u,.2),a=Q.Q.rot||0;return[Q.x+p[0]*Math.cos(a)-p[1]*Math.sin(a),Q.y+p[0]*Math.sin(a)+p[1]*Math.cos(a)]};
/* bras d'attaque ou de liaison donné par quatre points : la racine sort de dessous la jupe, qui la recouvre */
NV.tent=(c,p,w,al=1,crocs=0,fin=.12,tour=false,curl=0)=>{if(al<=0||w<=.5)return;const M=SF.M;let col=null;
  if(M&&COR&&!p.libre){const dx=p[0][0]-M.x,dy=p[0][1]-M.y;if(Math.abs(dx)<1.4*M.r&&dy>-1.3*M.r&&dy<.5*M.r){const sg=p.cote??((Math.abs(p[1][0]-M.x)>4?Math.sign(p[1][0]-M.x):Math.sign(dx))||1),nx=M.x+sg*Math.min(1.02*M.r,Math.abs(dx)*.4+.55*M.r),ny=M.y+.2*M.r,ox=nx-p[0][0],oy=ny-p[0][1];p=[[nx,ny],[p[1][0]+ox*.6,p[1][1]+oy*.6+.25*M.r],[p[2][0]+ox*.2,p[2][1]+oy*.2],p[3]];col=nx;p[0]=ancre(nx,ny)||p[0]}}
  const L=Math.hypot(p[1][0]-p[0][0],p[1][1]-p[0][1])+Math.hypot(p[2][0]-p[1][0],p[2][1]-p[1][1])+Math.hypot(p[3][0]-p[2][0],p[3][1]-p[2][1]),mince=w<9,/* les bras minces de l'entrée, jusqu'à seize à la fois : moins de points, sans ventouses */n=Math.max(8,mince?Math.min(18,Math.round(L/18)):Math.min(36,Math.round(L/9))),q=courbe(p,n,Math.min(9,L*.035),8,rt*5);
  tentacule(c,q,n,w*1.05,Math.max(1,w*fin*(fin<.2?.45:1)),{al,crocs,sansVent:mince,v:p[3][0]<p[0][0]?-1:1,pw:1.15,racine:col!=null?.25:0,vd:col!=null&&decouvert(col)?w*1.05:0});if(col!=null&&decouvert(col)&&al>.5)FB.col(c,q,w*1.05);
  if(col!=null)recouvre(c,col,w)};
/* la jupe de devant est dessinée une seule fois par image dans son calque ; le corps et chaque bras qui en sort la reposent */
const jupeToile=NV.memo(()=>NV.toile(8,8));
function jupeCalque(c,Q){const k=FB.n()+'|'+Q.t+'|'+Q.r+'|'+(Q.Q.pli||0)+'|'+(Q.Q.lum??1)+'|'+P.base,z=Math.min(3,Math.max(1,Math.hypot(c.getTransform().a,c.getTransform().b))),w=2.9*Q.r,h=.95*Q.r,W=Math.ceil(w*z),H=Math.ceil(h*z);
  const JC_=jupeToile();if(JC_.k!==k+z){JC_.k=k+z;const x=JC_.getContext('2d');if(JC_.width<W||JC_.height<H||JC_.width>W*1.6){JC_.width=Math.ceil(W*1.08);JC_.height=Math.ceil(H*1.08)}else{x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,JC_.width,JC_.height)}JC_.z=z;x.setTransform(z,0,0,z,W/2,.3*Q.r*z);JC_.ox=W/2;JC_.oy=.3*Q.r*z;{const q={r:Q.r,t:Q.t,pli:Q.Q.pli||0,lum:Q.Q.lum??1};jupeFace(x,q);x.globalAlpha=1;FB.jupeT(x,q)}}return JC_}
const recouvre=(c,x,w)=>{const Q=COR,J=jupeCalque(c,Q),z=J.z;c.save();c.translate(Q.x,Q.y);c.rotate(Q.Q.rot||0);const x0=Math.max(0,(x-Q.x-w*1.5)*z+J.ox),y0=Math.max(0,-.1*Q.r*z+J.oy),W=Math.min(J.width-x0,w*3*z),H=Math.min(J.height-y0,.7*Q.r*z);if(W>0&&H>0)c.drawImage(J,x0,y0,W,H,(x0-J.ox)/z,(y0-J.oy)/z,W/z,H/z);c.restore()};
/* liaison : le bras vient de sous le manteau, passe derrière la pièce, fait deux tours devant et laisse pendre sa pointe */
const GROS={brasLH:21,brasLB:15,brasRH:22,yL:10,yR:10,ancre:14,epL:34,epR:34,cage:40,tete:38,veilleuse:12,rR1:24,rR2:22},COLL={epL:-30,epR:-30,tete:-34,veilleuse:-34},PETIT=new Set(['cape']),LEGER=new Set(['brasLH','brasLB','brasRH','yL','yR']),hash=n=>{let h=0;for(let i=0;i<n.length;i++)h=(h*31+n.charCodeAt(i))%997;return h/97};
NV.lien=(c,n,q,med,tentA,ph,t)=>{if(!q||tentA<=0||(n==='tete'&&q.z===-2)||(ph===1&&PETIT.has(n)))return;const r=med.r||80,s=r/80,g=Math.max(q.sx||1,q.sy||1),pr=(GROS[n]||16)*g,h=hash(n),al=cl(tentA*1.25),dc=COLL[n]||0,ca=Math.cos(q.r||0),sa=Math.sin(q.r||0),DX=n==='brasLB'?-21:n==='ancre'?20:0/* la verge n'est pas au milieu de l'ancre */,DY=n==='brasLB'?-22:dc,A=[q.x+(DX*ca-DY*sa)*(q.sy||1),q.y+(DX*sa+DY*ca)*(q.sy||1)];
  const side=A[0]<med.x?-1:1,dx=A[0]-med.x,dy=A[1]-med.y,big=pr>=19,R=[med.x+side*Math.min(1.0,.35+Math.abs(dx)/r*.42)*r,med.y+r*.2],W=(big?.19:.12)*r,nu=decouvert(R[0]),axe=COLL[n]||n==='ancre'?(q.r||0):Math.atan2(A[1]-R[1],A[0]-R[0])+PI/2,crx=pr*(COLL[n]?.62:.8),cry=pr*.26,ex=Math.cos(axe),ey=Math.sin(axe),E=(a,o)=>[A[0]+Math.cos(a)*crx*ex-(Math.sin(a)*cry+o)*ey,A[1]+Math.cos(a)*crx*ey+(Math.sin(a)*cry+o)*ex];
  const a0=side<0?0:PI,ew=W*.62,serre=1+.07*Math.sin(t*1.9+h),d=side<0?1:-1;
  const bande=(from,to,o0,o1,w0,w1,suite,n_=12)=>{const p=tampon();for(let i=0;i<n_;i++){const u=i/(n_-1),e=E(lp(from,to,u),lp(o0,o1,u));p[i*2]=e[0];p[i*2+1]=e[1]}tentacule(c,p,n_,w0*serre,w1*serre,{al,sansVent:1,rond:1,rond2:1,ep:u=>1-.42*Math.pow(suite?Math.max(0,1-2*u):Math.abs(2*u-1),4)});/* aux bouts, il s'amincit : il tourne derrière la pièce */};
  if(ph===0){const Rn=ancre(R[0],R[1]);if(Rn){R[0]=Rn[0];R[1]=Rn[1]}const N0=E(a0,0),pl=COLL[n]?es(1-cl(((N0[0]-R[0])*side/s+10)/70)):0,F0=E(a0+PI,0),/* cloche serrée contre le corps : le bras passe derrière et la prend par le dehors, on voit qui la porte */S0=[lp(N0[0],F0[0],pl),lp(N0[1],F0[1],pl)],wob=Math.sin(t*1.3+h)*12*s,/* pièce tout près de sa racine : une boucle large, jamais un pli pincé */pli=1-cl(((N0[0]-R[0])*side/s+10)/70),m=[(R[0]+S0[0])/2+side*(34*(1-1.5*pli)+190*pl)*s,Math.max(R[1],S0[1])+((dy>0?20:4)+96*pl)*s+wob];
    const p=courbe([R,[R[0]+side*46*s*(1-.4*pli),R[1]+66*s*(1-.35*pli)+wob*.5],m,S0],30,7*s,7,t*2.2+h);if(NV.lienP)NV.lienP[n]=[Float32Array.from(p.subarray(0,60)),W,ew,side];tentacule(c,p,30,W,ew,{al,v:side,racine:.3,serre:1,rond2:1,vd:nu?W:0});if(nu&&al>.5)FB.col(c,p,W);if(COR&&!NV.sansJupe)recouvre(c,R[0],W);
    if(!PETIT.has(n)&&!LEGER.has(n))bande(a0,a0-d*PI,ew,ew*.6,ew,ew)}
  else{/* pièce tenue tout près du corps : un seul tour, le nœud reste lisible */const S0=E(a0,0),g1=cl((((S0[0]-R[0])*side/s+10)/70-.3)/.3);if(!LEGER.has(n)&&g1>.05)bande(a0+d*.12,a0+d*(PI+.12),0,ew*.6,ew*g1,ew*.92*g1);bande(a0+d*.12,a0+d*(PI*.86),ew*1.0,ew*1.5,ew*.88,ew*.74,1);const P0=E(a0+d*PI*.86,ew*1.5),P1=E(a0+d*PI*.8,ew*1.45),an=Math.atan2(P0[1]-P1[1],P0[0]-P1[0]);
    const tip=pousse(P0[0],P0[1],an,46*s*(big?1:.6),14,u=>d*(1.4+5.5*u*u)+.9*Math.sin(t*2-u*4+h));tentacule(c,tip,14,ew*.74,1.4,{al,v:-d})}};
NV.gueule=gueule;
/* coup reçu, forme II : le manteau se contracte et la gueule se serre ; chaque pièce tenue tire sur son bras, à son tour. Le socle ne bouge pas */
})();
