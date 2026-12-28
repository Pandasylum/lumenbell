/* Pierres du pont (phase I) : tout ce qui est bâti, taillé pierre par pierre avec LB.pierre, dans les tons du chapitre. Cuit une fois par 22-p1-decor.js.
   Lune derrière le Colosse : les faces tournées vers nous sont à l'ombre, le haut et le côté de la lune accrochent le jour. Les fuites montent vers K.vp. */
const BRP=(()=>{
const {TAU,rnd,B,lg,poly,rect}=DK,K=DK.T.p1,VP=K.vp,LU=K.lune,FY=K.far,NY=K.near,WY=NY+16,XL=LB.ailes.XL,XR=LB.ailes.XR,XW=XR-XL,line=LB.pierre.line,ton=LB.pierre.ton,
  cl=v=>v<0?0:v>1?1:v,lp=(a,b,u)=>a+(b-a)*u,lit=a=>'rgba(255,216,188,'+a+')',nuit=a=>'rgba(10,4,20,'+a+')',cote=x=>x<LU[0]?1:-1,
  pres=(x,l)=>cl(1-Math.abs(x-LU[0])/(l||460)),                                /* 1 sous la lune, 0 au loin */
  O=(a,b,d)=>({pal:[a,b,d],lis:'255,214,186',nuit:'10,4,20'}),
  PONT=O('#22152d','#573d5e','#cc9fa3'),MUR=O('#26182f','#6a4668','#c6949a'),AVANT=O('#0b0717','#2f2142','#a67b8e'),FEU=O('#14070f','#5a2630','#f09a58'),LOIN=O('#241b40','#54406a','#e0ab9c'),LOIN2=O('#432c50','#7d556f','#e8b0a0');
/* une rangée de pierres, de x0 à x1, entre y0 (haut) et y1 (bas) ; T : la déformation de la face ; k(x) : le ton */
function rang(c,q,x0,x1,y0,y1,w0,w1,k,o,T,g){T=T||((x,y)=>[x,y]);let x=x0;while(x<x1-.5){let w=w0+(w1-w0)*q();if(x+w>x1-w0*.6)w=x1-x;const a=x+.6,b=x+w-.6,m=(a+b)/2;
  LB.pierre(c,(u,v)=>T(a+(b-a)*u,y1-.6-(y1-y0-1.2)*v),b-a,y1-y0-1.2,cl(k(m)+(q()-.5)*.13),q,g||cote(m),o);x+=w}}
/* un dessus de mur vu en fuite : des dalles basses, une par une, écornées ; la lune y glisse */
function dessus(c,q,x0,x1,y0,y1,w0,w1,k,o){rect(c,x0,y0,x1-x0,y1-y0+.6,ton(o.pal,.1));const mz=(y0+y1)/2;let x=x0;while(x<x1){const w=w0+(w1-w0)*q(),a=x+.5,b=x+w-.5,m=(a+b)/2,z=cl(k(m)+(q()-.5)*.14),p=(b-VP[0])*-.012,g=(a-VP[0])*-.012,e=q()<.3?1+2.4*q():.4,f=q()<.3?1+2.4*q():.4;
  poly(c,[[a,y1-.3],[a+.4,y1-.9],[a+g+f,y0+.3],[b+p-e,y0+.2+.5*q()],[b,y0+1+.4*q()],[b,y1-.4]],ton(o.pal,z));poly(c,[[a+2,mz],[lp(a,b,.4+.3*q()),y0+.6],[b-3,mz+.3],[lp(a,b,.6),y1-1]],ton(o.pal,cl(z+(q()<.5?.09:-.09))));
  line(c,[[a+1+3*q(),y1-.5],[lp(a,b,.35+.3*q()),y1-.7]],lit(.25+.5*z),.8);line(c,[[lp(a,b,.72),y1-.6],[b-1-3*q(),y1-.5]],lit(.2+.4*z),.7);if(q()<.5)line(c,[[lp(a,b,q()),y0+.6],[lp(a,b,q()),y1-1.2]],nuit(.3),.6);x+=w}}
/* ---- parapet du fond : deux rangs, une tablette, des merlons posés dessus ---- */
const BRE=[[404,452],[826,858]],inB=x=>BRE.some(b=>x>b[0]-6&&x<b[1]+6);
function parapet(c,PYL,r){const q=rnd(171);rect(c,XL,354,XW,FY-354,'#1b1026');
  for(let j=0;j<2;j++)rang(c,q,XL-8-j*14,XR+8,356+j*10,366+j*10,20,38,x=>.3+.16*pres(x)-j*.05,PONT);
  c.fillStyle=lg(c,0,356,0,362,[[0,nuit(.55)],[1,nuit(0)]]);c.fillRect(XL,356,XW,6);
  /* la tablette : son dessus en fuite, puis son nez */dessus(c,q,XL-20,XR+20,350.2,354.6,30,52,x=>.6+.24*pres(x),PONT);rang(c,q,XL-20,XR+20,354.4,359,30,52,x=>.42+.14*pres(x),PONT);c.fillStyle=lg(c,0,359,0,363,[[0,nuit(.6)],[1,nuit(0)]]);c.fillRect(XL,359,XW,4);
  for(let x=10-62*Math.ceil(-XL/62);x<XR;x+=62){if(inB(x)||inB(x+30)||PYL.some(p=>Math.abs(x+15-p[0])<34))continue;const h=13+r()*3,s=x+15<VP[0]?1:-1,ch=r()<.3;merlon(c,q,x,354-h-3,s,ch)}}
function merlon(c,q,x,t,s,ch){const w=30,b=353.4,f=3.8,m=x+15,k=.27+.14*pres(m),mi=lp(t,b,.46),e=s>0?x+w:x,g=cote(m);
  c.fillStyle=nuit(.45);c.beginPath();c.ellipse(m+2*s,b+.4,w*.56,1.7,0,0,TAU);c.fill();rect(c,x+.5,t+(ch?6:0)+.5,w-1,b-t-(ch?6:0),'#120a1a');
  /* le flanc fuit vers le milieu du pont et monte un peu : il voit la lune quand elle est de son côté */const F0=(u,v)=>{const y=b+(t+(ch?6:0)-b)*v;return[e+s*f*u,y-2.4*u]};poly(c,[F0(0,0),F0(1,0),F0(1,1),F0(0,1)],ton(PONT.pal,g===s?.74+.2*pres(m):.08));line(c,[F0(0,.52),F0(1,.52)],nuit(.6),.8);
  rang(c,q,x,x+w,mi,b,11,19,()=>k-.03,PONT);
  if(!ch){rang(c,q,x,x+w,t,mi,13,24,()=>k+.05,PONT);const T=[[x,t+.3],[x+w,t+.3],[x+w+s*f,t-2.2],[x+s*f,t-2.2]];poly(c,T,ton(PONT.pal,.64+.3*pres(m)));line(c,[[x+w*.44,t],[x+w*.44+s*f,t-2.2]],nuit(.5),.8);line(c,[[x+1,t+.4],[x+w-1,t+.4]],lit(.34+.4*pres(m)),.8)}
  else{/* éclaté : il manque un angle, la cassure est plus claire et irrégulière */const L=[[x+.6,mi-.4],[x+.8,t+4.6],[x+4.4,t+2.2],[x+8.6,t+.4],[x+15,t+.2],[x+18.4,t+2.6],[x+22,t+3.4],[x+25,t+5.8],[x+29.4,mi-.6]];poly(c,L,ton(PONT.pal,k+.04));
    poly(c,[L[1],L[2],L[3],L[4],[x+15+s*3,t-1.8],[x+9+s*3,t-1.6],[x+4+s*3,t+.4]],ton(PONT.pal,.62+.28*pres(m)));poly(c,[L[4],L[5],L[6],L[7],L[8],[x+26,mi-1.4],[x+20,t+5.4],[x+16,t+3.6]],ton(PONT.pal,.5+.2*pres(m)));line(c,[[x+11,t+1],[x+10,t+3.6],[x+12.4,mi-1]],nuit(.6),.8);line(c,[L[2],L[3],L[4],L[5]],lit(.5),.7)}}
/* une brèche : la pierre manque, l'épaisseur du parapet se voit dans la cassure */
function breche(c,[a,b],i){const q=rnd(41+i),n=()=>q()*1.6-.8,s=(a+b)/2<VP[0]?1:-1,C=[[a,340],[a+1,351+n()],[a+4,354],[a+5.4,358+n()],[a+9,359.6],[a+10,364],[a+14,366.4],[lp(a+14,b-14,.35),367.4],[lp(a+14,b-14,.6),365.8],[b-14,367.6],[b-10,364+n()],[b-8.6,359],[b-4.6,357.6],[b-3.4,353],[b,351],[b,340]],p=new Path2D();C.forEach((e,j)=>j?p.lineTo(...e):p.moveTo(...e));p.closePath();
  c.save();c.globalCompositeOperation='destination-out';c.fillStyle='#000';c.fill(p);c.restore();
  c.save();c.beginPath();c.rect(a-4,351,b-a+8,30);c.clip();c.clip(p);const D=new Path2D();D.rect(a-20,330,b-a+40,60);C.forEach((e,j)=>{const x=e[0]+s*4,y=e[1]-3.4;j?D.lineTo(x,y):D.moveTo(x,y)});D.closePath();
  c.clip(D,'evenodd');rect(c,a-4,340,b-a+8,40,ton(PONT.pal,.5));rect(c,s>0?a-4:b-13,340,17,40,ton(PONT.pal,.3));
  C.forEach((e,j)=>{if(j&&j<C.length-1){const z=C[j+1];poly(c,[e,z,[z[0]+s*4,z[1]-3.4],[e[0]+s*4,e[1]-3.4]],ton(PONT.pal,Math.abs(z[1]-e[1])<Math.abs(z[0]-e[0])?.72+.16*q():(z[1]>e[1])===(s>0)?.44+.1*q():.12));line(c,[e,[e[0]+s*4,e[1]-3.4]],nuit(.5),.7)}});c.restore();
  line(c,C.slice(2,14),lit(.42),.8)}
/* ---- pile du fond : fût à trois faces, chapiteau à modillons, lanterneau de pierre et son toit d'ardoise ---- */
function pile(c,x,top,s){const q=rnd(x+7),w=15,hw=y=>w-2+2*(y-top)/(FY+2-top),g=cote(x),n=9,h=(FY+2-top)/n,f=9;
  rect(c,x-w,top,w*2,FY+2-top,'#120a1a');
  const fl=(x0,k)=>(u,y)=>[x+s*(hw(y)+f*u),y-u*(y-VP[1])*.022];
  poly(c,[[0,FY+2],[1,FY+2],[1,top],[0,top]].map(([u,y])=>fl()(u,y)),'#120a1a');
  for(let i=0;i<n;i++){const y0=top+i*h,y1=y0+h,a=i%2?[-1,-.12,1]:[-1,.3,1];for(let j=0;j<2;j++)LB.pierre(c,(u,v)=>{const y=y1-.6-(h-1.2)*v,X=lp(a[j],a[j+1],u);return[x+X*hw(y)+(j?.5:-.1),y]},w*(a[j+1]-a[j])-1,h-1.2,.27+.05*i/n+(q()-.5)*.13+(a[j]*g>-.2&&j===(g>0?1:0)?.05:0),q,g,PONT);
    LB.pierre(c,(u,v)=>fl()((s>0?u:(1-u))*.97+.02,y1-.6-(h-1.2)*v),f,h-1.2,.74+(q()-.5)*.12,q,s,PONT)}
  /* l'ombre du chapiteau, les coulures, l'arête où passe la lune */c.fillStyle=lg(c,0,top,0,top+17,[[0,nuit(.62)],[1,nuit(0)]]);c.fillRect(x-w,top,w*2+(s>0?0:0),17);for(let i=0;i<4;i++){const X=x-10+i*6.4+q()*2,l=18+q()*34;poly(c,[[X-1,top+3],[X+1,top+3],[X+.2,top+3+l]],nuit(.3))}
  line(c,[[x+s*hw(top+8),top+8],[x+s*hw(top+52),top+52]],lit(.6),.9);line(c,[[x+s*hw(top+60),top+60],[x+s*hw(FY-14),FY-14]],lit(.42),.8);
  /* chapiteau */for(let i=0;i<4;i++){const X=x-12.4+i*8.2;poly(c,[[X-2.4,top-1],[X+2.4,top-1],[X+2,top+3.2],[X+.6,top+5.4],[X-1.6,top+5.4],[X-2.4,top+3]],ton(PONT.pal,.36));poly(c,g>0?[[X+1,top-1],[X+2.4,top-1],[X+2,top+3.2],[X+.6,top+5.4]]:[[X-1,top-1],[X-2.4,top-1],[X-2.4,top+3],[X-1.6,top+5.4]],ton(PONT.pal,.62))}
  const E=w+4.4;poly(c,[[x+s*E,top],[x+s*(E+f*.8),top-.6],[x+s*(E+f*.8),top-6.9],[x+s*E,top-6.4]],ton(PONT.pal,.6));line(c,[[x+s*E,top-.4],[x+s*(E+f*.8),top-1]],nuit(.6),.9);line(c,[[x+s*(E+.4),top-6],[x+s*(E+.4),top-.6]],lit(.5),.7);rang(c,q,x-E,x+E,top-6.4,top,15,24,()=>.38,PONT,null,g);
  poly(c,[[x-E,top-6.4],[x+E,top-6.4],[x+E+(s>0?f*.8:-4),top-8.4],[x-E+(s>0?4:-f*.8),top-8.4]],ton(PONT.pal,.84));line(c,[[x-E+.6,top-6.3],[x+E-.6,top-6.3]],lit(.6),.8);
  /* lanterneau */const tw=y=>lp(6.4,9,(y-top+24)/15);poly(c,[[x+s*tw(top-9),top-9],[x+s*(tw(top-9)+4.6),top-10],[x+s*(tw(top-24)+3.4),top-24],[x+s*tw(top-24),top-24]],ton(PONT.pal,.72));for(let i=0;i<3;i++){const y1=top-8.6-i*5.2,y0=y1-5.2,a=i%2?[-1,.1,1]:[-1,-.3,.45,1];for(let j=0;j<a.length-1;j++)LB.pierre(c,(u,v)=>{const y=y1-.4-4.4*v;return[x+lp(a[j],a[j+1],u)*tw(y),y]},8*(a[j+1]-a[j]),6.4,.3+(q()-.5)*.12,q,g,PONT)}
  /* toit : quatre pans d'ardoise, deux visibles */const ty=top-24,A=[x+s*1.2,ty-14.6],G=[x-11.4,ty+.6],D=[x+11.4,ty+.6],R=[x+s*15.6,ty-1.6];poly(c,[[x-10,ty+2.4],[x+10,ty+2.4],D,G],nuit(.75));poly(c,[s>0?D:G,R,A],ton(PONT.pal,.66));poly(c,[G,D,A],ton(PONT.pal,.16));
  const pan=(P,Q,k,n0)=>{for(let j=0;j<5;j++){const v0=j/5,v1=(j+1)/5,m=Math.max(1,n0-j);for(let i=0;i<m;i++){const a=(i+(j%2?.3:0))/m,b=Math.min(1,(i+.94+(j%2?.3:0))/m),Z=(u,v)=>{const X=lp(P[0],Q[0],u),Y=lp(P[1],Q[1],u);return[lp(X,A[0],v),lp(Y,A[1],v)]},z=k+(q()-.5)*.14,e=v0-.02*q();poly(c,[Z(a,e),Z(b,e),Z(b,v1),Z(a,v1)],ton(PONT.pal,z));line(c,[Z(a,e),Z(b,e)],lit(.1+.3*k),.6);line(c,[Z(b,e),Z(b,v1)],nuit(.5),.5)}}};
  pan(G,D,.24,6);pan(s>0?D:R,s>0?R:G,.7,2);line(c,[s>0?D:G,A],lit(.7),.8);line(c,[G,D],lit(.4),.8);
  c.fillStyle='#170d20';c.beginPath();c.ellipse(A[0]-s*.9,A[1]+.2,2.1,1.6,0,0,TAU);c.fill();c.fillStyle=lit(.6);c.fillRect(A[0]-s*.9+(g>0?.4:-1.2),A[1]-.8,.9,.8)}
/* ---- rebord proche : tablette, face, larmier ; puis le mur, ses arches, ses contreforts ---- */
function mur(c,ARCH,ARCH_P,PIL){const q=rnd(291);rect(c,XL,NY,XW,H-NY,'#1c1126');
  /* mur */const hs=[15,17,15,18,16,18];let y=WY;hs.forEach((h,j)=>{const y1=y+h;if(y<H)rang(c,q,XL-10-(j%2)*22-q()*8,XR+20,y,y1,26,56,x=>.33-.028*j+.1*pres(x,520),MUR);y=y1});
  c.fillStyle=lg(c,0,WY,0,WY+16,[[0,nuit(.72)],[.5,nuit(.3)],[1,nuit(0)]]);c.fillRect(XL,WY,XW,16);
  ARCH.forEach((p,i)=>arche(c,q,p,ARCH_P[i]));
  PIL.forEach(([x,s])=>contrefort(c,q,x,s));
  /* rebord */rang(c,q,XL-12,XR+30,NY+4,NY+13.6,44,84,x=>.4+.12*pres(x),PONT);dessus(c,q,XL-30,XR+30,NY-.8,NY+4.8,44,84,x=>.6+.26*pres(x),PONT);
  c.fillStyle=lg(c,0,NY+13,0,WY+2,[[0,'#1a1024'],[1,'#0b0512']]);c.fillRect(XL,NY+13.2,XW,4);for(let x=XL;x<XR;x+=9+q()*30)poly(c,[[x,NY+13],[x+3+3*q(),NY+13],[x+2,NY+14.4+q()]],ton(PONT.pal,.3));}
function arche(c,q,p,P){const f=u=>{const v=1-u;return[0,1].map(k=>v*v*v*p[0][k]+3*v*v*u*p[1][k]+3*v*u*u*p[2][k]+u*u*u*p[3][k])},cx=(p[0][0]+p[3][0])/2,cy=H+44,nrm=u=>{const d=f(Math.min(1,u+.01)),e=f(Math.max(0,u-.01)),x=d[0]-e[0],y=d[1]-e[1],l=Math.hypot(x,y);return[y/l,-x/l]},ins=(e,z)=>[cx+(e[0]-cx)*z,cy+(e[1]-cy)*z],N=15;
  /* l'ombre que l'anneau de claveaux porte sur le mur, puis les claveaux */const an=(R)=>{const L=[];for(let i=0;i<=30;i++){const e=f(i/30),n=nrm(i/30);L.push([e[0]+n[0]*R,e[1]+n[1]*R])}return L};c.save();const m=new Path2D();m.rect(XL,WY,XW,H);c.clip(m);line(c,an(16),nuit(.3),5);line(c,an(15),nuit(.4),2.4);poly(c,an(14.6),'#1c1126');
  for(let i=0;i<N;i++){const u0=(i+.05)/N,u1=(i+.95)/N,m_=(u0+u1)/2,cle=i===(N-1)/2,e=cle?15.6:14,n=nrm(m_);LB.pierre(c,(u,v)=>{const t=lp(u0,u1,u),a=f(t),k=nrm(t);return[a[0]+k[0]*e*v,a[1]+k[1]*e*v]},Math.hypot(f(u1)[0]-f(u0)[0],f(u1)[1]-f(u0)[1]),e,.4-.22*n[1]*-1*.2+.1*pres(cx,520)+(cle?.1:0)+(q()-.5)*.12-Math.abs(m_-.5)*.2,q,cote(cx),MUR)}c.restore();
  /* le dedans : la voûte en berceau, ses rangs de pierre que le feu lèche ; au fond, le brasier de la Fonderie */
  c.save();c.clip(P);rect(c,cx-160,NY,320,H-NY,'#14070f');const Z=[1,.925,.862,.81],E=(t,z)=>ins(f(cl(t)),z);
  c.save();const br=new Path2D();for(let i=0;i<=40;i++){const e=E(i/40,Z[3]);i?br.lineTo(...e):br.moveTo(...e)}br.closePath();c.clip(br);c.fillStyle=lg(c,0,WY+20,0,H+10,[[0,'#1c0a16'],[.4,'#4a1a20'],[.78,'#8a3820'],[1,'#c05e26']]);c.fillRect(cx-160,NY,320,H);
   /* la chaleur : des nappes sans bord, plus claires vers le bas */LB.matiere.lueur(c,cx,H+34,110,'255,140,62',.3);c.restore();
  for(let j=2;j>=0;j--){const n=N-(j?0:0),d=j%2?.5:0;for(let i=-1;i<n;i++){const u0=cl((i+d+.03)/n),u1=cl((i+d+.97)/n);if(u1-u0<.012)continue;const M=(u0+u1)/2,w=Math.abs(M-.5)*2,k=[.12,.26,.5][j]*(.62+.6*w)+(q()-.5)*.08;LB.pierre(c,(u,v)=>E(lp(u0,u1,u),lp(Z[j+1]+.004,Z[j]-.003,v)),Math.hypot(E(u1,1)[0]-E(u0,1)[0],E(u1,1)[1]-E(u0,1)[1]),[9,7.6,6.4][j]*1.5,cl(k),q,cx>0?(M<.5?1:-1):1,FEU)}}
  /* l'arête du fond, mordue par la lumière, jamais d'un seul trait */for(let i=0;i<N*2;i++){if(q()<.5)continue;const a=(i+.4*q())/(N*2),b=a+(.2+.7*q())/(N*2);line(c,[E(a,Z[3]),E(b,Z[3])],'rgba(255,160,88,'+(.15+.35*q())+')',.7+.6*q())}
  c.restore()}
function contrefort(c,q,x,s){const w=y=>17+5*(y-WY)/(H-WY),h=15.4,f=y=>7+(y-WY)*.012;poly(c,[[x-w(WY),WY],[x+w(WY),WY],[x+w(H),H],[x-w(H),H]],'#1c1126');
  /* son ombre sur le mur, du côté opposé à la lune */const g=-cote(x);poly(c,[[x+g*17,WY],[x+g*31,WY+6],[x+g*37,H],[x+g*22,H]],nuit(.36));
  const fl=(u,y)=>[x+s*(w(y)+f(y)*u),y+2*u*(1-(y-WY)/60)];poly(c,[fl(0,WY),fl(1,WY),fl(1,H),fl(0,H)],'#0a0512');
  for(let y=WY,i=0;y<H;y+=h,i++){const a=i%2?[-1,.24,1]:[-1,-.34,1];for(let j=0;j<2;j++)LB.pierre(c,(u,v)=>{const Y=y+h-.6-(h-1.2)*v;return[x+lp(a[j],a[j+1],u)*w(Y)+(j?.6:-.1),Y]},18*(a[j+1]-a[j]),h-1.2,.4-.03*i+.08*pres(x,520)+(q()-.5)*.12,q,cote(x),MUR);
    LB.pierre(c,(u,v)=>fl(s>0?u:(1-u),y+h-.6-(h-1.2)*v),7,h-1.2,cote(x)===s?.5:.1,q,s,MUR)}
  c.fillStyle=lg(c,0,WY,0,WY+13,[[0,nuit(.7)],[1,nuit(0)]]);c.fillRect(x-24,WY,48,13)}
/* ---- avant-plan : le parapet proche, brisé, en gros blocs ---- */
const SIL=[[-6,H+4],[-6,440],[9,438.4],[22,438],[34,436],[41,440],[45,446],[52,450],[54,459],[60,470],[68,472],[80,478],[83,500],[88,H+4]];
const HORS=new Path2D();HORS.rect(XL-20,-20,XW+40,H+60);for(const [x0,s] of [[XL,1],[XR,-1]]){SIL.forEach(([x,y],i)=>i?HORS.lineTo(x0+s*x,y):HORS.moveTo(x0+s*x,y));HORS.closePath()}   /* tout, sauf ces deux masses : la lueur des arches passe derrière elles */
function blocs(c){for(const [x0,s] of [[XL,1],[XR,-1]]){const q=rnd(s>0?61:83),S=new Path2D();SIL.forEach((e,i)=>i?S.lineTo(...e):S.moveTo(...e));S.closePath();c.save();c.translate(x0,0);c.scale(s,1);c.fillStyle='#08040f';c.fill(S);c.save();c.clip(S);
  const via=L=>y=>{for(let i=0;i<L.length-1;i++)if(y<=L[i+1][1])return lp(L[i][0],L[i+1][0],cl((y-L[i][1])/(L[i+1][1]-L[i][1])));return L[L.length-1][0]},ar=via([[41,449],[43,470],[52,488],[66,H+4]]),bo=via([[52,449],[60,470],[80,478.5],[83,500],[88,H+4]]);
  const Y=[448,471,497,522,H+6];for(let i=0;i<4;i++){const y0=Y[i],y1=Y[i+1],n=i%2?[0,.36,1]:[0,.64,1],P=(u,v)=>{const y=y1-.8-(y1-y0-1.6)*v;return[lp(-14,ar(y),u),y]};for(let j=0;j<2;j++)LB.pierre(c,(u,v)=>{const e=P(lp(n[j],n[j+1],u),v);return[e[0]+(j?.8:-.6),e[1]]},(n[j+1]-n[j])*60,y1-y0,.3-.035*i+(q()-.5)*.08,q,1,AVANT);
   LB.pierre(c,(u,v)=>{const y=y1-.8-(y1-y0-1.6)*v;return[lp(ar(y)+.8,bo(y),u),y-u*1.6]},24,y1-y0,.56-.05*i+(q()-.5)*.06,q,1,AVANT)}
  /* les dessus : usés, pleins de lune, une fissure les traverse */const haut=(a,b,d,e,k,l)=>LB.pierre(c,(u,v)=>{const A=[lp(a[0],b[0],u),lp(a[1],b[1],u)],D=[lp(e[0],d[0],u),lp(e[1],d[1],u)];return[lp(A[0],D[0],v),lp(A[1],D[1],v)]},l,12,k,q,1,AVANT);
  haut([-8,450],[20,448.4],[19,437],[-8,439],.78,30);haut([20.8,448.4],[41,455],[52,449.6],[34,435.6],.86,26);haut([53,477.6],[75,485],[81,478],[60,469.4],.74,24);poly(c,[[-8,450],[20,448.4],[41,455],[41,460],[20,454],[-8,455]],nuit(.42));poly(c,[[53,478],[75,485],[74,489],[53,482]],nuit(.45));
  c.fillStyle=lg(c,0,470,0,H,[[0,nuit(0)],[1,nuit(.6)]]);c.fillRect(-10,470,110,H-470);c.restore();
  for(let i=1;i<SIL.length-3;i++)if(q()<.86)line(c,[SIL[i],SIL[i+1]],lit(.5+.35*q()),1.1);
  /* gravats restés sur la marche */for(const [x,y,z] of [[63,470.4,3.4],[69,473,2.4],[47,447.6,2.2]])gravat(c,q,x,y,z,AVANT);c.restore()}}
const gravat=(c,q,x,y,z,o)=>LB.pierre.gravat(c,q,x,y,z,o||PONT);
/* ---- lointain : la tour de l'ordre, ronde, pierre par pierre ; ses ardoises, son couronnement à corbeaux, sa fenêtre creusée ---- */
const FEN=(x,top,k)=>new Path2D(`M${x-3.4*k} ${top+96}V${top+81}Q${x-3*k} ${top+74} ${x} ${top+72.4}Q${x+3*k} ${top+74} ${x+3.4*k} ${top+81}V${top+96}Z`);
function tour(c,x,top,w,o){o=o||{};const pal=o.pal||(w<15?LOIN2:LOIN),q=rnd(x+3),z=w/27,hw=y=>w*lp(.78,1,cl((y-top-62)/(420-top-62))),PI2=1.5708,e=y=>hw(y)*.2*Math.max(-1,Math.min(1.1,(y-VP[1])/150)),X=(t,y,k)=>x+hw(y)*(k||1)*Math.sin(t),Y=(t,y,k)=>y+e(y)*(k||1)*Math.cos(t),
  jour=t=>cl(.12+.74*Math.pow(cl(.5+.52*Math.cos(t-1.05)),2)+(t<-1.15?.08:0)),h=Math.max(4.6,10*z),y0=top+60,n=Math.ceil((420-y0)/h);
  const S=[];for(let i=0;i<=12;i++){const t=-PI2+Math.PI*i/12;S.push([X(t,y0),Y(t,y0)])}poly(c,[...S,[x+hw(420),420],[x-hw(420),420]],ton(pal.pal,.04));
  for(let i=0;i<n;i++){const a=y0+i*h,b=a+h;let t=-1.72-(i%2)*.2-q()*.12;while(t<PI2){const d=(.36+.24*q())*(z<.5?1.7:1),t0=t+.014,t1=t+d-.014,m=(t0+t1)/2;t+=d;if(t1<-PI2||t0>PI2)continue;const F=(u,v)=>{const T=Math.max(-PI2,Math.min(PI2,lp(t0,t1,u))),yy=b-(h-.7)*v;return[X(T,yy),Y(T,yy)]},k=cl(jour(m)+(q()-.5)*.16);
      if(z<.5)poly(c,[F(0,0),F(1,0),F(1,1),F(0,1)],ton(pal.pal,k));else LB.pierre(c,F,Math.max(5,hw(a)*d*Math.cos(m))*1.5,h*1.5,k,q,1,pal)}}
  /* l'ombre du couronnement, qui tourne avec le fût */for(let i=0;i<6;i++){const L=[];for(let j=0;j<=12;j++){const t=-PI2+Math.PI*j/12,yy=y0+(6+i*4.4)*z-t*4*z;L.push([X(t,yy),Y(t,yy)])}poly(c,[[x-hw(y0),y0-3],[x+hw(y0),y0-3],...L.reverse()],nuit(.13))}
  if(z>.5){/* coulures sous l'appui, meurtrières */for(let i=0;i<6;i++){const t=-1.1+i*.42+q()*.1,yy=top+68,l=22+40*q();poly(c,[[X(t,yy)-.9,yy],[X(t,yy)+.9,yy],[X(t,yy+l),yy+l]],nuit(.2))}for(const [t,yy] of [[-.5,top+128],[.42,top+168]]){const a=X(t,yy),b=Y(t,yy);rect(c,a-2.6,b-1,5.2,13,ton(pal.pal,jour(t)*.75));rect(c,a-1.1,b,2.2,11,'#0d0718');rect(c,a+1.1,b,.7,11,lit(.35))}}
  /* corbeaux et encorbellement */const nb=z>.5?11:5;for(let i=0;i<nb;i++){const t=-1.42+2.84*i/(nb-1),a=X(t,top+61,1.05),b=top+59*1+0,k=jour(t),l=(z>.5?2:1.2)*(.35+.65*Math.cos(t));poly(c,[[a-l,b],[a+l,b],[a+l*.8,b+4*z],[a,b+7*z],[a-l,b+4.6*z]],ton(pal.pal,k*.9));line(c,[[a+l,b],[a+l*.8,b+4*z]],lit(.4*k),.6)}
  /* toit : rangs d'ardoises sur le cône creusé */const pr=v=>{if(v>.75){const u=(v-.75)/.25;return[lp(.55,1.16,u)*w,top+42+14*u]}const u=v/.75,m=1-u;return[2*u*m*.15*w+u*u*.55*w,top+44*u*m+42*u*u]},NR=z>.5?15:7;
  {const [a,b]=pr(1);c.fillStyle=ton(pal.pal,.05);c.beginPath();c.ellipse(x,b+.6,a,3.4*z,0,0,Math.PI);c.fill();rect(c,x-a,b-.6,a*2,1.2,ton(pal.pal,.05))}
  for(let j=NR-1;j>=0;j--){const v0=(j+1.12)/NR,v1=j/NR,A=pr(Math.min(1,v0)),D=pr(v1),m=Math.max(3,Math.round(A[0]*2.6/(5*Math.max(.5,z)))),of=j%2?.5:0;for(let i=-1;i<m;i++){const t0=Math.max(-PI2,-PI2+Math.PI*(i+of)/m),t1=Math.min(PI2,-PI2+Math.PI*(i+of+1)/m);if(t1<=t0)continue;const M=(t0+t1)/2,cu=3.2*z*A[0]/w,G=(t,B_,s)=>[x+B_[0]*Math.sin(t),B_[1]+s*Math.cos(t)*cu],k=cl(jour(M)*.86+(q()-.5)*.16-.04),a=G(t0,A,1),b=G(t1,A,1),d=G(t1,D,.7),f=G(t0,D,.7),mi=[(a[0]+b[0])/2,(a[1]+b[1])/2+.9*z];
      poly(c,[a,mi,b,d,f],ton(pal.pal,k));line(c,[a,mi,b],nuit(.45),.7);if(M>.1)line(c,[[a[0],a[1]-.8],[mi[0],mi[1]-.8]],lit(.18+.4*k),.5);if(z>.5)line(c,[b,d],nuit(.3),.5)}}
  {const [a,b]=pr(1),L=[];for(let i=5;i<=12;i++){const t=-PI2+Math.PI*i/12;L.push([x+a*Math.sin(t),b+3.2*z*Math.cos(t)+.4])}line(c,L,lit(.62),1*Math.max(.6,z))}
  c.fillStyle=ton(pal.pal,.3);c.beginPath();c.ellipse(x,top+.6,1.9*Math.max(.5,z),1.6*Math.max(.5,z),0,0,TAU);c.fill();
  /* fenêtre : encadrement en claveaux, ébrasement, lumière au fond, plombs */
  if(o.fen){const k=z>.5?1:.5,yk=v=>top+72.4+(v-72.4)*(z>.5?1:.7);if(z>.5){const g=c.createRadialGradient(x,top+84,2,x,top+84,22);g.addColorStop(0,'rgba(255,190,110,.34)');g.addColorStop(1,'rgba(255,170,90,0)');c.fillStyle=g;c.fillRect(x-24,top+60,48,48);
    poly(c,[[x-7,top+97],[x-7,top+79],[x-4.6,top+71],[x,top+68],[x+4.6,top+71],[x+7,top+79],[x+7,top+97]],'#150c20');
    for(let i=0;i<7;i++){const t0=Math.PI*(1-(i+.06)/7),t1=Math.PI*(1-(i+.94)/7),F=(u,v)=>{const t=lp(t0,t1,u),R=lp(3.7,7.2,v);return[x+Math.cos(t)*R,top+79.6-Math.sin(t)*R*1.42]};LB.pierre(c,F,5,6,.42+.24*i/7+(q()-.5)*.1,q,1,pal)}
    for(const s of [-1,1])for(let i=0;i<3;i++)LB.pierre(c,(u,v)=>[x+(s>0?lp(3.7,7.2+(i%2),u):lp(-7.2-(i%2),-3.7,u)),top+96.4-5.5*i-5*v],5,7,s>0?.62:.36,q,1,pal);
    LB.pierre(c,(u,v)=>[x-8.4+16.8*u,top+99.6-3*v],18,5,.66,q,1,pal);poly(c,[[x-7,top+99.6],[x+7,top+99.6],[x+5,top+103],[x-6,top+103]],nuit(.4))}
   const P=z>.5?FEN(x,top,1):FEN(x,top,.62);c.save();c.fillStyle='#24101c';c.fill(P);c.clip(P);c.translate(-.9*k,.9*k);c.fillStyle=lg(c,0,top+72,0,top+98,[[0,'#ffe9b4'],[.6,'#ffc878'],[1,'#d98a4a']]);c.globalAlpha=o.fen;c.fill(P);c.globalAlpha=1;c.restore();if(z>.5){line(c,[[x-.5,top+73],[x-.5,top+96]],'rgba(60,26,30,.85)',.8);for(const v of [80,85.4,90.8])line(c,[[x-4,top+v],[x+2.8,top+v]],'rgba(60,26,30,.7)',.7)}}}
/* ---- viaduc : arches percées pour de bon (le lointain passe au travers), leur épaisseur, claveaux et piles ---- */
function viaduc(c){const x0=128,x1=436,y=322,n=9,w=(x1-x0)/n,T=v=>ton(LOIN2.pal,v),trous=[];for(let i=0;i<n;i++){const a=x0+i*w+w*.17,b=x0+(i+1)*w-w*.17,R=(b-a)/2,cy=y+9+R;const L=[[a,404]];for(let j=0;j<=12;j++){const t=Math.PI*(1-j/12);L.push([a+R+Math.cos(t)*R,cy-Math.sin(t)*R])}L.push([b,404]);trous.push(L)}
  const q=rnd(311),C=new Path2D();C.rect(x0,y,x1-x0,80);trous.forEach(L=>{L.forEach((e,j)=>j?C.lineTo(...e):C.moveTo(...e));C.closePath()});c.save();c.clip(C,'evenodd');c.fillStyle=lg(c,0,y,0,390,[[0,T(.42)],[1,T(.62)]]);c.fillRect(x0,y,x1-x0,80);
  for(let j=0;j<12;j++){const yy=y+6+j*5.4;rect(c,x0,yy,x1-x0,.7,nuit(.2));for(let x=x0+(j%2)*5;x<x1;x+=9+q()*4){rect(c,x,yy,.6,5.4,nuit(.17));if(q()<.3)rect(c,x+.6,yy+.7,8,4.6,q()<.5?lit(.07):nuit(.08))}}
  trous.forEach(L=>{const a=L[0][0],b=L[L.length-1][0],R=(b-a)/2,cx=(a+b)/2,cy=y+9+R;for(let j=0;j<9;j++){const t=Math.PI*(1-(j+.5)/9),t0=Math.PI*(1-j/9)-.04,t1=Math.PI*(1-(j+1)/9)+.04,z=(u,r)=>[cx+Math.cos(u)*r,cy-Math.sin(u)*r];poly(c,[z(t0,R),z(t1,R),z(t1,R+4),z(t0,R+4)],T(.46+.16*Math.cos(t)+.08*q()))}line(c,[[b+.5,cy+1],[b+.5,402]],lit(.32),.8)});c.restore();
  /* l'épaisseur : on voit l'intrados du côté du milieu */trous.forEach(L=>{const p=new Path2D();L.forEach((e,j)=>j?p.lineTo(...e):p.moveTo(...e));p.closePath();const D=new Path2D();D.rect(x0,y,x1-x0,90);L.forEach(([a,b],j)=>j?D.lineTo(a+3.4,b+1.2):D.moveTo(a+3.4,b+1.2));D.closePath();c.save();c.clip(p);c.clip(D,'evenodd');c.fillStyle=lg(c,L[0][0],0,L[0][0]+8,0,[[0,T(.76)],[1,T(.6)]]);c.fillRect(x0,y,x1-x0,90);c.fillStyle=lg(c,0,y+8,0,y+26,[[0,T(.14)],[1,'rgba(67,44,80,0)']]);c.fillRect(x0,y,x1-x0,30);c.restore()});
  /* corniche et garde-corps */rect(c,x0,y-3,x1-x0,3.4,T(.5));rect(c,x0,y-3.4,x1-x0,1,lit(.62));for(let x=x0;x<x1;x+=5.6)rect(c,x,y-2.4,.7,2.6,nuit(.28));rect(c,x0,y+.4,x1-x0,1.8,nuit(.34));for(let x=x0+2;x<x1;x+=4.2)rect(c,x,y+.8,1.8,2.2,T(.6))}
/* ---- cheminées de la Fonderie : brique, cerclages de fer, bouche noire ---- */
function cheminee(c,x,y,w){const q=rnd(x),h0=404,X=(u,Y_)=>x+u*w*lp(.7,1,(Y_-y)/(400-y)),pal=['#1d1330','#4e3654','#d09a90'],J=u=>cl(.3+.5*Math.max(0,u)-.18*(u<-.3)+(u>.75?.12:0));
  for(let Y_=y,j=0;Y_<h0;Y_+=3.2,j++)for(let u=-1-(j%2)*.2;u<1;u+=.4){const a=Math.max(-1,u),b=Math.min(1,u+.4);if(b<=a)continue;const cu=v=>.9*Math.sqrt(1-v*v*.98);poly(c,[[X(a,Y_),Y_+cu(a)],[X(b,Y_),Y_+cu(b)],[X(b,Y_+3.3),Y_+3.3+cu(b)],[X(a,Y_+3.3),Y_+3.3+cu(a)]],ton(pal,J((a+b)/2)+(q()-.5)*.13));line(c,[[X(a,Y_),Y_+cu(a)],[X(b,Y_),Y_+cu(b)]],nuit(.3),.4)}
  for(const Y_ of [y+13,y+33,y+53]){const L=[];for(let i=0;i<=8;i++){const u=-1+i/4;L.push([X(u,Y_),Y_+.9*Math.sqrt(Math.max(0,1-u*u))])}line(c,L,'#1c1226',1.8);line(c,L.slice(4).map(e=>[e[0],e[1]-.5]),lit(.45),.6)}
  c.fillStyle=ton(pal,.36);c.beginPath();c.ellipse(x,y+.6,w*.98,2,0,0,TAU);c.fill();rect(c,x-w*.98,y-2.4,w*1.96,3,ton(pal,.36));rect(c,x+w*.3,y-2.4,w*.68,3.6,ton(pal,.74));c.fillStyle=ton(pal,.8);c.beginPath();c.ellipse(x,y-2.4,w*.98,1.8,0,0,TAU);c.fill();c.fillStyle='#0f0818';c.beginPath();c.ellipse(x,y-2.2,w*.72,1.2,0,0,TAU);c.fill()}
/* une volute : des lobes doux qui se recouvrent, clairs en haut du côté de la lune, sombres dessous, sans bord */
const volute=s=>LB.cacheLayer(72,72,c=>{const q=rnd(s),b=(x,y,r,col,a)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+col+','+a+')');g.addColorStop(.55,'rgba('+col+','+a*.62+')');g.addColorStop(1,'rgba('+col+',0)');c.fillStyle=g;c.fillRect(0,0,72,72)};b(36,36,30,'92,62,106',.62);
  for(let i=0;i<7;i++){const a=i*.9+q()*.5,d=9+7*q(),x=36+Math.cos(a)*d,y=36+Math.sin(a)*d,r=11+6*q();b(x-1,y+2.5,r,'74,48,96',.55);b(x+2,y-2.5,r*.72,'184,126,148',.4)}},{k:1.5});
/* une grosse bouffée de fumée : des masses qui se recouvrent, de la plus haute à la plus basse, le jour sur le dos, le ventre qui se perd dans l'ombre ou que le feu lèche ; pas de trait. T : [jour, corps, ombre] et f, la braise du dessous (ou rien), en rvb */
const bouffe=(s,T,f)=>LB.cacheLayer(200,176,c=>{const q=rnd(s),N=[];for(let i=0;i<15;i++){const a=i*2.4+q()*.6,d=(i?.3+.7*Math.sqrt(i/15):0)*56;N.push([100+Math.cos(a)*d*1.1,90+Math.sin(a)*d*.84,(24+18*q())*(1.15-.3*d/56)])}N.sort((a,b)=>a[1]-b[1]);
  const g0=c.createRadialGradient(100,92,20,100,92,74);g0.addColorStop(0,'rgba('+T[1]+',1)');g0.addColorStop(.7,'rgba('+T[2]+',.85)');g0.addColorStop(1,'rgba('+T[2]+',0)');c.fillStyle=g0;c.fillRect(0,0,200,176);
  for(const [x,y,r] of N){const w=q()*6,bas=cl((y-46)/90),J=T[0].split(',').map((v,k)=>Math.round(lp(+v,+T[1].split(',')[k],bas*.7))).join(','),g=c.createLinearGradient(x+r*.4,y-r,x-r*.3,y+r*.95);g.addColorStop(0,'rgba('+J+',1)');g.addColorStop(.42,'rgba('+T[1]+',.95)');g.addColorStop(.75,'rgba('+T[2]+',.5)');g.addColorStop(1,'rgba('+T[2]+',0)');
    c.fillStyle=g;c.beginPath();for(let k=0;k<=34;k++){const a=k/34*TAU,R=r*(1+.07*Math.sin(a*3+w)+.045*Math.sin(a*7+w*2)+.02*Math.sin(a*13+w));c.lineTo(x+Math.cos(a)*R*1.08,y+Math.sin(a)*R)}c.fill()}
  if(f){c.globalCompositeOperation='source-atop';const g=c.createRadialGradient(100,176,8,100,150,92);g.addColorStop(0,'rgba('+f+',.85)');g.addColorStop(.5,'rgba('+f+',.4)');g.addColorStop(1,'rgba('+f+',0)');c.fillStyle=g;c.fillRect(0,0,200,176)}},{k:1.5});
/* un mont isolé : la pièce commune (shared/js/33-lointains.js) */
const mont=LB.vol.mont;
/* morceaux de maçonnerie, tas et gravats : la pièce commune (shared/js/33-debris.js), dans les tons de la tour */
const TOUR=LB.pierre.TOUR,{morceau,moellon,tas}=LB.pierre;
/* la montagne qui porte une tour : pic tronqué, épaules larges, un versant à l'ombre, l'autre au jour (forme choisie par Kevin, 27 déc. 2026), peinte comme mont(). (x, y) milieu du replat, k sa taille, d côté du jour ; C : les tons de mont() */
const tr=L=>{const t=new Path2D();L.forEach((p,i)=>i?t.lineTo(...p):t.moveTo(...p));t.closePath();return t};
const SOM={G:[[-31,3],[-37,14],[-49,23],[-55,38],[-73,52],[-84,70],[-106,88],[-122,112],[-170,150],[-190,230]],D:[[33,3],[38,13],[51,25],[56,37],[76,54],[86,73],[109,90],[128,114],[176,150],[196,230]],A:[[3,3],[-7,24],[7,44],[-6,66],[12,88],[2,116],[8,150],[0,230]],
  /* roche nue : longues plaques couchées dans la pente */R:[[[-27,10],[-21,9],[-24,27],[-33,38],[-31,22]],[[-52,44],[-43,40],[-46,62],[-60,78],[-58,58]],[[-17,40],[-11,34],[-15,62],[-25,80],[-23,58]],[[-34,76],[-26,72],[-30,100],[-44,120],[-42,94]],[[-78,82],[-68,74],[-74,104],[-92,120]],[[-8,80],[-2,76],[-6,110],[-18,124]],[[20,12],[27,11],[29,24],[37,42],[26,34]],[[36,48],[44,46],[46,66],[58,86],[43,76]],[[22,62],[28,60],[32,82],[42,100],[27,92]],[[70,72],[78,70],[84,92],[98,112],[79,102]]]};
function sommet(c,x,y,k,seed,d,C){const q=rnd(seed*31+7),pr=[C.sh,C.mo,C.lit],pn=[C.ns,C.nm6,C.nl],J=(u,v,o)=>v<10||!(seed%7)?0:(Math.abs(Math.sin(u*12.9+v*78.2+seed*37.7+o)*43758.5453)%1)*Math.min(7,v*.12),W=(u,v)=>[x+d*(u+J(u,v,0))*k,y+(v+J(u,v,3))*k],
    en=(L,v)=>{for(let i=1;i<L.length;i++)if(v<=L[i][1])return lp(L[i-1][0],L[i][0],(v-L[i-1][1])/(L[i][1]-L[i-1][1]));return L[L.length-1][0]},V=[3,13,25,38,54,72,90,114,150,190,230];
  const T=tr([...SOM.G.slice().reverse(),...SOM.D].map(p=>W(...p)));c.save();c.fillStyle=C.mo;c.fill(T);c.clip(T);
  const F=(p,t,nv)=>{const o=ton(nv?pn:pr,cl(t));poly(c,p,o);c.strokeStyle=o;c.lineWidth=.6;c.stroke()};
  /* chaque versant : trois arêtes et leurs ravins, de grandes facettes qui s'élargissent vers le bas */
  for(const s of [-1,1]){const N=4,G=[];for(let j=0;j<V.length;j++){const v=V[j],a=en(SOM.A,v),b=en(s<0?SOM.G:SOM.D,v),R=[];for(let i=0;i<=N;i++){const u=i/N,e=i&&i<N;R.push([a+(b-a)*(u+(e?(q()-.5)*.16:0)),v+(e&&j?(q()-.5)*9+(i%2?4:-3):0)])}G.push(R)}
    for(let j=0;j<V.length-1;j++)for(let i=0;i<N;i++){const a=G[j][i],b=G[j][i+1],e=G[j+1][i],g=G[j+1][i+1],w=i%2?-1:1,t=V[j]/230,k0=(s>0?.7:.26)+(s>0?.13:.12)*w*(1-.4*t)+(s>0?.05*i:-.03*i),v=(q()-.5)*.2,nv=n=>t<.78+(q()-.5)*.3-(n?.06:0);
      const P=p=>W(...p);if(q()<.5){F([a,b,g].map(P),k0+v,nv(0));F([a,g,e].map(P),k0-v*.7,nv(1))}else{F([a,b,e].map(P),k0+v,nv(0));F([b,g,e].map(P),k0-v*.7,nv(1))}}}
  /* les plaques de roche nue : deux pans, leur haut accroche le jour */SOM.R.forEach((R,i)=>{const l=i>5,P=R.map(p=>W(...p)),m=P[2],k0=l?.5:.1;F(P,k0+(q()-.5)*.1,0);F([P[0],m,P[P.length-1]],k0-.2,0);line(c,[P[0],P[1],m],ton(pn,l?.98:.62),.8);if(q()<.6){const [a,b]=[P[1],m],h=[lp(a[0],b[0],.5)+d*(3+3*q())*k,lp(a[1],b[1],.5)];F([a,h,b],l?.66:.3,1)}});
  /* éclats de roche et grains */for(let i=0;i<34;i++){const v=20+190*q(),l=q()<.5?-1:1,a=en(SOM.A,v),b=en(l<0?SOM.G:SOM.D,v),u=a+(b-a)*(.1+.8*q()),z=1.6+3.4*q(),P=[[u,v],[u+z,v+z*.5],[u+z*.3,v+z*1.6]].map(p=>W(...p));poly(c,P,ton(q()<.65?pr:pn,cl((l>0?.5:.2)+(q()-.5)*.4)))}
  c.restore();const E=SOM.D.map(p=>W(...p));c.lineCap='round';for(let j=0;j<E.length-2;j++){c.globalAlpha=(1-j/E.length)*.85;line(c,[E[j],E[j+1]],C.rim,1.2)}c.globalAlpha=1}
/* une dalle du tablier : joint creusé, arête haute claire, bord bas dans l'ombre, coins éclatés, usure ; discret, pour que les sorts restent lisibles */
function dalle(c,Q,j,q){const [a,b,d,e]=Q,F=(u,v)=>[lp(lp(a[0],b[0],u),lp(e[0],d[0],u),v),lp(a[1],e[1],v)],h=e[1]-a[1],l=b[0]-a[0],z=.55+j*.12;
  /* méplats usés */for(let i=0;i<3;i++){const u=.06+.66*q(),v=.1+.4*q(),w=.14+.24*q(),t=.25+.3*q();poly(c,[F(u,v),F(u+w,v+t*.15),F(u+w*.86,v+t),F(u+w*.16,v+t*.85)],q()<.5?lit(.045):nuit(.075))}
  /* l'épaisseur : chanfrein bas et côté à l'ombre, arête haute par morceaux */poly(c,[F(0,1),F(1,1),F(1-1.6/l,1-1.7*z/h),F(1.6/l,1-1.7*z/h)],nuit(.34));poly(c,[F(1,0),F(1,1),F(1-2*z/l,1-1.7*z/h),F(1-2*z/l,1.2*z/h)],nuit(.2));const m=.3+.4*q();line(c,[F(.02,.7*z/h),F(m-.05*q(),.7*z/h)],lit(.2),.8*z+.3);line(c,[F(m+.04,.7*z/h),F(.97,.7*z/h)],lit(.12),.7*z+.2);line(c,[F(1.4/l,.12),F(1.4/l,.86)],lit(.1),.7);
  /* éclats aux coins */if(q()<.34){const g=q()<.5,u=g?0:1,s=g?1:-1,k=(3+5*q())*z/l,v1=q()<.6?1:0,vv=v1?-1:1,t=Math.min(.6,(2.2+2*q())*z/h);poly(c,[F(u,v1),F(u+s*k*1.5,v1),F(u+s*k*.8,v1+vv*t*.55),F(u,v1+vv*t)],nuit(.5));line(c,[F(u+s*k*1.5,v1),F(u+s*k*.8,v1+vv*t*.55),F(u,v1+vv*t)],lit(.24),.8)}
  /* piqûres, fêlure */for(let i=0;i<l*h/110;i++){const p=F(.05+.9*q(),.12+.7*q());c.fillStyle=q()<.7?nuit(.32):lit(.16);c.fillRect(p[0],p[1],1+1.4*q(),.8)}
  if(q()<.13){const u=.2+.5*q(),K=[F(u,0),F(u+.05,.3),F(u+.02,.52),F(u+.1,1)];line(c,K,nuit(.45),1);line(c,K.map(p=>[p[0]+1,p[1]+.3]),lit(.12),.6)}}
/* ---- versants sous une ligne de crête : chaque point lance une arête qui descend en se brisant ; entre deux arêtes, des facettes, claires si elles regardent la lune. Le pied se fond dans l'air. P : ses points ; clip déjà posé ---- */
function versants(c,P,amp,seed,pal){const q=rnd(seed*17+3),N=7,L=[];
  /* un point de plus entre deux sommets éloignés */const R=[];for(let i=0;i<P.length;i++){if(i&&P[i][0]-P[i-1][0]>30)R.push([lp(P[i-1][0],P[i][0],.4+.2*q()),lp(P[i-1][1],P[i][1],.5)-2]);R.push(P[i])}
  R.forEach(([x,y],i)=>{const a=R[Math.max(0,i-1)],b=R[Math.min(R.length-1,i+1)],pic=y<=a[1]&&y<=b[1],creux=y>a[1]&&y>b[1],S=[[x,y-3]];let X=x,Y=y;for(let j=1;j<=N;j++){X+=(j%2?1:-1)*amp*(.07+.13*q())*(pic?1.2:.7)-cote(x)*amp*.05;Y+=amp*(creux?.3:.36)*(.7+.6*q());S.push([X,Y])}L.push(S)});
  for(let i=0;i<L.length-1;i++){const A=L[i],D=L[i+1],m=(A[0][0]+D[0][0])/2,g=cote(m),pe=(D[0][1]-A[0][1])/Math.max(8,D[0][0]-A[0][0]);   /* pe > 0 : le versant descend vers la droite */
    for(let j=0;j<N;j++){const f=1-j/N,k0=.46+Math.max(-.36,Math.min(.44,pe*g*.85))*(.35+.65*f)+.06*f,e=(q()-.5)*.36*(.5+.5*f),a=A[j],b=D[j],d=D[j+1],h=A[j+1],t=q()<.5;const T=(p,k)=>{poly(c,p,ton(pal,cl(k)));c.strokeStyle=ton(pal,cl(k));c.lineWidth=.6;c.stroke()};
      if(t){T([a,b,d],k0+e);T([a,d,h],k0-e*.8)}else{T([a,b,h],k0+e);T([b,d,h],k0-e*.8)}
      if(j<4&&q()<.6)line(c,[a,h],pe*g>0?'rgba(255,222,196,'+.22*f+')':'rgba(24,12,40,'+.26*f+')',.8);
      /* éboulis et strates */if(q()<.55){const u=q()*.7+.1,v=q(),x=lp(lp(a[0],b[0],u),lp(h[0],d[0],u),v),y=lp(lp(a[1],b[1],u),lp(h[1],d[1],u),v),l=amp*(.08+.16*q());poly(c,[[x,y],[x+l,y+l*.3],[x+l*.4,y+l*.75]],ton(pal,cl(k0+(q()<.5?.14:-.14))))}}}
  /* le pied, dans l'air du soir */const x0=P[0][0]-60,x1=P[P.length-1][0]+60,by=P.reduce((a,p)=>a+p[1],0)/P.length;const n=ton(pal,.5).slice(1).match(/../g).map(h=>parseInt(h,16)).join(',');c.fillStyle=lg(c,0,by+amp*.5,0,by+amp*2.4,[[0,'rgba('+n+',0)'],[1,'rgba('+n+',.8)']]);c.fillRect(x0,by+amp*.5,x1-x0,amp*6)}
/* un nuage commun, posé par son milieu : a ton du jour, b ton de l'ombre (rvb) */
const nue=(c,x,y,w,h,s,a,b,al)=>LB.vol.nues(c,x-w/2,y,w,h,s,a,b,al||1,1);
/* une mer de nuages de x0 à x1 : R ses rangs, du plus loin au plus près, [y, hauteur, pas, ton du jour, ton de l'ombre] ; yb : jusqu'où descend la nappe pleine */
function mer(c,x0,x1,R,yb,sd){R.forEach(([y,h,pas,a,b],j)=>{const r=rnd(sd+j*7);c.fillStyle=lg(c,0,y+h*.2,0,y+h*1.1,[[0,'rgba('+b+',0)'],[1,'rgb('+b+')']]);c.fillRect(x0,y+h*.2,x1-x0,yb-y);for(const d of [0,.45])for(let x=x0-pas*.5*(1-d);x<x1+pas*.6;x+=pas*(.55+.4*r()))nue(c,x+r()*30,y+h*(d-.35*r()),pas*(1.25+.5*r()),h*(.85+.4*r()),sd+j*31+(x-x0|0)%97+d*20|0,a,b)})}
/* ---- une Flèche de l'ordre, au loin : la forme commune (LB.da.fleche), même pied, même pointe, bâtie dans la nuit. Pierres à peine lisibles, plinthe, galerie sur corbeaux, ouverture creusée, toit d'ardoises qui garde sa neige.
   Pied en by, pointe en ty ; C : {mur, toit, neige} trois tons, lis (rvb) l'arête, fond le noir de l'ouverture ; d côté du jour. Unité : 186 du pied à la pointe ---- */
const SPI='M-27 8L-26 -4L-21 -7L-15 -80L-22 -86L-22 -92L-15 -93L-15 -122L-20 -125L-20 -128Q-6 -141 -1.5 -170L0 -178L1.5 -170Q6 -141 20 -128L20 -125L15 -122L15 -93L22 -92L22 -86L15 -80L21 -7L26 -4L27 8Z',SPIB=(R,b)=>`M${-R} ${b}V-111Q${-R} ${-111-R*1.12} 0 ${-111-R*1.12}Q${R} ${-111-R*1.12} ${R} -111V${b}Z`;
const spire=(c,x,by,ty,C,d,sd)=>{const e=(by-ty)/186,q=rnd((sd||3)*37+11),PI2=Math.PI/2,Z=3,O={pal:C.mur,lis:C.lis,nuit:'4,2,16'},jour=t=>cl(.08+.86*Math.pow(cl(.5+.53*Math.cos(t-d*1.15)),2.1)+(t*d<-1.2?.07:0));
  c.save();c.translate(x,by-8*e);c.scale(e/Z,e/Z);const M=new Path2D();M.addPath(new Path2D(SPI),new DOMMatrix([Z,0,0,Z,0,0]));c.fillStyle=ton(C.mur,.03);c.fill(M);c.save();c.clip(M);
  /* un étage de tour ronde, vu d'un peu dessous : assises courbes, une pierre après l'autre */
  const cr=y=>.09*Math.max(0,(-y-10)/120)*20,fut=(ya,yb,hw,h)=>{const n=Math.round((yb-ya)/h);h=(yb-ya)/n;for(let i=0;i<n;i++){const y0=yb-i*h,y1=y0-h;let t=-1.75-(i%2)*.22-q()*.1;while(t<PI2){const l=.38+.26*q(),a=Math.max(-PI2,t+.02),b=Math.min(PI2,t+l-.02);t+=l;if(b-a<.07)continue;const m=(a+b)/2;LB.pierre(c,(u,v)=>{const T=lp(a,b,u),y=y0-.25-(h-.5)*v;return[Z*hw(y)*Math.sin(T),Z*(y-cr(y)*Math.cos(T))]},Math.max(5,Z*hw(y0)*(Math.sin(b)-Math.sin(a))),Z*h,cl(jour(m)+(q()-.5)*.14),q,d,O)}}};
  fut(-80,-5,y=>21-6*(-y-7)/73,6.2);fut(-6,8,()=>26.5,6.6);poly(c,[[-27*Z,-5*Z],[27*Z,-5*Z],[21*Z,-8*Z],[-21*Z,-8*Z]],ton(C.mur,.66));
  /* l'ombre de la galerie, par marches */for(let i=0;i<6;i++){const y=-77+i*3.2;poly(c,[[-24*Z,-84*Z],[24*Z,-84*Z],[24*Z,(y-d*2)*Z],[0,(y+1)*Z],[-24*Z,(y+d*2)*Z]],'rgba(4,2,16,.16)')}
  fut(-122,-93,()=>15,5.8);
  /* la galerie : corbeaux, puis la dalle ronde et sa neige */poly(c,[[-15,-79],[15,-79],[22,-86],[-22,-86]].map(p=>p.map(v=>v*Z)),ton(C.mur,.04));for(let i=0;i<9;i++){const t=-1.4+.35*i,s=Math.sin(t),l=1.5*Math.cos(t)+.4,k=jour(t);poly(c,[[s*21.5-l,-86],[s*21.5+l,-86],[s*16+l*.7,-79.5],[s*16-l*.7,-79.5]].map(p=>p.map(v=>v*Z)),ton(C.mur,cl(k*.85+.04)))}
  for(let i=0;i<9;i++){const a=-PI2+Math.PI*i/9+.02,b=a+Math.PI/9-.04;poly(c,[[Math.sin(a)*22,-85.8],[Math.sin(b)*22,-85.8],[Math.sin(b)*22,-91.6],[Math.sin(a)*22,-91.6]].map(p=>p.map(v=>v*Z)),ton(C.mur,cl(jour((a+b)/2)+.12+(q()-.5)*.1)))}
  {const H=[],K=[];for(let i=0;i<=16;i++){const u=i/16,X=-22+44*u;H.push([X*Z,(-92.6-.9*q())*Z]);K.push([X*Z,(-90.6+1.5*q()*(q()<.4?2:1))*Z])}for(let i=0;i<16;i++)poly(c,[H[i],H[i+1],K[i+1],K[i]],ton(C.neige,cl(.12+.8*jour((i/15*2-1)*1.4)+(q()-.5)*.16)))}
  /* l'ouverture : claveaux, piédroits, la joue opposée au jour l'attrape, le noir au fond et la cloche qu'on y devine */
  for(let i=0;i<7;i++){const a=Math.PI*(1-(i+.06)/7),b=Math.PI*(1-(i+.94)/7),m=(a+b)/2;LB.pierre(c,(u,v)=>{const t=lp(a,b,u),R=lp(9,12.2+(i===3?.8:0),v);return[Z*Math.cos(t)*R,Z*(-111-Math.sin(t)*R*1.12)]},Z*5,Z*3.2,cl(.4+.3*Math.cos(m)*d+(q()-.5)*.1),q,d,O)}
  for(const s of [-1,1])for(let i=0;i<3;i++)LB.pierre(c,(u,v)=>{const w=3.2+(i%2);return[Z*(s>0?9+w*u:-9-w*(1-u)),Z*(-93.6-5.8*i-5.4*v)]},Z*3.4,Z*5.6,cl(.4+.28*s*d+(q()-.5)*.1),q,d,O);
  c.restore();c.save();c.scale(Z,Z);c.fillStyle=ton(C.mur,.72);c.fill(new Path2D(SPIB(9,-93)));c.clip(new Path2D(SPIB(9,-93)));c.fillStyle=ton(C.mur,.1);c.fillRect(d>0?-1:-10,-124,11,32);c.translate(d*2.2,1.4);c.fillStyle=C.fond;c.fill(new Path2D(SPIB(8.6,-90)));c.fillStyle=ton(C.mur,.2);cloche6(c,0);c.restore();
  c.save();c.clip(M);
  /* le toit : rangs d'ardoises sur sa courbe, la neige tenue sur le haut, en langues */const pr=v=>{const y=lp(-126,-172,v),u=cl((-128-y)/42);return[Z*(20*(1-u)*(1-u)+12*u*(1-u)+1.5*u*u),Z*y]},NR=11;
  for(let j=0;j<NR;j++){const A=pr(j/NR),D=pr((j+1.15)/NR),m=Math.max(3,Math.round(A[0]/6.5)),cu=A[0]*.09;for(let i=-1;i<m;i++){const o=j%2?.5:0,a=Math.max(-PI2,-PI2+Math.PI*(i+o)/m),b=Math.min(PI2,-PI2+Math.PI*(i+o+1)/m);if(b<=a)continue;const M_=(a+b)/2,G=(t,p,s)=>[p[0]*Math.sin(t),p[1]+cu*s*Math.cos(t)],p=[G(a,A,1),G((a+b)/2,A,1.35),G(b,A,1),G(b,D,.7),G(a,D,.7)],nv=j/NR>.52+.2*Math.sin(M_*4+(sd||3))+.12*Math.sin(M_*9),k=cl(jour(M_)+(q()-.5)*(nv?.1:.2));poly(c,p,ton(nv?C.neige:C.toit,k));if(!nv)line(c,p.slice(0,3),'rgba(4,2,16,.5)',1)}}
  {const L=[];for(let i=0;i<=12;i++)L.push([(-20+40*i/12)*Z,(-124.4-.9*q())*Z]);for(let i=0;i<12;i++)if(q()<.8)poly(c,[L[i],L[i+1],[L[i+1][0],-127.4*Z],[L[i][0],-127.8*Z]],ton(C.neige,cl(.1+.85*jour((i/11*2-1)*1.4))))}
  c.restore();
  /* le jour accroche l'arête par endroits */for(let y=-6;y>-78;){const l=4+9*q();if(q()<.7){const w=v=>Z*(20.6-6*(-v-7)/73);line(c,[[d*w(y),y*Z],[d*w(y-l),(y-l)*Z]],'rgba('+C.lis+','+(.3+.4*q())+')',1.3)}y-=l+1+3*q()}
  c.restore()};
/* la cloche d'une Flèche, dans son ouverture : joug, épaules rondes, lèvre évasée, battant ; a : son balancement */
const cloche6=(c,a)=>{c.fillRect(-9,-119.4,18,1.9);c.save();c.translate(0,-117.8);c.rotate(a);c.beginPath();c.moveTo(-1.6,0);c.quadraticCurveTo(0,-1.2,1.6,0);c.quadraticCurveTo(3.7,1.4,4,5.4);c.quadraticCurveTo(4.3,9.8,6.9,12.6);c.quadraticCurveTo(0,14.4,-6.9,12.6);c.quadraticCurveTo(-4.3,9.8,-4,5.4);c.quadraticCurveTo(-3.7,1.4,-1.6,0);c.fill();c.beginPath();c.arc(-Math.sin(a*1.6)*7,14.4,1.5,0,TAU);c.fill();c.restore()};
/* la même ouverture quand elle répond : la lumière au fond, ses joues chaudes, la cloche à contre-jour qui se balance (a), son arête dorée. Repère posé en (x, by - 8e), à l'échelle e */
const SPIL={};const spireSonne=(c,a,d)=>{const g=SPIL.g||(SPIL.g=[new Path2D(SPIB(9,-93)),new Path2D(SPIB(7.6,-93))]);c.fillStyle=lg(c,0,-122,0,-93,[[0,'#8a4430'],[1,'#e08a48']]);c.fill(g[0]);c.save();c.clip(g[0]);c.translate(d*1.2,.6);const h=c.createRadialGradient(0,-104,1,0,-104,19);h.addColorStop(0,'#fff3cc');h.addColorStop(.4,'#ffd488');h.addColorStop(1,'#ee9648');c.fillStyle=h;c.fill(g[1]);c.fillStyle='#4a2330';cloche6(c,a);
  c.translate(0,-117.8);c.rotate(a);c.strokeStyle='rgba(255,214,140,.9)';c.lineWidth=.9;c.lineCap='round';c.beginPath();c.moveTo(-2.4,2);c.quadraticCurveTo(-3.4,6.4,-5.6,11.4);c.moveTo(-3.6,8.8);c.lineTo(3.6,8.8);c.stroke();c.restore()};
return{spire,spireSonne,nue,mer,rang,dessus,O,FEU,ton,lit,nuit,volute,bouffe,dalle,parapet,breche,BRE,pile,mur,blocs,HORS,gravat,tour,FEN,viaduc,cheminee,versants,mont,sommet,SOM,tas,morceau,moellon,TOUR}})();
