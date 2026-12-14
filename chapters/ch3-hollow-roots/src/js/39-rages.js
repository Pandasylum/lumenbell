/* ---------- rages du C3 : grammaire commune « la lune se voile » (planche validée c3-rages, 13 déc. 2026 ; docs/decisions/2026-12-13-c3-rages-spectaculaires.md) ----------
   À l'entrée d'une rage, la matière du boss prend la lune : la nuit tombe sur le décor (voile), on ne lit plus que le boss, ses menaces (sève, bougies)
   et le Veilleur. Ce qui sort du sol s'annonce toujours de la même façon (groundTell). Le contre (foudre et tonnerre, réservés aux rages) lève le voile.
   Commun aux trois phases : voile (RG), broussaille en ruban (mkTangle, drawTangle), annonce du sol (groundTell), terre qui éclate (solImpact). Temps : RGT (04-tables.js). Dessin seul. */
const RGc=(v,a,b)=>v<a?a:v>b?b:v,RGp=(t,a,b)=>RGc((t-a)/(b-a),0,1),RGs=u=>{u=RGc(u,0,1);return u*u*(3-2*u)},RGe=u=>1-Math.pow(1-RGc(u,0,1),3);
function rndR(s){let x=(s*9301+49297)%233280;return()=>{x=(x*9301+49297)%233280;return x/233280}}
const RG={
  /* le voile : il assombrit le décor, dessiné sous le boss  */
  veil(c,k){if(k<=0)return;c.fillStyle='rgba(3,8,7,'+(.66*k)+')';c.fillRect(-60,-60,W+120,H+120)},
  /* un voile plus léger sur le boss (la lune ne l'éclaire plus), sous ses menaces et le Veilleur */
  dim(c,k){if(k<=0)return;c.fillStyle='rgba(3,8,7,'+(.2*Math.min(1,k))+')';c.fillRect(-60,-60,W+120,H+120)},
  /* entrée et sortie : monte de a à b (s depuis le départ de la rage), se lève sur r s après le coup du contre (h, même repère) */
  k(lt,a,b,h,r){return RGs(RGp(lt,a,b))*(h==null?1:1-RGs(RGp(lt,h+.1,h+.1+(r||.9))))},
  /* rage ratée (phase III) : la scène est coupée .8 s après l'échec (cut3, 32-p3.js) ; le voile se lève sur ce temps au lieu de sauter. nm : sort de la rage, t : temps de jeu */
  fade(nm,t){const sp=(S.sps||[]).find(q=>q.nm===nm&&q.cut!=null&&q.st<=t);return sp?1-RGs(RGp(t,sp.cut-.8,sp.cut)):1}};

/* ---------- broussaille : ronces ou racines précalculées, qui poussent, brûlent, cassent et tombent ----------
   roots : [x, y, angle, longueur, épaisseur, départ (s)] ; o.depth : niveaux de rameaux ; o.keep : part qui reste pendue après la chute ;
   o.arcs : [S, C, E, épaisseur, départ, durée] : une grande tige courbe (bézier) et ses rameaux */
function mkTangle(seed,roots,o){o=o||{};const r=rndR(seed),B=[];
  const grow=(a,ang,L,w,t0,dep)=>{const n=12,pts=[a];let p=a,an=ang;for(let i=1;i<=n;i++){an+=(r()-.5)*(o.wig||.3)+(o.bend||0);p=[p[0]+Math.cos(an)*L/n,p[1]+Math.sin(an)*L/n];pts.push(p)}
    const dur=(o.dur||.34)+.08*dep;B.push({pts,w0:w,w1:Math.max(1.4,w*.16),t0,dur,dep,fv:[(r()-.5)*140,-30-r()*90,(r()-.5)*2.6],keep:r()<(o.keep||0)&&dep<2,thorn:o.thorn!==false});
    if(dep<(o.depth==null?2:o.depth))for(const f of[.32+r()*.14,.6+r()*.16]){const i=Math.round(f*n),sd=r()<.5?-1:1;grow(pts[i],an*.4+ang*.6+sd*(.45+r()*.55),L*(.42+r()*.22),w*(1-f)*.95,t0+f*dur*.85,dep+1)}};
  roots.forEach(([x,y,ang,L,w,t0])=>grow([x,y],ang,L,w||16,t0||0,0));
  (o.arcs||[]).forEach(([S0,C,E,w,t0,dur])=>{const n=18,pts=[];for(let i=0;i<=n;i++){const u=i/n;pts.push([(1-u)*(1-u)*S0[0]+2*(1-u)*u*C[0]+u*u*E[0],(1-u)*(1-u)*S0[1]+2*(1-u)*u*C[1]+u*u*E[1]])}
    B.push({pts,w0:w,w1:Math.max(3,w*.28),t0,dur:dur||.9,dep:0,fv:[(r()-.5)*120,-20-r()*60,(r()-.5)*1.6],keep:r()<(o.keepArc||0),thorn:o.thorn!==false});
    for(const f of(o.kidF||[.28,.5,.72,.88])){const i=Math.round(f*n),a=pts[i],b=pts[i+1]||pts[i],an=Math.atan2(b[1]-a[1],b[0]-a[0]),sd=r()<.5?-1:1;grow(a,an+sd*(.6+r()*.6),(o.kidL||120)*(.6+r()*.6),w*(1-f*.6)*.55,t0+f*(dur||.9),1)}});
  return B}
/* une tige effilée : aplat sombre, liseré clair côté source, veine de sève au milieu ; épines ; amb : elle brûle d'ambre */
function ribbonR(c,P,w0,w1,col,rim,vein,thorn,amb){const n=P.length;if(n<2)return;const A=[],Bb=[];
  for(let i=0;i<n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,w=(w0+(w1-w0)*i/(n-1))/2;A.push([P[i][0]-dy/l*w,P[i][1]+dx/l*w]);Bb.push([P[i][0]+dy/l*w,P[i][1]-dx/l*w])}
  c.fillStyle=col;c.beginPath();A.concat(Bb.slice().reverse()).forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fill();
  if(rim){c.strokeStyle=rim;c.lineWidth=1.4;c.beginPath();Bb.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()}
  if(thorn)for(let i=2;i<n-1;i+=2){const p=P[i],q=P[i+1],an=Math.atan2(q[1]-p[1],q[0]-p[0]),sd=i%4?1:-1,nx=-Math.sin(an)*sd,ny=Math.cos(an)*sd,w=(w0+(w1-w0)*i/(n-1))/2,L=w+4+w0*.12;
    c.fillStyle=col;c.beginPath();c.moveTo(p[0]+Math.cos(an)*4,p[1]+Math.sin(an)*4);c.lineTo(p[0]+nx*L+Math.cos(an)*6,p[1]+ny*L+Math.sin(an)*6);c.lineTo(p[0]-Math.cos(an)*4,p[1]-Math.sin(an)*4);c.fill()}
  if(vein){c.strokeStyle=vein;c.lineWidth=Math.max(1,w0*.12);c.lineCap='round';c.beginPath();P.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()}
  if(amb>0){c.lineCap='round';c.lineJoin='round';for(const [k,cc] of[[1,'rgba(255,190,80,'+.35*amb+')'],[.45,'rgba(255,214,120,'+amb+')'],[.18,'rgba(255,251,234,'+amb+')']]){c.strokeStyle=cc;c.lineWidth=Math.max(1.2,w0*k);c.beginPath();P.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()}}}
/* g : s depuis le début de la pousse ; o.rg : sève 0..1 ; o.burn(b) : ambre 0..1 (1 et plus : brûlée) ; o.fall : s depuis la cassure ; o.col, o.rim, o.vc */
function drawTangle(c,TG,g,o){o=o||{};const col=o.col||'#14180f',rim=o.rim||'rgba(214,214,160,.34)',vc=o.vc||'185,207,90';
  for(const b of TG){const rv=RGc((g-b.t0)/b.dur,0,1);if(rv<=0)continue;const n=b.pts.length-1,f=rv*n,i0=Math.floor(f),P=b.pts.slice(0,i0+1);
    if(i0<n){const a=b.pts[i0],e=b.pts[i0+1],u=f-i0;P.push([a[0]+(e[0]-a[0])*u,a[1]+(e[1]-a[1])*u])}
    const bu=typeof o.burn==='function'?o.burn(b):(o.burn||0),fd=o.fall==null?-1:o.fall-b.dep*.06;
    let cc=col,vein=o.rg>0?'rgba('+vc+','+(.75*o.rg)+')':null,amb=0;
    if(bu>0){amb=bu<1?bu:Math.max(0,1-(bu-1)*1.4);vein=null;if(bu>=1)cc='#0b0a07'}
    if(fd>0&&!b.keep){const [vx,vy,vr]=b.fv,a=1-RGp(fd,.45,.9);if(a<=0)continue;const p0=P[0];c.save();c.globalAlpha*=a;c.translate(p0[0]+vx*fd,p0[1]+vy*fd+560*fd*fd);c.rotate(vr*fd);c.translate(-p0[0],-p0[1]);
      ribbonR(c,P,b.w0,b.w1,cc,rim,null,b.thorn,amb*.6);c.restore();continue}
    if(fd>0&&b.keep){cc='#0b0a07';vein=null;amb=0}
    ribbonR(c,P,b.w0*(.6+.4*rv),b.w1,cc,rim,vein,b.thorn,amb)}}

/* ---------- annonce de ce qui sort du sol (commune à tous les sorts « par-dessous ») ----------
   RGT.tell.lead s avant le coup, à l'endroit où ça sort (jamais sur le Veilleur) : la terre tremble et se bombe, une fente de sève en étoile s'ouvre,
   sa lueur bat de plus en plus vite, des mottes sautent ; au dernier instant (RGT.tell.open) la fente s'ouvre en grand. Son : grondement qui monte (« sol », 64-sfx.js). */
function groundTell(c,x,y,lt,ti,w){const G=RGT.tell,d=ti-lt;if(d<0||d>G.lead)return;const u=1-d/G.lead,ua=G.floor+(1-G.floor)*u,W2=Math.max(w||40,46)*(.55+.65*RGe(u)),op=d<G.open?1-d/G.open:0,sh=Math.sin(lt*70)*2.4*u;
  c.save();c.translate(sh,0);
  const Hh=20*u+12*op;   /* la terre se bombe */
  c.fillStyle='#0e120a';c.beginPath();c.moveTo(x-W2*1.6,y+4);c.quadraticCurveTo(x,y-Hh*1.15,x+W2*1.6,y+4);c.closePath();c.fill();
  c.strokeStyle='rgba(214,214,160,'+(.5*ua)+')';c.lineWidth=2;c.beginPath();c.moveTo(x-W2*1.3,y);c.quadraticCurveTo(x,y-Hh,x+W2*1.3,y);c.stroke();
  /* la fente de sève : battement de plus en plus rapide, fentes en étoile */
  const pulse=.55+.45*Math.sin(lt*(10+40*u)),L=[],P0=[];for(let i=0;i<=10;i++){const v=i/10,b=Math.sin(v*Math.PI);P0.push([x-W2+2*W2*v,y-Hh*.55*b+(i%2?4:-3)*(1+op*2)])}L.push(P0);
  for(const a of[-2.3,-1.6,-.9,-.35]){const R=W2*(.35+.45*u)*(a<-1.2?.8:1),Q=[[x+(a+1.3)*8,y-Hh*.5]];for(let k=1;k<=3;k++)Q.push([Q[0][0]+Math.cos(a)*R*k/3+(k%2?4:-4),Q[0][1]+Math.sin(a)*R*k/3*.55]);L.push(Q)}
  c.lineCap='round';c.lineJoin='round';
  for(const [k,col] of[[10+8*op,'rgba(6,10,4,.95)'],[5+4*op,'rgba(74,110,28,'+(.8*ua)+')'],[3+3*op,'rgba(156,194,58,'+(ua*pulse)+')'],[1.4+1.4*op,'rgba(236,250,170,'+(ua*pulse)+')']])L.forEach((Q,j)=>{c.strokeStyle=col;c.lineWidth=j?k*.55:k;c.beginPath();Q.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()});
  /* mottes qui sautent au rythme */
  for(let i=0;i<7;i++){const ph=((lt*(2.2+u*3)+i*.19)%1),hop=Math.sin(ph*Math.PI)*(10+26*u+20*op),px=x-W2*1.1+(i+.5)*W2*.32;c.fillStyle=i%2?'#2a2014':'#1b160e';c.beginPath();c.ellipse(px,y-Hh*.4-hop,4+u*2.5,3,ph*3,0,TAU);c.fill();c.strokeStyle='rgba(214,214,160,.35)';c.lineWidth=1;c.stroke()}
  c.restore()}
/* ---------- impact au sol : la terre éclate, fente en étoile, poussière ; d = s depuis le coup, k = taille, gy = sol des éclats ---------- */
function solImpact(c,x,y,d,seed,k,gy){if(d<0||d>.8)return;k=k||1;const r=rndR(seed),f=1-d/.8;c.save();c.lineCap='round';
  for(let i=0;i<7;i++){const a=Math.PI+(i/6)*Math.PI*.9+.05*r(),L=(40+40*r())*k*RGe(Math.min(1,d/.12));const ex=x+Math.cos(a)*L*1.6,ey=y+Math.abs(Math.sin(a))*L*.18+2;
    c.strokeStyle='rgba(6,10,4,'+(.9*f)+')';c.lineWidth=5*k;c.beginPath();c.moveTo(x,y);c.lineTo((x+ex)/2+6*r()-3,(y+ey)/2);c.lineTo(ex,ey);c.stroke();
    c.strokeStyle='rgba(156,194,58,'+(.8*f*f)+')';c.lineWidth=1.6*k;c.stroke()}
  for(let i=0;i<3;i++){const g=RGe(Math.min(1,d/.5)),w=(50+30*i)*k*(.4+.8*g);c.fillStyle='rgba(42,32,20,'+(.45*f*(1-i*.25))+')';c.beginPath();c.ellipse(x+(i-1)*24*g,y-8-14*g*i,w,12+10*g,0,0,TAU);c.fill()}
  c.restore();eclats(c,x,y-4,d,Math.round(16*k),['#2a2014','#1b160e','#3a2b19',VE[2]],340*k,seed,gy==null?y+6:gy)}
/* la foudre des contres de rage (LB.foudre, shared/js/26-foudre.js), teinte ambre comme en phase II */
const GF1=LB.foudre.make('255,232,170');
