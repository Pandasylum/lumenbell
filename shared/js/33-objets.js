/* ---------- LB.objets : les objets du décor, taillés dans le bois commun ----------
   Kevin, 27 déc. 2026, devant la trappe et la poulie : « Parfait, faut regarder tout le décors sous cet oeil, hublot, petit anneau dans les coins ». Un seul dessin par objet ; chaque lieu prête ses matières (LB.bois.de) et sa lumière.
   LB.objets({bois, metal, corde, lum}) : trois trousses de LB.bois.de (corde : ses gammes de bois sont celles du chanvre), lum : [x, y] vers la lumière.
   Tout se cuit dans un calque ; v : clarté, s : graine. */
LB.objets=o=>{const {TAU,cl,lp,rn,poly}=LB.vol,PI=Math.PI,B=o.bois,M=o.metal,C=o.corde||o.bois,pose=LB.bois.pose,nl=Math.hypot(...(o.lum||[.5,-.8])),LX=(o.lum||[.5,-.8])[0]/nl,LY=(o.lum||[.5,-.8])[1]/nl;
const NUIT=a=>'rgba(3,6,11,'+a+')',trait=(c,P,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()};
/* une bague de métal : k0, k1 rayons, g(angle) la clarté */
const bague=(c,x,y,r0,r1,g,F)=>{const N=44;for(let i=0;i<N;i++){const a=i/N*TAU,b=(i+1.15)/N*TAU,m=(a+b)/2,q=(e,r)=>[x+Math.cos(e)*r,y+Math.sin(e)*r];poly(c,[q(a,r0),q(a,r1),q(b,r1),q(b,r0)],F(g(m),1,q(m,(r0+r1)/2)))}};
/* cordage commis : P sa ligne, w sa grosseur ; ses torons tournent */
const corde=(c,P,w,v,s)=>{c.save();c.lineCap='round';c.lineJoin='round';trait(c,P.map(p=>[p[0]+w*.3,p[1]+w*.5]),NUIT(.42),w*1.25);trait(c,P,C.W(v-.28,1,P[0]),w);let q=0;const r=rn(s*7+3);for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],h=Math.hypot(b[0]-a[0],b[1]-a[1])||1,t=[(b[0]-a[0])/h,(b[1]-a[1])/h],n=[-t[1],t[0]],g=n[0]*LX+n[1]*LY>0?1:-1;while(q<h){const x=a[0]+t[0]*q,y=a[1]+t[1]*q,e=(k,d)=>[x+n[0]*w*k*g+t[0]*w*d,y+n[1]*w*k*g+t[1]*w*d];trait(c,[e(-.34,-.34),e(.34,.3)],C.W(v+.04+.1*(r()-.5),1,[x,y]),w*.36);trait(c,[e(.02,.02),e(.32,.3)],C.W(v+.3,.85,[x,y]),w*.16);q+=w*.58}q-=h}c.restore()};
/* un hublot : bague de bois, collerette de bronze boulonnée, fût dans l'épaisseur de la coque, verre bombé. V : point de fuite ; vue(c, x, y, r) peint le dehors */
const hublot=(c,x,y,r,v,s,h)=>{const g=rn(s*13+5),dx=(h.V[0]-x)*.011,dy=(h.V[1]-y)*.011,n=e=>Math.cos(e)*LX+Math.sin(e)*LY;
 for(const [k,a] of [[1.34,.16],[1.27,.24],[1.21,.34]]){c.fillStyle=NUIT(a);c.beginPath();c.ellipse(x-LX*r*.12,y+r*.14,r*k,r*k,0,0,TAU);c.fill()}
 for(let i=0;i<5;i++){const a=i/5*TAU+.5,b=(i+1)/5*TAU+.48;B.planche(c,(u,z)=>{const e=lp(a,b,u),q=r*lp(1.2,.92,z);return[x+Math.cos(e)*q,y+Math.sin(e)*q]},r*1.4,r*.3,v+.02+.12*n((a+b)/2),s*5+i,{j:n((a+b)/2)>0?0:1,noeud:0})}
 c.fillStyle=NUIT(.5);c.beginPath();c.arc(x-LX*1.2,y+1.8,r*1.03,0,TAU);c.fill();
 bague(c,x,y,r*.9,r,e=>v+.04+.34*n(e),M.M);bague(c,x,y,r*.76,r*.915,e=>v+.09+.07*n(e)+.05*Math.sin(e*7+s),M.M);bague(c,x,y,r*.68,r*.775,e=>v+.02-.3*n(e),M.M);
 /* la patine : vert-de-gris dans les creux, coups */for(let i=0;i<26;i++){const e=g()*TAU,q=r*(.77+.15*g());c.fillStyle=i%3?'rgba(66,126,106,'+(.16+.2*g())+')':NUIT(.3);c.beginPath();c.ellipse(x+Math.cos(e)*q,y+Math.sin(e)*q,.6+1.5*g(),.4+.6*g(),e+PI/2,0,TAU);c.fill()}
 {const e0=Math.atan2(LY,LX);c.lineCap='round';c.strokeStyle=M.M(v+.62,.85,[x+LX*r,y+LY*r]);c.lineWidth=1.1;c.beginPath();c.arc(x,y,r*.965,e0-.8,e0+.7);c.stroke();c.lineWidth=.7;c.beginPath();c.arc(x,y,r*.965,e0+.95,e0+1.25);c.stroke()}
 for(let i=0;i<8;i++){const e=(i+.5)/8*TAU;M.clou(c,x+Math.cos(e)*r*.845,y+Math.sin(e)*r*.845,r*.072,v+.1,s*3+i,0)}
 /* le fût, qu'on voit du côté opposé au point de fuite, puis le verre dans son cercle */
 const R=r*.69,X=x+dx,Y=y+dy,q=R*.93;c.save();c.beginPath();c.arc(x,y,R,0,TAU);c.clip();c.fillStyle='#05090d';c.fillRect(x-r,y-r,2*r,2*r);for(let i=0;i<30;i++){const a=i/30*TAU,b=(i+1.2)/30*TAU,m=(a+b)/2,k=.16+.3*Math.max(0,-Math.cos(m))+.16*Math.max(0,Math.sin(m));poly(c,[[x+Math.cos(a)*R,y+Math.sin(a)*R],[x+Math.cos(b)*R,y+Math.sin(b)*R],[X+Math.cos(b)*q,Y+Math.sin(b)*q],[X+Math.cos(a)*q,Y+Math.sin(a)*q]],B.W(v*.5+k,1))}
 c.save();c.beginPath();c.arc(X,Y,q,0,TAU);c.clip();h.vue(c,X,Y,q);
 /* le verre : le bord s'assombrit, le sel mange le bas, deux reflets courbes, des gouttes */
 {const z=c.createRadialGradient(X,Y,q*.55,X,Y,q);z.addColorStop(0,'rgba(4,22,30,0)');z.addColorStop(1,'rgba(4,22,30,.62)');c.fillStyle=z;c.fillRect(X-q,Y-q,2*q,2*q)}
 for(let i=0;i<20;i++){const e=PI*(.12+.76*g()),k=q*(.8+.2*g());c.fillStyle='rgba(226,250,240,'+(.08+.16*g())+')';c.beginPath();c.ellipse(X+Math.cos(e)*k,Y+Math.sin(e)*k,.8+1.7*g(),.6+.8*g(),e+PI/2,0,TAU);c.fill()}
 c.lineCap='round';for(const [k,a,b,w,f] of [[.74,3.5,4.5,q*.13,.34],[.52,3.7,4.25,q*.07,.26],[.78,.5,.95,q*.07,.2]]){c.strokeStyle='rgba(240,255,250,'+f+')';c.lineWidth=w;c.beginPath();c.arc(X,Y,q*k,a,b);c.stroke()}
 for(let i=0;i<4;i++){const a=X+(g()-.5)*q*1.3,b=Y+(g()-.6)*q,l=2+4*g();c.strokeStyle='rgba(6,34,44,.4)';c.lineWidth=1.2;c.beginPath();c.moveTo(a,b-l);c.lineTo(a+.3,b);c.stroke();c.fillStyle='rgba(238,255,250,.5)';c.beginPath();c.arc(a,b,.55,0,TAU);c.fill()}
 c.restore();bague(c,X,Y,q*.9,q*1.04,e=>v-.02+.24*n(e),M.M);
 /* l'ombre que la collerette jette dans le fût */c.strokeStyle=NUIT(.5);c.lineWidth=2.4;c.beginPath();c.arc(x,y,R,PI*1.05,PI*1.95);c.stroke();c.restore();
 /* la charnière et l'écrou à oreilles */{const a=x-r*1.02,b=x+r*1.02;for(const e of [-.2,.2])M.bande(c,pose([[a-3.4,y+r*e-2.6],[a+3.4,y+r*e-2.6],[a+3.4,y+r*e+2.6],[a-3.4,y+r*e+2.6]]),6,7,v+.08,s+9,{ep:[.5,1.1]});M.tige(c,[[a,y-r*.36],[a,y+r*.36]],2.4,v+.12);M.tige(c,[[b-3,y],[b+3.4,y]],3.2,v+.05);M.tige(c,[[b+1.6,y-4.4],[b+2.6,y],[b+1.6,y+4.4]],2.3,v+.2)}};
/* une échelle appuyée au bordé : deux montants à deux faces, des barreaux pris dans leurs mortaises ; H = [xa, xb, haut, bas, décalage au pied], ab : barreaux absents, cas : barreau cassé */
const echelle=(c,E,v,s,ab,cas)=>{const [xa,xb,y0,y1,d]=E,l=8,n=11,at=(x,y)=>x+d*(y-y0)/(y1-y0),py=(y1-y0)/12.1,mt=x=>[[x-l/2,y0],[x+l/2,y0],[at(x+l/2,y1),y1],[at(x-l/2,y1),y1]];
 for(const [k,a] of [[10,.2],[7,.34]])for(const x of [xa,xb])poly(c,mt(x).map(q=>[q[0]+k,q[1]+k*.4]),NUIT(a));
 for(let i=0;i<n;i++){const y=y0+py*(i+.75),a=at(xa,y),b=at(xb,y),A=a+l/2-1,Z=b-l/2+1;if(ab.includes(i)){for(const [x,g] of [[A-1.5,1],[Z-1.5,0]]){c.fillStyle=NUIT(.85);c.fillRect(x,y-2.4,3,5.4);c.fillStyle=B.W(v+.3,.7,[x,y]);c.fillRect(x,y+3,3,.8)}}
  const br=(x0,x1,bout)=>{c.fillStyle=NUIT(.4);c.fillRect(x0+3,y+4,x1-x0,3.4);const P=bout?null:LB.bois.rectP(x0,y-2.8,x1-x0,6);if(P)B.planche(c,P,x1-x0,6,v+.05,s+i*3,{noeud:0,bom:1.6});else{const Q=[[x0,y-2.8],[x1-5,y-2.6],[x1+4,y-.6],[x1-3,y+.2],[x1+1,y+1.4],[x1-6,y+3.2],[x0,y+3.2]];c.save();c.beginPath();Q.forEach((q,j)=>j?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.clip();B.planche(c,LB.bois.pose([[x0,y-2.8],[x0,y+3.2],[x1+5,y+3.2],[x1+5,y-2.8]]),24,6,v+.05,s+i,{noeud:0});c.restore();trait(c,[[x1-5,y-2.6],[x1+4,y-.6],[x1-3,y+.2],[x1+1,y+1.4]],B.W(v+.22,.7,[x1,y]),.7)}};
  if(i===cas)br(A,A+13,1);else if(!ab.includes(i))br(A,Z)}
 for(const [x,g] of [[xa,1],[xb,2]]){const Q=mt(x);B.planche(c,pose([Q[1],[Q[1][0]+3,y0],[Q[2][0]+3,y1-1],Q[2]]),y1-y0,3,v-.2,s+7,{net:1,noeud:0});B.planche(c,pose([Q[0],Q[1],Q[2],Q[3]]),y1-y0,l+3,v+.03,s+40*g,{j:0,noeud:1,bom:.8});for(let i=0;i<n;i++)if(!ab.includes(i)){const y=y0+py*(i+.75);B.clou(c,at(x,y),y,1.3,v+.05,s+i,0)}}};
/* une caisse : Q ses quatre coins de face, R les mêmes au fond ; planches, cadre rapporté, écharpe, clous */
const caisse=(c,Q,R,v,s)=>{const [a,b,d,e]=Q,[,b2,d2]=R,a2=R[0],w=b[0]-a[0],h=e[1]-a[1],P=(x,y)=>[a[0]+x,a[1]+y],F=(x0,y0,x1,y1)=>x1-x0>y1-y0?pose([P(x0,y0),P(x0,y1),P(x1,y1),P(x1,y0)]):pose([P(x0,y0),P(x1,y0),P(x1,y1),P(x0,y1)]),n=4,mp=(p,q,u)=>[lp(p[0],q[0],u),lp(p[1],q[1],u)],dr=b2[0]>b[0]+1;
 /* le dessus, puis le flanc tourné vers le milieu de la salle */if(a2[1]<a[1]-1)for(let i=0;i<3;i++)B.planche(c,pose([mp(a,a2,i/3),mp(a,a2,(i+1)/3),mp(b,b2,(i+1)/3),mp(b,b2,i/3)]),w,16,v+.16,s+i,{j:0});
 const f0=dr?b:a,f1=dr?b2:a2,g0=dr?d:e,g1=dr?d2:R[3];if(Math.abs(f1[0]-f0[0])>1){for(let i=0;i<n;i++)B.planche(c,pose([mp(f0,g0,i/n),mp(f0,g0,(i+1)/n),mp(f1,g1,(i+1)/n),mp(f1,g1,i/n)]),40,h/n,v+.02,s+10+i,{noeud:0,cl:u=>-.1*u});for(const u of [0,.8])B.planche(c,pose([mp(f0,f1,u),mp(f0,f1,u+.2),mp(g0,g1,u+.2),mp(g0,g1,u)]),h,8,v+.1,s+17+u*5,{j:1,noeud:0})}
 for(let i=0;i<n;i++)B.planche(c,F(0,h*i/n+.4,w,h*(i+1)/n-.4),w,h/n,v-.05,s+20+i,{});
 const k=Math.min(9,h*.17),om=(x0,y0,x1,y1)=>{c.fillStyle=NUIT(.45);c.fillRect(a[0]+x0+1.5,a[1]+y0+2,x1-x0,y1-y0)};
 {const D=[P(k*.6,k*.2),P(k*1.5,k*.1),P(w-k*.6,h-k*.2),P(w-k*1.5,h-k*.1)],o_=D.map(q=>[q[0]+1.4,q[1]+2.4]);poly(c,o_,NUIT(.5));B.planche(c,pose([D[0],D[1],D[2],D[3]]),h*1.4,k,v+.08,s+30,{j:1,noeud:0})}
 for(const x of [0,w-k]){om(x,0,x+k,h);B.planche(c,F(x,0,x+k,h),h,k,v+.1,s+31+x,{j:x?1:0,noeud:0})}for(const y of [0,h-k]){om(0,y,w,y+k);B.planche(c,F(0,y,w,y+k),w,k,v+.14,s+33+y,{noeud:0})}
 for(const x of [k*.5,w-k*.5])for(const y of [k*.5,h-k*.5])B.clou(c,a[0]+x-1.6,a[1]+y,1.25,v+.1,s+x+y|0,0),B.clou(c,a[0]+x+1.8,a[1]+y+.8,1.25,v+.1,s+x+y+1|0,0);
 trait(c,[a,b],B.W(v+.45,.8,a),1);trait(c,[b,d],B.W(v+.36,.55,b),.9)};
/* un tonneau : douelles bombées, cercles de fer rivés, fond en retrait. rx rayon au bout, h hauteur */
const tonneau=(c,x,y,rx,h,v,s,l)=>{const ry=rx*.3,n=9,W_=u=>rx*(1+.2*Math.sin(PI*u)),pt=(t,u,k)=>[x+W_(u)*(k||1)*Math.sin(t),y-h*u+ry*(k||1)*Math.cos(t)],lu=t=>(l==null?.2:l)*Math.sin(t)+.1*Math.cos(t)-.24*Math.pow(Math.abs(Math.sin(t)),5);
 for(const [k,a] of [[1.5,.18],[1.28,.3],[1.12,.4]]){c.fillStyle=NUIT(a);c.beginPath();c.ellipse(x+5,y+ry*.6,rx*k,ry*k*.95,0,0,TAU);c.fill()}
 for(let i=0;i<n;i++){const a=-PI/2+PI*i/n,b=a+PI/n,m=(a+b)/2;B.planche(c,(u,z)=>pt(lp(a,b,z),1-u),h*1.15,rx*3.1/n+2,v+lu(m),s+i,{j:m>0?1:0,noeud:i%4===1?1:0,bom:.55})}
 const cercle=(u0,u1,k)=>{const N=20;for(const [d,z] of [[4,.22],[2.4,.4]]){const P=[];for(let i=0;i<=N;i++){const t=-PI/2+PI*i/N,p=pt(t,u0);P.push([p[0],p[1]+d*.5])}trait(c,P,NUIT(z),d)}for(let i=0;i<N;i++){const t=-PI/2+PI*i/N,b=t+PI/N*1.08,m=(t+b)/2,q=z=>[pt(t,lp(u0,u1,z),1.035),pt(b,lp(u0,u1,z),1.035)],A=q(0),Z=q(1),Y=q(.8);poly(c,[A[0],A[1],Z[1],Z[0]],M.M(k+lu(m)*1.3+.05*Math.sin(i*5.1+s),1,A[0]));poly(c,[Y[0],Y[1],Z[1],Z[0]],M.M(k+.3+lu(m),.85,A[0]))}const p=pt(.42,(u0+u1)/2,1.035),q=pt(.6,(u0+u1)/2,1.035);M.clou(c,p[0],p[1],1.25,k+.15,s,0);M.clou(c,q[0],q[1],1.25,k+.15,s+1,0)};
 for(const u of [.06,.27,.66,.87])cercle(u,u+.075,v+.02);
 /* le jable : le bout des douelles, puis le fond un peu plus bas */for(let i=0;i<22;i++){const a=i/22*TAU,b=a+TAU/22*.93,q=(t,k)=>[x+Math.sin(t)*rx*k,y-h+Math.cos(t)*ry*k];poly(c,[q(a,1.01),q(b,1.01),q(b,.84),q(a,.84)],B.W(v+.26+.06*Math.sin(i*4.7+s)+.08*Math.sin(a),1,q(a,1)))}
 c.save();c.beginPath();c.ellipse(x,y-h,rx*.84,ry*.84,0,0,TAU);c.clip();c.fillStyle=B.W(v-.24,1,[x,y-h]);c.fillRect(x-rx,y-h-ry,2*rx,2*ry);c.beginPath();c.ellipse(x,y-h+ry*.36,rx*.82,ry*.82,0,0,TAU);c.clip();for(let i=0;i<4;i++)B.planche(c,pose([[x-rx+i*rx*.5,y-h-ry],[x-rx+(i+1)*rx*.5,y-h-ry],[x-rx+(i+1)*rx*.52,y-h+ry*1.4],[x-rx+i*rx*.52,y-h+ry*1.4]]),rx*2,rx*.5,v+.04,s+20+i,{j:1,noeud:0});c.restore()};
/* un organeau : l'anneau d'amarrage pris dans sa platine, scellé au mur ; il pend. (x, y) son oeil, r le rayon de l'anneau */
const organeau=(c,x,y,r,v,s)=>{M.bande(c,pose([[x-r*.62,y-r*.7],[x+r*.62,y-r*.7],[x+r*.62,y+r*.55],[x-r*.62,y+r*.55]]),r*1.3,r*1.25,v-.06,s,{ep:[r*.12,r*.22]});for(const g of [-1,1])for(const h of [-.42,.28])M.clou(c,x+g*r*.42,y+h*r,Math.max(.7,r*.14),v+.12,s+g+h*10|0,0);
 for(const [k,a] of [[.42,.24],[.22,.38]]){c.strokeStyle=NUIT(a);c.lineWidth=r*.42;c.beginPath();c.arc(x+r*k,y+r*(1+k),r,0,TAU);c.stroke()}
 M.tige(c,Array.from({length:25},(_,i)=>{const e=-PI/2+i/24*TAU;return[x+Math.cos(e)*r*.96,y+r*.98+Math.sin(e)*r]}),r*.36,v+.06);M.tige(c,[[x-r*.24,y-r*.08],[x-r*.16,y+r*.26],[x+r*.16,y+r*.26],[x+r*.24,y-r*.08]],r*.3,v+.16)};
/* une glène : le cordage lové à plat, son bout qui traîne */
const glene=(c,x,y,r,w,v,s)=>{for(const [k,a] of [[1.25,.2],[1.12,.36]]){c.fillStyle=NUIT(a);c.beginPath();c.ellipse(x+3,y+3,r*k+w*.4,r*k*.3+w*.5,0,0,TAU);c.fill()}
 for(const [dy,k0,m] of [[0,1,3],[-w*.72,.94,2]])for(let j=m-1;j>=0;j--){const q=r*k0-j*w*.98;if(q<w*.8)continue;for(const [a,b] of [[PI,TAU],[0,PI]]){const P=[];for(let i=0;i<=22;i++){const t=lp(a,b,i/22);P.push([x+Math.cos(t)*q,y+dy+Math.sin(t)*q*.3])}corde(c,P,w,v+(b===PI?.05:-.08),s+j)}}
 {const P=[];for(let i=0;i<=14;i++){const u=i/14;P.push([x-r*.9-u*r*.75,y+r*.12+Math.sin(u*2.6)*r*.16])}corde(c,P,w*.96,v+.04,s+9)}};
return{corde,organeau,hublot,echelle,caisse,tonneau,glene,bague}};
