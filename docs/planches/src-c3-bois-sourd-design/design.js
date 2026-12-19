/* Planche « Bois-Sourd, nouveau design » (C3, phase III) : proposition de dessin, hors du jeu. Le décor est une capture du jeu sans le boss.
   La souche devient une bête de bois voûtée ; le cerf s'en arrache en gardant la même tête, la même ramure et un morceau de la couronne sur le garrot.
   Recette du Colosse : pièces à trois tons (ombre, aplat, plan clair), liseré de lune pâle, la lanterne en seule touche chaude, sève rare et nette. Aucun halo en fusion. */
(()=>{
const cv=document.getElementById('c'),X=cv.getContext('2d'),W=960,H=540,TAU=Math.PI*2,GX=700,GY=484;
const RIM=a=>'rgba(214,214,160,'+a+')',WRM=a=>'rgba(255,190,110,'+a+')',SAP=a=>'rgba(185,207,90,'+a+')',SAPH=a=>'rgba(236,255,170,'+a+')';
const BARK=['#0b0c07','#20221a','#4a4830'],BARKL=['#10110a','#2a2b1e','#5a573a'],FAR=['#101813','#18231d','#2a382f'],BONE=['#3c3727','#857b5c','#d3c89e'],BONEF=['#2d3229','#4b5241','#7f806a'],HUSK=['#0a0d0b','#141a16','#232c26'];
const LX=.5,LY=-.86,RN=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)},lp=(a,b,u)=>a+(b-a)*u,L2=(a,b,u)=>[lp(a[0],b[0],u),lp(a[1],b[1],u)],cl=(v,a,b)=>v<a?a:v>b?b:v,ez=u=>{u=cl(u,0,1);return u*u*(3-2*u)},eo=u=>1-Math.pow(1-cl(u,0,1),3),pg=(t,a,b)=>cl((t-a)/(b-a),0,1),bump=(t,a,b,c)=>t<=a||t>=c?0:t<b?ez((t-a)/(b-a)):1-ez((t-b)/(c-b));
const pth=p=>{X.beginPath();p.forEach((q,i)=>i?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1]));X.closePath()};
const poly=(p,f)=>{pth(p);X.fillStyle=f;X.fill()};
const line=(p,c,w)=>{X.strokeStyle=c;X.lineWidth=w;X.lineCap='round';X.lineJoin='round';X.beginPath();p.forEach((q,i)=>i?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1]));X.stroke()};
const el=(x,y,rx,ry,c,r)=>{X.fillStyle=c;X.beginPath();X.ellipse(x,y,rx,ry,r||0,0,TAU);X.fill()};
const bz=(a,c,b,u)=>[(1-u)*(1-u)*a[0]+2*(1-u)*u*c[0]+u*u*b[0],(1-u)*(1-u)*a[1]+2*(1-u)*u*c[1]+u*u*b[1]];
const nr=(a,c,b,u)=>{const dx=2*(1-u)*(c[0]-a[0])+2*u*(b[0]-c[0]),dy=2*(1-u)*(c[1]-a[1])+2*u*(b[1]-c[1]),l=Math.hypot(dx,dy)||1;return[-dy/l,dx/l]};
function band(P,Q,sd,pal,o,w0){const A=sd>=0?P:Q,B=sd>=0?Q:P,mx=(p,q,u)=>[lp(p[0],q[0],u),lp(p[1],q[1],u)],ks=o.sh==null?.42:o.sh,kl=o.li==null?.28:o.li;
  poly(P.concat(Q.slice().reverse()),pal[1]);if(ks>0)poly(B.concat(B.map((q,i)=>mx(q,A[i],ks)).reverse()),pal[0]);if(kl>0)poly(A.concat(A.map((q,i)=>mx(q,B[i],kl)).reverse()),pal[2]);
  if(o.rim)line(A,RIM(o.rim),o.rw||Math.max(1,w0/14));if(o.warm)line(B.slice(1,-1),WRM(o.warm),1.3);return{A,B}}
function vl(a,c,b,w0,w1,pal,o){o=o||{};const N=o.n||10,P=[],Q=[];let sd=0;for(let i=0;i<=N;i++){const u=i/N,p=bz(a,c,b,u),n=nr(a,c,b,u),w=(w0+(w1-w0)*u)/2;P.push([p[0]+n[0]*w,p[1]+n[1]*w]);Q.push([p[0]-n[0]*w,p[1]-n[1]*w]);sd+=n[0]*LX+n[1]*LY}
  if(w0>=8)el(a[0],a[1],w0/2,w0/2,pal[1]);if(w1>=8)el(b[0],b[1],w1/2,w1/2,pal[1]);return band(P,Q,sd,pal,o,w0)}
function vr(L,w0,w1,pal,o){o=o||{};const n=L.length,P=[],Q=[];let sd=0;for(let i=0;i<n;i++){const a=L[Math.max(0,i-1)],b=L[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,w=(w0+(w1-w0)*i/(n-1))/2,nx=-dy/l,ny=dx/l;P.push([L[i][0]+nx*w,L[i][1]+ny*w]);Q.push([L[i][0]-nx*w,L[i][1]-ny*w]);sd+=nx*LX+ny*LY}return band(P,Q,sd,pal,o,w0)}
const mid=(a,b,k)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;return[(a[0]+b[0])/2-dy/l*k,(a[1]+b[1])/2+dx/l*k]};
function cat(P,n){const R=[];for(let i=0;i<P.length-1;i++){const p0=P[Math.max(0,i-1)],p1=P[i],p2=P[i+1],p3=P[Math.min(P.length-1,i+2)];for(let k=0;k<n;k++){const u=k/n,u2=u*u,u3=u2*u;R.push([0,1].map(d=>.5*((2*p1[d])+(-p0[d]+p2[d])*u+(2*p0[d]-5*p1[d]+4*p2[d]-p3[d])*u2+(-p0[d]+3*p1[d]-3*p2[d]+p3[d])*u3)))}}R.push(P[P.length-1]);return R}
function vein(P,a,w){if(a<=.02)return;line(P,'rgba(20,36,10,'+Math.min(1,a*1.2)+')',w+2);line(P,SAP(a),w);if(a>.35)line(P,SAPH((a-.35)*1.3),w*.4)}
function eyeLeaf(x,y,rx,ry,a){if(a<=.02)return;const g=X.createRadialGradient(x,y,0,x,y,rx*2.4);g.addColorStop(0,SAP(.45*a));g.addColorStop(1,SAP(0));X.fillStyle=g;X.beginPath();X.arc(x,y,rx*2.4,0,TAU);X.fill();
  X.globalAlpha=Math.min(1,a);poly([[x-rx,y+ry*.5],[x-rx*.2,y-ry],[x+rx,y-ry*.45],[x+rx*.25,y+ry]],'#d9ee7e');poly([[x-rx*.45,y+ry*.2],[x,y-ry*.5],[x+rx*.5,y-ry*.2],[x+.1*rx,y+ry*.45]],'#f6ffd2');X.globalAlpha=1}

/* ---------- la tête : crâne de cerf en os, mâchoire de bois à échardes. La MÊME pour la souche et pour le cerf. ---------- */
const HT=(N,ang,sc)=>p=>{const x=p[0]*sc,y=-p[1]*sc;return[N[0]+x*Math.cos(ang)-y*Math.sin(ang),N[1]+x*Math.sin(ang)+y*Math.cos(ang)]};
function skull(N,ang,sc,jaw,eye,rage){X.save();X.translate(N[0],N[1]);X.rotate(ang);X.scale(sc,-sc);const j=jaw*16;
  /* capuche d'écorce et oreilles derrière le crâne */
  poly([[-24,8],[-14,-28],[12,-34],[4,-12],[2,18],[-12,24]],BARK[1]);poly([[-14,-28],[12,-34],[6,-24],[-10,-20]],BARK[2]);
  poly([[-10,-22],[-42,-46],[-18,-8]],BARK[1]);line([[-10,-22],[-42,-46]],RIM(.5),1.4);poly([[-12,-18],[-34,-38],[-18,-12]],'#060704');
  /* mâchoire de bois */
  poly([[12,13],[58,11],[104,9],[108,16+j*.6],[98,25+j],[58,33+j],[18,30+j*.6]],BARK[1]);poly([[18,30+j*.6],[58,33+j],[98,25+j],[94,20+j],[56,26+j],[20,23+j*.5]],BARK[0]);
  poly([[12,13],[104,9],[106,13+j*.5],[14,17+j*.2]],'#040503');
  for(let i=0;i<6;i++){const x=30+i*13,jj=j*(x/104);poly([[x,15+jj],[x+5.5,15+jj],[x+2.4+(i%2),6+jj*.7]],'#77744f')}
  line([[18,30+j*.6],[58,33+j],[98,25+j]],WRM(.22),1.3);
  /* crâne : aplat d'os, front vers la lanterne, joue dans l'ombre */
  poly([[-16,2],[-6,-22],[26,-32],[62,-24],[98,-13],[122,-5],[127,6],[104,10],[60,12],[30,14],[2,16]],BONE[1]);
  poly([[-6,-22],[26,-32],[62,-24],[98,-13],[122,-5],[100,-5],[60,-13],[28,-19],[2,-11]],BONE[2]);
  poly([[2,16],[30,14],[60,12],[104,10],[127,6],[100,3],[60,3],[28,4],[-4,7]],BONE[0]);
  for(let i=0;i<5;i++){const x=36+i*14;poly([[x,10.5],[x+5.5,10.2],[x+2.6,19+(i%2)*2]],'#b5b088')}
  line([[26,-32],[62,-24],[98,-13],[122,-5]],WRM(.4),1.4);
  line([[58,-22],[52,-12],[58,-2]],'rgba(30,26,16,.55)',1.2);line([[84,-14],[80,-4]],'rgba(30,26,16,.5)',1.1);line([[4,-14],[12,-4]],'rgba(30,26,16,.5)',1.1);
  /* orbites creuses, arcade lourde, naseau */
  poly([[16,-14],[40,-19],[50,-7],[37,3],[19,1]],'#030402');poly([[32,-29],[46,-30],[48,-25],[36,-24]],'#050603');
  poly([[8,-21],[30,-30],[54,-19],[48,-12],[30,-20],[13,-13]],'#1a1a11');line([[8,-21],[30,-30],[54,-19]],RIM(.4),1.3);
  poly([[104,-6],[119,-2],[115,5],[102,2]],'#050603');
  X.scale(1,-1);eyeLeaf(33,7,6.4+2*rage,4+rage,eye);X.restore()}
/* ramure : merrain et andouillers en os, mousse pendue */
const ANT_N={pts:[[-30,-45],[-70,-95],[-82,-160],[-52,-218]],t:[[.2,-2.6,46,10],[.45,-2.25,64,10],[.7,-1.15,52,8],[1,-2.0,36,6],[1,-1.0,30,5]]},
      ANT_F={pts:[[36,-40],[86,-80],[118,-140],[110,-208]],t:[[.2,-.5,44,10],[.45,-1.0,68,10],[.7,-1.9,54,8],[1,-1.1,36,6],[1,-2.2,30,5]]};
function antler(base,A,front,sc,t,rage){const pal=front?BONE:BONEF,P=cat([[0,0]].concat(A.pts).map(p=>[base[0]+p[0]*sc,base[1]+p[1]*sc]),6),N=P.length-1,at=u=>P[Math.round(u*N)];
  [[.34,40],[.6,30],[.84,20]].forEach(([u,len],n)=>{const a=at(u),s=Math.sin(t*1.2+n+(front?0:2))*4,pts=[];for(let q=0;q<=5;q++){const v=q/5;pts.push([a[0]+s*v*v,a[1]+v*len*sc])}line(pts,front?'#28391f':'#1c2a1c',3.2);line(pts.slice(0,3),front?'#3a522c':'#28391f',1.2)});
  A.t.forEach(([u,ang,len,w])=>{const a=at(u),e=[a[0]+Math.cos(ang)*len*sc,a[1]+Math.sin(ang)*len*sc],c=[a[0]+Math.cos(ang+.3)*len*sc*.55,a[1]+Math.sin(ang+.3)*len*sc*.55];vl(a,c,e,w*1.8*sc,1.8,pal,{n:7,rim:front?.6:.3,rw:1.2,sh:.45,li:.3});if(rage>.05)el(e[0],e[1],1.5+2*rage,1.5+2*rage,SAPH(.8*rage))});
  vr(P,28*sc,7*sc,pal,{rim:front?.65:.32,rw:1.5,sh:.45,li:.3});
  poly([[P[0][0]-11,P[0][1]+5],[P[0][0]-13,P[0][1]-6],[P[2][0]-7,P[2][1]-8],[P[2][0]+11,P[2][1]+1],[P[0][0]+12,P[0][1]+7]],pal[0]);
  for(let i=3;i<N-2;i+=3)line([[P[i][0]+2,P[i][1]+1],[P[i+1][0]+2,P[i+1][1]+1]],'rgba(0,0,0,.28)',1.1)}
function headAll(N,ang,sc,o){const h=HT(N,ang,sc);antler(h([-4,-16]),ANT_F,false,sc*o.as,o.t,o.rage);skull(N,ang,sc,o.jaw,o.eye,o.rage);antler(h([8,-27]),ANT_N,true,sc*o.as,o.t,o.rage)}
/* encolure de racines tressées, crinière de radicelles */
function neck(a,c,b,w0,w1,t,pal){vl(a,c,b,w0,w1,pal||BARK,{rim:.5,rw:1.8,sh:.46,li:.22,n:12,warm:.16});
  for(let i=0;i<3;i++){const k=(i-1)*.3,P=[];for(let q=0;q<=10;q++){const u=q/10,p=bz(a,c,b,u),n=nr(a,c,b,u),w=lp(w0,w1,u)/2*(k+Math.sin(u*7+i*2)*.28);P.push([p[0]+n[0]*w,p[1]+n[1]*w])}line(P,'rgba(1,2,1,.6)',2.6);line(P.map(p=>[p[0]-.8,p[1]-1.6]),'rgba(120,116,78,.22)',1)}
  for(let i=0;i<9;i++){const u=.12+i*.1,p=bz(a,c,b,u),n=nr(a,c,b,u),sg=n[1]>0?1:-1,w=lp(w0,w1,u)/2,q=[p[0]+n[0]*sg*w*.8,p[1]+n[1]*sg*w*.8],L=20+RN(i+3)*30,s=Math.sin(t*1.3+i)*3;poly([[q[0]-5,q[1]-2],[q[0]+5,q[1]],[q[0]+s+RN(i)*5-2,q[1]+L]],i%2?'#0d0f08':'#15170e')}}
/* bras de racines : deux os à volume, coude noué, poing planté, griffes */
function arm(S,E,F,pal,o){const sd=F[0]<S[0]?-1:1,c1=mid(S,E,sd*7),c2=mid(E,F,-sd*6),front=!o.far;
  vl(S,c1,E,o.w||54,(o.w||54)*.72,pal,{rim:front?.45:0,rw:1.8,sh:.46,li:.22,warm:front?.16:0});vl(E,c2,F,(o.w||54)*.7,(o.w||54)*.46,pal,{rim:front?.45:0,rw:1.6,sh:.46,li:.24,warm:front?.2:0});
  for(const [a,cc,b,w,us] of [[S,c1,E,46,[.32,.6]],[E,c2,F,30,[.38,.68]]])for(const u of us){const p=bz(a,cc,b,u),n=nr(a,cc,b,u),k=w*(1-u*.3)/2;line([[p[0]+n[0]*k,p[1]+n[1]*k],[p[0]-n[1]*3,p[1]+n[0]*3],[p[0]-n[0]*k,p[1]-n[1]*k]],'rgba(1,2,1,.6)',2.4)}
  const kn=[];for(let i=0;i<7;i++){const a=i/7*TAU+.5,q=28*(.9+.16*Math.sin(i*2.3));kn.push([E[0]+Math.cos(a)*q,E[1]+Math.sin(a)*q*.92])}poly(kn,pal[1]);
  {const up=kn.slice().sort((a,b)=>a[1]-b[1]).slice(0,3).sort((a,b)=>a[0]-b[0]);poly(up.concat([[E[0]+3,E[1]-2]]),pal[2]);if(front)line(up,RIM(.45),1.5);const dn=kn.slice().sort((a,b)=>b[1]-a[1]).slice(0,3).sort((a,b)=>a[0]-b[0]);poly(dn.concat([[E[0]-3,E[1]+4]]),pal[0])}
  const a0=o.dir==null?Math.PI:o.dir;for(let j=0;j<4;j++){const a=a0+(j-1.5)*.3,L=44+(j%2)*10,e=[F[0]+Math.cos(a)*L,F[1]+Math.sin(a)*L*.5+6],m=[F[0]+Math.cos(a)*L*.5,F[1]-14];vl(F,m,e,14,1.6,pal,{n:7,rim:front?.4:0,rw:1,sh:.45})}
  const fk=[];for(let i=0;i<6;i++){const a=i/6*TAU+.3;fk.push([F[0]+Math.cos(a)*20,F[1]+Math.sin(a)*16])}poly(fk,pal[1]);poly([fk[3],fk[4],fk[5],F],pal[2]);if(front)line([fk[3],fk[4],fk[5]],RIM(.4),1.3)}

/* ---------- FORME I : la souche, bête voûtée. Repère : le sol sous elle (GX, GY) ---------- */
const TR=[[-152,2],[-124,-58],[-108,-128],[-98,-188],[-80,-204],[-62,-216],[-44,-198],[-22,-204],[8,-238],[26,-214],[44,-220],[70,-254],[86,-224],[104,-230],[122,-192],[130,-122],[142,-60],[168,2]];
const SEAM=[[6,-260],[18,-200],[2,-150],[20,-90],[4,-40],[12,10]];
function trunk(o){const veinA=o.vein||0;
  poly(TR,'#14160e');X.save();pth(TR);X.clip();
  const tx=[-100,-62,-22,16,54,92,128],bx=[-154,-98,-44,10,62,114,170];
  for(let i=0;i<6;i++){const P=[],Q=[];for(const [y,u] of [[-262,0],[-150,.16],[-60,.5],[4,1]]){P.push([lp(tx[i],bx[i],u),y]);Q.push([lp(tx[i+1],bx[i+1],u),y])}const mq=k=>P.map((p,j)=>[lp(p[0],Q[j][0],k),p[1]]);
    poly(P.concat(Q.slice().reverse()),i%2?'#23251a':'#1c1e14');poly(P.concat(mq(.26).reverse()),'#403d2a');poly(mq(.6).concat(Q.slice().reverse()),'#0c0d07');line(P,'rgba(1,2,1,.85)',3.4);line(mq(.07),'rgba(120,116,78,.35)',1.2);
    for(let q=0;q<3;q++){const u=.25+q*.25+RN(i*7+q)*.1,x=lp(lp(tx[i],bx[i],u*u),lp(tx[i+1],bx[i+1],u*u),.36),y=lp(-230,0,u);line([[x,y],[x+3,y+16+RN(i+q)*14]],'rgba(1,2,1,.5)',1.6)}}
  const g=X.createLinearGradient(0,-120,0,6);g.addColorStop(0,'rgba(3,4,2,0)');g.addColorStop(1,'rgba(3,4,2,.62)');X.fillStyle=g;X.fillRect(-180,-120,360,130);
  /* couronne déchiquetée prise par la lune */
  {const top=TR.slice(3,15);poly(top.concat(top.map((p,i)=>[p[0]+(i%2?3:-2),p[1]+10+(i%3)*3]).reverse()),'#5d5a3c')}
  /* le creux de la poitrine : cage de racines, la sève au fond (plus tard : la lanterne du Lié) */
  const HO=[[-72,-150],[-40,-168],[-8,-150],[2,-104],[-14,-62],[-48,-48],[-78,-84]];poly(HO,'#030402');
  for(let i=0;i<4;i++){const y=-140+i*24;vl([-80,y+10],[-40,y-6],[4,y+12],9,7,BARKL,{n:6,sh:.5,li:.2,rim:.2,rw:1})}
  poly([[-44,-112],[-38,-120],[-32,-110],[-38,-100]],SAPH(.5+.4*veinA));
  X.restore();
  line(TR.slice(2,16),RIM(.6),2.2);line(TR.slice(0,4),WRM(.3),2.4);
  /* champignons en console sur le flanc, éclairés par la lune */
  for(const [x,y,w] of [[112,-150,34],[124,-104,40],[100,-66,30],[-128,-82,-26]]){poly([[x,y],[x+w,y-5],[x+w*.92,y+5],[x,y+9]],'#191a11');poly([[x,y],[x+w,y-5],[x+w*.8,y-1],[x+w*.1,y+3]],'#77744f');line([[x,y],[x+w,y-5]],RIM(.6),1.3)}
  for(let i=0;i<7;i++){const x=-96+i*30+RN(i+70)*10,y=-214-RN(i+80)*8+Math.abs(x-10)*.1,w=8+RN(i+90)*8;poly([[x-w,y],[x-w*.4,y-3],[x+w*.5,y-2.5],[x+w,y],[x+w*.2,y+5+RN(i)*6],[x-w*.4,y+3]],i%2?'#2b3f24':'#3d5630')}
  if(veinA>.02){vein([[4,-236],[16,-196],[2,-150],[18,-92],[6,-40]],veinA,2);vein([[16,-196],[40,-170],[46,-130]],veinA*.8,1.4);vein([[2,-150],[-24,-176],[-30,-196]],veinA*.8,1.4)}}
function skirt(pal,rim){for(const [x0,x1,ar,w] of [[150,244,-40,26],[130,204,-10,16],[78,132,-22,14],[-136,-242,-38,26],[-116,-196,-12,16],[-62,-124,-24,14],[16,-18,-12,12]])vl([x0,-22],[(x0+x1)/2,ar-22],[x1,7],w,3,pal,{rim:rim,rw:1.4,n:9,sh:.45})}
const SH={N:[-66,-104],F:[112,-150]},AN={E:[-152,-62],F:[-226,-12]},AF={E:[196,-110],F:[178,-10]};
const HEAD1={N:[-118,-226],ang:2.2,sc:1.02},NK1=[[-40,-196],[-78,-262]];
function souche(o){const t=o.t,br=Math.sin(t*1.4)*2,sh=o.shake||0;X.save();X.translate(GX+Math.sin(t*61)*sh,GY+Math.cos(t*47)*sh*.5);
  el(0,6,250,15,'rgba(0,0,0,.42)');
  arm(SH.F,AF.E,AF.F,FAR,{far:1,w:46,dir:0});
  const hd={N:[HEAD1.N[0],HEAD1.N[1]+br+(o.hy||0)],ang:HEAD1.ang+Math.sin(t*.8)*.03+(o.ha||0),sc:HEAD1.sc};
  neck(NK1[0],[NK1[1][0],NK1[1][1]+br],hd.N,66,48,t);
  skirt(BARK,.4);trunk(o);
  arm(SH.N,[AN.E[0],AN.E[1]+br*.5],AN.F,BARK,{w:56});
  headAll(hd.N,hd.ang,hd.sc,{t,jaw:o.jaw||0,eye:o.eye==null?1:o.eye,rage:o.rage||0,as:1});
  X.restore()}

/* ---------- FORME II : le cerf de bois, massif, tête basse. Même repère. ---------- */
const BODY=[[-152,-196],[-140,-126],[-64,-112],[40,-126],[112,-152],[166,-178],[178,-228],[152,-264],[60,-272],[-38,-308],[-96,-302],[-142,-264]];
const HEAD2={N:[-214,-236],ang:2.28,sc:1.02},NK2=[[-96,-250],[-172,-306]];
function leg(A,K,F,pal,far,w){vl(A,mid(A,K,far?4:-8),K,w,w*.4,pal,{rim:far?0:.42,rw:1.5,sh:.45,li:.26,warm:far?0:.14});vl(K,mid(K,F,3),[F[0],F[1]-12],w*.44,w*.32,pal,{rim:far?0:.42,rw:1.2,sh:.45,li:.3});
  poly([[K[0]-12,K[1]-7],[K[0]-2,K[1]-13],[K[0]+12,K[1]-5],[K[0]+10,K[1]+10],[K[0]-8,K[1]+11]],pal[1]);poly([[K[0]-12,K[1]-7],[K[0]-2,K[1]-13],[K[0]+12,K[1]-5],[K[0]+1,K[1]-3]],pal[2]);
  const f=[F[0],F[1]-12];poly([[f[0]-9,f[1]-4],[f[0]+9,f[1]-4],[f[0]+11,f[1]+3],[f[0]-11,f[1]+3]],pal[1]);
  poly([[f[0]-10,f[1]+2],[f[0]-1,f[1]+2],[f[0]-1,f[1]+14],[f[0]-16,f[1]+14]],far?'#0d140f':'#07080a');poly([[f[0]+1,f[1]+2],[f[0]+10,f[1]+2],[f[0]+13,f[1]+14],[f[0]+1,f[1]+14]],far?'#0b110d':'#050607');
  if(!far){line([[f[0]+10,f[1]+2],[f[0]+13,f[1]+14]],RIM(.45),1.2);line([[f[0]-10,f[1]+2],[f[0]-16,f[1]+14]],WRM(.25),1.1);for(let i=0;i<4;i++){const ex=f[0]+(RN(A[0]+i)-.5)*64;line([[f[0]+(RN(i+A[0]*3)-.5)*10,f[1]+12],[(f[0]+ex)/2,F[1]+5],[ex,F[1]+3+RN(i)*4]],'#0b0d07',2.4)}}}
function lantern(x,y,s){X.save();X.translate(x,y);X.scale(s,s);line([[0,-26],[0,-21]],'#4a3e24',2);poly([[-13,-6],[0,-21],[13,-6]],'#3a3020');poly([[13,-6],[0,-21],[2,-6]],'#5a4a2c');poly([[-10,-6],[10,-6],[10,24],[-10,24]],'#0a1310');poly([[3,-4],[7,-4],[7,22],[3,22]],'rgba(120,140,110,.16)');
  X.strokeStyle='#4e4126';X.lineWidth=2;X.strokeRect(-10,-6,20,30);line([[0,-6],[0,24]],'#4e4126',2);poly([[-12,24],[12,24],[12,29],[-12,29]],'#3a3020');line([[10,-6],[10,24]],RIM(.7),1.4);line([[13,-6],[1,-20]],RIM(.6),1.2);X.restore()}
function stagBody(o){const t=o.t;
  /* queue de racines */
  vl([166,-236],[196,-244],[204,-208],12,2,BARK,{rim:.4,n:6});
  poly(BODY,'#20221a');X.save();pth(BODY);X.clip();
  poly([[-200,-176],[-130,-160],[-40,-150],[60,-162],[200,-196],[200,-90],[-200,-90]],'#0b0c07');
  poly([[-142,-264],[-96,-302],[-38,-308],[60,-272],[152,-264],[178,-228],[150,-250],[60,-258],[-36,-292],[-92,-288],[-130,-256]],'#4d4a33');
  /* côtes de racines sur le flanc */
  for(let i=0;i<5;i++){const x=-8+i*26;poly([[x+12,-270+i*4],[x+22,-268+i*4],[x+6,-216],[x+16,-146],[x+6,-146],[x-5,-216]],'#070804');line([[x+24,-266+i*4],[x+8,-216],[x+18,-150]],'rgba(120,116,78,.34)',1.5)}
  /* cuisse */
  poly([[86,-262],[150,-270],[182,-226],[172,-170],[132,-146],[96,-160],[80,-208]],'#242619');poly([[86,-262],[150,-270],[182,-226],[150,-234],[112,-232]],'#4f4c34');
  poly([[112,-232],[150,-234],[182,-226],[172,-170],[132,-146],[128,-190]],'#13150c');line([[86,-262],[80,-208],[96,-160]],'rgba(1,2,1,.85)',3.6);
  /* épaule : la bosse du garrot, trois facettes */
  poly([[-146,-262],[-96,-304],[-36,-300],[-22,-214],[-58,-130],[-128,-128],[-156,-196]],'#272919');poly([[-146,-262],[-96,-304],[-36,-300],[-60,-268],[-118,-246]],'#57543b');
  poly([[-60,-268],[-36,-300],[-22,-214],[-44,-206]],'#15170e');poly([[-128,-128],[-58,-130],[-22,-214],[-44,-206],[-96,-176]],'#0d0e08');
  line([[-36,-300],[-22,-214],[-58,-130]],'rgba(1,2,1,.85)',3.8);line([[-32,-298],[-18,-216]],'rgba(120,116,78,.3)',1.3);
  /* le poitrail ouvert : cage de racines, la lanterne ÉTEINTE du Lié au fond */
  const HO=[[-132,-232],[-104,-250],[-70,-240],[-52,-204],[-66,-160],[-100,-142],[-130,-164],[-142,-200]];poly(HO,'#040603');X.save();pth(HO);X.clip();lantern(-96,-196,1.25);
  for(let i=0;i<4;i++){const y=-232+i*24;vl([-146,y+10],[-98,y-4],[-50,y+12],9,7,BARKL,{n:6,sh:.5,li:.2,rim:.22,rw:1})}X.restore();line(HO.concat([HO[0]]),RIM(.4),1.6);
  for(let i=0;i<7;i++){const a=i/7*TAU,x=-98+Math.cos(a)*44,y=-196+Math.sin(a)*50;poly([[x,y],[x+Math.cos(a)*12+(RN(i+77)-.5)*8,y+Math.sin(a)*12],[x+Math.cos(a+.4)*4,y+Math.sin(a+.4)*4]],'#2e2d1c')}
  line([[-152,-196],[-140,-126]],WRM(.34),2.6);X.restore();
  line([[-142,-264],[-96,-302],[-38,-308],[60,-272],[152,-264],[178,-228]],RIM(.6),2.2);
  /* le morceau de couronne resté sur le garrot : la souche qu'il porte encore */
  for(let i=0;i<7;i++){const x=-112+i*22+RN(i+11)*6,y=x<-38?lp(-296,-306,(x+112)/74):lp(-306,-272,(x+38)/98),h=18+RN(i+31)*22-(i>4?8:0);poly([[x-10,y+6],[x-3+RN(i)*5,y-h],[x+11,y+6]],i%2?'#1a1c12':'#23251a');poly([[x-3+RN(i)*5,y-h],[x+11,y+6],[x+4,y+6]],'#0c0d07');line([[x-3+RN(i)*5,y-h],[x+11,y+6]],RIM(.6),1.3)}
  for(let i=0;i<4;i++){const x=40+i*34,y=lp(-276,-262,i/3)+2,h=9+RN(i+5)*8;poly([[x-7,y+4],[x+5,y-h],[x+9,y+4]],'#1a1c12');line([[x+5,y-h],[x+9,y+4]],RIM(.5),1.1)}
  /* mousse et radicelles sous le ventre */
  for(let i=0;i<9;i++){const x=-120+i*30+RN(i+57)*8,y=lp(-124,-150,cl((x+60)/180,0,1))-2,L=12+RN(i+9)*22,s=Math.sin(t*1.2+i)*2.5;line([[x,y],[x+s*.5,y+L*.5],[x+s,y+L]],i%3?'#0c0e07':'#3d5630',2.4)}
  if(o.vein>.02){vein([[-30,-296],[-24,-250],[-34,-200]],o.vein,1.8);vein([[60,-268],[52,-220],[64,-170]],o.vein*.8,1.4)}}
function cerf(o){const t=o.t,br=Math.sin(t*1.5)*1.8,up=o.up||0;X.save();X.translate(GX,GY);
  if(!o.noShadow)el(8,6,210,15,'rgba(0,0,0,.4)');
  X.save();X.translate(0,up);
  leg([136,-190],[176,-96],[162,-6],FAR,1,50);leg([-66,-170],[-70,-84],[-62,-6],FAR,1,40);
  X.save();X.translate(0,br*.5);stagBody(o);X.restore();
  leg([118,-196],[160,-100],[134,0],BARK,0,62);leg([-106,-172],[-122,-84],[-130,0],BARK,0,48);
  X.restore();
  /* encolure et tête : la tête suit sa propre trajectoire pendant la transition (jamais dédoublée) */
  const N=o.N||HEAD2.N,nb=[NK2[0][0],NK2[0][1]+up+br],hd={N:[N[0],N[1]+br*.6],ang:(o.ang==null?HEAD2.ang:o.ang)+Math.sin(t*.8)*.025};
  neck(nb,o.nc||[NK2[1][0],NK2[1][1]+br],hd.N,80,48,t);
  headAll(hd.N,hd.ang,HEAD2.sc,{t,jaw:o.jaw||0,eye:o.eye==null?1:o.eye,rage:o.rage||0,as:o.as||1.12});
  X.restore()}

/* ---------- la transition : la souche se fend, le cerf s'en arrache (même tête, même ramure) ---------- */
function transition(u,t){const crack=pg(u,0,.24),s=eo(pg(u,.24,.6)),rise=ez(pg(u,.28,.74)),fall=ez(pg(u,.5,.86)),roar=bump(u,.72,.84,.98),shake=(1-s)*crack*3+bump(u,.22,.27,.4)*5;
  X.save();X.translate(GX+Math.sin(t*61)*shake,GY+Math.cos(t*47)*shake*.5);el(0,6,250,15,'rgba(0,0,0,.42)');
  /* bras : ils lâchent, tombent et restent au sol */
  const dropA=(E,F,sd)=>({E:[E[0]+sd*20*fall,lp(E[1],-16,fall)],F:[F[0]+sd*30*fall,lp(F[1],-4,fall)]});
  {const a=dropA(AF.E,AF.F,1);arm([lp(SH.F[0],150,fall),lp(SH.F[1],-20,fall)],a.E,a.F,FAR,{far:1,w:46,dir:0})}
  X.restore();
  X.save();X.translate(GX+Math.sin(t*61)*shake,GY+Math.cos(t*47)*shake*.5);half(1,s,fall,crack);X.restore();
  /* le cerf monte de l'intérieur : corps derrière l'écorce, tête par-dessus */
  const up=170*(1-rise),N=L2(HEAD1.N,HEAD2.N,rise),nc=L2(NK1[1],NK2[1],rise),ang=lp(HEAD1.ang,HEAD2.ang,rise)-roar*.5;
  X.save();X.beginPath();X.rect(0,0,W,GY+10);X.clip();
  cerf({t,up,N:[N[0],N[1]-roar*26],nc:[nc[0],nc[1]-roar*10],ang,jaw:roar,eye:1,rage:Math.max(crack*(1-rise),roar),as:lp(1,1.12,rise),vein:Math.max(crack*(1-s),roar*.8),noShadow:rise<.5,bodyOnly:0});
  X.restore();
  X.save();X.translate(GX+Math.sin(t*61)*shake,GY+Math.cos(t*47)*shake*.5);
  half(-1,s,fall,crack);
  {const a=dropA(AN.E,AN.F,-1);X.globalAlpha=1;arm([lp(SH.N[0],-150,fall),lp(SH.N[1],-22,fall)],a.E,a.F,BARK,{w:56})}
  /* liens de racines : ils retiennent le cerf, se tendent, claquent un à un */
  [[-1,-190,-70,-290],[1,-200,60,-272],[-1,-130,-120,-240],[1,-120,120,-250],[1,-170,10,-296]].forEach(([sd,y,bx,by],i)=>{const a=sd*(s*.55+fall*.85),px=sd*150,x0=sd*8-px+sd*s*26,A=[px+x0*Math.cos(a)-y*Math.sin(a),x0*Math.sin(a)+y*Math.cos(a)+fall*8],B=[bx,by+up],t0=.4+i*.05,k=u-t0;if(s<.05||B[1]>0)return;
    const M=[(A[0]+B[0])/2,(A[1]+B[1])/2+14*(1-s)];if(k<0){line([A,M,B],'#0c0d07',4-1.6*s);line([A,M,B],RIM(.3),1);line([A,M,B],SAP(.4*s),1.1)}
    else if(k<.06){const r=1-k/.06,e=r*r;line([A,L2(A,M,e)],'#0c0d07',3);line([B,L2(B,M,e)],'#0c0d07',3)}});
  /* éclats et sève à la fente ; terre soulevée à la retombée */
  const b=u-.25;if(b>0&&b<.22){const r=b/.22;for(let i=0;i<12;i++){const a=-1.57+(RN(i+2)-.5)*2.4,d=r*(90+RN(i+3)*150),x=10+Math.cos(a)*d,y=-150+Math.sin(a)*d+r*r*130,w=4+RN(i)*7;X.globalAlpha=1-r*r;poly([[x-w,y],[x+w*.6,y-w*.5],[x+w,y+w*.4]],i%3?'#8a7853':i%2?'#23251a':SAPH(1));X.globalAlpha=1}}
  const ld=u-.9;if(ld>0&&ld<.1){const r=ld/.1;for(const hx of[-132,-64])for(let i=0;i<5;i++)el(hx+(i-2)*(10+r*26),4-r*8*(1-Math.abs(i-2)/3),7+r*9,3+r*4,'rgba(70,86,56,'+.5*(1-r)+')')}
  X.restore()}
/* une moitié de la souche : elle s'ouvre, tombe à plat, s'enfonce et reste (une mue d'écorce). Repère du sol. */
function half(sd,s,fall,crack){X.save();X.beginPath();X.rect(-GX,-GY,W,GY+12);X.clip();const px=sd*150;X.translate(0,95*fall);X.translate(px,0);X.rotate(sd*(s*.5+fall*1.0));X.translate(-px+sd*s*26,0);
  X.beginPath();if(sd<0){X.moveTo(-400,40);X.lineTo(-400,-400)}else{X.moveTo(400,40);X.lineTo(400,-400)}SEAM.forEach(q=>X.lineTo(q[0],q[1]));X.closePath();X.clip();
  skirt(BARK,.4*(1-fall));trunk({vein:crack*(1-s)});
  if(s>0){X.globalAlpha=Math.min(1,s*4);const off=d=>SEAM.map(q=>[q[0]+sd*d,q[1]]);poly(SEAM.concat(off(20).reverse()),'#3b3222');poly(SEAM.concat(off(8).reverse()),'#8a7853');
    for(let i=0;i<7;i++){const y=-226+i*34,x=lp(SEAM[Math.min(4,i>>1)][0],SEAM[Math.min(5,(i>>1)+1)][0],.5);poly([[x+sd*2,y-5],[x-sd*(9+RN(i+5)*12),y+2],[x+sd*2,y+7]],'#a8966a')}line(SEAM,RIM(.55),1.3);X.globalAlpha=1}
  if(fall>0){X.fillStyle='rgba(16,26,22,'+(sd>0?.6:.35)*fall+')';X.fillRect(-500,-400,1000,440)}
  X.restore()}
function husk(sd){X.save();X.translate(GX,GY);half(sd,1,1,0);if(sd>0)arm([150,-20],[216,-16],[208,-4],FAR,{far:1,w:46,dir:0});else arm([-150,-22],[-196,-16],[-252,-4],BARK,{w:56});X.restore()}

/* ---------- la planche ---------- */
const IMG={};for(const k of['bg','av1','av2']){IMG[k]=new Image();IMG[k].src=document.getElementById('i_'+k).src}
let view='souche',before=false,t0=performance.now(),trT=null;const TRD=6.2;
function frame(now){const t=(now-t0)/1000;X.setTransform(cv.width/W,0,0,cv.width/W,0,0);
  if(before&&view!=='trans'){X.drawImage(IMG[view==='souche'?'av1':'av2'],0,0,W,H)}
  else{X.drawImage(IMG.bg,0,0,W,H);
    if(view==='souche')souche({t,rage:.0,jaw:.15+.1*Math.sin(t*1.1),vein:.12+.1*Math.sin(t*2)});
    else if(view==='cerf'){husk(1);cerf({t,jaw:.1,vein:.12});husk(-1)}
    else{const u=cl((t-trT)/TRD,0,1);if(u<1)transition(u,t);else{husk(1);cerf({t,jaw:.1,vein:.12});husk(-1)}}}
  requestAnimationFrame(frame)}
function fit(){const r=cv.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(r.width*d);cv.height=Math.round(r.width*d*H/W)}
window.addEventListener('resize',fit);fit();
const bar=document.getElementById('bar');
bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const v=b.dataset.v;
  if(v==='ab'){before=!before;b.textContent=before?'Voir le nouveau':'Voir l\'actuel';b.classList.toggle('on',before);return}
  view=v;if(v==='trans'){trT=(performance.now()-t0)/1000;before=false;const ab=bar.querySelector('[data-v=ab]');ab.textContent='Voir l\'actuel';ab.classList.remove('on')}
  for(const x of bar.querySelectorAll('[data-v]'))if(x.dataset.v!=='ab')x.classList.toggle('on',x.dataset.v===v)});
window.__d={set:(v,u,b)=>{view=v;before=!!b;if(v==='trans')trT=(performance.now()-t0)/1000-u*TRD}};
let n=0;for(const k in IMG)IMG[k].decode().then(()=>{if(++n===3)requestAnimationFrame(frame)});
})();
