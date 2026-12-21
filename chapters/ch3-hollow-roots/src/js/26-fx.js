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

function handW(i,o,t){const S=SL[i],sw=Math.sin(t*1.1+i*1.7),rs=o.raise||0,rc=o.reach||0,lean=.17+RN(i+3)*.1+rc*.18-rs*.1+(o.bow||0),a=-lean+sw*.012;
 const hx=lerp(-62,-44,rs)-rc*128,hy=lerp(-28,-180,rs)+sw*4+rc*(-4),xr=hx*Math.cos(a)-hy*Math.sin(a),yr=hx*Math.sin(a)+hy*Math.cos(a),s=S.s*SZ[i];
 return[S.x+(o.stag||0)+s*((o.lung||0)+xr),S.y+s*(-80+yr)]}
const chest=i=>{const S=SL[i],s=S.s*SZ[i];return[S.x-30*s,S.y-150*s]};

function shieldHit(c,d){if(d<0||d>.4)return;const u=d/.4;c.save();c.strokeStyle='rgba(205,238,255,'+(1-u)+')';c.lineWidth=6*(1-u)+1;c.beginPath();c.ellipse(HXF+82*HS,HYF-76*HS,(34+14*u)*HS,(92+10*u)*HS,0,-1.3,1.3);c.stroke();c.restore()}
/* coup reçu (principe commun, docs/PRINCIPES.md) : il ne surgit pas sur le Veilleur, il part du point de blocage p et glisse jusqu'à lui en HITG s, l'impact le suit */
const HITG=.14,HITV=[HXF+20,HYF-90],hitGlide=(p,d)=>{const u=clp(d/HITG,0,1),k=u*u*(3-2*u);return[lerp(p[0],HITV[0],k),lerp(p[1],HITV[1],k)]};
function missFx(c,p,d,cols,seed){if(d<0)return;impactV(c,hitGlide(p,d),d,cols,seed)}
function impactV(c,p,d,cols,seed){if(d<0)return;if(d<.2){star(c,p[0],p[1],46*(1-d*3),8,.3,cols[0],.4);star(c,p[0],p[1],22*(1-d*4),8,.7,'#fffbea',.4)}eclats(c,p[0],p[1],d,16,cols,240,seed,HYF+4)}
/* l'effet du relâcher : le dôme s'ouvre en croissants d'ambre qui poussent doucement */
function relFx(c,tau,t0){const d=tau-t0;if(d<0||d>.7)return;const u=d/.7;
 c.save();c.globalAlpha=1-u;c.strokeStyle='rgba(255,214,120,.9)';c.lineWidth=5*(1-u)+1;c.beginPath();c.arc(HXF,HYF,DOMER+40*u,Math.PI,0);c.stroke();c.restore();
 for(let k=0;k<3;k++){const q=clp((d-k*.07)/.5,0,1);if(q<=0||q>=1)continue;const x=HXF+DOMER*.6+150*ez(q),r=34+46*q,cy=HYF-r*.7;c.save();c.globalAlpha=(1-q*q)*.9;croissant(c,x,cy,0,r,AMB[0],.5);croissant(c,x,cy,0,r*.86,AMB[2],.42);croissant(c,x,cy,0,r*.6,AMB[3],.3);c.restore()}
 if(d<.2){star(X,HXF+DOMER,HYF-60,40*(1-d*4),10,.2,'rgba(255,214,120,.8)',.4)}}

/* plaque d'écorce veinée de sève (Écorce vive) */
function slab(c,x,y,r,rot,gk){const T=RONCE_FX;c.save();c.translate(x,y);c.rotate(rot);
  const S=[[-1,-.2],[-.78,-.7],[-.5,-.98],[-.05,-.86],[.3,-1],[.72,-.74],[1,-.3],[.86,.32],[.6,.56],[.22,1],[-.3,.8],[-.72,.86],[-.94,.3]].map(p=>[p[0]*r,p[1]*r*.64]);
  P(c,S.map(p=>[p[0]+r*.05,p[1]+r*.11]),T.sous);P(c,S,BK[1]);
  P(c,[S[0],S[1],S[2],S[3],S[4],S[5],[r*.5,-r*.2],[r*.1,-r*.3],[-r*.3,-r*.12],[-r*.7,-r*.04]],BK[2]);   /* face tournée vers la lune */
  P(c,[S[1],S[2],S[3],[-r*.2,-r*.38],[-r*.6,-r*.3]],BK[3]);P(c,[S[4],S[5],[r*.52,-r*.34],[r*.3,-r*.44]],BK[3]);
  P(c,[S[7],S[8],S[9],[r*.16,r*.3],[r*.6,r*.1]],'rgba(6,4,2,.5)');
  for(let i=0;i<5;i++){const u=-.72+i*.36,w=r*(.03+.02*(i%2));P(c,[[u*r-w,-r*.5],[u*r+w,-r*.46],[u*r+w*2.2+r*.05,r*.1],[u*r+w+r*.02,r*.5],[u*r-w*.6+r*.03,r*.12]],'rgba(8,5,2,.62)')}   /* sillons de l'écorce */
  P(c,[[-r*.82,-r*.36],[-r*.5,-r*.6],[-r*.2,-r*.5],[-r*.34,-r*.3],[-r*.62,-r*.22]],T.mousse[1]);P(c,[[-r*.76,-r*.4],[-r*.5,-r*.56],[-r*.3,-r*.48],[-r*.5,-r*.4]],T.mousse[2]);   /* mousse */
  P(c,[[r*.3,r*.2],[r*.56,r*.12],[r*.6,r*.34],[r*.36,r*.42]],T.mousse[0]);
  c.strokeStyle=DEC.RIM(.55);c.lineWidth=Math.max(1,r*.045);c.lineJoin='round';c.beginPath();for(let i=0;i<=5;i++)i?c.lineTo(S[i][0],S[i][1]):c.moveTo(S[i][0],S[i][1]);c.stroke();   /* liseré de lune */
  if(gk>0){const o=c.globalAlpha;c.globalAlpha=o*Math.min(1,gk);c.lineCap='round';[[r*.075,VE[1]],[r*.04,VE[2]],[r*.014,VE[3]]].forEach(([w,col])=>{c.strokeStyle=col;c.lineWidth=Math.max(.8,w*(.5+.5*gk));c.beginPath();c.moveTo(-r*.34,r*.02);c.lineTo(-r*.06,r*.12);c.lineTo(r*.14,-r*.12);c.lineTo(r*.4,-r*.04);c.stroke()});c.globalAlpha=o}   /* la fente de sève */
  c.restore()}
function slabBits(c,x0,y0,d,seed,al){const r=rndS(seed),T=RONCE_FX;for(let i=0;i<4;i++){const vx=(r()-.3)*170,vy=-80-r()*120,tm=Math.min(d,.55),gx=x0+vx*tm,gy=Math.min(HYF+6-i*2,y0+vy*tm+700*tm*tm),rot=r()*6+tm*9*(i%2?1:-1);
  c.save();c.globalAlpha=al;c.translate(gx,gy);c.rotate(rot);const s=14+r()*8,Q=[[-s*.85,-s*.4],[-s*.2,-s*.62],[s*.3,-s*.5],[s*.85,-s*.1],[s*.35,s*.48],[-s*.2,s*.36],[-s*.6,s*.3]];
  P(c,Q.map(p=>[p[0]+1.2,p[1]+2]),T.sous);P(c,Q,BK[1]);P(c,[Q[0],Q[1],Q[2],Q[3],[s*.2,-s*.1],[-s*.5,-s*.05]],BK[2]);P(c,[[-s*.5,-s*.3],[-s*.1,-s*.5],[s*.1,-s*.34],[-s*.3,-s*.2]],T.mousse[1]);
  c.strokeStyle=DEC.RIM(.5);c.lineWidth=1;c.beginPath();c.moveTo(Q[0][0],Q[0][1]);c.lineTo(Q[1][0],Q[1][1]);c.lineTo(Q[2][0],Q[2][1]);c.stroke();c.restore()}}
/* épine : base d'écorce, crochet, pointe de sève qui luit */
function thorn2(c,x,y,ang,s,al,amber){const T=RONCE_FX,O=amber?['#c9701c',AMB[1],AMB[2],AMB[3]]:T.os;c.save();c.translate(x,y);c.rotate(ang);c.scale(s,s);c.globalAlpha*=al==null?1:al;
  P(c,[[-31,-7],[-25,-12],[-15,-11],[-12,0],[-15,11],[-25,13],[-32,7],[-28,1]],amber?'#8a4a12':T.tige[0]);P(c,[[-30,-7],[-25,-11],[-15,-10],[-13,-2],[-27,-1]],amber?AMB[1]:T.tige[2]);   /* moignon arraché */
  P(c,[[-17,-9.5],[-4,-8.2],[10,-5.6],[22,-2],[34,4],[21,3.4],[8,5.6],[-5,8.6],[-18,10]],O[0]);   /* dessous, dans l'ombre */
  P(c,[[-17,-9.5],[-4,-8.2],[10,-5.6],[22,-2],[34,4],[20,1.2],[7,1.6],[-6,2.6],[-17,3]],O[1]);
  P(c,[[-16,-9],[-4,-7.8],[10,-5.2],[22,-1.7],[31,2.6],[18,-1.6],[5,-3],[-8,-4],[-16,-4.6]],O[2]);
  P(c,[[-12,-8.4],[-2,-7.4],[10,-5],[19,-2.4],[8,-4.4],[-4,-5.8]],O[3]);
  if(amber)P(c,[[24,-.6],[34,4],[23,2.6]],'#fff');
  else{P(c,[[23,-1.4],[34,4],[22,3.2],[25.5,1]],VE[2]);P(c,[[28,1.4],[34,4],[27.6,3.3]],VE[3])}   /* la goutte de sève : le danger */
  c.strokeStyle=amber?'rgba(255,251,234,.8)':DEC.RIM(.5);c.lineWidth=1;c.lineCap='round';c.beginPath();c.moveTo(-29,-7.4);c.lineTo(-25,-11.4);c.lineTo(-16,-10.4);c.stroke();
  c.restore()}
/* rose : pâle, pétales en trois couronnes, aucune lueur verte (elle ne blesse pas) ; w = fanée */
function rose2(c,x,y,rot,s,w,al){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);c.globalAlpha*=al==null?1:al;
 if(w<.5){const g=c.createRadialGradient(0,0,0,0,0,30);g.addColorStop(0,'rgba(255,244,236,'+.35*(1-w*2)+')');g.addColorStop(1,'rgba(255,244,236,0)');c.fillStyle=g;c.fillRect(-30,-30,60,60)}
 const C=w>0?[['#ead8cc','#8a7058'],['#c7a9a3','#6d5844'],['#f6ebe2','#9a8064'],['#c98a92','#6a4a3a'],['#4f7a34','#5a4a30']].map(p=>w>.5?p[1]:p[0]):['#ead8cc','#c7a9a3','#f6ebe2','#c98a92','#4f7a34'];
 for(let k=0;k<5;k++){const a=k*1.2566+.6;P(c,[[0,0],[Math.cos(a-.25)*11,Math.sin(a-.25)*11],[Math.cos(a)*17,Math.sin(a)*17],[Math.cos(a+.25)*11,Math.sin(a+.25)*11]],C[4])}
 for(let k=0;k<5;k++){const a=k*1.2566,d=w*6;P(c,[[0,0],[Math.cos(a-.55)*10,Math.sin(a-.55)*10+d],[Math.cos(a-.2)*14,Math.sin(a-.2)*14+d],[Math.cos(a+.25)*13.5,Math.sin(a+.25)*13.5+d],[Math.cos(a+.6)*9,Math.sin(a+.6)*9+d]],C[1]);
  P(c,[[0,0],[Math.cos(a-.5)*9,Math.sin(a-.5)*9+d],[Math.cos(a-.15)*12.5,Math.sin(a-.15)*12.5+d],[Math.cos(a+.25)*11.5,Math.sin(a+.25)*11.5+d],[Math.cos(a+.5)*7,Math.sin(a+.5)*7]],C[0])}
 for(let k=0;k<4;k++){const a=k*1.5708+.8;P(c,[[0,0],[Math.cos(a-.6)*7,Math.sin(a-.6)*7],[Math.cos(a)*9,Math.sin(a)*9],[Math.cos(a+.6)*7,Math.sin(a+.6)*7]],C[2])}
 c.fillStyle=C[3];c.beginPath();c.arc(0,0,3.6,0,7);c.fill();c.strokeStyle='rgba(120,60,70,.6)';c.lineWidth=1;c.beginPath();c.arc(.6,.4,2,0,4.6);c.stroke();
 c.restore()}
function petalsFall(c,x,y,d,seed,cols){if(d<0||d>1.2)return;const r=rndS(seed);for(let i=0;i<7;i++){const vx=(r()-.5)*70,tm=d,px=x+vx*tm+Math.sin(tm*6+i)*8,py=Math.min(HYF+4,y+20*tm+90*tm*tm*r());
 c.save();c.globalAlpha=d>.8?1-(d-.8)/.4:1;c.translate(px,py);c.rotate(tm*4+i);c.fillStyle=cols[i%cols.length];c.beginPath();c.ellipse(0,0,4.5,2.4,0,0,7);c.fill();c.restore()}}
/* liane : corde de vigne épaisse, feuilles et épines */
function liana(c,pts,al,dry){const T=RONCE_FX,G=dry?T.sec:T.tige;c.save();c.globalAlpha=al==null?1:al;strk(c,pts,[[7.5,G[0]],[5,G[1]],[2.2,G[2]]]);
  strk(c,pts.map(p=>[p[0]-.6,p[1]-2]),[[1.1,DEC.RIM(dry?.22:.5)]]);
  let acc=0,n=0;for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]);acc+=L;if(acc>20){acc=0;n++;const an=Math.atan2(b[1]-a[1],b[0]-a[0]),sd=n%2?1:-1,nx=-Math.sin(an)*sd,ny=Math.cos(an)*sd,cx=Math.cos(an),cy=Math.sin(an);
    if(n%3===0){P(c,[[b[0]-cx*2,b[1]-cy*2],[b[0]+nx*11+cx*5,b[1]+ny*11+cy*5],[b[0]+nx*12+cx*13,b[1]+ny*12+cy*13],[b[0]+nx*3+cx*11,b[1]+ny*3+cy*11]],dry?'#3a2c18':T.feuille[0]);
      P(c,[[b[0],b[1]],[b[0]+nx*8+cx*6,b[1]+ny*8+cy*6],[b[0]+nx*10+cx*12,b[1]+ny*10+cy*12]],dry?'#5a4426':T.feuille[sd>0?1:2])}
    else P(c,[[b[0]-cx*3.2,b[1]-cy*3.2],[b[0]+nx*10+cx*3,b[1]+ny*10+cy*3],[b[0]+cx*3.2,b[1]+cy*3.2]],dry?'#8a7c5c':T.os[2])}}
  c.restore()}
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
/* ronce du Semis : mêmes trois tiges, mêmes hauteurs que ronce() */
function ronce(c,x,y,h,ph,seed,burn){if(h<=0)return;const r=rndS(seed),T=RONCE_FX,Z=RACINE_FX.ronce;c.save();c.translate(x,y);
  P(c,[[-32,1],[-14,-3],[8,-2],[30,1],[16,5],[-12,5]],RACINE_FX.terre[0]);
  for(let k=0;k<Z.mottes;k++){const mx=(k-(Z.mottes-1)/2)*13,s=(4+(k*37%5))*Math.min(1,h*2.5);P(c,[[mx-s,3],[mx-s*.4,2-s],[mx+s*.6,3-s*.6],[mx+s,4]],RACINE_FX.terre[1]);P(c,[[mx-s*.4,2-s],[mx+s*.6,3-s*.6],[mx,2.5-s*.3]],RACINE_FX.terre[2])}
  for(let k=0;k<3;k++){const sd=k-1,H=(118+r()*34)*(1-Math.abs(sd)*.22)*h,bend=(sd*26-10+(r()-.5)*10)*(.6+.4*h),cur=sd>0?1:-1,
   a=[sd*9,2],m=[sd*14+bend*.2-14,-H*.5],e=[bend+Math.sin(ph+k)*3,-H],tip=[e[0]+cur*22*h,e[1]+18*h];
   const P3=[];for(let i=0;i<=10;i++){const u=i/10;P3.push(i<10?bz2(a,m,e,u):e)}P3.push(tip);
   const w0=24-Math.abs(sd)*5,A=[],B=[];for(let i=0;i<P3.length;i++){const p=P3[i],q=P3[Math.min(P3.length-1,i+1)],o=P3[Math.max(0,i-1)],dx=q[0]-o[0],dy=q[1]-o[1],l=Math.hypot(dx,dy)||1,w=w0*(1-i/P3.length)*.5+.6;A.push([p[0]-dy/l*w,p[1]+dx/l*w]);B.push([p[0]+dy/l*w,p[1]-dx/l*w])}
   const mid=A.map((p,i)=>[lerp(B[i][0],p[0],Z.flanc),lerp(B[i][1],p[1],Z.flanc)]),bk=k===1?0:1,t0=bk?RACINE_FX.ombre:T.tige[0],t1=bk?T.tige[0]:T.tige[1],t2=bk?T.tige[1]:T.tige[2];
   P(c,A.concat(B.slice().reverse()),burn?lerpC(t0,'#c9701c',Math.min(1,burn)):t0);P(c,B.concat(mid.slice().reverse()),burn?lerpC(t1,'#ffae2a',Math.min(1,burn)):t1);P(c,B.concat(P3.slice().reverse()),burn?lerpC(t2,'#ffe08a',Math.min(1,burn)):t2);
   if(!burn)for(let i=2;i<P3.length-2;i+=2){const p=P3[i],q=mid[i];strk(c,[[p[0],p[1]],[q[0],q[1]+2.5]],[[1.1,'rgba(5,5,2,.5)']])}                       /* écorce */
   strk(c,B,[[bk?1.1:1.6,burn?'rgba(255,240,200,'+(.5+.5*Math.min(1,burn))+')':DEC.RIM(bk?.3:Z.lisere)]]);
   for(let i=2;i<P3.length-2;i+=2){const p=P3[i],q=P3[i+1],an=Math.atan2(q[1]-p[1],q[0]-p[0]),s2=i%4?1:-1,nx=-Math.sin(an)*s2,ny=Math.cos(an)*s2,L=12*h,cx=Math.cos(an),cy=Math.sin(an),tp=[p[0]+nx*(w0*.4+L)+cx*7,p[1]+ny*(w0*.4+L)+cy*7];
    P(c,[[p[0]+cx*3.5,p[1]+cy*3.5],tp,[p[0]-cx*3.5,p[1]-cy*3.5]],burn?'#ffd25e':T.os[1]);P(c,[[p[0]+cx*3.5,p[1]+cy*3.5],tp,[p[0],p[1]]],burn?'#fffbea':T.os[2])}
   if(!burn&&h>.5){const g=Z.goutte*Math.min(1,(h-.5)*2.4),d=cur;P(c,[[tip[0]-d*g*1.6,tip[1]-g*1.4],[tip[0]+d*g*.8,tip[1]+g*.4],[tip[0],tip[1]+g*1.9],[tip[0]-d*g*.9,tip[1]+g*.5]],VE[2]);P(c,[[tip[0]-d*g*.6,tip[1]],[tip[0]+d*g*.3,tip[1]+g*.5],[tip[0],tip[1]+g*1.5]],VE[3])}}   /* goutte de sève à la pointe */
 c.restore()}
function lerpC(a,b,u){const pa=[1,3,5].map(i=>parseInt(a.slice(i,i+2),16)),pb=[1,3,5].map(i=>parseInt(b.slice(i,i+2),16));return'rgb('+pa.map((v,i)=>Math.round(v+(pb[i]-v)*u)).join(',')+')'}
/* fente du sol qui s'ouvre (signal d'une ronce) : sève verte dans une fissure, comme la faille de braise du C1 */
function crack(c,x,y,k,w){if(k<=0)return;const P2=[];for(let i=0;i<=6;i++)P2.push([x-w+2*w*i/6,y+(i%2?3:-2)*k]);c.save();strk(c,P2,[[8*k,INK],[5*k,VE[1]],[2.4*k,VE[2]],[1*k,VE[3]]]);c.globalCompositeOperation='screen';gl(c,x,y,40*k,'185,207,90',.5*k);c.restore()}
function flowers(c,x,y,d,seed){if(d<=0)return;const r=rndS(seed*7+3);for(let i=0;i<6;i++){const fx=x-40+r()*70,fy=y+2+r()*8,g=ezo((d-i*.06)/.5);if(g<=0)continue;
 c.save();c.translate(fx,fy);c.scale(g,g);c.strokeStyle='#4f7a34';c.lineWidth=1.2;c.beginPath();c.moveTo(0,0);c.lineTo(0,-7);c.stroke();
 c.fillStyle=i%3?'#efe6d2':'#e6efc9';for(let k=0;k<5;k++){const a=k*1.2566;c.beginPath();c.ellipse(Math.cos(a)*3,-7+Math.sin(a)*2,2.6,1.5,a,0,7);c.fill()}c.fillStyle='#d9a441';c.fillRect(-1,-8,2,2);c.restore()}}

/* ---------- les contres (ambre) ---------- */
function bossHurt(o,u){if(u<0||u>1)return;o.stag=Math.sin(u*44)*5*(1-u);o.bow=(o.bow||0)-.1*bump(u,0,.1,1);o.eyes=.3+.7*u}
function column(c,x,y,u){if(u<0||u>.6)return;const ga=1-u/.6;c.save();c.globalAlpha=.75*ga;P(c,[[x-30*ga,y],[x-9*ga,-10],[x+9*ga,-10],[x+30*ga,y]],'rgba(255,214,110,.55)');P(c,[[x-11*ga,y],[x-3*ga,-10],[x+3*ga,-10],[x+11*ga,y]],'#fffbea');c.restore()}
function hitStar(c,p,u,big){if(u<0||u>.5)return;const v=u/.5;star(c,p[0],p[1],(big||170)*(1-v*.7),14,.1,'rgba(255,214,110,.8)',.4);star(c,p[0],p[1],(big||170)*.48*(1-v),14,.4,'#fffbea',.4);
 c.save();c.globalAlpha=1-v;for(let i=0;i<12;i++){const a=i*TAU/12+.2,L=(60+50*(i%3))*ez(clp(v*2.2,0,1));amberLine(c,[[p[0]+Math.cos(a)*L*.3,p[1]+Math.sin(a)*L*.3],[p[0]+Math.cos(a)*L,p[1]+Math.sin(a)*L]],3,1)}c.restore()}
/* rayon au sol : une fissure de lumière court le long d'un chemin posé au sol, croissants qui la suivent, colonne sous l'égaré */
function groundRay(c,path,u,onPass){const f=ez(clp(u/KI,0,1)),L=[0];for(let i=1;i<path.length;i++)L.push(L[i-1]+Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]));const tot=L[L.length-1],at=f*tot;
 const pts=[path[0]];let front=path[0];for(let i=1;i<path.length;i++){if(L[i]<=at)pts.push(path[i]);else{const q=(at-L[i-1])/(L[i]-L[i-1]);front=lp2(path[i-1],path[i],q);pts.push(front);break}front=path[i]}
 const fade=1-clp((u-KI-.1)/.6,0,1);if(fade>0){c.save();c.globalAlpha=fade;const J=pts.map((p,i)=>[p[0],p[1]+((i*37)%7-3)*1.2]);strk(c,J,[[10,'rgba(255,190,80,.45)'],[5,'#ffe08a'],[2,'#fffbea']]);c.restore()}
 if(u<KI+.05){for(let k=0;k<3;k++){const q=clp((u-k*.06)/KI,0,1);if(q<=0||q>=1)continue;const p=lp2(path[0],front,q/Math.max(.01,f)*f/Math.max(.01,f)),r=18+(30+10*k)*q,cy=p[1]-r*.62;c.save();c.globalAlpha=1-q*q*q;croissant(c,p[0],cy,0,r,'rgba(255,214,110,.55)',.5);croissant(c,p[0],cy,0,r*.86,'#ffe9a0',.42);croissant(c,p[0],cy,0,r*.6,'#fffbea',.3);c.restore()}
  for(let i=0;i<pts.length;i+=2)flammeA(c,pts[i][0],pts[i][1]+2,6,(12+10*Math.sin(TN*15+i))*fade,Math.sin(TN*3+i)*4,TN*14+i,.9)}
 if(onPass)onPass(at,L);return front}

/* une cloche d'ambre (aplats, sans contour sombre) ; x, y = sommet ; s échelle ; jig = vibration du bord */
function bell(c,x,y,s,al,jig){c.save();c.translate(x,y);c.scale(s*(1+(jig||0)),s);c.globalAlpha=al;
 const O=[[-10,0],[10,0],[22,10],[30,40],[38,70],[50,84],[-50,84],[-38,70],[-30,40],[-22,10]];
 P(c,O.map(p=>[p[0]*1.14,p[1]*1.08-4]),'rgba(255,190,80,.35)');P(c,O,'#ffae2a');
 P(c,[[-10,0],[-2,0],[-12,40],[-20,80],[-46,82],[-36,68],[-28,40],[-20,10]],'#ffd25e');P(c,[[-6,4],[-2,4],[-10,40],[-16,76],[-24,76],[-18,40]],'#fffbea');
 P(c,[[10,0],[22,10],[30,40],[38,70],[50,84],[30,84],[24,50],[16,12]],'#d9831f');
 P(c,[[-52,80],[52,80],[56,90],[-56,90]],'#ffe08a');P(c,[[-52,80],[0,80],[0,85],[-54,85]],'#fffbea');
 c.fillStyle='#ffe08a';c.fillRect(-4,-14,8,14);c.beginPath();c.arc(0,-16,8,Math.PI,0);c.lineWidth=4;c.strokeStyle='#ffae2a';c.stroke();
 c.fillStyle='rgba(120,60,10,.45)';c.beginPath();c.ellipse(0,90,50,6,0,0,7);c.fill();c.fillStyle='#ffe08a';c.beginPath();c.arc(Math.sin(TN*30)*6*(jig?1:0),94,7,0,7);c.fill();
 c.restore()}

function groundRings(c,p,u,n,R){for(let i=0;i<n;i++){const q=clp((u-i*.15)/.9,0,1);if(q>0&&q<1){c.save();c.strokeStyle='rgba(255,214,120,'+(1-q)+')';c.lineWidth=10*(1-q)+1;c.beginPath();c.ellipse(p[0],p[1],40+R*q,8+R*.16*q,0,0,TAU);c.stroke();c.restore()}}}
function bolt(c,a,b,seed,w,al){const r=rndS(seed),pts=[a];const n=9;for(let k=1;k<n;k++){const q=k/n;pts.push([lerp(a[0],b[0],q)+(r()-.5)*46,lerp(a[1],b[1],q)+(r()-.5)*12])}pts.push(b);
 strk(c,pts,[[w*2.6,'rgba(255,190,80,'+.35*al+')'],[w,'rgba(255,224,138,'+al+')'],[w*.4,'rgba(255,255,244,'+al+')']]);return pts}
/* ---------- le villageois (nouveau dessin, même pinceau que les égarés : aplats, plans éclairés, liseré de bougie) ----------
   De trois quarts, tourné vers le Veilleur (gauche). Origine : le sol sous les pieds. Hauteur ~100 unités à l'échelle 1 (un peu plus petit que le Veilleur).
   o.ph phase de marche ; o.lit 0..1 lumière ambrée reçue (le Veilleur le tient) ; o.lie 0..1 couché sur le dos ; o.fall 0..1 tombé face contre terre ;
   o.roots 0..1 racines d'un égaré caché ; o.out bougie éteinte ; o.grab 0..1 bras tendus pour saisir ; o.noCandle la bougie est posée au sol par l'appelant */
const VCL=[['#6a5538','#4a3a26','#8a7350'],['#4d5560','#343a44','#6d7682'],['#6b4a3c','#4a3128','#8c6a58']];
function villageois(c,px,py,s,t,o){o=o||{};const k=o.k||0,cl3=VCL[k%3],ph=o.ph==null?t*5:o.ph,lie=o.lie||0,fall=o.fall||0,rt=o.roots||0,lit=o.lit||0,gb=o.grab||0;
 const walk=o.still?0:1,st=Math.sin(ph)*walk,bob=Math.abs(Math.cos(ph))*1.6*walk,pu=.5+.5*Math.sin(t*2.6+k);
 c.save();if(o.a!=null)c.globalAlpha*=o.a;c.translate(px,py);c.scale(s,s);
 /* ombre au sol */
 c.fillStyle='rgba(0,0,0,'+(.35*(1-lie*.3))+')';c.beginPath();c.ellipse(lie*40,1,24+lie*30,4.5,0,0,7);c.fill();
 /* aura : lueur douce qui pulse (crème), ambrée quand le Veilleur le tient */
 {const r=70,cx=-6,cy=-58,g=c.createRadialGradient(cx,cy,0,cx,cy,r),a=(.16+.1*pu)*(1-lie*.5)*(o.out?.3:1);
  const rr=Math.round(lerp(236,255,lit)),gg=Math.round(lerp(240,196,lit)),bb=Math.round(lerp(204,92,lit));
  g.addColorStop(0,'rgba('+rr+','+gg+','+bb+','+(a+.22*lit)+')');g.addColorStop(1,'rgba('+rr+','+gg+','+bb+',0)');c.fillStyle=g;c.fillRect(cx-r,cy-r,2*r,2*r)}
 if(lie>0){c.translate(0,-17*lie);c.rotate(1.5*ez(lie))}
 if(fall>0){c.rotate(-1.45*ez(fall))}
 c.translate(0,-bob);
 const lean=.06+gb*.25;c.rotate(-lean*(1-lie));
 /* pieds (sabots) qui alternent sous l'ourlet */
 const f1=st*7,f2=-st*7;
 c.fillStyle='#1b130c';c.beginPath();c.ellipse(-4+f2,-1.5,6,2.6,0,0,7);c.fill();
 c.fillStyle='#2a1d12';c.beginPath();c.ellipse(-4+f1,-1.2,6.5,2.8,0,0,7);c.fill();
 /* racines d'un égaré caché : elles jaillissent du dos (même pinceau que les égarés) */
 if(rt>0){/* comme les racines-bois des égarés : épaisses, fourchues, liseré vert, elles déchirent le manteau */
  for(let i=0;i<4;i++){const a0=[6+i*2,-58-i*6],L=(40+i*12)*rt,an=-1.25-i*.28+Math.sin(t*28+i)*.04*rt,e=[a0[0]+Math.cos(an)*L*.55+L*.25,a0[1]+Math.sin(an)*L],m=[a0[0]+L*.55,a0[1]-L*.25];
   const pts=[];for(let j=0;j<=8;j++)pts.push(bz2(a0,m,e,j/8));
   strk(c,pts,[[9-i,INK],[6.5-i*.8,BK[1]],[2.2,BK[2]]]);strk(c,pts.slice(2),[[1.2,'rgba(185,207,90,'+(.9*rt)+')']]);
   const f=pts[5],f2=[f[0]+10*rt,f[1]-14*rt];strk(c,[f,f2],[[4,INK],[2.4,BK[2]]]);diamond(c,e[0],e[1],2.2,'rgba(230,248,160,'+rt+')')}}
 /* manteau de laine : le corps */
 const sw=st*2.2;
 const body=[[-13,-76],[-17,-60],[-21,-30],[-24+sw,-4],[-12+sw*.6,-1],[2+sw*.3,-3],[13+sw*.4,-1],[21+sw,-5],[19,-34],[17,-62],[15,-78]];
 P(c,body.map(p=>[p[0]*1.06,p[1]*1.02+.6]),'#120c07');P(c,body,cl3[0]);
 /* plan d'ombre du dos, plan éclairé de devant (la bougie) */
 P(c,[[15,-78],[17,-62],[19,-34],[21+sw,-5],[13+sw*.4,-1],[8,-30],[8,-62]],cl3[1]);
 P(c,[[-13,-76],[-17,-60],[-21,-30],[-24+sw,-4],[-18+sw*.7,-3],[-14,-32],[-9,-64]],cl3[2]);
 /* plis de la laine */
 c.strokeStyle='rgba(10,6,3,.4)';c.lineWidth=1.3;c.lineCap='round';for(let i=0;i<3;i++){c.beginPath();c.moveTo(-6+i*7,-50);c.quadraticCurveTo(-7+i*7+sw*.3,-26,-9+i*8+sw*.8,-4);c.stroke()}
 /* ourlet clair et ceinture de corde */
 c.strokeStyle='rgba(230,214,170,.35)';c.lineWidth=1.4;c.beginPath();c.moveTo(-24+sw,-4);c.lineTo(-12+sw*.6,-1);c.lineTo(2+sw*.3,-3);c.lineTo(13+sw*.4,-1);c.lineTo(21+sw,-5);c.stroke();
 c.strokeStyle='#2b2014';c.lineWidth=2.4;c.beginPath();c.moveTo(-18,-42);c.lineTo(18,-44);c.stroke();c.strokeStyle='#8a7550';c.lineWidth=1.2;c.beginPath();c.moveTo(-12,-41);c.lineTo(-14,-30);c.stroke();
 /* châle sur les épaules */
 P(c,[[-15,-80],[-19,-66],[-10,-58],[6,-60],[18,-66],[16,-80],[2,-86]],'#3a2f22');
 P(c,[[-15,-80],[-19,-66],[-10,-58],[-6,-70],[-4,-82]],'#5a4a34');
 /* capuche, tête penchée : il marche les yeux clos */
 c.save();c.translate(-2,-84);c.rotate(.18+.03*Math.sin(t*1.3+k));
 P(c,[[-12,0],[-14,-10],[-10,-20],[0,-25],[11,-21],[15,-10],[13,2],[2,5]],'#120c07');
 P(c,[[-11,0],[-13,-10],[-9,-19],[0,-23],[10,-19],[13,-9],[12,1],[2,4]],'#463826');
 P(c,[[-11,0],[-13,-10],[-9,-19],[-2,-21],[-5,-10]],'#5e4c34');
 /* visage dans l'ombre, bas du visage éclairé par la bougie */
 P(c,[[-13,-9],[-12,-15],[-8,-17],[-3,-14],[-2,-6],[-6,0],[-11,-2]],'#2a1d13');
 P(c,[[-13,-9],[-11,-3],[-7,-1],[-4,-5],[-8,-8]],o.out?'#7a6248':'#d9b08a');
 P(c,[[-13,-9],[-12,-12],[-10,-11],[-10,-8]],o.out?'#5e4a36':'#c69a74');
 if(rt>.3){c.fillStyle=EYE;c.beginPath();c.ellipse(-9,-11,1.7,1.1,-.2,0,7);c.fill();c.globalCompositeOperation='screen';const ge=c.createRadialGradient(-9,-11,0,-9,-11,9);ge.addColorStop(0,'rgba(185,207,90,'+(.7*rt)+')');ge.addColorStop(1,'rgba(185,207,90,0)');c.fillStyle=ge;c.fillRect(-18,-20,18,18);c.globalCompositeOperation='source-over'}
 else{c.strokeStyle='#3a2616';c.lineWidth=1;c.beginPath();c.moveTo(-11.5,-10.5);c.quadraticCurveTo(-9.5,-9.5,-7.5,-10.6);c.stroke()}
 c.restore();
 /* bras : manches qui ramènent la bougie contre la poitrine (ou tendus pour saisir) */
 const hx=lerp(-21,-34,gb),hy=lerp(-50,-62,gb);
 c.lineCap='round';c.strokeStyle='#120c07';c.lineWidth=9.5;c.beginPath();c.moveTo(-6,-72);c.quadraticCurveTo(-12,-56,hx+2,hy);c.stroke();
 c.strokeStyle=cl3[1];c.lineWidth=7.5;c.stroke();c.strokeStyle=cl3[2];c.lineWidth=2.4;c.beginPath();c.moveTo(-9,-66);c.quadraticCurveTo(-13,-55,hx+3,hy-2);c.stroke();
 c.fillStyle=o.out?'#7a6248':'#d9b08a';c.beginPath();c.ellipse(hx,hy+1,3.6,3,0,0,7);c.fill();
 /* la bougie, dans sa coupelle de laiton */
 if(!o.noCandle&&!gb)candle(c,hx-1,hy-1,t,o.out,lit,k);
 /* liseré chaud de la bougie sur le devant */
 if(!o.out){c.strokeStyle='rgba(255,206,120,'+(.45+.25*lit)+')';c.lineWidth=1.3;c.beginPath();c.moveTo(-14,-74);c.lineTo(-18,-60);c.lineTo(-21,-32);c.stroke()}
 c.restore()}
/* bougie : coupelle, cire, flamme en goutte (trois tons) et halo ; x, y = la main */
function candle(c,x,y,t,out,lit,k){const f=.85+.15*Math.sin(t*11+(k||0)*2)+.06*Math.sin(t*23),L=lit||0;
 c.fillStyle='#8a6a2a';c.beginPath();c.ellipse(x,y+1,5.4,1.8,0,0,7);c.fill();c.fillStyle='#c9a24a';c.fillRect(x-4.6,y-.6,9.2,1.2);
 c.fillStyle='#efe6cc';c.fillRect(x-2,y-12,4,12);c.fillStyle='#cfc4a6';c.fillRect(x+.8,y-12,1.2,12);
 if(out){c.fillStyle='rgba(150,150,140,.35)';for(let i=0;i<3;i++){const u=((t*.8+i*.33)%1);c.beginPath();c.arc(x+Math.sin(u*6+i)*3,y-14-u*18,1.5+u*2.5,0,7);c.fill()}return}
 const hg=c.createRadialGradient(x,y-16,0,x,y-16,26+10*L);hg.addColorStop(0,'rgba(255,214,120,'+(.55+.3*L)+')');hg.addColorStop(1,'rgba(255,214,120,0)');c.fillStyle=hg;c.fillRect(x-36,y-52,72,72);
 const h=(8+3*L)*f;c.fillStyle='#ff9a35';c.beginPath();c.moveTo(x,y-13-h);c.quadraticCurveTo(x+3.4,y-15,x,y-12);c.quadraticCurveTo(x-3.4,y-15,x,y-13-h);c.fill();
 c.fillStyle='#ffe08a';c.beginPath();c.moveTo(x,y-13-h*.8);c.quadraticCurveTo(x+2.2,y-15,x,y-12.6);c.quadraticCurveTo(x-2.2,y-15,x,y-13-h*.8);c.fill();
 c.fillStyle='#fffbea';c.beginPath();c.ellipse(x,y-14.6,.9,1.8,0,0,7);c.fill()}
/* le villageois endormi dans la mousse, repoussé sur le dos : tête vers le bois, mains croisées, il respire */
function sleeper(c,x,y,s,t,k,al){const cl3=VCL[(k||0)%3],br=1+.04*Math.sin(t*2.2+(k||0));c.save();c.globalAlpha*=al;c.translate(x,y);c.scale(s,s);
 c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(0,1,52,5,0,0,7);c.fill();
 const M=[[-50,-1],[-46,-9],[-28,-14],[-8,-19*br],[14,-21*br],[30,-17],[40,-8],[44,-1]];
 P(c,M.map(p=>[p[0]*1.04,p[1]*1.12+.5]),'#120c07');P(c,M,cl3[0]);
 P(c,[[-50,-1],[-46,-6],[-28,-9],[-8,-12*br],[14,-13*br],[30,-10],[44,-1]],cl3[1]);
 P(c,[[-46,-9],[-28,-14],[-8,-19*br],[14,-21*br],[12,-17*br],[-8,-15*br],[-28,-11]],cl3[2]);
 c.strokeStyle='rgba(10,6,3,.4)';c.lineWidth=1.2;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-34+i*16,-12);c.quadraticCurveTo(-30+i*16,-6,-36+i*16,-1);c.stroke()}
 c.strokeStyle='#2b2014';c.lineWidth=2.2;c.beginPath();c.moveTo(0,-18*br);c.lineTo(2,-2);c.stroke();
 /* sabots */
 c.fillStyle='#1b130c';c.beginPath();c.ellipse(-52,-4,3.4,5.5,.3,0,7);c.fill();c.beginPath();c.ellipse(-47,-6,3.2,5,.1,0,7);c.fill();
 /* mains croisées sur la poitrine */
 c.fillStyle='#d9b08a';c.beginPath();c.ellipse(18,-21*br,4,3,0,0,7);c.fill();c.strokeStyle=cl3[1];c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(28,-16);c.lineTo(20,-20*br);c.stroke();
 /* capuche et visage tourné vers le ciel, yeux clos */
 P(c,[[30,-6],[32,-17],[40,-22],[50,-18],[54,-8],[50,0],[36,1]],'#120c07');P(c,[[31,-6],[33,-16],[40,-21],[49,-17],[53,-8],[49,-1],[36,0]],'#463826');
 P(c,[[36,-12],[39,-19],[46,-19],[48,-13],[44,-9]],'#d9b08a');P(c,[[36,-12],[39,-19],[42,-19],[40,-12]],'#c69a74');
 c.strokeStyle='#3a2616';c.lineWidth=1;c.beginPath();c.moveTo(41,-15.5);c.quadraticCurveTo(43,-14.5,45,-15.6);c.stroke();
 c.restore()}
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
