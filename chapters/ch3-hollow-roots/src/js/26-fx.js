/* ---------- P1 · pinceau des sorts et des contres (planche validée /mnt/project-files/planches/c3-p1-sorts.html, 7 déc. 2026) : aplats 4 tons du C1 (écorce, sève), contres en traits d'ambre empilés du C2. Dessin seul. ---------- */
const INK='#060a04';
const BK=['#120c07','#2b1e12','#4a3420','#7a5a38'];
const VE=['#14240a','#4a6e1c','#9cc23a','#e6f8a0'];
/* Sorts faits d'éléments du bois (Kevin, 18 déc. 2026, planche docs/planches/sorts-decor-c3.html) : écorce, épine, liane et ronces se dessinent comme le décor :
   tons du tronc et de la mousse, tige sombre, liseré de lune, épines pâles ; plus de contour noir ni de vert fluo ; la sève ne reste que là où elle signale le danger. Réglages : RONCE_FX. */
const RONCE_FX={sous:'#0b0805',mousse:['#2b3d22','#3d5630','#4f6b3a'],os:['#5a5338','#8f8662','#c9bd94','#e8e0bc'],tige:['#14140a','#2b2a14','#3d3a1c'],sec:['#16110a','#33271a','#4a3a24'],
  feuille:['#203427','#34493a','#4f6b3a'],traine:[[34,'#0e1a12'],[22,'#1b2a22'],[10,'#34493a'],[3,'rgba(214,214,160,.55)']],filet:'214,214,160'};
const AMB=['rgba(255,190,80,.5)','#ffae2a','#ffe08a','#fffbea'];
const HXF=hx,HYF=HY,HS=1,DOMER=LB.DOME_FX.r,PIMP=[HXF+98,HYF-98],KI=SP.p1.riposte.hit;let TN=0;
function P(c,pts,col){c.fillStyle=col;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()}
function star(c,x,y,r,n,rot,col,k){if(!(r>0))return;k=k==null?.42:k;const p=[];for(let i=0;i<n*2;i++){const a=rot+i*Math.PI/n,d=i%2?r*k:r*(i%4?1:.72);p.push([x+Math.cos(a)*d,y+Math.sin(a)*d])}P(c,p,col)}
function rndS(s){return()=>(s=(s*16807)%2147483647)/2147483647}
/* noyau du vortex (planche docs/planches/c3-vortex-da.html, 21 déc. 2026) : la petite masse que forment les éléments happés, rendue comme le C1 :
   4 tons à plat (ombre, masse, côté lanterne, touches), coups de pinceau clippés, liseré de lune côté lanterne, ombre posée au sol ; ni halo ni dégradé.
   Une forme par matière du sort : feuilles serrées, pelote de brins, nœud de flammes, bouton de pétales, motte (le reste). NOY.t = tons, NOY.r = rayons (px). */
const NOY={r:{p1:11,p3:13},spin:.9,
  t:{leaf:['#241a0e','#4f3618','#7a5a28','#c9a050'],fibre:['#16200c','#2e4418','#4f6b26','#9cb45a'],flame:['#7a2a0c','#c9701c','#ffae2a','#ffe08a'],
     petal:['#5a4a20','#a89048','#dcc880','#f4ecc0'],thorn:['#1a1a0c','#3a3320','#8f8662','#c9bd94'],bark:['#1e160c','#3a2b19','#5a4a2c','#8a7a4c'],
     gust:['#2a1f10','#4a3418','#7a5424','#b8a070'],dust:['#2e261a','#4a3e2a','#6e6248','#a89a74'],fly:['#1a2410','#34441c','#5a6e2c','#ebfaaa'],spore:['#2a2418','#4a4230','#7a6e50','#c8bc94']},
  sh:{leaf:'leaf',gust:'leaf',fibre:'fibre',flame:'flame',petal:'petal'}};
function noyau(c,m,x,y,r,o){if(!(r>1))return;o=o||{};const t=NOY.t[m]||NOY.t.dust,sh=NOY.sh[m]||'motte',q=rndS(((o.seed|0)%997)+11),sp=(o.time||0)*NOY.spin,al=o.al==null?1:o.al;
  c.save();c.globalAlpha*=al;
  if(o.gy!=null){const h=Math.max(0,o.gy-y);c.fillStyle='rgba(8,12,8,.26)';c.beginPath();c.ellipse(x+h*.08,o.gy,r*(1.1-Math.min(.5,h/400)),r*.22,0,0,TAU);c.fill()}   /* assise : l'ombre posée au sol */
  if(sh==='flame'){/* nœud de flammes : trois langues qui tournent autour d'un cœur de braise mat */
    c.fillStyle=t[0];c.beginPath();c.ellipse(x,y+r*.35,r*.62,r*.42,0,0,TAU);c.fill();
    for(let k=0;k<3;k++){const a=sp*2+k*2.1,dx=Math.cos(a)*r*.38,bk=Math.sin(a)<0;if(bk)flammeA(c,x+dx,y+r*.55,r*.55,r*(1.7+.25*Math.sin(sp*7+k)),dx*.25,sp*9+k,.85)}
    for(let k=0;k<3;k++){const a=sp*2+k*2.1,dx=Math.cos(a)*r*.38,bk=Math.sin(a)<0;if(!bk)flammeA(c,x+dx,y+r*.55,r*.72,r*(2+.3*Math.sin(sp*7+k)),dx*.25,sp*9+k,1)}
    c.restore();return}
  /* silhouette : lobes (feuilles en pointe, pétales ronds, motte bosselée) */
  const L=sh==='petal'?5:sh==='leaf'?7:8,pth=new Path2D();
  for(let i=0;i<=L;i++){const a=sp+i*TAU/L,a1=a-TAU/L,rr=r*(sh==='motte'?.9+.2*((i*.618)%1):1),pk=sh==='leaf'?1.22:sh==='petal'?1.12:1.06,
      ax=x+Math.cos(a)*rr,ay=y+Math.sin(a)*rr*.94;
    if(!i){pth.moveTo(ax,ay);continue}const am=(a+a1)/2,px=x+Math.cos(am)*rr*pk,py=y+Math.sin(am)*rr*pk*.94;
    if(sh==='leaf'){pth.lineTo(px,py);pth.lineTo(ax,ay)}else pth.quadraticCurveTo(px,py,ax,ay)}
  pth.closePath();
  c.fillStyle=t[1];c.fill(pth);c.save();c.clip(pth);
  c.fillStyle=t[0];c.beginPath();c.arc(x+r*.42,y+r*.48,r*.95,0,TAU);c.fill();          /* ombre, à l'opposé de la lanterne */
  c.fillStyle=t[2];c.beginPath();c.arc(x-r*.48,y-r*.42,r*.6,0,TAU);c.fill();           /* côté lanterne */
  c.lineCap='round';for(let k=0;k<6;k++){const a=sp*1.3+k*1.05+q()*.4,d=r*(.25+q()*.55);c.strokeStyle=k%3?t[0]:t[2];c.globalAlpha=.45;c.lineWidth=Math.max(1,r*.14);
    c.beginPath();c.arc(x,y,d,a,a+.7+q()*.5);c.stroke()}                                /* coups de pinceau qui tournent avec la masse */
  c.globalAlpha=1;
  if(sh==='petal'){c.strokeStyle=t[0];c.lineWidth=1;for(let i=0;i<5;i++){const a=sp+i*TAU/5+.63;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*r*1.1,y+Math.sin(a)*r*1.1);c.stroke()}
    c.fillStyle=t[3];c.beginPath();c.arc(x-r*.12,y-r*.1,r*.22,0,TAU);c.fill()}
  if(sh==='leaf'){c.strokeStyle=t[0];c.lineWidth=1;for(let i=0;i<L;i++){const a=sp+i*TAU/L+TAU/L/2;c.beginPath();c.moveTo(x+Math.cos(a)*r*.3,y+Math.sin(a)*r*.3);c.lineTo(x+Math.cos(a)*r*1.1,y+Math.sin(a)*r*1.1);c.stroke()}}
  c.fillStyle=t[3];for(let k=0;k<3;k++){const a=-2.3+k*.45+q()*.2,d=r*(.45+q()*.3);c.beginPath();c.ellipse(x+Math.cos(a)*d,y+Math.sin(a)*d,r*.16,r*.07,a+1.6,0,TAU);c.fill()}   /* touches */
  c.restore();
  if(sh==='fibre'){c.lineCap='round';for(let k=0;k<3;k++){const a=sp*1.6+k*1.05;c.save();c.translate(x,y);c.rotate(a);c.strokeStyle=t[0];c.lineWidth=2.4;c.beginPath();c.ellipse(0,0,r*1.08,r*.42,0,Math.PI*1.05,Math.PI*1.95);c.stroke();
    c.strokeStyle=t[3];c.lineWidth=1;c.stroke();c.restore()}}                              /* brins enroulés par-dessus : la pelote */
  c.strokeStyle=DEC.RIM(.75);c.lineWidth=1.3;c.beginPath();c.arc(x,y,r*(sh==='leaf'?1.02:1),Math.PI*.78,Math.PI*1.55);c.stroke();   /* liseré de lune */
  c.restore()}
/* par-dessus les éléments rangés dans la boule (Kevin, 21 déc. : la boule se lit faite des éléments eux-mêmes) : liseré de lune et, pleine, les fentes */
function noyauDessus(c,m,x,y,r,cr,seed){if(!(r>1))return;const t=NOY.t[m]||NOY.t.dust;c.save();
  if((NOY.sh[m]||'')!=='flame'){c.strokeStyle=DEC.RIM(.75);c.lineWidth=1.3;c.beginPath();c.arc(x,y,r*1.04,Math.PI*.78,Math.PI*1.55);c.stroke()}
  if(cr>0){c.strokeStyle=t[3];c.lineWidth=1.2;c.lineCap='round';const z=rndS(((seed|0)%991)+5);   /* pleine : la masse se fend, prête à éclater */
    for(let k=0;k<5;k++){let a=k*1.26+z()*.5,px=x+Math.cos(a)*r*.12,py=y+Math.sin(a)*r*.12;c.beginPath();c.moveTo(px,py);for(let s=0;s<3;s++){a+=(z()-.5)*.9;const Ln=r*.36*cr;px+=Math.cos(a)*Ln;py+=Math.sin(a)*Ln;c.lineTo(px,py)}c.stroke()}}
  c.restore()}
function eclats(c,x,y,t,n,col,v,seed,sol,g){if(t<0||t>.8)return;g=g==null?500:g;const r=rndS(seed);
 for(let i=0;i<n;i++){const a=-Math.PI*.5+(r()-.5)*4,s=v*(.4+r()),px=x+Math.cos(a)*s*t,py=Math.min(sol==null?1e9:sol,y+Math.sin(a)*s*t+g*t*t),d=(3+r()*7)*(1-t/.8),q=r()*6+t*9;
  c.fillStyle=Array.isArray(col)?col[i%col.length]:col;c.beginPath();c.moveTo(px+Math.cos(q)*d,py+Math.sin(q)*d);c.lineTo(px+Math.cos(q+2.2)*d,py+Math.sin(q+2.2)*d);c.lineTo(px+Math.cos(q+4)*d*.7,py+Math.sin(q+4)*d*.7);c.closePath();c.fill()}}
function strk(c,pts,L){c.lineCap='round';c.lineJoin='round';for(const [w,col] of L){c.strokeStyle=col;c.lineWidth=w;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()}}
function amberLine(c,pts,w,al){if(al<=0)return;strk(c,pts,[[w*3.2,'rgba(255,190,80,'+.28*al+')'],[w,'rgba(255,214,120,'+.92*al+')'],[w*.38,'rgba(255,251,234,'+al+')']])}
function gl(c,x,y,r,rgb,a){if(a<=0||r<=0)return;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(.4,'rgba('+rgb+','+a*.35+')');g.addColorStop(1,'rgba('+rgb+',0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
function croissant(c,x,y,rot,r,col,th){c.fillStyle=col;c.beginPath();c.arc(x,y,r,rot-1.1,rot+1.1);c.arc(x-Math.cos(rot)*r*th,y-Math.sin(rot)*r*th,r*(1-th*.2),rot+1.0,rot-1.0,true);c.closePath();c.fill()}
function diamond(c,x,y,s,col){P(c,[[x,y-s],[x+s*.7,y],[x,y+s],[x-s*.7,y]],col)}
const bump=(t,a,b,c2)=>t<a||t>c2?0:t<b?ez((t-a)/(b-a)):1-ez((t-b)/(c2-b));
const lp2=(A,B,u)=>[lerp(A[0],B[0],u),lerp(A[1],B[1],u)];
function bz2(a,m,b,u){return[(1-u)*(1-u)*a[0]+2*(1-u)*u*m[0]+u*u*b[0],(1-u)*(1-u)*a[1]+2*(1-u)*u*m[1]+u*u*b[1]]}
/* flamme découpée (forme du C1), en tons d'ambre : la lumière du Veilleur qui brûle sans feu */
function flammeA(c,x,y,w,h,l,ph,a){if(h<2)return;c.save();c.globalAlpha=a==null?1:a;
 [[1,'#c9701c'],[.7,'#ffae2a'],[.38,'#ffe08a'],[.16,'#fffbea']].forEach(([s,col],j)=>{const q=Math.sin(ph+j)*w*.5,hh=h*(s*.75+.25),ww=w*s;
  c.fillStyle=col;c.beginPath();c.moveTo(x-ww,y);c.lineTo(x-ww*.85+q*.2,y-hh*.38);c.lineTo(x-ww*.25,y-hh*.34);c.lineTo(x+l*s+q,y-hh);c.lineTo(x+ww*.3+l*.4*s,y-hh*.55);c.lineTo(x+ww*.95,y-hh*.62);c.lineTo(x+ww*.7,y-hh*.3);c.lineTo(x+ww,y);c.closePath();c.fill()});c.restore()}

const chest=i=>{const S=SL[i],s=S.s*SZ[i];return[S.x-30*s,S.y-150*s]};

function shieldHit(c,d){if(d<0||d>.4)return;const u=d/.4;c.save();c.strokeStyle='rgba(205,238,255,'+(1-u)+')';c.lineWidth=6*(1-u)+1;c.beginPath();c.ellipse(HXF+82*HS,HYF-76*HS,(34+14*u)*HS,(92+10*u)*HS,0,-1.3,1.3);c.stroke();c.restore()}
/* coup reçu (principe commun, docs/PRINCIPES.md) : il ne surgit pas sur le Veilleur, il part du point de blocage p et glisse jusqu'à lui en HITG s, l'impact le suit */
const HITG=.14,HITV=[HXF+20,HYF-90],hitGlide=(p,d)=>{const u=clp(d/HITG,0,1),k=u*u*(3-2*u);return[lerp(p[0],HITV[0],k),lerp(p[1],HITV[1],k)]};
function missFx(c,p,d,cols,seed){if(d<0)return;impactV(c,hitGlide(p,d),d,cols,seed)}

function petalsFall(c,x,y,d,seed,cols){if(d<0||d>1.2)return;const r=rndS(seed);for(let i=0;i<7;i++){const vx=(r()-.5)*70,tm=d,px=x+vx*tm+Math.sin(tm*6+i)*8,py=Math.min(HYF+4,y+20*tm+90*tm*tm*r());
 c.save();c.globalAlpha=d>.8?1-(d-.8)/.4:1;c.translate(px,py);c.rotate(tm*4+i);c.fillStyle=cols[i%cols.length];c.beginPath();c.ellipse(0,0,4.5,2.4,0,0,7);c.fill();c.restore()}}
/* Bras-racines de la rage de la masse et ronce du Semis (planche docs/planches/sorts-restants-c3.html, validée par Kevin le 19 déc. 2026 ; docs/decisions/2026-12-19-sorts-restants.md) :
   volume à trois tons, liseré de lune, épines pâles, sève en fissure à cœur clair. Dessin seul. Réglages : RACINE_FX. */
const RACINE_FX={ombre:'#0c0b06',terre:['#0a0c07','#1c2114','#2e3520'],clair:['#8f8662','#c9bd94'],
  bras:{w:[40,12],dessus:.3,flanc:.72,noeud:5,epine:[3,13],doigt:[11,2.5],seve:[.1,.04]},      /* bandes (part de la largeur), pas des nœuds et des épines, fissure de sève (part de la largeur) */
  ronce:{flanc:.62,lisere:.55,goutte:3.2,mottes:5}};
/* ruban en volume : o.back (arrière, plus sombre), o.seve 0..1 (alpha), o.sq 0..1 (jusqu'où la fissure est ouverte), o.amb (ambre du contre), o.epines, o.noeuds */
function rubanV(c,Q,w0,w1,o){o=o||{};const T=RONCE_FX,Z=RACINE_FX.bras,L=Q.length;if(L<2)return;const A=[],B=[];let sa=0,sb=0;
  for(let i=0;i<L;i++){const a=Q[Math.max(0,i-1)],b=Q[Math.min(L-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,w=(w0+(w1-w0)*i/(L-1))/2;A.push([Q[i][0]-dy/l*w,Q[i][1]+dx/l*w]);B.push([Q[i][0]+dy/l*w,Q[i][1]-dx/l*w]);sa+=A[i][1]-A[i][0]*.4;sb+=B[i][1]-B[i][0]*.4}
  const U=sb<sa?B:A,D=sb<sa?A:B,mix=(k)=>U.map((p,i)=>[lerp(p[0],D[i][0],k),lerp(p[1],D[i][1],k)]),tn=o.back?[RACINE_FX.ombre,T.tige[0],T.tige[1]]:[T.tige[0],T.tige[1],T.tige[2]];
  P(c,U.concat(D.slice().reverse()),tn[0]);P(c,U.concat(mix(Z.flanc).reverse()),tn[1]);P(c,U.concat(mix(Z.dessus).reverse()),tn[2]);
  if(o.noeuds)for(let i=Z.noeud-2;i<L-2;i+=Z.noeud){const m=mix(.5)[i],d=D[i],u=U[i],q=Q[i+1],ax=q[0]-Q[i][0],ay=q[1]-Q[i][1],al=Math.hypot(ax,ay)||1,e=2.2+(w0+(w1-w0)*i/(L-1))*.05;
    P(c,[[u[0],u[1]],[m[0]+ax/al*e,m[1]+ay/al*e],[d[0],d[1]],[m[0]-ax/al*e*.4,m[1]-ay/al*e*.4]],'rgba(5,5,2,.5)');                       /* anneau d'écorce */
    if(!o.back&&i%2)strk(c,[[lerp(u[0],d[0],.12)+ax/al*e*1.6,lerp(u[1],d[1],.12)+ay/al*e*1.6],[lerp(u[0],d[0],.3)+ax/al*e*2.4,lerp(u[1],d[1],.3)+ay/al*e*2.4]],[[1.2,DEC.RIM(.3)]])}
  strk(c,U,[[o.back?1:1.7,DEC.RIM(o.back?.18:.55)]]);
  if(o.epines)for(let j=2;j<L-1;j+=Z.epine[0]){const p=Q[j],q=Q[j+1],an=Math.atan2(q[1]-p[1],q[0]-p[0]),cx=Math.cos(an),cy=Math.sin(an),sd=j%2?U:D,u=sd[j],nx=u[0]-p[0],ny=u[1]-p[1],nl=Math.hypot(nx,ny)||1,
      Le=Z.epine[1]*(.6+.4*(w0+(w1-w0)*j/(L-1))/w0),tp=[u[0]+nx/nl*Le+cx*Le*.55,u[1]+ny/nl*Le+cy*Le*.55],b0=[u[0]-cx*4.5,u[1]-cy*4.5],b1=[u[0]+cx*4.5,u[1]+cy*4.5];
    P(c,[b0,tp,b1],o.back?T.os[0]:T.os[1]);if(!o.back)P(c,[b0,tp,[u[0],u[1]]],T.os[2])}
  if(o.seve>0&&o.sq>0){const n=Math.max(2,Math.round((L-1)*Math.min(1,o.sq))),F=[];for(let i=1;i<=n&&i<L;i++){const m=mix(.5+.16*Math.sin(i*1.9)),w=(w0+(w1-w0)*i/(L-1));F.push([m[i][0],m[i][1],w])}
    if(F.length>1){const a=Math.min(1,o.seve),wm=w0*Z.seve[0];c.save();c.globalAlpha*=a;strk(c,F,[[wm+2,'#0a0c05'],[wm,VE[1]],[Math.max(1,w0*Z.seve[1]),VE[3]]]);
      const h=F[F.length-1],e=wm*.9;if(o.sq<1)P(c,[[h[0],h[1]-e],[h[0]+e,h[1]],[h[0],h[1]+e],[h[0]-e,h[1]]],VE[3]);c.restore()}}                        /* la tête de la fissure avance vers la pointe */
  if(o.amb>0){c.lineCap='round';c.lineJoin='round';for(const [k,cc] of[[1,'rgba(255,190,80,'+.35*o.amb+')'],[.45,'rgba(255,214,120,'+o.amb+')'],[.18,'rgba(255,251,234,'+o.amb+')']]){c.strokeStyle=cc;c.lineWidth=Math.max(1.2,w0*k);c.beginPath();Q.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()}}}
function lerpC(a,b,u){const pa=[1,3,5].map(i=>parseInt(a.slice(i,i+2),16)),pb=[1,3,5].map(i=>parseInt(b.slice(i,i+2),16));return'rgb('+pa.map((v,i)=>Math.round(v+(pb[i]-v)*u)).join(',')+')'}
/* fente du sol qui s'ouvre (signal d'une ronce) : sève verte dans une fissure, comme la faille de braise du C1 */
function crack(c,x,y,k,w){if(k<=0)return;const P2=[];for(let i=0;i<=6;i++)P2.push([x-w+2*w*i/6,y+(i%2?3:-2)*k]);c.save();strk(c,P2,[[8*k,INK],[5*k,VE[1]],[2.4*k,VE[2]],[1*k,VE[3]]]);c.globalCompositeOperation='screen';gl(c,x,y,40*k,'185,207,90',.5*k);c.restore()}
function flowers(c,x,y,d,seed){if(d<=0)return;const r=rndS(seed*7+3);for(let i=0;i<6;i++){const fx=x-40+r()*70,fy=y+2+r()*8,g=ezo((d-i*.06)/.5);if(g<=0)continue;
 c.save();c.translate(fx,fy);c.scale(g,g);c.strokeStyle='#4f7a34';c.lineWidth=1.2;c.beginPath();c.moveTo(0,0);c.lineTo(0,-7);c.stroke();
 c.fillStyle=i%3?'#efe6d2':'#e6efc9';for(let k=0;k<5;k++){const a=k*1.2566;c.beginPath();c.ellipse(Math.cos(a)*3,-7+Math.sin(a)*2,2.6,1.5,a,0,7);c.fill()}c.fillStyle='#d9a441';c.fillRect(-1,-8,2,2);c.restore()}}

/* ---------- les contres (ambre) ---------- */
function hitStar(c,p,u,big){if(u<0||u>.5)return;const v=u/.5;star(c,p[0],p[1],(big||170)*(1-v*.7),14,.1,'rgba(255,214,110,.8)',.4);star(c,p[0],p[1],(big||170)*.48*(1-v),14,.4,'#fffbea',.4);
 c.save();c.globalAlpha=1-v;for(let i=0;i<12;i++){const a=i*TAU/12+.2,L=(60+50*(i%3))*ez(clp(v*2.2,0,1));amberLine(c,[[p[0]+Math.cos(a)*L*.3,p[1]+Math.sin(a)*L*.3],[p[0]+Math.cos(a)*L,p[1]+Math.sin(a)*L]],3,1)}c.restore()}


function groundRings(c,p,u,n,R){for(let i=0;i<n;i++){const q=clp((u-i*.15)/.9,0,1);if(q>0&&q<1){c.save();c.strokeStyle='rgba(255,214,120,'+(1-q)+')';c.lineWidth=10*(1-q)+1;c.beginPath();c.ellipse(p[0],p[1],40+R*q,8+R*.16*q,0,0,TAU);c.stroke();c.restore()}}}
function bolt(c,a,b,seed,w,al){const r=rndS(seed),pts=[a];const n=9;for(let k=1;k<n;k++){const q=k/n;pts.push([lerp(a[0],b[0],q)+(r()-.5)*46,lerp(a[1],b[1],q)+(r()-.5)*12])}pts.push(b);
 strk(c,pts,[[w*2.6,'rgba(255,190,80,'+.35*al+')'],[w,'rgba(255,224,138,'+al+')'],[w*.4,'rgba(255,255,244,'+al+')']]);return pts}
/* tons des laines des anciens égarés, encore dessinés par la masse de la phase II (FIN.egare, 25-boss-fin.js) */
const VCL=[['#6a5538','#4a3a26','#8a7350'],['#4d5560','#343a44','#6d7682'],['#6b4a3c','#4a3128','#8c6a58']];
/* phase II : brin de ronce de la masse (ceintures, racines de la masse, jet de ronce, fouet, boule) rendu comme les ronces du décor : tige sombre, face tournée vers la lune plus claire, liseré de lune, épines pâles.
   Plus de brun chaud ni de filet vert permanent : la sève ne court que pendant la rage (o.sap). o.back : brin de l'arrière (plus sombre, liseré discret) ; o.thorn : épines le long du brin */
function brin(Q,w0,w1,o){o=o||{};const T=RONCE_FX,L=Q.length;if(L<2)return;const A=[],B=[];let sa=0,sb=0;
  for(let i=0;i<L;i++){const a=Q[Math.max(0,i-1)],b=Q[Math.min(L-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,w=(w0+(w1-w0)*i/(L-1))/2;A.push([Q[i][0]-dy/l*w,Q[i][1]+dx/l*w]);B.push([Q[i][0]+dy/l*w,Q[i][1]-dx/l*w]);sa+=A[i][1];sb+=B[i][1]}
  const U=sb<sa?B:A;
  P(X,A.concat(B.slice().reverse()),o.back?T.tige[0]:T.tige[1]);P(X,U.concat(Q.slice().reverse()),o.back?T.tige[1]:T.tige[2]);
  if(!o.back)for(let i=1;i<L-2;i+=3){const p=Q[i],q=Q[i+2];strk(X,[[p[0],p[1]+1],[q[0],q[1]+1.5]],[[1,'rgba(6,5,2,.45)']])}   /* touches d'écorce */
  strk(X,U,[[o.back?1:1.5,DEC.RIM(o.back?.16:.5)]]);
  if(o.sap>0)strk(X,Q,[[1.3,'rgba(185,207,90,'+Math.min(1,o.sap)+')']]);
  if(o.thorn)for(let j=2;j<L-1;j+=3){const p=Q[j],q=Q[j+1],an=Math.atan2(q[1]-p[1],q[0]-p[0]),cx=Math.cos(an),cy=Math.sin(an),u=U[j],nx=u[0]-p[0],ny=u[1]-p[1],nl=Math.hypot(nx,ny)||1,tp=[u[0]+nx/nl*10+cx*4,u[1]+ny/nl*10+cy*4];
    P(X,[[u[0]-cx*3.5,u[1]-cy*3.5],tp,[u[0]+cx*3.5,u[1]+cy*3.5]],T.os[1]);P(X,[[u[0]-cx*3.5,u[1]-cy*3.5],tp,[u[0],u[1]]],T.os[2])}}
/* ---------- pauses habitées et temps forts (table DY3_T, 06-tables.js) : dessin seul ; accroches dans 28-p1-render (bossOv, drawScene), 38-p2-render (draw), 48-p3-fx (stumpLife, stag) ---------- */
const DY3=(()=>{
  const T=DY3_T,TF=LB.fx.temps(T.teinte),sm=x=>{x=x<0?0:x>1?1:x;return x*x*(3-2*x)};
  let k=0,idT=0,lt=-1,St=null,hp=0,rg=false,c=0,cT=0,kk=0,mar=null;
  /* creux d'un sort : le boss n'a aucun geste à faire pendant que son sort court (0 = aucun) */
  function creux(t){const Z=T.creux;mar=null;if(!(Z.k>0)||S.mode!=='play'||S.cnt||S.roar||!S.ser||S.ser.rage||S.ser.fin||S.ser.fail||fixe())return 0;
    if(S.ph===1){for(const th of S.th){if(th.res||th.ser!==S.ser||!(th.k==='vill'||th.k==='hid'))continue;if((th.learn||t>th.ti-P1.walk+Z.dep)&&t<th.ti-Z.fin&&(!mar||th.ti<mar.ti))mar=th}return mar?Z.bande:0}
    if(S.ph===2){let st=-1,sp=null;for(const th of S.th){if(th.st==null||th.st>t)continue;if(th.st>=st){st=th.st;sp=th.sp}}
      return (sp==='marcheur'||sp==='vfinal')&&t-st>Z.chefDe&&S.th.some(x=>x.st===st&&x.sp===sp&&!x.res&&t<x.ti-Z.fin)?Z.chef:0}
    if(S.ph===3&&S.part!==2){let sp=null;for(const x of S.sps||[])if(x.ser===S.ser&&!x.cut&&x.st<=t&&(!sp||x.st>=sp.st))sp=x;if(!sp)return 0;const de=Z.soucheDe[sp.nm];
      return de!=null&&t-sp.st>de&&S.ser.th.some(x=>!x.res&&x.sp===sp.nm)?Z.souche:0}
    return 0}
  let rmAt=-9e9,rmV=false;const fixe=()=>{const n=performance.now();if(n-rmAt>1000){rmAt=n;rmV=!!(LB.motion&&LB.motion.reduced())}return rmV};   /* mouvement réduit : relu une fois par seconde, comme le décor */
  /* horloge : une fois par image ; nouvelle partie (autre état, ou horloge revenue en arrière) = remis à zéro */
  function pas(t){if(St!==S||t<lt){St=S;lt=t;k=0;c=0;cT=0;idT=0;hp=S.bossHp;rg=false;TF.reset()}
    const dt=Math.min(.05,t-lt);lt=t;const idle=S.mode==='play'&&!S.ser&&!S.cnt&&!S.roar&&!fixe();
    idT=idle?idT+dt:0;k+=((idle?T.k*sm(idT/T.monte):0)-k)*(1-Math.exp(-dt/T.lisse));if(k<.002&&!idle)k=0;
    {const cz=creux(t);cT=cz>0?cT+dt:0;c+=((cz>0?T.creux.k*cz*sm(cT/T.creux.monte):0)-c)*(1-Math.exp(-dt/T.lisse));if(c<.002&&!(cz>0))c=0;kk=Math.max(k,c)}}
  const quel=()=>S.ph===3?(S.part===2?4:3):S.ph||1;
  function cam(c,t){pas(t);const f=fixe(),g=T.gerbe[quel()];
    if(S.bossHp<hp)TF.coup(g[0],g[1],f);hp=S.bossHp;
    const r=!!S.roar;if(r&&!rg)TF.rage();rg=r;
    TF.cam(c,HXF+(g[0]-HXF)*T.cam.vers,HYF-T.cam.haut,f)}
  function bande(ov,t){if(kk<=0||S.mode!=='play')return;const B=T.bande,k=kk;
    if(c>0&&mar){const M=T.creux.meneur,w=.5+.5*Math.sin(t*M.f);addO(ov,LD,{raise:c*M.raise*(.75+.25*w),reach:c*M.reach*w})}   /* le meneur fait signe au villageois d'avancer */
    for(const i of IDS){const w=Math.sin(t*B.f-SL[i].x*B.kx);addO(ov,i,{bow:k*(B.bow+B.onde*w),nod:k*B.nod*(.5+.5*Math.sin(t*B.f*.5-SL[i].x*B.kx+1))})}}
  function chef(P,t){const k=kk;if(k<=0)return P;const C=T.chef,I=D2.IDLE,w=Math.sin(t*C.f);
    const G=Object.assign({},I,{hip:[I.hip[0]+C.hip[0],I.hip[1]+C.hip[1]],lean:I.lean+C.lean,hd:I.hd+C.hd+C.tete*w,cape:C.cape*(.7+.3*w),sa:I.sa+C.sa,jaw:I.jaw+C.jaw});
    const j=P.jaw,Q=D2.lp(P,G,k);Q.jaw=j+C.jaw*k;return Q}
  function souche(S2,A,t){const k=kk;if(k<=0)return;
    /* creux d'un sort : le poing libre se soulève un peu et se replante, lentement, doigts qui s'ouvrent (jamais un poing levé par le sort, ni la main enfoncée qui pousse un Porteur) */
    if(c>0){const Q=T.creux.poing;for(const n of['L','R']){const a=A[n];if(!a||a.fi[1]<-20||a.dig>=1)continue;const v=Math.max(0,Math.sin(t*Q.f+(n==='L'?0:Math.PI)));a.fi=[a.fi[0]-c*Q.dx*v*(n==='L'?-1:1),a.fi[1]-c*Q.h*v*v];a.open=Math.min(1,(a.open||0)+c*Q.open*v)}}const Z=T.souche,w=.5+.5*Math.sin(t*Z.f);S2.vein=Math.max(S2.vein||0,k*Z.vein*(.6+.4*w));
    for(const n of['L','R']){const a=A[n];if(!a)continue;const v=.5+.5*Math.sin(t*Z.f+(n==='L'?0:Math.PI));   /* un bras après l'autre */
      a.dig=Math.max(a.dig||0,k*Z.dig);a.open=(a.open||0)-k*Z.open*v;a.el=[a.el[0],a.el[1]-k*(Z.coude[0]+Z.coude[1]*v)]}}
  function cerf(o){if(k<=0)return o;const Z=T.cerf,w=Math.sin(o.t*Z.f),e=Math.max(0,w);
    return Object.assign({},o,{neck:(o.neck||0)+k*Z.neck,head:(o.head||0)+k*(Z.head-Z.toss*e*e),drop:(o.drop||0)+k*Z.drop,bx:(o.bx||0)+k*Z.bx,ear:Math.max(o.ear||0,k*Z.ear),jaw:Math.max(o.jaw||0,k*Z.jaw*e),vein:Math.max(o.vein||0,k*Z.vein)})}
  return{souffle:()=>c*T.creux.souffle,cam,bande,chef,souche,cerf,braises:c=>TF.braises(c)};
})();
