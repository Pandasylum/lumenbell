/* ===== PLANCHE : souffle et contre (mêmes instants, même place, mêmes aplats que la phase III) ===== */
function lanSol(){const s=G.pl.s;return s==='dash'||s==='stab'||s==='cast'||s==='ring'?1:s==='act'?.85:.62}
function feuSol(){const b=G.boss,f=FEN.f;let k=0;if(b.s==='fl_in')k=.4*es(clamp01(b.t/T.fli));else if(b.s==='fl_out')k=.4+.6*eo(clamp01(b.t/T.flo));else if(b.s==='fl_rec')k=1-clamp01(b.t/.45);
  if(f){const u=(G.time-f.t0)/.9;if(u>=0&&u<1)k=Math.max(k,1-es(u))}return k*(reduce?1:.92+.08*Math.sin(G.time*27))}
/* jet : une nappe qui roule. Fumée mate au-dessus, bords en vagues qui remontent vers la gueule, cœur clair, langues détachées */
function jet2(c,o,f,wd,t,a){const dx=f[0]-o[0],dy=f[1]-o[1],L=Math.hypot(dx,dy);if(L<4)return;const u=[dx/L,dy/L],n=[-u[1],u[0]],at=(v,w)=>[o[0]+dx*v+n[0]*w,o[1]+dy*v+n[1]*w];
  c.save();c.globalAlpha=clamp01(a);c.lineJoin='round';
  for(let i=0;i<7;i++){const v=.22+i*.11,q=(t*1.6+i*.37)%1,p=at(v,wd*v*.7),r=(8+wd*.34*v)*(1-q*.35);c.fillStyle=i%2?'#3b1c36':'#54263a';c.beginPath();c.ellipse(p[0]-u[0]*q*14,p[1]-q*22-wd*.24*v,r*1.35,r,0,0,6.283);c.fill()}
  [[1,'#8e2418',0],[.78,'#d4501f',1],[.54,'#ff9a35',2],[.27,'#ffe08a',3]].forEach(([w,col,j])=>{const N=7,l=1-j*.045,h=[],b=[],W0=v=>(5+Math.pow(v,.8)*wd)*w,sw=v=>Math.sin(t*17-v*8)*7*v;
    for(let i=0;i<=N;i++){const v=i/N*l,ph=t*21-i*2.1+j*.6;h.push(at(v,W0(v)*(1+.13*Math.sin(ph))+sw(v)));b.push(at(v,-W0(v)*(1+.13*Math.sin(ph+2.4))+sw(v)))}
    c.fillStyle=col;c.beginPath();c.moveTo(h[0][0],h[0][1]);
    const vague=(P,sg)=>{for(let i=1;i<P.length;i++){const A=P[i-1],B=P[i],k=wd*w*(.12+.2*i/N);   /* chaque vague gonfle puis se casse en pointe vers l'arrière */
      c.quadraticCurveTo((A[0]+B[0])/2+n[0]*k*sg+u[0]*k*.5,(A[1]+B[1])/2+n[1]*k*sg+u[1]*k*.5,B[0]+n[0]*k*.25*sg-u[0]*k*.3,B[1]+n[1]*k*.25*sg-u[1]*k*.3);c.lineTo(B[0],B[1])}};
    vague(h,1);const e=at(l,sw(l)),fw=wd*w;
    const bout=[[.72,.34],[.3,.22],[.34,.62],[-.08,.3],[-.14,.56],[-.5,.2],[-.6,.36]];bout.forEach(([p,q],i)=>{const z=q*(1+.18*Math.sin(t*24+i*2+j));c.lineTo(e[0]+n[0]*fw*p+u[0]*fw*z,e[1]+n[1]*fw*p+u[1]*fw*z)});
    c.lineTo(b[N][0],b[N][1]);const R=b.slice().reverse();for(let i=1;i<R.length;i++){const A=R[i-1],B=R[i],k=wd*w*(.12+.2*(1-i/N));c.quadraticCurveTo((A[0]+B[0])/2-n[0]*k+u[0]*k*.5,(A[1]+B[1])/2-n[1]*k+u[1]*k*.5,B[0],B[1])}
    c.closePath();c.fill()});
  for(let i=0;i<9;i++){const q=(t*2.4+i*.29)%1,v=.25+.7*((i*.37+q*.3)%1),sd=i%2?1:-1,p=at(v,sd*(wd*v*(1.05+q*.5)+5)),z=(11-q*9)*(.5+v*.6);c.fillStyle=i%3?'#d4501f':'#ff9a35';c.beginPath();c.moveTo(p[0]+u[0]*z,p[1]+u[1]*z);c.quadraticCurveTo(p[0]+n[0]*z*.6*sd,p[1]+n[1]*z*.6*sd,p[0]-u[0]*z*1.5+n[0]*z*sd,p[1]-u[1]*z*1.5+n[1]*z*sd);c.quadraticCurveTo(p[0]-u[0]*z*.2,p[1]-u[1]*z*.2,p[0]+u[0]*z,p[1]+u[1]*z);c.fill()}
  c.restore()}
/* langue de feu qui suit une courbe (4 points), de plus en plus fine, quatre tons ; k0..k1 : part visible, z épaisseur */
function langue(P,wd,k0,k1,z,t){const f=u=>{const v=1-u;return[0,1].map(k=>v*v*v*P[0][k]+3*v*v*u*P[1][k]+3*v*u*u*P[2][k]+u*u*u*P[3][k])};if(k1-k0<.05||z<.05)return;
  [[1,'#8e2418'],[.72,'#d4501f'],[.46,'#ff9a35'],[.22,'#ffe08a']].forEach(([w,col],j)=>{const N=9,h=[],b=[],e1=k1-(k1-k0)*j*.07;for(let i=0;i<=N;i++){const x=i/N,u=k0+(e1-k0)*x,p=f(u),q=f(Math.min(1,u+.02)),r=f(Math.max(0,u-.02)),a=Math.atan2(q[1]-r[1],q[0]-r[0]),
      W=wd*w*z*Math.pow(Math.sin(Math.min(1,.18+x*.82)*Math.PI),.7)*(1+.22*Math.sin(t*22-i*1.9+j)),V=wd*w*z*Math.pow(Math.sin(Math.min(1,.18+x*.82)*Math.PI),.7)*(1+.22*Math.sin(t*22-i*1.9+j+2.2));h.push([p[0]-Math.sin(a)*W,p[1]+Math.cos(a)*W]);b.push([p[0]+Math.sin(a)*V,p[1]-Math.cos(a)*V])}
    const L=[...h,...b.reverse()];ctx.fillStyle=col;ctx.beginPath();ctx.moveTo((L[0][0]+L[L.length-1][0])/2,(L[0][1]+L[L.length-1][1])/2);for(let i=0;i<L.length;i++){const A=L[i],B=L[(i+1)%L.length];ctx.quadraticCurveTo(A[0],A[1],(A[0]+B[0])/2,(A[1]+B[1])/2)}ctx.closePath();ctx.fill()})}
/* souffle paré : il s'ouvre en deux gerbes sur la garde, puis il reste des flammes sur les dalles, qui s'éteignent */
function fendu2(){const f=FEN.f;if(!f)return;const d=G.time-f.t0,u=d/.34;if(d>1.3||d<0){FEN.f=null;return}const tm=reduce?0:G.time,k=f.gros?1:.6,o=[BAR[0]+6,BAR[1]];
  if(u<1){const k1=Math.min(1,.35+eo(u)*.8),k0=es(clamp01((u-.35)/.65))*.95,z=Math.pow(1-u,.7),q=(x,y)=>[o[0]+x*k,Math.min(DECK-1,o[1]+y*k)];
    langue([q(0,0),q(-4,-70),q(28,-158),q(112,-168)],21*k,k0,k1,z,tm);langue([q(4,-6),q(22,-54),q(64,-96),q(134,-92)],14*k,k0,k1,z,tm+2);langue([q(0,6),q(6,50),q(50,80),q(150,66)],16*k,k0,k1,z,tm+4)}
  if(f.gros)for(let i=0;i<5;i++){const a=.06+i*.035,q=(d-a)/(.75+.09*((i*5)%4));if(q<=0||q>=1)continue;const h=(40-((i*7)%4)*7)*Math.sin(Math.min(1,q*5)*1.57)*(1-q);COLFX.flamme(ctx,o[0]+14+[0,44,71,118,160][i],DECK+[2,7,-3,5,0][i],[10,7,9,8,6][i]*(1-q*.4),h,-5,tm*13+i*2.1)}}
/* parade : la même étoile d'or, pleine, qui claque et se referme au lieu de pâlir en transparence */
function parade2(){for(const r of G.rings){const u=1-r.life/r.max,z=u<.22?eo(u/.22):1-es((u-.22)/.78);if(z<.03)continue;
    COLFX.etoile(ctx,r.x,r.y,78*z,8,.2+u*.5,'#d9a23c',.36);COLFX.etoile(ctx,r.x,r.y,61*z,8,.2+u*.5,'#ffe9a0',.36);COLFX.etoile(ctx,r.x,r.y,31*z,8,-.1-u*.6,'#fffbea',.42)}}
/* contre : trois comètes de la lanterne au torse ; chacune tire un ruban d'or qui refroidit en braise */
function cometes2(){const b=G.boss,C=VFX.cometes,tm=reduce?0:G.time;
  if(b.s==='fl_stab'){CMT.t=CMT.bt=b.t;CMT.mark=G.time;if(WL)CMT.A=WL.slice()}else if(CMT.t<2)CMT.t=CMT.bt+(G.time-CMT.mark);
  const t=CMT.t,A=CMT.A;if(t>1.4||!A)return;k3charge(ctx,A,t/(C.depart+C.ecart*C.n),tm);
  for(let i=0;i<C.n;i++){const u=(t-C.depart-i*C.ecart)/C.vol;if(u<0)continue;
    const pos=v=>[A[0]+(ORB_T[0]+(i-1)*10-A[0])*v*v*(3-2*v),A[1]+(ORB_T[1]+(i-1)*14-A[1])*v+C.arc[i]*Math.sin(v*Math.PI)];
    const v1=Math.min(1,u),v0=Math.max(0,u-.62),mr=u>1?Math.max(0,1-(u-1)*2.6):1;if(mr>.05)for(const [w,col,l] of [[11,'#a83c1c',1],[8,'#f2a43a',.8],[4,'#fff0b8',.55]]){const s=v1-(v1-v0)*l,N=9,h=[],g=[];if(v1-s<.02)continue;
      for(let j=0;j<=N;j++){const v=s+(v1-s)*j/N,p=pos(v),q=pos(Math.min(1,v+.01)),r=pos(Math.max(0,v-.01)),an=Math.atan2(q[1]-r[1],q[0]-r[0]),z=w*mr*Math.pow(j/N,1.3)*(1+.2*Math.sin(j*2.3+tm*20));h.push([p[0]-Math.sin(an)*z,p[1]+Math.cos(an)*z]);g.push([p[0]+Math.sin(an)*z,p[1]-Math.cos(an)*z])}
      COLFX.poly(ctx,[...h,...g.reverse()],col)}
    if(u<1){const q=pos(u);COLFX.etoile(ctx,q[0],q[1],21,6,tm*11,'#f2b640',.55);COLFX.etoile(ctx,q[0],q[1],11,6,-tm*9,'#fffbea',.6)}
    else if(i<C.n-1){const d=t-C.depart-i*C.ecart-C.vol,q=pos(1);if(d<.18)COLFX.etoile(ctx,q[0],q[1],46*(1-d*4),8,i,'#fff3b0',.4);if(!reduce)COLFX.eclats(ctx,q[0],q[1],d,9,['#ffe58a','#ff9a35','#6a3a50'],230,30+i,DECK+5)}}}
