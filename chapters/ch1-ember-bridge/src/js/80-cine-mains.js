/* ===== l'intro : ses deux mains passent le parapet (planche docs/planches/c1-defauts.html, validée le 25 décembre). Une vraie main : avant-bras, paume, quatre doigts à trois os et un pouce, tenus par des angles dans la profondeur ===== */
const MAINS=(()=>{const {ez,cl,lerp,sin,cos,choc,TAU}=DEF;
const FO={ombre:'#0c060d',corps:'#21121f',clair:'#41252f',bord:'#e07a3e',veine:'#ff9a42',griffe:'#7d5a55',griffeO:'#2c1822'};
/* angle a : 0 = vers le ciel, PI/2 = vers nous, PI = vers le sol */
const os=(o,l,a,dx)=>{const z=o[2]+l*sin(a);return[o[0]+dx,o[1]-l*cos(a),z]},pr=(o,w)=>{const k=1+o[2]*.0036;return[o[0]*k,o[1]*(1)+o[2]*.1,w*k]};
/* une phalange : fût à deux largeurs, bouts ronds, face éclairée du côté de la lune */
function fut(c,A,B,cols,sel){const [x0,y0,r0]=A,[x1,y1,r1]=B,dx=x1-x0,dy=y1-y0,d=Math.hypot(dx,dy)||.01,nx=-dy/d,ny=dx/d,an=Math.atan2(dy,dx),f=(k,ox,oy,col)=>{c.fillStyle=col;c.beginPath();c.arc(x0+ox,y0+oy,r0*k,an+Math.PI/2,an-Math.PI/2);c.arc(x1+ox,y1+oy,r1*k,an-Math.PI/2,an+Math.PI/2);c.fill()};f(1,0,0,cols[0]);f(.8,-r0*.12,-r0*.16,cols[1]);f(.42,-r0*.3,-r0*.34,cols[2])}
/* une griffe : courbe, épaisse à la base */
function griffe(c,A,B,w,m){const dx=B[0]-A[0],dy=B[1]-A[1],d=Math.hypot(dx,dy)||.01,nx=-dy/d*w,ny=dx/d*w,cx=(A[0]+B[0])/2+m*w*.5,cy=(A[1]+B[1])/2;const p=(k,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(A[0]+nx*k,A[1]+ny*k);c.quadraticCurveTo(cx+nx*k*.9,cy+ny*k*.9,B[0],B[1]);c.quadraticCurveTo(cx-nx*.9,cy-ny*.9,A[0]-nx,A[1]-ny);c.fill()};p(1,FO.griffeO);p(.1,FO.griffe)}
/* la main : W poignet ; pa angle de la paume, f1 f2 f3 plis des doigts, ev écartement, m côté du pouce */
function main(c,W,s,h){const {pa,f1,f2,f3,ev,m}=h,/* du petit doigt à l'index : l'autre main est son miroir, un peu plus serrée */D_=[[-27,20,16,22,8.4],[-9.5,28,21,26,9.8],[8.5,31,23,28,10.6],[26,26,21,25,10]].map(([u,...q],i)=>m>0?[u,...q]:[-u*.96,q[0]*[.94,.97,1,1.05][i],...q.slice(1)]),P0=[0,0,0];
 c.save();c.translate(W[0],W[1]);c.scale(s,s);c.lineJoin='round';
 const pose=()=>{
  const K=D_.map(([u])=>os(P0,40-Math.abs(u)*.16,pa,u)),dos=[[-19,3],[-31,-14*cos(pa)],...K.map(k=>pr(k,0)).map(q=>[q[0],q[1]]).sort((a,b)=>a[0]-b[0]),[31,-14*cos(pa)],[19,3]];
  /* doigts d'abord si la paume est dressée, après si elle est rabattue */
  const doigts=()=>D_.forEach(([u,a,b,g,w],i)=>{const e=(i-1.5)*ev*m,k=K[i],q=(m>0?[1.1,1,.97,1.04]:[1.02,1.06,.98,.94])[i],A1=pa+f1*q,A=os(k,a,A1,e*a*.045),A2=A1+f2*q,B=os(A,b,A2,e*b*.05),A3=A2+f3,C=os(B,g*1.15,A3,e*g*.03),p0=pr(k,w),p1=pr(A,w*.95),p2=pr(B,w*.8),p3=pr(C,0);
    const seg=[[()=>fut(c,p0,p1,[FO.ombre,FO.corps,FO.clair]),(k[2]+A[2])/2],[()=>fut(c,p1,p2,[FO.ombre,FO.corps,FO.clair]),(A[2]+B[2])/2],[()=>griffe(c,p2,p3,w*.78,u<0?-1:1),(B[2]+C[2])/2-2]];seg.sort((x,y)=>x[1]-y[1]).forEach(x=>x[0]());
    /* la braise aux jointures */if(h.br>0){c.strokeStyle=FO.veine;c.globalAlpha*=h.br;c.lineWidth=1.5;c.beginPath();c.moveTo(p1[0]-w*.62,p1[1]+1);c.quadraticCurveTo(p1[0],p1[1]-3.5,p1[0]+w*.62,p1[1]+1);c.stroke();c.globalAlpha/=h.br}});
  const paume=()=>{const L=(k,ox,oy,col)=>{c.fillStyle=col;c.beginPath();const Q=dos.map(p=>[p[0]*k+ox,p[1]*k+oy]);c.moveTo(Q[0][0],Q[0][1]);for(let i=1;i<Q.length-1;i++)c.quadraticCurveTo(Q[i][0],Q[i][1],(Q[i][0]+Q[i+1][0])/2,(Q[i][1]+Q[i+1][1])/2);c.lineTo(Q[Q.length-1][0],Q[Q.length-1][1]);c.quadraticCurveTo(0,14,Q[0][0],Q[0][1]);c.fill()};L(1.02,0,0,FO.ombre);L(.88,-1.5,-2,FO.corps);
   /* tendons, du poignet aux doigts */c.strokeStyle=FO.clair;c.lineWidth=3.4;c.lineCap='round';K.forEach((k,i)=>{const q=pr(k,0);c.beginPath();c.moveTo(q[0]*.42-1,q[1]*.2);c.lineTo(q[0]*.92-1,q[1]*.86);c.stroke()});if(h.br>0){c.globalAlpha=h.br*.9;c.strokeStyle=FO.veine;c.lineWidth=1.6;c.beginPath();c.moveTo(-14,-3);c.lineTo(-5,pr(K[1],0)[1]*.45);c.lineTo(3,pr(K[1],0)[1]*.38);c.lineTo(12,pr(K[2],0)[1]*.72);c.stroke();c.globalAlpha=1}};
  /* le pouce s'écarte sur l'arête de la pierre dès qu'elle est prise, et sa griffe y mord */
  const pouce=()=>{const v=cl((pa-.6)/.5),T0=[m*(24+5*v),-6*cos(pa)-2*v,2],a=pa*.86+.1-.25*v,A=os(T0,20,a,m*(15-4*h.f1+7*v)),B=os(A,16,a+f2*.8+.35*v,m*(2+6*v)),C=os(B,17,a+f2+f3+1.05*v,-m*(3+1*v));fut(c,pr(T0,10.5),pr(A,9.2),[FO.ombre,FO.corps,FO.clair]);fut(c,pr(A,9.2),pr(B,7.4),[FO.ombre,FO.corps,FO.clair]);griffe(c,pr(B,0),pr(C,0),6,m)};
  if(pa<1.1){doigts();pouce();paume()}else{paume();pouce();doigts()}};
 /* liseré de forge : la même main, à peine plus large, derrière */
 const X=SCN.calque('ma',c),T=c.getTransform();{const k=c;c=X;pose();c=k}
 const Y=SCN.calque('mb',c,false);Y.drawImage(X.canvas,0,0);Y.globalCompositeOperation='source-in';Y.fillStyle=FO.bord;Y.fillRect(0,0,Y.canvas.width,Y.canvas.height);
 /* plus il monte, plus elles passent à contre-jour, comme lui */if(h.nuit>0){X.save();X.setTransform(1,0,0,1,0,0);X.globalCompositeOperation='source-atop';X.globalAlpha=h.nuit;X.fillStyle='#07030c';X.fillRect(0,0,X.canvas.width,X.canvas.height);X.restore()}
 c.save();LB.ailes.raw(c);const z=T.a/s;c.globalAlpha=.85*(1-h.lev);c.drawImage(Y.canvas,-1.9*z,-1.5*z);c.drawImage(Y.canvas,1.9*z,-.9*z);c.globalAlpha=1;c.drawImage(X.canvas,0,0);c.restore();c.restore()}
/* une pièce du bras : du poignet au coude (brassard de fer, plaques de pierre) ou, nu, du coude à l'épaule ; toujours derrière le parapet */
function avant(c,W,E,s,nu,rim){const dx=E[0]-W[0],dy=E[1]-W[1],d=Math.hypot(dx,dy)||1,a=Math.atan2(dy,dx);c.save();c.translate(W[0],W[1]);c.rotate(a);c.scale(s,s);const L=d/s,r0=nu?27:19,r1=nu?38:27,P=k=>{c.beginPath();c.moveTo(0,-r0*k);c.quadraticCurveTo(L*.45,-(r1+7)*k,L,-r1*k);c.arc(L,0,r1*k,-Math.PI/2,Math.PI/2);c.quadraticCurveTo(L*.45,(r1+5)*k,0,r0*k);c.arc(0,0,r0*k,Math.PI/2,Math.PI*1.5);c.closePath()};
 c.lineJoin='round';c.strokeStyle=FO.bord;c.globalAlpha=.85*(1-(rim||0));c.lineWidth=4;P(1);c.stroke();c.globalAlpha=1;c.fillStyle=FO.ombre;c.fill();c.save();c.clip();c.fillStyle=FO.corps;c.beginPath();c.moveTo(-40,4);c.quadraticCurveTo(L*.5,2,L+50,10);c.lineTo(L+50,60);c.lineTo(-40,60);c.fill();c.fillStyle=FO.clair;c.beginPath();c.moveTo(-40,r0*.55);c.quadraticCurveTo(L*.5,r1*.62,L+50,r1*.5);c.lineTo(L+50,60);c.lineTo(-40,60);c.fill();
 if(!nu){/* brassard */c.fillStyle='#1d1420';c.fillRect(20,-60,26,120);c.fillStyle='#4a3540';c.fillRect(20,6,26,60);c.fillStyle='#6d4c50';c.fillRect(20,17,26,60);c.fillStyle='#0d070f';c.fillRect(18,-60,3,120);c.fillRect(45,-60,3,120);c.fillStyle='#a5786a';for(const y of [-14,2,18]){c.beginPath();c.arc(33,y,2.6,0,TAU);c.fill()}
 /* fente de braise */c.strokeStyle=FO.veine;c.lineWidth=2;c.beginPath();c.moveTo(56,-12);c.lineTo(68,-4);c.lineTo(64,6);c.lineTo(80,15);c.stroke()}c.restore();c.restore()}
/* le bras entier : l'épaule suit le corps, le coude monte dès que la main a mordu la pierre et reste en dehors ; à contre-jour comme les mains */
function bras(c,W,S,m,prise,nuit){const el=[lerp(W[0],S[0],.3)-m*(20+16*prise),Math.min(lerp(W[1],S[1],.5),lerp(W[1]+70,W[1]-38,prise))],X=SCN.calque('mc',c);
 /* le haut du bras se perd dans l'ombre du corps */avant(X,el,[lerp(el[0],S[0],.4),Math.max(lerp(el[1],S[1],.4),el[1]-26)],1.06,1,Math.min(1,nuit*2));avant(X,[W[0],W[1]+4],el,1.02,0,nuit*.75);
 if(nuit>0){X.save();X.setTransform(1,0,0,1,0,0);X.globalCompositeOperation='source-atop';X.globalAlpha=nuit;X.fillStyle='#07030c';X.fillRect(0,0,X.canvas.width,X.canvas.height);X.restore()}
 c.save();LB.ailes.raw(c);c.drawImage(X.canvas,0,0);c.restore()}
/* le geste, u = temps depuis la prise */
const G_=[/* u, y du poignet, x, paume, f1, f2, f3, écart */
 [-.62,150,0,-.12,.5,.7,.5,.4],[-.36,4,2,-.1,.4,.5,.3,1.6],[-.2,-44,5,-.22,.05,.62,.55,5],[-.12,-50,6,-.36,-.06,.62,.62,6.8],[-.04,-34,2,.5,.3,.4,.4,5],[0,2,0,1.2,.98,.44,.2,3.4],[.07,7,0,1.36,1.15,.5,.1,2.6],[.24,3,0,1.14,1.2,.5,.12,2.4],[9,3,0,1.14,1.2,.5,.12,2.4]];
const geste=u=>{let i=0;while(i<G_.length-2&&G_[i+1][0]<u)i++;const a=G_[i],b=G_[i+1],k=cl((u-a[0])/(b[0]-a[0])),e=i>=3&&i<5?k*k*.6+k*.4:k*k*(3-2*k);return a.map((v,j)=>lerp(v,b[j],e))};
/* E : {CX,DECK,CS,A4,ZH,ZN} ; couche 0 : derrière le parapet, couche 1 : devant */
const mains=(c,lt,t,E,couche)=>{const {CX,DECK,CS,A4,ZH,ZN}=E;if(lt>A4.bond+.14)return;[[A4.g1,ZH,1],[A4.g2,ZN,-1]].forEach(([at,Z,m],j)=>{const u=lt-at;if(u<-.62)return;const g=geste(u),ti=ez((lt-A4.hisse)/.25)*(1-ez((lt-5.3)/.3)),lev=cl((lt-A4.bond)/.14),tr=reduce?0:choc(lt,A4.hisse+.15,.5)*1.5*sin(t*60),W=[CX+Z[0]*CS+g[2]*m+tr,DECK+Z[1]*CS+8+g[1]+3*ti];/* il lâche : ses vraies mains reprennent, au même endroit */if(lev>0){const q=E.p[j?'N':'H'];W[0]=lerp(W[0],CX+(q[0]+E.p.rx)*CS,lev);W[1]=lerp(W[1],DECK+(q[1]+E.p.ry)*CS,lev)}const dv=u>-.05,/* les bras sont à contre-jour dès que la tête monte */nb=Math.max(ez((lt-A4.hisse-.05)/.35),ez(lev*3)),nuit=Math.max(.84*ez((lt-A4.hisse-.25)/.75),ez(lev*3)),S=[CX+(E.p.rx-m*82)*CS,DECK+(E.p.ry-228)*CS];
  if(couche===0)bras(c,W,S,m,.55*ez((u+.02)/.16)+.45*ez((lt-A4.hisse+.1)/.3),nb);
  if(dv===(couche===1)){if(couche===1&&u>0&&lev<1){/* l'ombre des doigts sur la face du parapet */c.save();c.globalAlpha=.5*(1-lev);c.fillStyle='#0a0410';for(const x of [-27,-9,9,26]){c.beginPath();c.ellipse(W[0]+x*1.1+7,W[1]+42,8,17,0,0,TAU);c.fill()}c.restore()}
   main(c,W,1.02,{pa:g[3]-.5*lev,f1:g[4]+.12*ti-.4*lev,f2:g[5]+.1*ti,f3:g[6],ev:g[7],m,lev,nuit,br:.55+.3*sin(t*3+j)})}})};
/* son corps reste sous le parapet tant qu'il n'a pas ses deux prises */
const creux=(lt,A4)=>130*(1-ez((lt-A4.hisse+.1)/.75));
return{mains,creux}})();
