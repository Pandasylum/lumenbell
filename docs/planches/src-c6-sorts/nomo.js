/* ================= Nocthrys et le Monstre, articulés =================
   Mêmes pièces que src-c6-persos (NO, MO, BL), mêmes états de blessure : si un dessin change là-bas, il change ici. Seules les poses sont à nous.
   Les pieds et les mains sont placés dans le décor : un pied posé ne glisse pas quand le corps bouge. */
/* ---- NR : le dragon, debout ou en vol ---- x, alt : corps ; ro : cabré autour des hanches ; hx, hy : tête par rapport à x et au sol ; ha : angle de la tête ; g : gueule ; k : souplesse du cou ;
   nx, ny, fx, fy : pattes proche et lointaine, écart au repos ; kx, ky : hanches ; a1, a2 : ailes ; q : queue ; vol : 0 au sol, 1 en l'air ; oe : œil */
const NR=(()=>{const {coude}=K6;const X0=650,s=.92,REP={x:X0,alt:0,ro:0,hx:-180,hy:-263,ha:-.12,g:.12,k:1,nx:0,ny:0,fx:0,fy:0,kx:0,ky:0,a1:0,a2:0,q:0,vol:0,oe:1,ti:0,mb:0};
const PV=[196,-90],geo=(P,t)=>{const ca=Math.cos(P.ro),sa=Math.sin(P.ro),Y=GY-P.alt,b=Math.sin(t*1.05)*4,W=(x,y)=>{const a=x-PV[0],d=y-PV[1];return[P.x+s*(PV[0]+a*ca-d*sa),Y+s*(PV[1]+a*sa+d*ca)]},L=(x,y)=>{const a=(x-P.x)/s-PV[0],d=(y-Y)/s-PV[1];return[PV[0]+a*ca+d*sa,PV[1]-a*sa+d*ca]},H=[P.x+P.hx+3*Math.sin(t*.7),GY+P.hy+3*Math.sin(t*1.05-.5)],r=P.ha,tm=(x,y)=>[H[0]+s*1.05*(x*Math.cos(r)-y*Math.sin(r)),H[1]+s*1.05*(x*Math.sin(r)+y*Math.cos(r))];
  return{b,W,L,H,gueule:tm(-118,22),oeil:tm(-55,-15),coeur:W(120,-166),dos:W(40,-300),plaie:W(-40,-190),Y}};
/* même articulation que NO (épaule, tibia, coude, pied) */
const KN=[-4,74],AN=[-14,166],membre=(c,P,S,F,ap)=>{const k=.98,l1=Math.hypot(...KN)*k,l2=Math.hypot(AN[0]-KN[0],AN[1]-KN[1])*k,d=Math.hypot(F[0]-S[0],F[1]-S[1]),m=Math.min(1,(l1+l2-.3)/d),G=[S[0]+(F[0]-S[0])*m,S[1]+(F[1]-S[1])*m],A=coude(S,G,l1,l2,-1),Z=coude(S,G,l1,l2,1),E=A[0]>Z[0]?A:Z,an=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0]),r1=an(S,E)-an([0,0],KN),r2=an(E,G)-an(KN,AN),q=(L,p,o,a)=>{c.save();c.translate(...p);c.rotate(a);c.scale(k,k);c.translate(-o[0],-o[1]);pose(c,L);c.restore()};q(P[0],S,[0,0],r1);q(P[1],E,KN,r2);q(P[2],E,KN,(r1+r2)/2);q(P[3],G,AN,ap||0)};
function draw(c,P,t,o){o=o||{};const G=geo(P,t),{b,L}=G,bl=o.bl||0,Q=NO.Q,bt=Math.sin(t*1.4),v=P.vol;
  /* ombre */{const h=cl(P.alt/260);c.fillStyle=`rgba(5,3,10,${.55*(1-.55*h)})`;c.beginPath();c.ellipse(P.x+s*70,GY+3,s*300*(1-.3*h),11*(1-.2*h),0,0,TAU);c.fill()}
  c.save();c.translate(P.x,G.Y);c.scale(s,s);c.translate(...PV);c.rotate(P.ro);c.translate(-PV[0],-PV[1]);
  NO.aile(c,[34,-232+b],{t,a:-.8+.09*bt*(1-v)+P.a2+(bl?.08:0),mir:-1,k:.98,far:1,dech:.3,vn:1,tp:-.1+P.a2*.35,trou:bl});
  NO.echine(c,[[236,-120+b],[330,-70+P.q*.2],[400,-30+8*bt+P.q*.65],[452+10*bt,-120+12*Math.sin(t*1.4-1)+P.q]],13,34,4,{v:.22,cr:-1});
  /* pattes : posées dans le décor au sol, repliées sous lui en vol */
  const f0=[-49.6,-19],n0=[24,-17],ft=(q,dx,dy,air)=>{const p=L(X0+s*q[0]+dx,GY+s*q[1]-dy);return[lp(p[0],air[0],v),lp(p[1],air[1],v)]},pl=d=>-.55*cl(d/60)-P.ro*(1-v)-.6*v;
  membre(c,Q.patte2,[-34,-184+b*.4],ft(f0,P.fx,P.fy,[-96,-74+6*bt]),pl(P.fy));
  pose(c,Q.corps||Q[bl?'corps1':'corps0'],0,b);if(bl){c.save();c.translate(120,-166+b);BL.ouverte(c,Q.flanc,t);c.restore()}
  {const h=L(X0+s*196+P.kx,GY-s*70-P.ky);pose(c,Q.cuisse,lp(h[0],200,v),lp(h[1],-96,v)+b*.3,-P.ro*(1-v)+.42*v)}
  NO.aile(c,[104,-226+b],{t:t+.3,a:-.72+.1*Math.sin(t*1.4-.25)*(1-v)+P.a1+(bl?.2:0),k:1,dech:.35,vn:1,tp:P.a1*.35+(bl?.12:0),B:[222,-186+b],...(bl?{cas:{1:.46},trou:1}:0)});
  if(o.cav)o.cav(c,b);const H=L(...G.H);
  const cl2=()=>{const d=Math.hypot(H[0]+18,H[1]+186),k=P.k*lp(1,.25,cl((d-210)/190)),C=[[-18,-186+b],[-108+30*(1-k),-196+b-10*(1-k)],[H[0]+126*k+40*(1-k),H[1]-66*k],[H[0]+18*Math.cos(P.ha-P.ro),H[1]+6+18*Math.sin(P.ha-P.ro)]];return C},C=cl2();G.L=C.map(p=>G.W(...p));
  membre(c,Q.patte,[38,-180+b*.4],ft(n0,P.nx,P.ny,[-34,-62-6*bt]),pl(P.ny));
  NO.echine(c,C,11,52,27,{v:.36,cr:1,nu:bl&&[3,4,5]});if(bl){const p=bz(C,.4),q=bz(C,.44);c.save();c.translate(...p);c.rotate(Math.atan2(q[1]-p[1],q[0]-p[0]));BL.ouverte(c,Q.nuque,t,{ph:.6});c.restore()}
  c.save();c.translate(...bz(C,.2));c.rotate(.25);NO.plaie(c);c.restore();
  const q=bz(C,.52),col=[q[0]+38,q[1]+8];chaine(c,[[q[0]-40,q[1]-8],[q[0]-26,q[1]+22],[q[0]+20,q[1]+30],[q[0]+42,q[1]+2]],8,9,.5);VH.anneau(c,q[0]-6,q[1]+40+2*Math.sin(t),17,.1*bt);
  if(!o.sansL)MO.lie(c,36,-262+b,t,.95,col,bl);G.lie=G.W(36,-330);G.col=G.W(...col);
  NO.face(c,H,P.ha-P.ro,1.05,t,{g:P.g,oe:P.oe,bl});c.restore();return G}
/* à terre : le corps reste couché, seuls le cou et la tête obéissent encore. x, tête (hx, hy, ha), gueule, œil */
const RS_={x:882,hx:-201,hy:-31,ha:.03,g:.08,oe:.55,q:0};
function sol(c,P,t,o){o=o||{};const z=.85,b=Math.sin(t*1.05)*2.5,bt=Math.sin(t*1.4),Q=NO.Q,Y=GY-4;c.save();c.translate(P.x,Y);c.scale(z,z);c.fillStyle='rgba(5,3,10,.55)';c.beginPath();c.ellipse(10,3,300,12,0,0,TAU);c.fill();
  c.save();c.translate(60,62);NO.aile(c,[70,-226],{t:t*.5,a:-.35+.03*bt,k:.9,far:1,dech:1.3,vn:0,ouv:.7,trou:1});NO.echine(c,[[236,-120+b],[330,-90],[390,-66],[446,-72+4*bt+P.q]],13,34,4,{v:.2,cr:-1});membre(c,Q.patte2,[-34,-184+b*.4],[-124,-74]);pose(c,Q.corps,0,b);c.save();c.translate(120,-166+b);BL.ouverte(c,Q.flanc,t);c.restore();pose(c,Q.cuisse,196,-112);membre(c,Q.patte,[38,-180+b*.4],[-62,-72]);c.restore();
  const H=[P.hx/z,P.hy/z+b*.3],up=cl((-H[1]-34)/150),L=[[34,-120+b],[-50,-176+b-40*up],[lp(-130,H[0]+110,up),lp(-70,H[1]-50,up)],[H[0]+18,H[1]+4]];NO.echine(c,L,11,50,26,{v:.32,cr:1,nu:[3,4,5]});{const p=bz(L,.4),q=bz(L,.44);c.save();c.translate(...p);c.rotate(Math.atan2(q[1]-p[1],q[0]-p[0]));BL.ouverte(c,Q.nuque,t,{ph:.6});c.restore()}
  c.save();c.translate(...bz(L,.24));c.rotate(.5);NO.plaie(c);c.restore();const q=bz(L,.56),col=[q[0]-8,q[1]-14];chaine(c,[[q[0]-30,q[1]-38],[q[0]-12,q[1]-6],[q[0]+4,q[1]+20],[q[0]-14,q[1]+38]],8,8,.5);VH.anneau(c,q[0]-26,q[1]+42,17,.1);
  NO.face(c,H,P.ha,1.05,t,{g:P.g,oe:P.oe,bl:1});
  const A=NO.aile(c,[176,-160+b],{t:t*.6,a:-2.3+.02*bt,k:.96,dech:1.3,vn:1,pli:.1,dgs:[1.9,1.6,1.3,1],dl:1.02,B:[206,-30],cas:{1:.46},trou:1});if(o.dev)o.dev(c,b,A.W,col);c.restore();const W=(x,y)=>[P.x+x*z,Y+y*z];return{col:W(...col),flanc:W(180,-104),nuque:W(...bz(L,.42)),tete:W(...H)}}
return{REP,RS:RS_,X0,geo,draw,sol}})();
/* ---- MR : le Monstre ---- x ; alt ; ro penché du buste ; de : bassin abaissé ; hx, hy main lointaine, nx, ny main proche (par rapport à x et au sol) ; p1, l1, p2, l2 pieds (écart, levée) ;
   w ailes levées ; f repli des ailes devant lui (0 à 1) ; ra tête ; cri ; f1, f2 doigts ; hum œil humain ; oe œil de la poitrine ; ve doigts dressés */
const MR=(()=>{const {coude,galon}=K6;const X0=640,s=.9,{ouverte,fuit}=BL,REP={x:X0,alt:0,ro:0,de:0,hx:-171,hy:-124,nx:115,ny:-95,p1:0,l1:0,p2:0,l2:0,w:0,f:0,ra:0,cri:0,f1:.45,f2:.5,hum:0,oe:0,a1:0,a2:0,vol:0,td:0};
const os=(c,L,A,Z,l)=>pose(c,L,A[0],A[1],Math.atan2(Z[1]-A[1],Z[0]-A[0]),Math.hypot(Z[0]-A[0],Z[1]-A[1])/l,1);
const geo=(P,t)=>{const hy=P.de,ca=Math.cos(P.ro),sa=Math.sin(P.ro),Y=GY-P.alt,b=Math.sin(t*1.15)*3.6,B=(x,y)=>[P.x+s*(x*ca-(y+150)*sa),Y+s*(-150+hy+x*sa+(y+150)*ca)],I=(x,y)=>{const a=(x-P.x)/s,d=(y-Y)/s+150-hy;return[a*ca+d*sa,-a*sa+d*ca-150]};return{b,B,I,Y,coeur:B(2,-238+b),tete:B(-20,-330+b),oeilH:B(-33,-336+b)}};
function draw(c,P,t,o){o=o||{};const N=o.bl||0,q=VH.Q,Q=MO.Q,G=geo(P,t),{b,I}=G,bt=Math.sin(t*1.25),R=.5+.5*Math.sin(t*1.15),hy=b*.45+P.de,cri=P.cri,v=P.vol;
  {const h=cl(P.alt/200);c.fillStyle=`rgba(5,3,10,${.6*(1-.5*h)})`;c.beginPath();c.ellipse(P.x+5+(P.p1+P.p2)*.4,GY+3,119*(1-.25*h),10,0,0,TAU);c.fill()}
  c.save();c.translate(P.x,G.Y);c.scale(s,s);if(!o.nu)lueur(c,0,-230,300,.2);const haut=()=>{c.save();c.translate(0,-150+P.de);c.rotate(P.ro);c.translate(0,150)};
  const cas2=N>1?{cas:{0:.4,2:.62}}:0,cas1=N>0?{cas:N>1?{0:.62,1:.4,2:.5}:{1:.42}}:0,ouv=()=>{NO.aile(c,[-20,-286+b],{t,a:-.3+.08*bt-P.w+(N>1?.3:0),mir:-1,k:.78,far:1,dech:.7,vn:1,B:[-40,-190],tp:-P.w*.4,trou:N>0,...cas2});NO.aile(c,[40,-286+b],{t:t+.3,a:-.28+.08*Math.sin(t*1.25-.25)-P.w*(N?.75:1)+(N?.32:0),k:.82,dech:.8,vn:1,B:[60,-180],tp:-P.w*.4+(N?.15:0),trou:N>0,...cas1})};
  haut();if(P.f<.5)ouv();c.restore();
  const Lg=(H,K,J,F,dx,li,f)=>{/* au sol, le pied reste où il est posé */const a=(X0+dx-P.x)/s,F1=[lp(F[0]+a,F[0]*.7+22,v),lp(P.alt/s-li,-34+(f?6:0),v)],dX=F1[0]-F[0],K1=[K[0]+dX*.35-li*.35,K[1]+hy*.5-li*.55-(v?14*v:0)],J1=[J[0]+dX*.82,J[1]-li*.8+(P.alt/s)*(1-v)-30*v],ap=-.5*cl(li/40)-.5*v;pose(c,Q['pd'+f],F1[0],F1[1],ap);os(c,Q['mt'+f],J1,[F1[0],F1[1]-10],38);os(c,Q['tb'+f],K1,J1,60);os(c,Q['cs'+f],H,K1,62)};
  Lg([-22,-148+hy],[-62,-98],[-38,-40],[-50,-10],P.p1,P.l1,1);Lg([38,-148+hy],[42,-92],[77,-42],[64,-10],P.p2,P.l2,0);
  if(N>0){c.save();c.translate(42,-116+hy);c.rotate(-.12);ouverte(c,Q.cuis,t,{ph:.8});c.restore()}
  haut();const lH=(A,k)=>{const p=I(P.x+A[0],GY+A[1]-P.alt*0);return[p[0],p[1]]},
  bras1=()=>{const S=[-84,-268+b],H=lH([P.hx+4*Math.sin(t*.8),P.hy+5*Math.sin(t*1.15-.5)]),E=coude(S,H,92,90,-1),a=Math.atan2(H[1]-E[1],H[0]-E[0]),d=Math.hypot(H[0]-S[0],H[1]-S[1]),m=Math.min(1,181/d),Z=[S[0]+(H[0]-S[0])*m,S[1]+(H[1]-S[1])*m];os(c,Q.br1,S,E,92);main(c,Z[0],Z[1],a+P.a1,1,{v:.34,m:'chair',g:'obs',k:2.1,L:1.35,G:15,ep:1.05,f:P.f1,e:.85,t});os(c,Q.av1,E,Z,90);G.m1=G.B(...Z)};
  if(!o.dev1)bras1();pose(c,Q.torse,0,b);c.restore();
  pose(c,Q.lamb,6,-146+hy,.04*Math.sin(t*.9)-P.ro*.4,.8);piece(c,`M-40 ${-162+hy}Q6 ${-146+hy} 54 ${-162+hy}L50 ${-140+hy}Q8 ${-124+hy} -36 ${-140+hy}Z`,.34,{w:3});galon(c,[[-36,-141+hy],[8,-126+hy],[50,-141+hy]],2,.5);VH.eteinte(c,-29,-143+hy,t,.98);
  haut();{const Y=b;if(N>1){pose(c,Q.flc,0,Y);c.save();c.translate(46,-213+Y);c.scale(.88,1);ouverte(c,Q.torx,t);c.restore()}const Pz=[[-40,-306],[40,-306],[32,-250],[20,-206],[6,-176],[-10,-206],[-32,-250]].map(z=>[z[0],z[1]+Y]);poly(c,Pz,T('ombre',.01));c.save();c.beginPath();Pz.forEach((z,i)=>i?c.lineTo(...z):c.moveTo(...z));c.clip();const g=c.createRadialGradient(0,-246+Y,4,0,-246+Y,74);g.addColorStop(0,T('lum',.34+.1*R+.3*P.oe));g.addColorStop(.45,T('lum',.06+.14*P.oe));g.addColorStop(1,T('ombre',.02));c.fillStyle=g;c.fillRect(-60,-310+Y,120,150);for(let i=0;i<4;i++)tent(c,-12+i*9,-172+Y,-1.57+(i-1.5)*.12,140,9,{t,amp:.26,ph:i*1.6,curl:.2*(i%2?1:-1),v:.4,suc:i%2?1:-1,min:3,eff:.35});c.restore();
    K6.oeil(c,2,-238+Y,2.1+.7*P.oe,o.ou==null?K6.cligne(t,5.3,1):o.ou,-.8,.3*Math.sin(t*.9)*(1-P.oe),.06);lueur(c,2,-238+Y,46+60*P.oe,.3+.25*R+.3*P.oe);const e=.03*R+.05*cri+.09*P.oe;pose(c,q.cgB,-22-6*P.oe,20+Y,-.05-e,1.27);if(N>1)pose(c,Q.pan,66,-184+Y,.26+.1*Math.sin(t*1.9));else{pose(c,q.cdB,26+6*P.oe,20+Y,.05+e,1.27);c.save();c.translate(58,-222+Y);c.scale(1.25,1.25);ouverte(c,Q.cote,t,{ph:1});c.restore()}}
  pose(c,N>1?Q.eb1:Q.eo1,-86,-288+b*1.1,-.12-.05*cri);
  const tete=()=>{c.save();c.translate(-20+Math.sin(t*.6)*2,-288+b*1.25);c.rotate(-.02+.035*Math.sin(t*.8)-.09*cri+P.ra);c.scale(1.45,1.45);piece(c,'M-10 -14L22 -20L34 10L-14 12Z',.22,{r:'chair',t:0,w:3});pose(c,Q['cornes'+N]);VH.visage(c,t,{st:2,mu:1,lum:0,cour:1,bl:N,lb:1.25,oe:1,clos:0});/* l'œil encore humain */const h=P.hum;c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.arc(-8.6,-32.9,.8+.7*h,0,TAU);c.fill();if(h>0){lueur(c,-8.6,-32.9,30*h,.55*h,'255,226,178')}c.restore()},
  bras2=()=>{const mo=N>1,S=[mo?95:92,(mo?-256:-266)+b],H=lH([P.nx+4*Math.sin(t*.7),P.ny+5*Math.sin(t*1.15-.4)]),E=coude(S,H,94,92,-1),a=Math.atan2(H[1]-E[1],H[0]-E[0]),d=Math.hypot(H[0]-S[0],H[1]-S[1]),m=Math.min(1,185/d),Z=[S[0]+(H[0]-S[0])*m,S[1]+(H[1]-S[1])*m];os(c,Q.br0,S,E,92);main(c,Z[0],Z[1],a+P.a2,1,{v:.44,m:'chair',g:'obs',k:2.3,L:1.35,G:15,ep:1.05,f:P.f2,e:mo?.35:.8,t});c.save();c.translate(...E);c.rotate(a);c.scale(Math.hypot(Z[0]-E[0],Z[1]-E[1])/90,1);pose(c,Q.av0);c.restore();if(N>0){c.save();c.translate(...E);c.rotate(a);pose(c,N>1?Q.fel2:Q.fel1);c.restore()}G.m2=G.B(...Z)};
  const ep=()=>pose(c,N>0?Q.eb0:Q.eo0,90,(N>1?-282:-290)+b*1.1,(N>1?.24:.1)+.05*cri);
  /* bras proche tendu devant : la tête passe derrière lui */if(P.td>.5){bras2();ep();tete()}else if(P.nx<-30){tete();bras2();ep()}else{bras2();ep();tete()}
  if(o.dev1)bras1();
  /* ailes refermées devant lui, en rempart */if(P.f>=.5){const f=(P.f-.5)*2,z=(a,b2)=>lp(a,b2,f),W_={dech:.5,vn:1,dl:1.02,trou:N>0};NO.aile(c,[-80,-284+b],{...W_,t:t+.4,a:z(-.6,-1.5),mir:-1,k:z(.9,1.06),pli:z(0,-1.62),dgs:[z(1.5,2.1),z(1.35,1.84),z(1.2,1.58),z(1.05,1.32)],B:[-70,-90],...cas2});NO.aile(c,[84,-284+b],{...W_,t,a:z(-.6,-1.36),k:z(.9,1.1),pli:z(0,-1.7),dgs:[z(1.5,2.12),z(1.35,1.84),z(1.2,1.56),z(1.05,1.28)],B:[84,-90],...cas1});pose(c,N>1?Q.eb1:Q.eo1,-86,-288+b*1.1,-.12);ep()}
  c.restore();c.restore();return G}
return{REP,X0,geo,draw}})();
