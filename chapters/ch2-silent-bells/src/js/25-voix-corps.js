/* ================= La Voix (phase I) : le corps =================
   Planche docs/planches/c2-voix.html, décision docs/decisions/2026-12-21-voix.md. Dessin seul : ancre et échelle dans VOICE_ART, clés des gestes et instants dans VA.pose (24-p1-boss.js). 2.5D dessinée à la main : la robe est un tronc de cône à plis,
   les plis glissent autour de l'axe quand elle se tourne ; bras à coude (manche, avant-bras, main à phalanges), capuche souple, visage-miroir à facettes, gorge ouverte à cordes.
   Tissus : une seule chaîne de retards (L) lue de plus en plus tard vers le bout libre. Pièces rigides (miroir, éclats) cuites une fois (DA2.plane, scène p2). */
const VO=(()=>{
const TAU=Math.PI*2,cl=v=>v<0?0:v>1?1:v,ez=v=>{v=cl(v);return v*v*(3-2*v)},lp=(a,b,k)=>a+(b-a)*k,H=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
const sin=Math.sin,cos=Math.cos,P2=d=>new Path2D(d);
const T_={plis:18,   /* plis de la robe autour de l'axe */
  U:[0,.2,.45,.72,1],R:[25,23,38,61,86],X:[-2,1,4,6,7],y0:-64,h:216,
  ressort:[9,.42],retard:11,   /* premier maillon (rad/s, amorti), puis vitesse de propagation vers les bouts (1/s) */
  bras:{l1:52,l2:58}};
const GM=new WeakMap(),gr=(c,k,f)=>{let m=GM.get(c);if(!m)GM.set(c,m={});return m[k]||(m[k]=f())};
const lin=(c,k,x0,y0,x1,y1,st)=>gr(c,k,()=>{const g=c.createLinearGradient(x0,y0,x1,y1);for(const s of st)g.addColorStop(s[0],s[1]);return g});
/* lueur : les vignettes de glowC, sur n'importe quel calque */
function gl(c,x,y,r,rgb,a){if(a<=0||r<=0)return;if(!GLC[rgb]){const o=ctx.globalAlpha;glowC(-9999,-9999,1,rgb,1);ctx.globalAlpha=o}const o=c.globalAlpha;c.globalAlpha=o*Math.min(1,a);c.drawImage(GLC[rgb],x-r,y-r,r*2,r*2);c.globalAlpha=o}
/* ---- mémoire de mouvement par corps (0 la Voix, 1-2 reflets, 3 écho, 4 clone, 5 clone final, 6 illusion) ---- */
const ST={};
const neuf=()=>({T:null,ph:0,v:0,X:0,Y:0,ax:0,av:0,L:new Float32Array(10),Ly:new Float32Array(10),h:[null,null],hv:[0,0],hx:[0,0],hy:[0,0],ang:[null,null],av2:[0,0],turn:0,tv:0,sing:0});
function mouv(key,T,x,y,P){
  let s=ST[key];if(!s||s.T==null||T<s.T-1e-6||T-s.T>.25||Math.hypot(x-s.X,y-s.Y)>90){s=ST[key]=neuf();s.T=T;s.X=x;s.Y=y;s.ph=H(key+1,3)*6;s.turn=0;return s}
  const dt=T-s.T;if(dt<=1e-6)return s;s.T=T;
  const vx=(x-s.X)/dt+(P.buste-(s.pb||0))/dt*-70,vy=(y-s.Y)/dt;s.X=x;s.Y=y;s.pb=P.buste;
  s.v+=(P.vent-s.v)*(1-Math.exp(-dt*7));s.ph+=dt*(2.1+s.v*4.6);
  const cx=Math.max(-520,Math.min(520,vx)),cy=Math.max(-420,Math.min(420,vy)),n=Math.max(1,Math.ceil(dt/.012)),q=dt/n,w=T_.ressort[0],z=T_.ressort[1];
  for(let k=0;k<n;k++){s.av+=(-cx*.13-s.ax)*w*w*q-2*z*w*s.av*q;s.ax+=s.av*q;s.L[0]=s.ax;s.Ly[0]+=(-cy*.06-s.Ly[0])*Math.min(1,q*14);
    for(let j=1;j<10;j++){s.L[j]+=(s.L[j-1]*1.06-s.L[j])*Math.min(1,q*T_.retard);s.Ly[j]+=(s.Ly[j-1]-s.Ly[j])*Math.min(1,q*T_.retard)}
    const tt=P.buste*1.5+P.tete*.5+P.x*.012+(P.tour||0);s.tv+=(tt-s.turn)*60*q-9*s.tv*q;s.turn+=s.tv*q}
  s.sing+=((P.chant||0)-s.sing)*(1-Math.exp(-dt*10));
  return s}
const La=(A,u)=>{const f=u*9,i=Math.min(8,f|0);return A[i]+(A[i+1]-A[i])*(f-i)};
/* ---- tracés ---- */
const side=(c,p,n)=>{for(let j=1;j<n-1;j++){const a=p[j],b=p[j+1];if(j===n-2)c.quadraticCurveTo(a[0],a[1],b[0],b[1]);else c.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}};
const rev=(c,p,n)=>{for(let j=n-2;j>0;j--){const a=p[j],b=p[j-1];if(j===1)c.quadraticCurveTo(a[0],a[1],b[0],b[1]);else c.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}};
/* membre effilé : points et demi-largeurs, contour lisse d'un seul tenant */
function limb(c,P,W){const n=P.length,A=[],B=[];for(let i=0;i<n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,w=W[i];A.push([P[i][0]-dy/l*w,P[i][1]+dx/l*w]);B.push([P[i][0]+dy/l*w,P[i][1]-dx/l*w])}
  c.beginPath();c.moveTo(A[0][0],A[0][1]);side(c,A,n);c.lineTo(B[n-1][0],B[n-1][1]);rev(c,B,n);c.closePath();return[A,B]}
const line=(c,p,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(p[0][0],p[0][1]);if(p.length>2)side(c,p,p.length);else c.lineTo(p[1][0],p[1][1]);c.stroke()};
/* ---- rubans du dos : bandes d'étoffe qui se vrillent ---- */
const RUB=[[8,-46,-.10,9,25,'#6a539c','#33245a'],[10,-28,.02,8,27,'#57448a','#2a1d4c'],[12,-4,.10,7,23,'#48387a','#231840'],[10,18,.34,6.4,24,'#3b2d66','#1c1236']];
function rubans(c,s,T,P,a){const N=9;
  for(let r=3;r>=0;r--){const R=RUB[r],pts=[],W=[];const ef=P.eff||0;let x=R[0]+ef*(14+r*6),y=R[1]+ef*(174-R[1]-r*3),an=R[2]+s.turn*.2;
    for(let j=0;j<N;j++){pts.push([x,y]);const u=j/(N-1),tw=T*.9+r*1.9-j*.62+s.turn;W.push((R[3]*(.55+.6*sin(Math.min(1,u*1.25+.12)*Math.PI*.82)))*(.38+.62*Math.abs(cos(tw)))*(VB.ruban(r)<1?(1-u*u*.35)*(1-u**12*.96):1-u*u*.92)+.35);
      const g=La(s.L,.15+u*.85),gy=La(s.Ly,.15+u*.85);
      const aj=an+(.10+u*.42)*(1+s.v*.7)*sin(s.ph*1.15-j*.78+r*1.55)+.22*sin(T*.6+r)*u+u*u*.5*(r-1.4)*.5-g*.006*u*2.2+gy*.03*u;
      const l=R[4]*VB.ruban(r)*(1+Math.max(-.3,Math.min(.35,g*.006)))*(1+s.v*.07);if(ef>0){const A2=lp(aj,.05*sin(j*1.3+r),ef*ef)+sin(Math.PI*Math.min(1,ef))*.9*u*(1-ef),l2=l*(1-.45*ef);x+=cos(A2)*l2;y=Math.min(181-r*2,y+sin(A2)*l2)}else{x+=cos(aj)*l;y+=sin(aj)*l}}
    c.globalAlpha=a*(r>1?.86:.94);const E=limb(c,pts,W);c.fillStyle=lin(c,'rub'+r,0,0,215,0,[[0,'#1b1234'],[.18,R[6]],[.42,R[5]],[.8,R[5]],[1,'#8f78c4']]);c.fill();
    /* l'envers, là où la bande se retourne */
    c.fillStyle=R[6];for(let j=1;j<N-1;j++){const tw=T*.9+r*1.9-j*.62+s.turn;if(sin(tw*2)>.25){const A=E[0];c.beginPath();c.moveTo(pts[j-1][0],pts[j-1][1]);c.quadraticCurveTo(A[j][0],A[j][1],pts[j+1][0],pts[j+1][1]);c.quadraticCurveTo(pts[j][0],pts[j][1],pts[j-1][0],pts[j-1][1]);c.fill()}}
    line(c,E[1],r<2?'rgba(196,168,250,.55)':'rgba(150,120,210,.4)',.9)}
  c.globalAlpha=a}
/* ---- robe ---- */
const PT=[...Array(60)].map(()=>[...Array(5)].map(()=>[0,0]));
function robe(c,s,T,P,a,main){
  const U=T_.U,R=T_.R,X=T_.X,ef=P.eff||0,ph=s.ph,v=s.v,n=T_.plis,st=TAU/n,turn=s.turn+.10*sin(T*.37);
  const pt=(o,th,f)=>{const S=sin(th),C=cos(th);for(let j=0;j<5;j++){const u=U[j],r=R[j]*(1+f*.055*(.3+u))*(1+v*.10*u*u),am=(3.2+8.5*v)*u*u,q=o[j];
      /* elle flotte : deux houles en retard sur le corps, un rythme par côté, les pans se soulèvent chacun à son tour */
      const fl=u*u*(1-ef);q[0]=X[j]+r*S+am*sin(ph-u*4.1+th*1.15)+fl*(9*sin(ph*.63-u*2.6+th*2.2)+5*sin(rt*1.6-u*2.4))+La(s.L,u)*u*1.05*(1+.12*S);
      if(ef>0){const b=sin(Math.PI*Math.min(1,u*1.02));q[0]+=S*r*ef*(.95*b+.30*u)+ef*b*9*sin(u*10+th*3.1)}   /* l'étoffe s'étale et ondule sur l'eau */
      q[1]=lp(T_.y0,146,ef)+lp(T_.h,40,ef)*u+ef*6*sin(u*9+th*2.3)*sin(Math.PI*u)+C*r*.13*u+La(s.Ly,u)*u*.9-v*u*u*6*(1+sin(ph*1.3+th*2))-fl*(8+9*sin(ph*.82-u*2.2+th*2.7)+6*cos(rt*1.6-u*2))}return o};
  /* plis visibles, de gauche à droite */
  const NB=VB.n();if(NB)VB.robeAv(c,s,T,P,a,NB,turn,pt);const L=[];for(let k=0;k<n;k++){let th=turn+(k+(H(k,3)-.5)*.5)*st;th-=TAU*Math.round(th/TAU);if(Math.abs(th)<Math.PI/2+st*.5)L.push([th,k])}L.sort((p,q)=>p[0]-q[0]);
  const m=L.length;let z=0;const V=[],Q=[];
  const cl2=t=>Math.max(-Math.PI/2,Math.min(Math.PI/2,t));
  for(let i=0;i<=m;i++){const th=i===0?L[0][0]-st/2:i<m?(L[i-1][0]+L[i][0])/2:L[m-1][0]+st/2,o=pt(PT[z++],cl2(th),-1),k=i<m?L[i][1]:(L[m-1][1]+1)%n;o[4][1]-=13+11*H(k,5)-3*v;V.push(o)}
  for(let i=0;i<m;i++){const o=pt(PT[z++],cl2(L[i][0]),1),k=L[i][1],lo=H(k,8);/* pointes effilées, chacune à son rythme */o[4][1]+=9+25*lo*lo+(7*sin(ph*1.2+k*2)+4*sin(ph*.7-k*1.3))*(1-ef);o[4][0]+=sin(ph*.9+k*1.7)*(5+10*lo)*(1-ef*.6)+La(s.L,1)*.3;Q.push(o)}
  /* le milieu du bas de la robe : le reflet de l'eau se pose dessous (CV.pied) */
  if(!NB){const g=c.getTransform();let X=0,Y=0;for(const o of Q){X+=o[4][0]/m;Y+=o[4][1]/m}s.pied=[g.a*X+g.c*Y+g.e,g.b*X+g.d*Y+g.f]}
  /* intérieur : le pan du dos, sombre, visible entre les lambeaux */
  c.globalAlpha=a*.9;c.fillStyle=lin(c,'dos',0,60,0,190,[[0,'#0d0719'],[.7,'#150c28'],[1,'rgba(30,20,56,.35)']]);
  c.beginPath();c.moveTo(V[0][2][0]+4,V[0][2][1]);c.lineTo(V[0][4][0]+5,V[0][4][1]);
  for(let i=0;i<7;i++){const u=(i+.5)/7,x=lp(V[0][4][0],V[m][4][0],u),y=V[0][3][1]+T_.h*.235;c.lineTo(x-5,y-6);c.lineTo(x+sin(ph+i)*4,y+8+9*H(i,21))}
  c.lineTo(V[m][4][0]-5,V[m][4][1]);c.lineTo(V[m][2][0]-4,V[m][2][1]);c.closePath();c.fill();c.globalAlpha=a;
  /* silhouette */
  const hem=(i)=>{const p=V[i][4],r=Q[i][4],q=V[i+1][4];c.quadraticCurveTo(lp(p[0],r[0],.75),lp(p[1],r[1],.25),r[0],r[1]);c.quadraticCurveTo(lp(q[0],r[0],.6),lp(q[1],r[1],.35),q[0],q[1])};
  c.beginPath();c.moveTo(V[0][0][0],V[0][0][1]);side(c,V[0],5);for(let i=0;i<m;i++)hem(i);rev(c,V[m],5);c.closePath();
  c.fillStyle=lin(c,'mi',0,-64,0,196,[[0,'#867a90'],[.3,'#655580'],[.62,'#443365'],[.9,'#281b46'],[1,'rgba(36,24,68,.5)']]);c.fill();
  /* faces des plis : côté lumière (gauche), côté ombre */
  const clair=lin(c,'clair',0,-64,0,200,[[0,'#ded4c6'],[.24,'#b5a8ba'],[.5,'#84729f'],[.8,'#54437e'],[1,'rgba(88,70,136,.5)']]),
    vif=lin(c,'vif',0,-64,0,200,[[0,'#f2e9da'],[.24,'#d3c8cf'],[.5,'#a595b8'],[.8,'#6f5b9a'],[1,'rgba(124,104,176,.45)']]),
    omb=lin(c,'omb',0,-64,0,200,[[0,'#5c4d70'],[.3,'#3f2f60'],[.65,'#281a49'],[1,'rgba(18,10,36,.7)']]),
    nuit=lin(c,'nuit',0,-64,0,200,[[0,'#3a2d4c'],[.3,'#261a40'],[.65,'#170d2c'],[1,'rgba(12,6,26,.75)']]);
  const face=(A,B,w)=>{c.beginPath();c.moveTo(A[0][0],A[0][1]);side(c,A,5);c.quadraticCurveTo(lp(A[4][0],B[4][0],w),lp(A[4][1],B[4][1],1-w),B[4][0],B[4][1]);rev(c,B,5);c.closePath()};
  for(let i=0;i<m;i++){const th=L[i][0],lg=cos(th-.62+.75),ld=cos(th+.62+.75);
    if(lg>.62){face(V[i],Q[i],.75);c.fillStyle=lg>.9?vif:clair;c.fill()}
    if(ld<.6){face(V[i+1],Q[i],.6);c.fillStyle=ld<.05?nuit:omb;c.fill()}}
  /* arêtes : un fil clair sur trois plis, le liseré froid de la verrière à droite, le violet à gauche */
  if(NB)VB.robeB(c,s,()=>{c.moveTo(V[0][0][0],V[0][0][1]);side(c,V[0],5);for(let i=0;i<m;i++)hem(i);rev(c,V[m],5);c.closePath()});c.lineCap='round';for(let i=0;i<m;i++){const th=L[i][0];if(Math.abs(th+.35)<1)line(c,Q[i],`rgba(246,236,250,${.30+.2*cos(th+.35)})`,.9)}
  line(c,V[m],'rgba(166,227,204,.75)',1.5);line(c,V[0],'rgba(196,164,255,.7)',1.4);
  /* chaleur de la lanterne sur le pan de gauche */
  if(main){c.save();c.globalAlpha=a*.2;face(V[0],Q[Math.min(1,m-1)],.6);c.fillStyle=lin(c,'chaud',0,10,0,170,[[0,'rgba(255,190,110,0)'],[.5,'rgba(255,190,110,.9)'],[1,'rgba(255,170,90,0)']]);c.fill();c.restore()}
  if(NB)VB.robeAp(c,s,T,NB);return{pt,V,Q,m}}
/* la gorge : une fente qui s'ouvre quand elle chante, des cordes au fond qui vibrent */
function gorge(c,s,T,P,a,main){const g=s.sing,dx=Math.min(1,(P.eff||0)*1.25),ox=sin(s.turn-.1)*16,k=1-dx,w=8+7.5*g+.9*sin(T*2.1),y0=-54+dx*196,y1=(VB.n()>1?0:54)+18*g+dx*100;if(k<=.05)return;const yb=y0+(y1-y0)*k,X=u=>ox+La(s.L,u*.4)*u*.35+sin(s.ph-u*3)*1.6*u;
  const bx=X(1),mx=X(.45),my=lp(y0,yb,.45),G=()=>{c.bezierCurveTo(mx-w*1.25,my-18*k,mx-w*1.3,my+20*k,bx-5,yb-12*k)},Dr=()=>{c.bezierCurveTo(mx+w*1.35,my+26*k,mx+w*1.15,my-20*k,X(0)+1,y0)};
  c.beginPath();c.moveTo(X(0)-1,y0);G();c.lineTo(bx-1,yb-20*k);c.lineTo(bx+3,yb+12*k);Dr();c.closePath();c.fillStyle='#07030f';c.fill();c.save();c.clip();
  gl(c,mx+1,my+8,w*2+22*g,'150,96,245',.35+.6*g);
  /* paroi du fond : la lèvre de gauche cache la moitié du creux */
  c.fillStyle='rgba(5,1,12,.72)';c.beginPath();c.moveTo(X(0)-4,y0);c.quadraticCurveTo(mx-w*.1,my,bx-1,yb+6);c.lineTo(bx-20,yb);c.lineTo(mx-26,my);c.closePath();c.fill();
  /* trois cordes : tendues et sombres au repos, elles vibrent et s'allument quand elle chante */
  c.lineCap='round';for(let i=0;i<3;i++){const q=(i-.7)*.46,am=.15+3.4*g*(1-.2*i),f=T*(41+i*9);for(let e=g>.12?1:0;e>=0;e--){const m=am*(e?-1:1);c.strokeStyle=`rgba(${i===1?'240,228,255':'186,150,250'},${(.38+.6*g)*(e?.4:1)})`;c.lineWidth=(i===1?1.2:.8)+g*.3;c.beginPath();c.moveTo(X(0)+q*2,y0);c.bezierCurveTo(mx+q*w+sin(f)*m,my-20,mx+q*w-sin(f+.8)*m,my+18,bx+q*3,yb+6);c.stroke()}}
  c.restore();
  c.lineJoin='round';c.strokeStyle='#8f79bd';c.lineWidth=2.6;c.beginPath();c.moveTo(X(0)-1,y0);G();c.stroke();c.strokeStyle='#e2d2fb';c.lineWidth=1;c.beginPath();c.moveTo(X(0)-2,y0);G();c.stroke();
  c.strokeStyle='#4a3772';c.lineWidth=1.8;c.beginPath();c.moveTo(bx+3,yb+12*k);Dr();c.stroke()}
/* ---- bras ---- */
const BR=[{e:[-24,-42],o:[-14,-44],r:[-94,-3]},{e:[25,-44],o:[18,-48],r:[24,92]}];
function bras(s,i,T,P){const B=BR[i],q=i?P.bd+sin(T*1.7+2.2)*.05:P.bg+sin(T*1.7)*.07,C=cos(q),S=sin(q),dx=(P.eff||0)**(i?1:1.6);
  let wx=B.o[0]+B.r[0]*C-B.r[1]*S,wy=B.o[1]+B.r[0]*S+B.r[1]*C;
  /* bras du fond baissé : il ne pend pas à la verticale contre la robe, il s'en écarte en douceur (même geste, amplitude adoucie sous l'horizontale) */
  if(i){const R=Math.hypot(B.r[0],B.r[1]),th=Math.atan2(B.r[1],B.r[0])+q,b=th-.55;if(b>0){const t2=.55+b*.30,R2=R+9*ez(b/.6);wx=B.o[0]+R2*cos(t2);wy=B.o[1]+R2*sin(t2)}}
  const ex=B.e[0]+dx*(i?14:-14),ey=B.e[1]+dx*204;if(dx){wx=lp(wx,ex+(i?70:-84),dx);wy=lp(wy,186,dx)}
  /* P.cib : où va le poignet, par bras [x, y, force, angle de la main, force de l'angle] (gestes, contres, ronde, scènes) */
  const Z=P.cib&&P.cib[i];if(Z&&Z[2]>0){wx=lp(wx,Z[0],Z[2]);wy=lp(wy,Z[1],Z[2])}
  /* l'orbe tenue reste dans la main quand le buste tourne */
  const tk=i?0:(P.tien||0);if(tk>0){const hx=(-84-P.x+(P.tirX||0))/.95+13,hy=(-56-P.y+(P.tirY||0))/.95-21,b=-(P.buste+s.L[0]*-.0016);wx=lp(wx,hx*cos(b)-hy*sin(b),tk);wy=lp(wy,40+hx*sin(b)+hy*cos(b),tk)}
  /* la main arrive un souffle après le bras : inertie courte */
  if(!i&&P.plaie>0&&!tk){wx=lp(wx,-13,P.plaie);wy=lp(wy,-6,P.plaie)}const h=s.h[i];if(!h||s.hT==null)s.h[i]=[wx,wy,0,0];else{const dt=Math.min(.05,T-(s.hT[i]||T)),k=1-Math.exp(-dt*30),px=h[0],py=h[1];h[0]+=(wx-h[0])*k;h[1]+=(wy-h[1])*k;if(dt>1e-5){const vx=(h[0]-px)/dt,vy=(h[1]-py)/dt,kk=1-Math.exp(-dt*9);h[2]+=(vx-h[2])*kk;h[3]+=(vy-h[3])*kk}}
  if(!s.hT)s.hT=[T,T];s.hT[i]=T;const W=s.h[i];wx=W[0];wy=W[1];
  const l1=T_.bras.l1,l2=T_.bras.l2;let ddx=wx-ex,ddy=wy-ey,d=Math.hypot(ddx,ddy)||1;const D=Math.min(d,l1+l2-2);if(d>D){wx=ex+ddx/d*D;wy=ey+ddy/d*D}ddx/=d;ddy/=d;
  /* bras nu, main ramenée au visage : le coude tombe dehors, sous le bord de la cape */const vis=!i&&VB.n()?ez((48-d)/28):0;
  const a0=(l1*l1-l2*l2+D*D)/(2*D),hh=Math.min(!i&&VB.n()?27:99,Math.sqrt(Math.max(0,l1*l1-a0*a0))),sg=i?-1:VB.n()?VB.plie(ddx,ddy):1,   /* le coude du fond reste toujours du même côté : il ne se retourne jamais */
    cx=lp(ex+ddx*a0+ddy*hh*sg,ex-50,vis),cy=lp(ey+ddy*a0-ddx*hh*sg,ey+20,vis);
  return{S:[ex,ey],E:[cx,cy],W:[wx,wy],vx:W[2],vy:W[3],an:Math.atan2(wy-cy,wx-cx)}}
function manche(c,s,A,i,T,P,dv){const {S,E,W}=A,an=A.an,ml=(S[0]+W[0])/2,mt=(S[1]+W[1])/2;let ox=E[0]-ml,oy=E[1]-mt;const ol=Math.hypot(ox,oy)||1;ox/=ol;oy/=ol;
  /* o : côté du coude (dehors, dessous) ; el : avant-bras levé, la manche glisse vers le coude et y pend */
  let nx=-sin(an),ny=cos(an);if(nx*ox+ny*oy<0){nx=-nx;ny=-ny}const el=ez((-sin(an)-.1)/.8),k=lp(.62,.40,el),C=[lp(E[0],W[0],k),lp(E[1],W[1],k)],w1=11,w2=lp(14,11,el),
    Ci=[C[0]-nx*w1,C[1]-ny*w1],Co=[C[0]+nx*w2,C[1]+ny*w2],fl=sin(s.ph*1.1+i*2)*3.5*(1+s.v),
    D=[lp(Co[0],E[0]+ox*8,el)-A.vx*.06+fl+(i?5:-5)*(1-el),lp(Co[1],E[1],el)+lp(48,44,el)-Math.min(26,Math.max(-14,A.vy*.05))-s.v*6],
    D2=[lp(D[0],S[0],.30)-A.vx*.02+fl*.6,lp(D[1],S[1]+30,.30)-12],D3=[lp(D[0],S[0],.52)+fl*.3,lp(D[1],S[1]+34,.5)+3-A.vy*.01],Ar=[S[0]+(i?-4:10),S[1]+30];
  const dess=()=>{c.moveTo(S[0],S[1]-15);c.bezierCurveTo(lp(S[0],E[0],.55)-ox*13,lp(S[1],E[1],.55)-oy*13-4,E[0]-ox*13,E[1]-oy*13,Ci[0],Ci[1])},
    bas=()=>{c.bezierCurveTo(lp(Co[0],E[0],.4)+nx*3+(D[0]-Co[0])*.25,lp(Co[1],D[1],.35),D[0]+(i?9:-9),D[1]-20,D[0],D[1]);c.quadraticCurveTo(lp(D[0],D2[0],.35),D[1]-17,D2[0],D2[1]);c.quadraticCurveTo(lp(D2[0],D3[0],.6),D2[1]+1,D3[0],D3[1]);c.quadraticCurveTo(lp(D3[0],Ar[0],.4),D3[1]-20,Ar[0],Ar[1])};
  c.beginPath();dess();c.quadraticCurveTo(C[0]+cos(an)*5,C[1]+sin(an)*5,Co[0],Co[1]);bas();c.closePath();
  c.fillStyle=i?'#21163f':lin(c,'man',-110,-60,-20,20,[[0,'#5a4688'],[.6,'#43316e'],[1,'#2c1f50']]);c.fill();c.save();c.clip();
  c.fillStyle=i?'rgba(10,4,24,.55)':'rgba(18,8,40,.6)';c.beginPath();c.moveTo(Ar[0]+4,Ar[1]+6);c.bezierCurveTo(lp(S[0],E[0],.5)+ox*2,lp(S[1],E[1],.5)+oy*2+3,E[0]+ox*1,E[1]+oy*1+2,lp(E[0],Co[0],.7),lp(E[1],Co[1],.7)+2);c.lineTo(lp(Co[0],D[0],.75)+(i?-4:4),lp(Co[1],D[1],.75));c.lineTo(D[0]+(i?-3:3),D[1]+4);c.lineTo(D3[0],D3[1]+8);c.closePath();c.fill();
  c.fillStyle=i?'rgba(126,98,184,.4)':'rgba(182,158,226,.52)';c.beginPath();dess();c.quadraticCurveTo(lp(Ci[0],C[0],.5),lp(Ci[1],C[1],.5),lp(Ci[0],C[0],.7),lp(Ci[1],C[1],.7));c.bezierCurveTo(E[0]-ox*5,E[1]-oy*5,lp(S[0],E[0],.55)-ox*4,lp(S[1],E[1],.55)-oy*4-3,S[0],S[1]-4);c.closePath();c.fill();
  /* plis : tendus du coude vers les pointes */
  c.lineCap='round';for(const[q,w]of[[D,1.5],[D2,1.2],[D3,1.3]]){c.strokeStyle='rgba(8,3,20,.6)';c.lineWidth=w;c.beginPath();c.moveTo(lp(E[0],S[0],.1)+ox*3,lp(E[1],S[1],.1)+oy*3);c.quadraticCurveTo(lp(E[0],q[0],.5)+3,lp(E[1],q[1],.35),q[0]+1,q[1]-5);c.stroke()}
  if(!i){c.strokeStyle='rgba(168,142,222,.55)';c.lineWidth=2.2;c.beginPath();c.moveTo(lp(E[0],Co[0],.4)+nx*2,lp(E[1],Co[1],.4)+ny*2+3);c.quadraticCurveTo(lp(Co[0],D[0],.6)+4,lp(Co[1],D[1],.45),D[0]+1,D[1]-9);c.stroke()}
  c.restore();
  const oc=[(Ci[0]+Co[0])/2,(Ci[1]+Co[1])/2];c.save();c.translate(oc[0],oc[1]);c.rotate(an);c.fillStyle='#090414';c.beginPath();c.ellipse(1,0,5,(w1+w2)/2,0,0,TAU);c.fill();c.strokeStyle=i?'#5d5684':'#b7afd2';c.lineWidth=1.9;c.beginPath();c.ellipse(1,0,5,(w1+w2)/2,0,-Math.PI/2,Math.PI/2);c.stroke();c.restore();
  c.lineJoin='round';c.strokeStyle=i?'rgba(166,227,204,.45)':'rgba(206,178,255,.75)';c.lineWidth=1.2;c.beginPath();dess();c.stroke();
  if(dv)return;c.strokeStyle=i?'rgba(166,227,204,.35)':'rgba(170,140,230,.5)';c.beginPath();c.moveTo(Co[0],Co[1]);bas();c.stroke()}
/* avant-bras et main : paume, quatre doigts à deux phalanges, pouce, griffes de verre */
function main_(c,s,A,i,T,P,a){const {E,W,an}=A,k=!i&&VB.n()?.02:lp(.60,.38,ez((-sin(an)-.1)/.8)),B=[lp(E[0],W[0],k),lp(E[1],W[1],k)];
  c.save();c.globalAlpha=a;
  const mid=[lp(B[0],W[0],.5),lp(B[1],W[1],.5)];if(!i&&VB.n())VB.avantAp(c,A,P);else{limb(c,[B,mid,W],[6.4,6,4.2]);c.fillStyle=i?'#2c2150':'#4a3a78';c.fill();
  limb(c,[[B[0]+sin(an)*2.4,B[1]-cos(an)*2.4],[mid[0]+sin(an)*3,mid[1]-cos(an)*3],[W[0]+sin(an)*2,W[1]-cos(an)*2]],[1.6,2,1.2]);c.fillStyle=i?'rgba(150,124,204,.5)':'rgba(206,184,246,.75)';c.fill()}
  if(i||!VB.n()){c.fillStyle='rgba(6,2,16,.6)';limb(c,[B,[lp(B[0],W[0],.16),lp(B[1],W[1],.16)],[lp(B[0],W[0],.3),lp(B[1],W[1],.3)]],[6.5,6,2]);c.fill()}   /* ombre de la manche */
  /* bracelet d'argent terni */
  c.save();c.translate(lp(B[0],W[0],.72),lp(B[1],W[1],.72));c.rotate(an);c.fillStyle='#4c4a66';c.fillRect(-2.6,-6.4,5.2,12.8);c.fillStyle='#c9c4de';c.fillRect(-2.6,-6.4,1.8,12.8);c.fillStyle='#f4f0ff';c.fillRect(-2.6,-5,1.8,3.4);c.restore();
  /* la main suit l'avant-bras avec un retard, les doigts s'ouvrent ou se ferment (serre) */
  const g=s.ang,want=lp(0,-.35,i?0:P.tien||0)+an+(i?lp(-.25,.30,ez((sin(an)+.15)/.6)):.10-.62*ez((-sin(an)-.1)/.8))+.10*sin(T*1.3+i)-Math.max(-.5,Math.min(.5,(A.vx*-sin(an)+A.vy*cos(an))*.0024));if(g[i]==null)g[i]=want;let e=want-g[i];{const Z=P.cib&&P.cib[i];if(Z&&Z[4]>0)e+=Z[4]*Math.atan2(sin(Z[3]-want),cos(Z[3]-want))}e-=TAU*Math.round(e/TAU);g[i]+=e*.35;
  const sr=P.serre,ferm=Math.max(0,-sr),ouv=Math.max(0,sr),mir=i?-1:1;
  c.translate(W[0],W[1]);c.rotate(g[i]);c.scale(1,mir);
  const doigt=(bx,by,a0,l,cu,j,pouce)=>{const w=sin(T*(2.3+j*.2)+(P.vent>.2?T*3:0)-j*.75+i*2)*(.07+.07*s.v),a1=a0+w+cu*.45,a2=a1+cu*.8+.10+w,a3=a2+.32+cu*.5+w*1.3,p1=[bx+cos(a1)*l,by+sin(a1)*l],p2=[p1[0]+cos(a2)*l*.8,p1[1]+sin(a2)*l*.8],cs=VB.griffe(i,j),q=(pouce?20:29)*cs,
      p3=[p2[0]+cos(a3)*q*.55,p2[1]+sin(a3)*q*.55],p4=[p3[0]+cos(a3+.42)*q*.6,p3[1]+sin(a3+.42)*q*.6];
    limb(c,[p2,p3,p4],[4.4,3.6,.6]);c.fillStyle='rgba(180,136,255,.34)';c.fill();   /* lueur portée, sans flou */
    {const X=c.fillStyle=i?'#33265c':'#57458c';limb(c,[[bx,by],p1,p2],[3.5,2.9,2.4]);c.fillStyle=X;c.fill();c.beginPath();c.arc(bx,by,3.5,0,TAU);c.fill()}
    limb(c,[[bx+sin(a1)*1.2,by-cos(a1)*1.2],[p1[0]+sin(a1)*1.3,p1[1]-cos(a1)*1.3],[p2[0]+sin(a2),p2[1]-cos(a2)]],[.8,1,.6]);c.fillStyle=i?'rgba(170,142,224,.5)':'rgba(222,204,255,.8)';c.fill();
    limb(c,[p2,p3,p4],cs<1?[2.6,2.4,1.7]:[2.6,2.1,.3]);c.fillStyle='#d5c3f8';c.fill();limb(c,[[p2[0]+sin(a3)*.9,p2[1]-cos(a3)*.9],[p3[0]+sin(a3)*.7,p3[1]-cos(a3)*.7],p4],[1.1,.9,.2]);c.fillStyle='#ffffff';c.fill();
    /* jointures rondes : la griffe sort d'une phalange fermée */
    c.fillStyle=i?'#33265c':'#57458c';c.beginPath();c.arc(p2[0]+cos(a3)*.6,p2[1]+sin(a3)*.6,2.75,0,TAU);c.fill();c.fillStyle=i?'rgba(170,142,224,.55)':'rgba(222,204,255,.8)';c.beginPath();c.arc(p2[0]+sin(a2)*.9,p2[1]-cos(a2)*.9,1.15,0,TAU);c.fill()};
  const sp=.19+.15*ouv-.05*ferm,cu=.22+.55*ferm-.14*ouv;
  doigt(11.5,4.4,.42+sp*1.1,12.5,cu,0);
  doigt(4.5,3.2,1.05+.25*ouv-.35*ferm,10,cu*.7,4,1);
  c.beginPath();c.moveTo(-3,-4.2);c.quadraticCurveTo(6,-9.5,15,-8);c.quadraticCurveTo(18.5,0,14.5,8.5);c.quadraticCurveTo(6,10,-3,4.2);c.closePath();c.fillStyle=i?'#2f2356':'#4f3e82';c.fill();
  c.beginPath();c.moveTo(-3,-4.2);c.quadraticCurveTo(6,-9.5,15,-8);c.quadraticCurveTo(12,-3.5,-2,-1);c.closePath();c.fillStyle=i?'rgba(150,124,204,.55)':'rgba(206,184,246,.8)';c.fill();
  for(let j=1;j<4;j++)doigt(13-(j===3?1.5:0),4.6-j*3.7,(1.5-j)*sp-.04,j===2?14:12.5,cu*(1-j*.06),j);
  c.restore()}
/* ---- mantelet fendu sur la gorge ---- */
function mantelet(c,s,T,P,a){const oy=(P.eff||0)*192,tu=sin(s.turn)*5;
  /* lambeaux : [x au col, x à l'épaule, x de la pointe, y de la pointe, demi-largeur] du dehors vers la fente */
  const G=[[-18,-49,-62,2,10.5],[-14,-38,-49,25,10],[-10,-27,-35,8,8.5],[-7,-17,-24,18,6.5]],D=[[16,47,60,0,10.5],[13,37,47,27,10],[9,27,34,8,8.5],[6,17,23,14,6]];
  c.save();c.translate(0,oy);
  const cote=(Z,o,g)=>{Z.forEach((z,j)=>{if(!z)return;const lx=s.L[2+j]*.20+sin(s.ph*1.1+j*1.4+o)*(1.6+2.6*s.v),ly=s.Ly[2+j]*.3+sin(s.ph*.9+j*2.1+o)*(1+1.6*s.v)-s.v*3,sh=[z[1]+tu*.6,-40+j*1.5+(j?0:2)],p=[z[2]+lx+tu*.4,z[3]+ly],w=z[4],n=(g<0?'mg':'md')+j;
      c.beginPath();c.moveTo(z[0]-w*.35*-g,-64);c.quadraticCurveTo(sh[0]+g*(w+1),sh[1]-13,sh[0]+g*(w+1.5),sh[1]+4);c.quadraticCurveTo(sh[0]+g*(w+2)+lx*.4,lp(sh[1],p[1],.6),p[0],p[1]);c.quadraticCurveTo(sh[0]-g*w*.3+lx*.4,lp(sh[1],p[1],.75),sh[0]-g*(w+1),lp(sh[1],p[1],.52));c.quadraticCurveTo(sh[0]-g*(w+2),sh[1]-6,z[0]-g*w*.8,-62);c.closePath();
      c.fillStyle=g<0?lin(c,n,0,-64,0,24,[[0,j%2?'#57428a':'#6a549c'],[.55,j%2?'#3f2d6c':'#4c3a7c'],[1,'#2a1c4e']]):lin(c,n,0,-64,0,24,[[0,j%2?'#3a2a62':'#443270'],[1,'#1a1034']]);c.fill();
      c.fillStyle=g<0?'rgba(196,172,238,.42)':'rgba(8,3,20,.42)';c.beginPath();c.moveTo(z[0],-64);c.quadraticCurveTo(sh[0]+g*(w+1),sh[1]-13,sh[0]+g*(w+1.5),sh[1]+4);c.quadraticCurveTo(sh[0]+g*(w+2)+lx*.4,lp(sh[1],p[1],.6),p[0],p[1]);c.quadraticCurveTo(sh[0]+g*w*.45,lp(sh[1],p[1],.5),sh[0]+g*w*.35,sh[1]);c.quadraticCurveTo(sh[0]+g*w*.2,sh[1]-10,z[0],-64);c.fill();
      c.lineCap='round';c.strokeStyle='rgba(8,3,20,.6)';c.lineWidth=1.1;c.beginPath();c.moveTo(p[0],p[1]);c.quadraticCurveTo(sh[0]-g*w*.3+lx*.4,lp(sh[1],p[1],.75),sh[0]-g*(w+1),lp(sh[1],p[1],.52));c.stroke();
      c.strokeStyle=g<0?'rgba(218,196,255,.75)':'rgba(166,227,204,.65)';c.lineWidth=1.1;c.beginPath();c.moveTo(sh[0]+g*(w+1.5),sh[1]+4);c.quadraticCurveTo(sh[0]+g*(w+2)+lx*.4,lp(sh[1],p[1],.6),p[0],p[1]);c.stroke()})};
  cote(VB.mant(D,1),3,1);cote(VB.mant(G,-1),0,-1);c.restore()}
/* ---- capuche ---- */
function capuche(c,s,T,P,F,main){
  const b=Math.max(-.9,Math.min(.9,.10+s.L[1]*.014+sin(T*1.1)*.04+(P.defait||0)*1.1)),b2=b+Math.max(-.7,Math.min(.7,s.L[3]*.014+sin(T*1.5-.8)*.07)),
    ro=(x,y,q,ox,oy)=>{const C=cos(q),S=sin(q),X=x-ox,Y=y-oy;return[ox+X*C-Y*S,oy+X*S+Y*C]},m=ro(8,-172,b*.6,0,-138),tb=ro(0,-27,b2,0,0),tp=[m[0]+tb[0]+7,m[1]+tb[1]],tu=sin(s.turn)*4,jb=s.Ly[1]*.12+sin(s.ph*.9)*.8;
  const av=()=>{c.moveTo(-41+tu*.4,-38+jb);c.bezierCurveTo(-56+tu*.3,-70,-54,-112,-35,-138);c.quadraticCurveTo(-18,-160,m[0]-9,m[1]-1);c.quadraticCurveTo(m[0]+tb[0]*.45-3,m[1]+tb[1]*.5,tp[0],tp[1])},
    ar=()=>{c.quadraticCurveTo(m[0]+tb[0]*.5+8,m[1]+tb[1]*.25,m[0]+13,m[1]+15);c.bezierCurveTo(37,-136,55,-90,49+tu*.4,-34+jb)};
  const NB=VB.n();if(NB)VB.capuAv(c,s,T,m,tp,NB);c.beginPath();av();ar();c.quadraticCurveTo(41,-49,31,-50);c.lineTo(23,-33+jb);c.quadraticCurveTo(17,-47,8,-48);c.lineTo(-3,-34+jb);c.quadraticCurveTo(-9,-47,-18,-48);c.lineTo(-27,-33+jb);c.quadraticCurveTo(-31,-44,-41+tu*.4,-38+jb);c.closePath();
  c.fillStyle=lin(c,'cap',-50,-160,52,-50,[[0,'#4a3778'],[.4,'#33235a'],[.75,'#1d1237'],[1,'#10081f']]);c.fill();c.save();c.clip();
  /* plan de lumière à gauche, plan d'ombre au dos, plis qui tombent de la pointe */
  c.fillStyle='rgba(158,130,214,.40)';c.beginPath();av();c.quadraticCurveTo(m[0]-4,m[1]+18,-22,-138);c.bezierCurveTo(-46,-112,-47,-76,-36,-44);c.closePath();c.fill();
  c.fillStyle='rgba(8,2,20,.5)';c.beginPath();c.moveTo(tp[0],tp[1]);c.quadraticCurveTo(m[0]+8,m[1]+14,24,-138);c.bezierCurveTo(46,-112,44,-72,34,-40);c.lineTo(62,-30);c.lineTo(62,-140);c.closePath();c.fill();
  c.fillStyle='rgba(134,102,196,.4)';c.beginPath();c.moveTo(m[0]+4,m[1]+4);c.quadraticCurveTo(22,-146,34,-118);c.quadraticCurveTo(42,-92,40,-62);c.quadraticCurveTo(50,-96,38,-126);c.quadraticCurveTo(26,-152,m[0]+4,m[1]+4);c.fill();
  c.strokeStyle='rgba(12,4,28,.6)';c.lineWidth=1.4;c.lineCap='round';for(const q of[[-4,-146,-20,-140],[8,-146,6,-142],[18,-138,24,-128]]){c.beginPath();c.moveTo(m[0]+q[0]*.2,m[1]+6);c.quadraticCurveTo(q[0],q[1],q[2],q[3]);c.stroke()}
  c.restore();
  c.lineJoin='round';c.beginPath();av();c.strokeStyle='rgba(210,182,255,.8)';c.lineWidth=1.4;c.stroke();c.beginPath();c.moveTo(tp[0],tp[1]);ar();c.strokeStyle='rgba(166,227,204,.85)';c.lineWidth=1.5;c.stroke();
  /* ourlet épais de l'ouverture, creux noir */
  const lx=-3+tu*.6,ly=-95;
  c.fillStyle=lin(c,'our',-40,-130,30,-60,[[0,'#7d69ae'],[.45,'#4b3a78'],[1,'#22163f']]);c.beginPath();c.ellipse(lx-1,ly+1,38.5,45.5,.03,0,TAU);c.fill();
  c.strokeStyle='#c4bdd8';c.lineWidth=1.1;c.beginPath();c.ellipse(lx-1,ly+1,36.4,43.2,.03,2.2,5.3);c.stroke();c.strokeStyle='rgba(120,112,156,.8)';c.beginPath();c.ellipse(lx-1,ly+1,36.4,43.2,.03,-.9,2.2);c.stroke();
  c.fillStyle='#05020b';c.beginPath();c.ellipse(lx,ly,32,38.6,.02,0,TAU);c.fill();
  if(NB)VB.capuAp(c,s,T,NB);
  return[lx,ly]}
/* ---- visage-miroir : cadre d'argent, verre à facettes ---- */
const FO='M0 -32C16 -32 26 -17 26 0C26 18 14 32 0 32C-14 32 -26 18 -26 0C-26 -17 -16 -32 0 -32Z';
const FAC=[['M7 -8L-2 -36L-34 -36L-24 -20Z','#6c62a0',-1,-1],['M7 -8L-24 -20L-32 -4L-11 -1Z','#8b84b8',-1,-.3],['M7 -8L-11 -1L-32 -4L-30 16L-15 9Z','#4f4583',-1,.1],['M7 -8L-15 9L-30 16L-20 36L-9 34L-3 13Z','#372c63',-.7,.7],['M7 -8L-3 13L-9 34L8 36L11 14Z','#5a4e8d',0,1],['M7 -8L11 14L8 36L30 32L30 9Z','#21173f',.8,.8],['M7 -8L30 9L32 -14L19 -13Z','#3b2f68',1,.1],['M7 -8L19 -13L32 -14L26 -36L10 -36Z','#4d4380',.8,-.8],['M7 -8L10 -36L-2 -36Z','#8f8abf',0,-1]];
const FEL='M7 -8L1 -19L-2 -33M7 -8L-9 -14L-24 -20M7 -8L-11 -1L-26 -4M7 -8L-3 2L-15 9L-24 13M7 -8L3 4L-3 13L-5 24L-9 31M7 -8L9 4L11 14L9 31M7 -8L17 0L25 8M7 -8L19 -13L26 -14M7 -8L9 -20L13 -30',FEL2='M-9 -14L-11 -1L-15 9M3 4L9 4M-3 13L11 14L17 0M1 -19L9 -20L19 -13M-24 -20L-20 -26';
let pFO=null,pFE=null,pF2=null,pFA=null;
const cuit=(id,w,h,fn)=>DA2.plane('p2','vo_'+id,SC,()=>LB.cacheLayer(w,h,fn,{k:SC*VOICE_ART.s}));
function verre(n){return cuit('verre'+(n>1?2:''),72,84,x=>{x.translate(36,42);if(n>1){const q=new Path2D();q.rect(-40,-44,80,88);q.addPath(P2('M23 -30L31 -26L28 -16L36 -12L30 -4L38 2L29 8L36 15L26 18L30 27L21 27L10 18L14 0L10 -14Z'));x.clip(q,'evenodd')}
  /* cadre : argent terni, épais, clair en haut à gauche, chaud nulle part */
  const r=(rx,ry,col)=>{x.fillStyle=col;x.beginPath();x.ellipse(0,0,rx,ry,0,0,TAU);x.fill()};
  r(31,37.6,'#0b0716');r(30,36.6,'#565172');x.save();x.beginPath();x.ellipse(0,0,30,36.6,0,0,TAU);x.clip();x.fillStyle='#d9d4ea';x.beginPath();x.ellipse(-2.5,-2.5,30,36.6,0,0,TAU);x.ellipse(1.6,2,29,35.4,0,0,TAU);x.fill('evenodd');x.fillStyle='#2b2743';x.beginPath();x.ellipse(2.6,2.8,30,36.6,0,0,TAU);x.rect(-40,-44,80,88);x.fill('evenodd');x.restore();
  for(let i=0;i<12;i++){const q=i/12*TAU+.2;x.fillStyle=i>5&&i<11?'#f2eefc':'#8580a4';x.beginPath();x.arc(cos(q)*28.1,sin(q)*34.4,1.1,0,TAU);x.fill()}
  r(26.8,32.8,'#05020b');
  x.save();x.clip(P2(FO));for(const f of FAC){x.fillStyle=f[1];x.fill(P2(f[0]))}
  /* biseaux et reflets en aplats dans chaque facette : la verrière en vert d'eau, la lanterne du Veilleur en ambre à gauche */
  for(const[d,k]of[['M-3 -32L-14 -28L-22 -19L-8 -16L2 -14Z','rgba(206,198,240,.4)'],['M-22 -17L-28 -5L-14 -3L-6 -9Z','rgba(178,236,222,.42)'],['M-27 -1L-26 12L-16 7L-12 1Z','rgba(255,196,112,.5)'],['M-25 1L-24.5 9L-18 6L-15 2Z','rgba(255,232,176,.5)'],['M-12 11L-21 17L-15 28L-9 22Z','rgba(150,126,214,.36)'],['M-1 14L-6 31L3 32L6 16Z','rgba(196,182,240,.3)'],['M12 12L11 30L22 22L25 10Z','rgba(98,78,160,.35)'],['M20 -11L28 -11L27 4L16 -6Z','rgba(150,130,206,.3)'],['M11 -32L20 -26L21 -15L11 -11Z','rgba(150,206,206,.28)'],['M0 -32L7 -32L7 -14Z','rgba(240,236,255,.5)']]){x.fillStyle=k;x.fill(P2(d))}
  const g=x.createRadialGradient(-8,-12,3,0,0,34);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.7,'rgba(6,2,16,.15)');g.addColorStop(1,'rgba(6,2,16,.75)');x.fillStyle=g;x.fillRect(-36,-42,72,84);x.restore()})}
/* blessures des rages (planche docs/planches/blessures-rages.html) : 1, une facette est tombée ; 2, tout un côté est parti et le cadre est rompu */
const TROU={1:'M8 -7L12 13L7 40L36 36L34 3L20 1.5Z',2:'M9 -9L6.5 -22L12 -40L40 -40L40 40L5 40L7 30L2 24L10.4 13L6 3Z'};let pTR=null;
/* le verre manque : derrière, plus rien, une lueur violette au fond ; tranche claire du verre resté */
function casse(c,T,n,ch){if(!pTR)pTR={1:P2(TROU[1]),2:P2(TROU[2])};const p=n>1&&RIP.trv()||pTR[n],b=.78+.22*sin(T*2.3)+.3*ch;
  c.save();c.clip(pFO);c.save();c.clip(p);c.fillStyle='#04010a';c.fillRect(-30,-36,60,72);
  gl(c,n>1?20:22,n>1?6:20,n>1?34:22,'150,96,245',.8*b);gl(c,n>1?17:20,n>1?2:18,n>1?15:9,'226,206,255',.75*b);
  /* tain arraché : languettes sombres au bord du trou */
  c.fillStyle='#150b28';for(const d of n>1?['M9 -9L16 -12L10 -4Z','M10.4 13L19 15L6 21Z','M12 -34L18 -24L8 -21Z','M7 30L15 29L4 36Z']:['M12.5 14L18 18L11 22Z','M34 3L26 7L28 15Z','M20 1.5L21 8L14 4Z'])c.fill(P2(d));c.restore();
  c.lineJoin='miter';c.strokeStyle='#0a0414';c.lineWidth=3.4;c.stroke(p);c.save();c.translate(-.8,-.3);c.strokeStyle='#efe8ff';c.lineWidth=1.3;c.stroke(p);c.restore();c.strokeStyle='rgba(178,236,222,.8)';c.lineWidth=.6;c.stroke(p);c.restore();
  c.lineCap='round';c.lineJoin='round';
  /* la lumière s'échappe : filets effilés qui montent, jamais un halo plein */
  if(n>1)for(let i=0;i<5;i++){const u=(T*.42+i*.2)%1,x=18+i*2.4+u*(13+5*sin(i*2.1)),y=(i*37%30)-14-u*40,w=(1-u)*2.6*Math.min(1,u*6);c.globalAlpha=(1-u)*.85;c.fillStyle=i%2?'#cdb2ff':'#f1e8ff';c.beginPath();c.moveTo(x-4-6*u,y+15);c.quadraticCurveTo(x+w+3*sin(T*2+i),y+5,x+4*sin(T*1.7+i),y-9);c.quadraticCurveTo(x-w,y+4,x-4-6*u,y+15);c.fill()}
  c.globalAlpha=1}
function visage(c,s,T,P,F,at0,main){
  if(!pFO){pFO=P2(FO);pFE=P2(FEL);pF2=P2(FEL2);pFA=FAC.map(f=>P2(f[0]))}
  const tu=sin(s.turn)*3+s.L[0]*.05,sx=1-Math.min(.14,Math.abs(s.turn)*.12),ch=P.choc,hot=.8+.2*sin(T*4)+ch*.9;
  c.save();c.translate(at0[0]+tu,at0[1]);c.scale(sx,1);
  const n=RIP.tete_(BLC.niv()),im=verre(n);/* P.fac : les facettes encore tenues (la défaite), l'œil n'est peint que sur elles */
  const VIF=P.fac?MV.glace(c,im,P,pFO,pFA):null;if(!VIF)c.drawImage(im,-36,-42,72,84);
  c.save();c.clip(pFO);if(VIF)c.clip(VIF);
  /* une lumière glisse d'une facette à l'autre : le miroir vit */
  for(let k=0;k<9;k++){const b=Math.max(0,sin(T*.8+k*.7+s.turn*4+P.tete*3))**8*.34+ch*.32*(k%2?1:.5);if(b>.02){c.fillStyle=k%3?`rgba(214,200,255,${b})`:`rgba(178,236,222,${b})`;c.fill(pFA[k])}}
  if(F.lit>0)gl(c,-2,10,24,'150,255,235',F.lit*(.75+.25*sin(T*3.4)));
  /* le choc écarte les facettes */
  if(ch>.05)for(let k=0;k<9;k++){const f=FAC[k];c.save();c.translate(f[2]*4*ch,f[3]*5*ch);c.strokeStyle=`rgba(246,238,255,${.6*ch})`;c.lineWidth=1;c.stroke(pFA[k]);c.restore()}
  /* l'œil : un feu froid qui cherche le Veilleur, répété dans les éclats voisins */
  /* P.voir, P.ferme : regard et paupière menés par une scène */
  const lo=P.voir?0:T%8.5,sac=P.voir?0:ez((T%3.1-.2)/.16)-ez((T%3.1-1.5)/.18),ex=(P.voir?P.voir[0]:0)-9+sin(T*.8)*1.5-3*sac+(lo>6?6*ez((lo-6)/.3)*(1-ez((lo-7.4)/.3)):0),ey=5+(P.voir?P.voir[1]:0)+1.5*sin(T*1.1)-sac,bl=((T%3.7)<.13?.12:1)*(P.ferme!=null?P.ferme:1),R=1+ch*.6+s.sing*.25;
  for(const q of[[15,-14,.55,.5],[-7,-22,.45,.42],[13,13,.5,.42],[1,21,.35,.34]]){c.fillStyle=`rgba(160,214,244,${q[3]})`;c.beginPath();c.ellipse(ex*.6+q[0]+3,ey*.6+q[1],5.6*q[2]*R,3.6*q[2]*bl*R,-.25,0,TAU);c.fill()}
  c.lineCap='round';c.lineJoin='round';c.strokeStyle=`rgba(176,124,255,${Math.min(.55,.16*hot)})`;c.lineWidth=5;c.stroke(pFE);c.strokeStyle='#100720';c.lineWidth=2.3;c.stroke(pFE);c.lineWidth=1.5;c.stroke(pF2);c.strokeStyle=`rgba(190,150,255,${.55+.45*Math.min(1,ch+s.sing)})`;c.lineWidth=.9;c.stroke(pF2);c.strokeStyle='#c39aff';c.lineWidth=1.25;c.stroke(pFE);c.strokeStyle='#fbf7ff';c.lineWidth=.5;c.stroke(pFE);
  gl(c,ex,ey,20*R,'127,214,255',.8);c.fillStyle='#071420';c.beginPath();c.moveTo(ex-10*R,ey+1.4);c.quadraticCurveTo(ex-2,ey-8*bl*R,ex+9.4*R,ey-1.8);c.quadraticCurveTo(ex+1,ey+6.6*bl*R,ex-10*R,ey+1.4);c.fill();
  c.fillStyle='#8fdcf8';c.beginPath();c.moveTo(ex-8*R,ey+1);c.quadraticCurveTo(ex-1.5,ey-6*bl*R,ex+7.4*R,ey-1.2);c.quadraticCurveTo(ex+.5,ey+4.8*bl*R,ex-8*R,ey+1);c.fill();c.fillStyle='#ffffff';c.beginPath();c.ellipse(ex-.9,ey-.5,1.7*R,3.1*bl*R,.1,0,TAU);c.fill();
  c.restore();
  if(n)casse(c,T,n,ch);
  if(ch>.05||s.sing>.05)gl(c,0,0,50,'180,140,255',.3*Math.max(ch,s.sing*.8));
  c.restore()}
/* encre qui goutte du miroir et suit la fente */
function encre(c,s,T,a){for(const[x,o]of[[-6,0],[-1,.4],[5,.72]]){const u=(T*.55+o)%1,y=-61+u*u*66,q=u<.25?u/.25:1;c.globalAlpha=a*(1-u*u);c.fillStyle='#0a0414';c.beginPath();c.moveTo(x,y-7*q-6*u);c.quadraticCurveTo(x+2.6*q,y,x,y+2.6*q);c.quadraticCurveTo(x-2.6*q,y,x,y-7*q-6*u);c.fill()}c.globalAlpha=a}
/* le bras proche : sa manche, ou ce qu'il en reste après une rage (26-voix-plaies.js) */
const proche=(c,s,A,T,P)=>VB.n()?VB.mancheN(c,s,A,T,P):manche(c,s,A,0,T,P);
/* ---- le corps entier, dans le repère de la Voix (origine à l'ancre) ---- */
function draw(c,T,P,F,s,main){
  const a=c.globalAlpha,dx=P.eff||0;c.save();c.translate(0,40);c.rotate(P.buste+s.L[0]*-.0016);c.translate(0,-40);
  const A1=bras(s,1,T,P),A0=bras(s,0,T,P);
  rubans(c,s,T,P,a);
  if(!P.devant)manche(c,s,A1,1,T,P);if(!P.mains&&!P.devant)main_(c,s,A1,1,T,P,a);
  robe(c,s,T,P,a,main);gorge(c,s,T,P,a,main);
  const nu=VB.n();if(!P.devant)proche(c,s,A0,T,P);else if(nu)proche(c,s,VB.bas(A0,P.bas||0),T,P);/* l'épaule reste sous la cape */mantelet(c,s,T,P,a);if(P.devant&&nu)manche(c,s,A1,1,T,P,1)
  c.save();c.translate(-6*dx,dx*212);c.translate(0,-52);{const e=dx?ez((dx-.45)/.55):0;c.rotate(P.tete+sin(T*1.1)*.05*(1-dx)-dx*.5-e*.72);c.scale(1-.12*e,1-.30*e)}c.translate(0,52);const o=capuche(c,s,T,P,F,main);{const m=c.getTransform(),t=(x,y)=>[m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f];s.vis=t(o[0],o[1]+5);s.gor=t(o[0]+2,o[1]+58)}
    if(!F.noFace){visage(c,s,T,P,F,o,main);VB.souffle(c,T,VB.n(),o[0]+20,o[1]-10)}else gl(c,o[0],o[1]+6,30,'80,220,200',.7*(1-dx));c.restore();
  if(P.devant){if(VB.n()){/* devant la capuche ne passe que la manche de l'avant-bras ; l'épaule et le tombant restent dessous */c.save();c.save();c.translate(A1.E[0],A1.E[1]);c.rotate(A1.an);c.beginPath();c.rect(-13,-17,140,34);c.restore();c.clip();manche(c,s,A1,1,T,P,1);c.restore()}else manche(c,s,A1,1,T,P);main_(c,s,A1,1,T,P,a);if(!VB.n())manche(c,s,A0,0,T,P)}   /* bras nu : l'épaule sort de sous la capuche, l'avant-bras passe devant ; les mains devant le visage */
  if(P.mains)main_(c,s,A1,1,T,P,a);main_(c,s,A0,0,T,P,a);
  if(!F.noFace)encre(c,s,T,a);
  c.restore()}
/* ---- éclats de miroir en orbite : cuits une fois, ils basculent en tournant ---- */
const lame=()=>cuit('lame',44,60,x=>{const g=ctx;ctx=x;try{x.translate(20,32);mirLame(22,0)}finally{ctx=g}});
function orbite(x,y,al,s,dev,P){if(al<=0)return;const im=lame(),ch=P.choc,ec=1+.55*ch+.12*s.v;ctx.save();ctx.globalAlpha*=al;
  for(let k=0;k<7;k++){const q=rt*.7+DYN.tour()+k*TAU/7+s.turn*.6,z=sin(q);if(z>0!==dev)continue;const r=1+.10*sin(rt*1.3+k*2.1),X=x+cos(q)*80*r*ec+s.L[2+k%3]*.35,Y=y-96+z*27*ec+sin(rt*1.1+k*1.7)*6-s.Ly[3]*.4,sz=(9+k%3*3)*.8/22*(1+.22*z),b=q*1.5+rt*.5+k,
      cu=P.lasse!=null?P.lasse-k*.62:0,cy=cu>0?430*cu*cu:0;if(Y+cy>GY+8)continue;   /* elle renonce : les éclats tombent un à un */
    ctx.save();ctx.translate(X,Y+cy);ctx.rotate(q*1.1+.4*sin(rt+k));const f=cos(b);ctx.scale(sz*(Math.abs(f)*.8+.2)*(f<0?-1:1),sz);ctx.drawImage(im,-20,-32,44,60);
    if(f>.93){ctx.globalAlpha*=(f-.93)/.07*.7;ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(-3,-22);ctx.lineTo(3,-6);ctx.lineTo(-3,12);ctx.lineTo(-8,-4);ctx.fill()}ctx.restore()}
  ctx.restore()}
return{draw,limb,mouv,orbite,ST,gl,line,H,ez,cl,lp,lame,cuit,verre,side}})();
/* ---- pose : celle du jeu, plus le repos vivant et le chant (la gorge s'ouvre) ---- */
const VOP=(()=>{const ez=VO.ez,arc=(u,a,b,c,d)=>ez((u-a)/(b-a))*(1-ez((u-c)/(d-c)));
  return(i,cast,ko,ill)=>{const B=VA.pose(i,cast,ko,ill),P=Object.assign({},B);let ch=Math.max(cast?.75:0,P.choc||0,Math.min(1,(P.vent||0)*.55));
    /* repos vivant (9 s) : elle penche la tête pour écouter, joue des griffes, se redresse ; s'efface dès qu'un geste vient */
    const cal=1-Math.min(1,(Math.abs(P.bg)+Math.abs(P.bd)*.5+Math.abs(P.buste)*4+Math.abs(P.tete)*2+Math.abs(P.vent))*1.6),t=(rt+i*2.7)%9;
    if(cal>0&&!S.vPose&&!(ko>0)){const e=arc(t,1.1,1.7,2.9,3.6),g=arc(t,4.3,5.1,6.2,7.2);P.tete+=cal*(-.16*e+.09*g+.02*Math.sin(rt*.7));P.buste+=cal*(.022*Math.sin(rt*.8)-.03*g);P.bg+=cal*(.12*Math.sin(rt*.55)-.30*e+.22*g);P.bd+=cal*(-.32*g+.10*Math.sin(rt*.6+1));P.serre+=cal*(.7*g-.55*e);P.tour=cal*(.18*e-.22*g);P.vent+=cal*.10*g}
    if(!(i===0&&S.vPose))P.chant=ch;return VB.pose(P,i,S.vPose||ko>0?0:VB.calme(B,i))}})();   // en scène, le chant vient de la pose
/* un corps à (x, y) ; les corps translucides (reflets, échos) passent par un brouillon commun, posé d'un coup avec leur opacité */
function voCorps(x,y,alpha,i,cast,ko,ill){
  const A=VOICE_ART,P=VOP(i,cast,ko,ill),key=ill?6:i,s=VO.mouv(key,rt,x+P.x,y+P.y,P),T=rt+i*1.37,F={noFace:!!S.noFace,lit:i===0?mirrorLight():0,ko},k=SC;
  const place=(c,ox,oy)=>{c.translate(ox+P.x,oy+A.oy+P.y);c.scale(A.s,A.s)};
  if(alpha>=.999&&!(hasFilter&&ctx.filter!=='none')){ctx.save();place(ctx,x,y);VO.draw(ctx,T,P,F,s,i===0);ctx.restore();s.vt=gt;return}
  const b=[-250,-250,560,500],e=DA2.plane('p2','vo_brouillon',SC,()=>{const e=document.createElement('canvas');e.width=Math.ceil(b[2]*k);e.height=Math.ceil(b[3]*k);return e}),q=e.getContext('2d');
  q.setTransform(1,0,0,1,0,0);q.globalAlpha=1;q.clearRect(0,0,e.width,e.height);q.setTransform(k,0,0,k,-b[0]*k,-b[1]*k);place(q,0,0);VO.draw(q,T,P,F,s,false);q.setTransform(1,0,0,1,0,0);
  ctx.save();ctx.globalAlpha*=alpha;ctx.drawImage(e,x+b[0],y+b[1],b[2],b[3]);ctx.restore();
  const m=ctx.getTransform(),t=v=>{const X=v[0]/k+x+b[0],Y=v[1]/k+y+b[1];return[m.a*X+m.c*Y+m.e,m.b*X+m.d*Y+m.f]};s.vis=t(s.vis);s.gor=t(s.gor);s.pied=t(s.pied);s.vt=gt}
/* la Voix ou un de ses reflets, avec ses éclats de miroir en orbite (derrière puis devant) */
const cl01=v=>v<0?0:v>1?1:v;
function drawVoice(i,alpha,cast,ko,pos){
  if(alpha<=0)return;const p=pos||voicePos(i),x=p.x,y=p.y-ko*60,vk=VK[i]||1,P=VOP(i,cast,ko,!!pos),s=VO.ST[pos?6:i]||VO.mouv(pos?6:i,rt,x+P.x,y+P.y,P);
  ctx.save();
  /* au sol, une ombre détachée et douce : plus elle monte, plus l'ombre se resserre et pâlit */
  if(!S.vPose&&!pos&&!(ko>0)){const h=cl01((VPOS[i].y-y+8)/16);ctx.save();ctx.translate(x+4,GY+4);ctx.scale(vk*(1-.18*h),vk*.13*(1-.18*h));VO.gl(ctx,0,0,100,'2,10,16',alpha*(.85-.3*h));ctx.restore()}
  if(vk!==1){ctx.translate(x,y);ctx.scale(vk,vk);ctx.translate(-x,-y)}
  VO.orbite(x,y,alpha,s,false,P);voCorps(x,y,alpha,i,cast,ko,!!pos);VO.orbite(x,y,alpha,s,true,P);ctx.restore()}

/* où sont vraiment le miroir et la gorge du corps i, tels qu'ils viennent d'être dessinés (repère courant) ; null s'il n'est pas à l'écran */
const voVu=(i,k)=>{const s=VO.ST[i];if(!s||!s[k]||gt-s.vt>.1||gt<s.vt)return null;const m=ctx.getTransform(),d=m.a*m.d-m.b*m.c,X=s[k][0]-m.e,Y=s[k][1]-m.f;return{x:(m.d*X-m.c*Y)/d,y:(m.a*Y-m.b*X)/d}};

/* ---------- blessures des rages (planches docs/planches/c2-*-blessures-2.html, décision docs/decisions/2026-12-23-blessures-v2.md) ----------
   S.ble = instants (gt) où les contres des rages 1 et 2 ont touché, posés par damageBoss ; le coup final pose celles qui manquent (Facile, Normal : pas de rage 2).
   niv : 0 intact, 1, 2 ; la mort et la phase III (l'Ancien devient le Phare) sont toujours au plus abîmé. Dessin : VB (26-voix-plaies.js), AB (35-ancien-corps.js). */
const BLC={niv(){if(S.phase===3||S.mode==='ko'||(S.cine&&S.cine.k==='out'))return 2;const b=S.ble||[];return b[1]!=null?2:b[0]!=null?1:0}};
