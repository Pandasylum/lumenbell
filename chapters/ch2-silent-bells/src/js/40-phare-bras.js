/* ===== Entrée du Phare : les trois bras sortent de la brèche, chacun par son écart entre deux barreaux =====
   Reprise du dessin fait pour la planche des contres (naissance du Phare), avec les trois poussées de la planche : la scène attend 1,9 s (Kevin, 25 déc., 10 h 37), les instants du jeu ne bougent pas.
   Chaque bras est une seule courbe, de sa racine sous la cloche jusqu'à la pointe. Quand elle tire, les barreaux ploient. */
{const{TAU,cl,sm,eo,w,lp,HZ}=LB.grands,PI=Math.PI,RO=['#1a0d14','#43242a','#7d4238','#c98a66'];
/* la scène attend à RIP_T.naiss.attend, pendant RIP_T.naiss.plus secondes (RIP.pasCine) ; e : secondes depuis cette attente, négatif avant */
const EXA=RIP_T.naiss.attend,D=RIP_T.naiss.plus,EF=[[.12,.36],[.72,.98],[1.32,1.6]],EB=t=>t+(t>3.5||!S.cine?D:S.cine.att||0)-EXA;
RPR.exT=t=>Math.max(0,Math.min(D+.05,EB(t)));
/* sa hauteur hors du trou, 0 à 1 : elle gagne, puis glisse en arrière */
const HK=[[0,0],[.12,-.04],[.36,.36],[.5,.33],[.72,.2],[.98,.66],[1.1,.62],[1.32,.46],[1.6,.92],[1.72,.9],[D,1.06]],h=e=>{let i=0;while(i<HK.length-2&&e>=HK[i+1][0])i++;const a=HK[i],b=HK[i+1];return lp(a[1],b[1],sm(w(e,a[0],b[0])))},
 eff=e=>Math.min(1,EF.reduce((m,[a,b],i)=>Math.max(m,sm(w(e,a-.06,a+.08))*(1-sm(w(e,b+.02,b+.24)))*(.7+.15*i)),0)+.9*w(e,1.74,D)),E=()=>RPR.exT(RPR.tE==null?9:RPR.tE);
RPR.exB=(B,t)=>{if(t>4)return;const e=RPR.exT(t),k=1-sm(w(t,3.5,3.95)),q=h(e),f=eff(e),z=lp(.5,.8,cl(e<.98?q:Math.max(q,.66))),tw=.17*Math.sin(e*5.2+.4)*(.4+.6*f),Y=RPR.exY||{x:668,y:343};
 const o={x:Y.x+7*Math.sin(e*5.2)*f+1.7*Math.sin(e*83)*f,y:Y.y+lp(36,-40,q),k:z,et:.12+.42*f+.12*Math.sin(e*31)*f,se:lp(.5,.2,cl(q))+.06*f,rot:tw};
 B.x=lp(B.x,o.x,k);B.y=lp(B.y,o.y,k);B.k=lp(B.k,o.k,k);B.r=50*B.k;B.et=lp(B.et,o.et,k);B.se=lp(B.se,o.se,k);B.rot=lp(B.rot,o.rot,k);B.lean=B.rot*.5};
RPR.exO=t=>.12+.88*sm(w(RPR.exT(t),.74,.9));
RPR.exG=(g,t)=>t<1.55||t>4?g:lp(.35+1.1*eff(RPR.exT(t)),g,sm(w(t,3.5,4)));
RPR.exS=t=>t<1.55||t>=3.5?0:1.5+5.5*eff(RPR.exT(t));
/* l'épave encaisse : elle se soulève et se tord avec elle */
RPR.exEpave=(c,X,G,W)=>{RPR.cageOn=1;RPR.cageW=W;RPR.tE=W.t;RPR.cageB=c.getTransform();const f=eff(E());c.save();c.translate(X,G);c.transform(1,.006*Math.sin(E()*61)*f,.022*Math.sin(E()*5.2)*f+.004*Math.sin(E()*77)*f,1+.022*f,0,0);c.translate(-X,-G)};
/* ---- la vraie cage (Kevin, 25 déc., 11 h 22) : la brèche du torse et ses trois barreaux, repris du dessin du jeu dans leur propre repère. Rien n'est ajouté : les barreaux ploient, celui du milieu casse (le Phare n'en garde que deux), et le seul débris est le bout qui lui manque ---- */
RPR.cage=(c,o)=>{if(RPR.cageCuit){barreaux(c,o,D,1);return true}if(!RPR.cageOn)return false;const A_=RIP.casse.ou(c),M_=c.getTransform(),K=RPR.cageK=Object.assign(o,{m:vers(A_[0],A_[1],M_)}),e=E(),W=RPR.cageW,b=mo(-2,34),sort=sm(w(W.t,1.55,2.2));RPR.exY={x:b[0],y:b[1]+44*(1-sort)};
 /* dans l'épave, à leur vraie place : elle derrière les barreaux, le collier et la tête devant */dedans(c,W,-A_[0],-A_[1]);c.save();c.setTransform(M_);barreaux(c,K,e,eff(e));c.restore();return true};
const vers=(x,y,M)=>new DOMMatrix().translate(x,y).multiply(M);
const mo=(x,y)=>{const p=RPR.cageB.inverse().multiply(RPR.cageK.m).transformPoint(new DOMPoint(x,y));return[p.x,p.y]};
/* elle, dans la brèche : le bord du bas la coupe, elle sort par le haut */
const dedans=(c,W,dx=0,dy=0)=>{c.save();c.setTransform(vers(dx,dy,RPR.cageK.m));c.beginPath();c.moveTo(-220,-300);c.lineTo(220,-300);c.lineTo(220,-3);BAS.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(-220,-6);c.closePath();c.clip();c.setTransform(vers(dx,dy,RPR.cageB));bras(c,W,0);W.corps(c);c.restore()};
const BA=[[[-34,-57],[-46,-14],[-37,8],[-30,28],[-33,57]],[[-5,-61],[-15,-22],[-6,2],[4,24],[-2,60]],[[24,-59],[17,-16],[25,6],[34,28],[29,55]]],
 pb=(B,t)=>{const h=t<.5?0:2,u=(t<.5?t:t-.5)*2,a=1-u,[p,q,r]=[B[h],B[h+1],B[h+2]];return[a*a*p[0]+2*a*u*q[0]+u*u*r[0],a*a*p[1]+2*a*u*q[1]+u*u*r[1]]},
 CAS=.9,F0=.44,F1=.57,recule=e=>EF.reduce((m,[a,b],i)=>m+[9,8,9][i]*eo(w(e,a+.02,b)),0)+10*eo(w(e,CAS,CAS+.14));
/* un barreau, de t0 à t1, tel que le jeu le peint : encre, bronze, deux filets de lumière */
const barre=(c,K,P)=>{const tr=(l,col,dx)=>{c.strokeStyle=col;c.lineWidth=l;c.lineCap='butt';c.lineJoin='round';c.beginPath();P.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0]+dx,p[1]));c.stroke()};tr(7.6,K.ENCRE,0);tr(6.4,K.BR[1],0);tr(1.3,'rgba(130,240,255,.75)',-1.6);tr(1,'rgba(120,236,255,.45)',1.9)};
const plie=(P,O,a)=>{const L=Math.hypot(P[P.length-1][0]-O[0],P[P.length-1][1]-O[1])||1;return P.map(p=>{const x=p[0]-O[0],y=p[1]-O[1],q=a*Math.pow(Math.hypot(x,y)/L,1.3),C=Math.cos(q),S_=Math.sin(q);return[O[0]+x*C-y*S_,O[1]+x*S_+y*C]})};
const barreaux=(c,K,e,f,dv)=>{const n=16,px=recule(e)+7*f;BA.forEach((B,i)=>{if(dv&&!i)return;const t=Math.sin(e*83+i*2)*1.3*f,at=v=>{const p=pb(B,v),k=Math.pow(Math.sin(PI*v),.8);return[p[0]+k*((i-1)*Math.min(px,i?34:17)+(i===1?5*f:0)+t),p[1]]},R=(a,b)=>{const P=[];for(let j=0;j<=n;j++)P.push(at(lp(a,b,j/n)));return P},d=e-CAS;
  if(i!==1||d<0)barre(c,K,R(0,1));else{/* cassé net : chaque moitié se rabat vers l'extérieur et vibre */const o=eo(w(d,0,.12)),v=.3*Math.exp(-d*5)*Math.sin(d*44);for(const[a,b,s]of[[0,F0,1],[1,F1,-1]]){const P=plie(R(a,b),pb(B,a),s*(.62*o+v)*(s>0?-1:-1));barre(c,K,P);const z=P[n];c.fillStyle='#e0a27c';c.beginPath();c.ellipse(z[0],z[1],3.1,1.6,s*.5,0,TAU);c.fill()}}
  for(const v of[0,1]){const p=pb(B,v);K.rivet(c,p[0],p[1]+(v?-1:1),3.4)}})};
const BAS=[[58,-3],[42,6],[54,21],[33,22],[27,37],[10,30],[0,42],[-14,33],[-33,41],[-34,24],[-54,20],[-41,6],[-57,-6]];
/* ---- ses trois bras (Kevin, 25 déc., 11 h 58 : « tentacules qui sortent de nulle part ») ----
   Une seule courbe par bras, de sa racine sous la cloche jusqu'à la pointe, qui passe par un écart précis entre deux barreaux. La part d'avant l'écart se dessine dans la brèche, derrière les barreaux ; la part d'après, devant l'épave. Le bras reste donc relié du début à la fin.
   [racine u, v ; écart dans le repère de la cage ; sens de sortie ; largeur ; côté] */
const BS=[{u:-.86,v:.2,p:[-23,4],d:[-.9,-.42],l:.4,s:-1,i:0},{u:.86,v:.2,p:[12,8],d:[.92,-.4],l:.4,s:1,i:1},{u:-.42,v:.16,p:[-22,-24],d:[-.35,-.94],l:.3,s:-1,i:2}],T_=[new Float32Array(128),new Float32Array(128),new Float32Array(128)],N_=26;
const Q2=(a,b,c,u)=>(1-u)*(1-u)*a+2*u*(1-u)*b+u*u*c;
const courbe=(b,W)=>{const e=E(),t=W.t+RPR.exT(W.t),B=W.B(),ra=1-sm(w(e,1.45,D)),R=W.monde(B,lp(b.u,b.u*.5,ra),lp(b.v,-.12,ra)),P=mo(...b.p),pt=W.pointe(b.i),n=sm(w(W.t,pt.t,pt.t+.3));if(W.t<=pt.t)return null;const T=[lp(P[0],pt.x,n),lp(P[1],pt.y,n)],O=T_[b.i],l1=Math.hypot(P[0]-R[0],P[1]-R[1]),l2=Math.hypot(T[0]-P[0],T[1]-P[1]),m1=[P[0]-b.d[0]*l1*.5,P[1]-b.d[1]*l1*.5],m2=[P[0]+b.d[0]*l2*(b.i===2?.45:.62),P[1]+b.d[1]*l2*(b.i===2?.45:.62)],F=[];
 for(let i=0;i<=60;i++){const v=i/60;F.push(v<.5?[Q2(R[0],m1[0],P[0],v*2),Q2(R[1],m1[1],P[1],v*2)]:[Q2(P[0],m2[0],T[0],v*2-1),Q2(P[1],m2[1],T[1],v*2-1)])}
 /* points à égale distance, pour que le bras s'affine régulièrement */const L=[0];for(let i=1;i<=60;i++)L.push(L[i-1]+Math.hypot(F[i][0]-F[i-1][0],F[i][1]-F[i-1][1]));const LT=L[60]||1,onde=2.4*sm(w(l2,20,70))*(1+1.2*eff(e));let k=0;
 for(let i=0;i<N_;i++){const g=LT*i/(N_-1);while(k<59&&L[k+1]<g)k++;const q=cl((g-L[k])/((L[k+1]-L[k])||1)),x=lp(F[k][0],F[k+1][0],q),y=lp(F[k][1],F[k+1][1],q),z=cl((g-l1)/(LT-l1||1)),o=onde*Math.sin(PI*z)*Math.sin(z*7-t*4+b.i*2);O[i*2]=x+o*b.d[1];O[i*2+1]=y-o*b.d[0]}
 /* à la rupture, la courbe rejoint celle du jeu */const a=sm(w(e,1.15,D));if(a>0){const J=new Float32Array(128);CDA.arcB(J,R[0],R[1],T[0],T[1],b.i===2?1.32:1.12+.05*Math.sin(t*2.6+b.i*1.9),b.i===2?b.s:-b.s,t,b.i*1.9,b.i===2?.35:.1,b.i===2?1.4:.9);for(let i=0;i<N_*2;i++)O[i]=lp(O[i],J[i],a)}
 return{O,P,T,W_:b.l*W.RB*(.5+.4)*n+3*(1-n),n}};
const peint=(c,b,Z)=>NV.tentacule(c,Z.O,N_,Z.W_,Math.max(1,Z.W_*.09),{v:b.s,crocs:b.i<2,pw:.85,racine:.3});
/* ou : 0 le bras entier, dans la brèche ; 1 la part sortie, devant l'épave : elle seule, fondue sur ses premiers pixels, là où la lueur de la brèche s'arrête */
const TB=Object.assign(document.createElement('canvas'),{width:0,height:0});
const bras=(c,W,ou)=>{for(const b of BS){const Z=courbe(b,W);if(!Z)continue;if(!ou){peint(c,b,Z);continue}
 if(TB.width!==c.canvas.width||TB.height!==c.canvas.height){TB.width=c.canvas.width;TB.height=c.canvas.height}const x=TB.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.clearRect(0,0,TB.width,TB.height);x.setTransform(c.getTransform());
 let k=0,m=1e9;for(let i=0;i<N_;i++){const d=Math.hypot(Z.O[i*2]-Z.P[0],Z.O[i*2+1]-Z.P[1]);if(d<m){m=d;k=i}}if(k>=N_-2)continue;const g=[],h=[],l_=Z.W_*.9+7;for(let i=k;i<N_;i++){const l=l_*Math.min(1,(i-k+.2)/3.5);const a=Math.max(k,i-1),q=Math.min(N_-1,i+1),X=Z.O[q*2]-Z.O[a*2],Y=Z.O[q*2+1]-Z.O[a*2+1],D_=Math.hypot(X,Y)||1,f=i===N_-1?10:0;g.push([Z.O[i*2]-Y/D_*l+X/D_*f,Z.O[i*2+1]+X/D_*l+Y/D_*f]);h.unshift([Z.O[i*2]+Y/D_*l+X/D_*f,Z.O[i*2+1]-X/D_*l+Y/D_*f])}
 x.save();x.beginPath();g.concat(h).forEach((p,i)=>x[i?'lineTo':'moveTo'](p[0],p[1]));x.closePath();x.clip();peint(x,b,Z);
 const e2=Math.min(N_-1,k+3),p=[Z.O[k*2],Z.O[k*2+1]],q=[Z.O[e2*2],Z.O[e2*2+1]],G=x.createRadialGradient(p[0],p[1],2,p[0],p[1],Math.max(8,Math.min(30,Math.hypot(q[0]-p[0],q[1]-p[1]))));G.addColorStop(0,'rgba(0,0,0,0)');G.addColorStop(1,'#000');x.globalCompositeOperation='destination-in';x.fillStyle=G;x.fillRect(p[0]-1200,p[1]-1200,2400,2400);x.restore();
 c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(TB,0,0);c.restore()}};
RPR.extirpe=(c,W)=>{if(W.t>2.5)cuit(NV,W.TX,W.G);const e=E(),f=eff(e),K=RPR.cageK;if(!K)return;const base=c.getTransform(),inv=base.inverse(),M=K.m;
 {const g=mo(0,30);W.gl(c,g[0],g[1],34+18*f,'120,244,236',.12+.2*f)}
 /* le barreau cassé, le passage est libre : elle passe devant l'épave, bras compris */if(e>=CAS){c.save();c.globalAlpha*=sm(w(e,CAS,CAS+.1));dedans(c,W);c.restore()}
 bras(c,W,1);if(e>=CAS){c.save();c.globalAlpha*=sm(w(e,CAS,CAS+.1));c.setTransform(RPR.cageK.m);c.beginPath();c.moveTo(-220,-300);c.lineTo(220,-300);c.lineTo(220,-3);BAS.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(-220,-6);c.closePath();c.clip();c.setTransform(RPR.cageB);W.corps(c);c.restore()}
 if(e>=0)LB.elements.eau.gouttes(c,mo(0,6),e-CAS,22,300,467,-PI/2,2.8,W.G+10);
 /* le milieu du barreau cassé : le bout qui manque, et lui seul */{const d=e-CAS;if(d>=0){const o=mo(...pb(BA[1],.5)),vy=-240,g=900,yf=W.G+10,tf=(-vy+Math.sqrt(vy*vy+2*g*(yf-o[1])))/g,t=Math.min(d,tf),R=inv.multiply(M),k=Math.hypot(R.a,R.b);c.save();c.translate(o[0]-110*t,o[1]+vy*t+g*t*t/2);c.rotate(Math.atan2(R.b,R.a)-9*t);c.scale(k,k);const z=pb(BA[1],.5),P=[];for(let j=0;j<=6;j++){const p=pb(BA[1],lp(F0,F1,j/6));P.push([p[0]-z[0],p[1]-z[1]])}barre(c,{ENCRE:K.ENCRE,BR:[0,'#55808f']},P);c.restore()}}
 /* l'eau de cale que chaque poussée chasse */{const p=mo(0,34);EF.forEach(([a],i)=>LB.elements.eau.gouttes(c,p,e-a-.04,14+5*i,230,i*7+431,-PI/2,2.1,W.G+10))}};
/* ---- la rupture : le corps éclate en morceaux, qui partent de leur vraie place et découvrent ce qu'il y avait dessous ---- */
/* la lumière qu'elle retenait sort d'un coup, derrière les tôles : elle ne cache jamais le corps qui cède */
const eclat_=(c,X,G,u)=>{const k=.62*sm(w(u,0,.05))*(1-sm(w(u,.06,.26)));if(k<=0)return;c.save();c.globalAlpha*=k;c.translate(X-10,G-118);c.scale(1,.8);const R=lp(120,300,eo(w(u,0,.2))),g=c.createRadialGradient(0,0,0,0,0,R);g.addColorStop(0,'rgba(240,255,251,1)');g.addColorStop(.35,'rgba(196,250,243,1)');g.addColorStop(.62,'rgba(128,222,220,.97)');g.addColorStop(.8,'rgba(86,184,190,.6)');g.addColorStop(1,'rgba(60,150,160,0)');c.fillStyle=g;c.fillRect(-R,-R,R*2,R*2);c.restore()};
/* la cloche de tête part de sa pose penchée sur l'épave, puis rejoint la course du jeu */
RPR.bascule=(P,t)=>{const k=1-sm(w(t,3.5,3.72)),q=P.tete;if(q&&t>=3.5&&k>0){q.x-=5*k;q.y-=24*k;q.r-=.05*k;q.sx*=1+.04*k;q.sy*=1+.04*k}};
let EP=null;const Z=1.5,X0=-330,Y0=-330,LW=720,LH=420;LB.mem.onLost(()=>{EP=null});
/* les tôles du torse : le corps lui-même, fendu depuis la brèche en morceaux qui se touchent tous (deux couronnes, bords cassés communs) ; à l'instant du choc, il est donc encore entier, seulement fendu. La cloche de tête et les bras restent entiers : ce sont déjà ceux du Phare */
const TO=(()=>{const C=[-8,-66],N=9,A=i=>(i%N+.7*(HZ(i%N,81)-.5))/N*TAU-.3,ex=a=>[150*Math.cos(a),(Math.sin(a)<0?150:84)*Math.sin(a)],pt=(i,k)=>{const e=ex(A(i));return[C[0]+e[0]*k,C[1]+e[1]*k]},M=(p,q,n)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]),k=.16*l*(HZ(n,82)-.5)*2;return[1/3,2/3].map((u,j)=>[lp(p[0],q[0],u)-(q[1]-p[1])/l*k*(j?-1:1),lp(p[1],q[1],u)+(q[0]-p[0])/l*k*(j?-1:1)])},
 mi=i=>.36+.16*HZ(i%N,83),L=[],pose=(P,n)=>{const x=P.reduce((s,p)=>s+p[0],0)/P.length,y=P.reduce((s,p)=>s+p[1],0)/P.length,r=Math.max(...P.map(p=>Math.hypot(p[0]-x,p[1]-y)));L.push({x,y,r,P:P.map(p=>[p[0]-x,p[1]-y]),d:.05*HZ(n,84),n})};
 for(let i=0;i<N;i++){const a=pt(i,mi(i)),b=pt(i+1,mi(i+1)),e=pt(i,1),f=pt(i+1,1),h=(A(i)+A(i+1)+(i===N-1?TAU:0))/2,g=ex(h);pose([a,...M(a,b,i),b,...M(b,f,(i+1)%N+20),f,[C[0]+g[0],C[1]+g[1]],e,...M(a,e,i+20).reverse()],i)}
 for(let i=0;i<N;i+=3){const P=[C];for(let j=i;j<i+3;j++){P.push(pt(j,mi(j)),...M(pt(j,mi(j)),pt(j+1,mi(j+1)),j))}P.push(pt(i+3,mi(i+3)));pose(P,i+N)}
 return L})();
const tole=(c,q,X,G,u)=>{const v=Math.max(0,u-q.d),H_=k=>HZ(q.n,k),ox=q.x+8,oy=q.y+66,l=Math.hypot(ox,oy)||1,V=460+300*H_(85),g=(1-Math.exp(-v*1.1))/1.1,x=X+q.x+ox/l*V*(1.1+.5*H_(86))*g,y=G+q.y+(oy/l*V*.85-150-170*H_(87))*g+1050*v*v;if(y>G+190)return;
 const f=Math.cos(v*(2.2+3.4*H_(88))),z=1+.25*v;
 c.save();c.translate(x,y);c.rotate((H_(89)-.5)*7*v);c.scale(z*(Math.abs(f)<.1?.1*(f<0?-1:1):f),z);const ep=(3.2*Math.sqrt(1-f*f)+1.2*Math.min(1,.3+v*12))/Math.max(.25,Math.abs(f));
 /* la tranche : sombre dessous, à vif du côté de la lumière ; puis la tôle, face ou dos */const M=(e,dx,dy)=>c.drawImage(e,-q.r+dx,-q.r+dy,2*q.r,2*q.r);if(v>0){M(q.im[2],ep,2.2);M(q.im[3],-ep*.5,-1.3)}M(q.im[f>0?0:1],0,0);
 c.restore()};
/* l'image éclatée se prépare une seconde avant, une seule fois : rien à cuire à l'instant du choc */
const cuit=(NV,X,G)=>{if(!EP||!EP.w){EP=document.createElement('canvas');EP.width=LW*Z;EP.height=LH*Z;EP.w=1;const g=EP.getContext('2d'),o=ctx,on=RPR.cageOn;RPR.cageOn=0;RPR.cageCuit=1;g.setTransform(Z,0,0,Z,-(X+X0)*Z,-(G+Y0)*Z);ctx=g;try{NV.dessineEpave(g,3.49);/* sa cloche de tête quitte l'image : la vraie prend sa place */g.globalCompositeOperation='destination-out';for(const[a,b]of[[0,0],[7,0],[-7,0],[0,7],[0,-7]]){g.save();g.translate(a,b);NV.mettre(g,{nom:'tete'},{x:X-73,y:G-169,r:-.6,sx:1.06,sy:1.06});g.restore()}}finally{ctx=o;RPR.cageOn=on;RPR.cageCuit=0}
 /* chaque tôle est découpée dans le corps, à son vrai contour : sa face, son dos (tôle nue, nervures, lueur de la brèche), sa tranche dans l'ombre et à vif */
 for(const q of TO){const toile=f=>{const e=document.createElement('canvas'),n=Math.ceil(2*q.r*Z);e.width=e.height=n;const g=e.getContext('2d');g.setTransform(n/(2*q.r),0,0,n/(2*q.r),n/2,n/2);f(g);return e},tr=g=>{g.beginPath();q.P.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0],p[1]));g.closePath()},R=q.r;
  const face=toile(g=>{tr(g);g.save();g.clip();g.drawImage(EP,X0-q.x,Y0-q.y,LW,LH);g.restore()}),plat=(col,f)=>toile(g=>{g.drawImage(face,-R,-R,2*R,2*R);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(-R,-R,2*R,2*R);g.globalCompositeOperation='source-atop';if(f)f(g)});
  q.im=[face,plat('#4a2420',g=>{for(let i=-2;i<3;i++){const y=i*R*.42;g.fillStyle=i%2?'#3a1b1c':'#54291f';g.fillRect(-R,y,2*R,R*.42);g.fillStyle='#24100f';g.fillRect(-R,y,2*R,1.6);g.fillStyle='#7d4a38';g.fillRect(-R,y+1.6,2*R,1.4);for(let k=-3;k<4;k++){g.fillStyle='#1d0d0d';g.beginPath();g.arc(k*R*.3,y+R*.12,2,0,TAU);g.fill();g.fillStyle='#a8674c';g.beginPath();g.arc(k*R*.3-.5,y+R*.12-.6,.9,0,TAU);g.fill()}}tr(g);g.strokeStyle='rgba(120,226,220,.55)';g.lineWidth=5;g.stroke();g.strokeStyle='#1d0d0d';g.lineWidth=2;g.stroke()}),plat('#24100f'),plat('#d99a6c')]}}};
RPR.eclate=(c,NV,X,G,t,tete,elle)=>{const u=t-3.5;if(u<0||u>1)return;cuit(NV,X,G);
 eclat_(c,X,G,u);
 /* la cloche de tête, entière, est chassée par le coup ; les tôles partent chacune à son instant, poussées dehors, puis tombent */
 if(u<.5&&tete)tete();for(const q of TO)tole(c,q,X,G,u)};
}
