/* ---------- De la souche au cerf (planche c3-p3-refonte v2) : une seule créature, à vue ----------
   La foudre passée, la souche s'éteint. Trois battements la gonflent ; elle se fend. Le crâne de face pivote et devient la tête du cerf (dessin intermédiaire à la main, pas de fondu),
   le bois restant tourne avec lui, l'autre repousse ; l'encolure se déroule du creux, un sabot passe la lèvre, puis l'autre, il s'arrache d'une ruade, s'ébroue, brame.
   u = secondes depuis la foudre du dernier contre. Tout est dans NA. */
const NA={mort:[.35,1.25],bat:[1.55,2.05,2.5],fente:[2.5,3.5],oeil:2.75,tour:[2.95,3.95],ram:[3.3,4.9],monte:[3.15,4.45],fn:[3.95,4.5],ff:[4.3,4.85],saut:[4.95,5.75],ebr:[5.95,6.65],brame:[6.75,8.05],fin:8.5};
/* ---- le crâne qui tourne : contours de face et de trois quarts lus dans le même repère (a le long du crâne, b en travers) ---- */
const CRT=(()=>{const TH=55*PI/180,P0=[2,-15],ct=Math.cos(TH),st=Math.sin(TH),
  loc=(p,L)=>{const x=p[0]-P0[0],y=p[1]-P0[1];return[(x*-st+y*ct)/L,-(x*ct+y*st)]},
  W3=[[2,-15],[-14,-23],[-34,-18.5],[-52,-3.5],[-70,18.5],[-86,38.5],[-97,52]],J3=[[2,-15],[-4,8],[-11,24],[-22,36],[-36,38],[-50,39],[-64,46],[-80,55],[-93,58],[-97,52]],R3=[[-2,-12],[-6,-9],[-22,-13],[-40,-6],[-58,13],[-76,34],[-92,52]],
  D=[[0,-13],[-19,-12],[-32,2],[-35,20],[-37,36],[-27,48],[-20,64],[-17,88],[-15,104],[-8,113],[0,115]],
  tab=(Q,L)=>{const T=sp(Q,8).map(p=>loc(p,L)),n=24,R=[];const lo=T[0][0],hi=T[T.length-1][0];for(let i=0;i<=n;i++){const a=i/n;let b=null;for(let j=1;j<T.length;j++){const u=T[j-1],v=T[j];if((u[0]<=a&&v[0]>=a)||(u[0]>=a&&v[0]<=a)){const f=Math.abs(v[0]-u[0])<1e-6?0:(a-u[0])/(v[0]-u[0]);b=u[1]+(v[1]-u[1])*f;break}}R.push(b==null?(a<=lo?T[0][1]:T[T.length-1][1]):b)}return R},
  L3=119,g=tab(W3,L3),d=tab(J3,L3),r=tab(R3,L3),FA=sp(D,8),f=[];for(let i=0;i<=24;i++){const y=-13+128*i/24;let b=0;for(let j=1;j<FA.length;j++)if(FA[j-1][1]<=y&&FA[j][1]>=y){const k=(y-FA[j-1][1])/((FA[j][1]-FA[j-1][1])||1);b=Math.max(b,-(FA[j-1][0]+(FA[j][0]-FA[j-1][0])*k))}f.push(b)}
  return{TH,g,d,r,f}})();
const hx=(a,b,k)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),A=h(a),B=h(b);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*k)).join(',')+')'};
/* q : 0 de face, 1 de trois quarts ; j : mâchoire ; ea : œil ; dessiné dans le repère de la tête du cerf */
function craneT(c,q,j,ea){const C=CRT,th=C.TH*q,ca=Math.cos(th),sa=Math.sin(th),Ln=mix(128,119,q),o=[2*q,mix(-13,-15,q)],
    bom=Math.sin(q*PI),at=(a,b)=>[o[0]-sa*a*Ln+ca*-b,o[1]+ca*a*Ln-sa*b],n=24,G=[],D=[],R=[];
  for(let i=0;i<=n;i++){const a=i/n;G.push(at(a,mix(C.f[i],C.g[i],q)+bom*2));D.push(at(a,mix(-C.f[i],C.d[i],q)-bom*5*(1-a)));R.push(at(a,mix(0,C.r[i],q)))}
  const e=sm(q/.85);
  /* l'arrière du crâne, sous l'écorce, passe à la vue */
  if(q>.05){const B=[[18,-4],[6,-18],[-14,-22],[-34,-17],[-52,-2],[-70,20],[-84,40],[-92,53],[-88,62],[-66,58],[-46,52],[-26,50],[-6,42],[12,26],[21,10]].map((p,i)=>{const z=i<8?G[Math.min(n,i*3)]:D[Math.max(0,n-(i-8)*4)];return m2(z,p,e)}),F=spc(B,4);forme(c,F,EC.b,[[F.map(p=>[p[0]+2,p[1]+22]),EC.s]],EC.h,1.4)}
  /* mâchoire : elle pend de face, puis suit la joue */
  {const a=at(.74,-4),b=at(1.02,mix(0,-6,q));const Q=spc([a,at(.78,-14-6*q),at(1,-13-4*q),[b[0],b[1]+8+j*12],at(1.02,mix(9,-2,q)),at(.8,mix(12,-2,q))],4);if(q<.9)forme(c,Q,OS.s,null,OS.b,1);else{}}
  const K=G.concat(D.slice().reverse());
  forme(c,K,OS.b,[[R.concat(G.slice().reverse()),hx(OS.l,'#8d7c55',e)],[R.concat(D.slice().reverse()),hx(OS.s,OS.b,e)],
    [R.concat(R.map((p,i)=>m2(p,D[i],mix(.26,.42,q)*(1-.3*i/n))).reverse()),hx('#8a7750',OS.l,e)],
    [D.map((p,i)=>m2(p,R[i],.24)).concat(D.slice().reverse()),OS.s]],OS.h,1.5);
  tr(c,R,q<.4?OS.k:OS.h,1.2);
  /* orbites : la proche vient vers nous, la lointaine passe derrière l'arête */
  const oN=m2([18,28],[-37,15],q),oF=m2([-18,28],[-50,-1],q),orb=(p,rx,ry,a)=>{c.save();c.translate(p[0],p[1]);c.rotate(a);c.fillStyle='#0a0806';c.beginPath();c.moveTo(-rx,ry*.15);c.quadraticCurveTo(-rx*.3,-ry*1.25,rx*.85,-ry*.8);c.quadraticCurveTo(rx*1.15,ry*.3,rx*.6,ry*.8);c.quadraticCurveTo(-rx*.4,ry*1.15,-rx,ry*.15);c.fill();c.restore()};
  orb(oF,mix(14,8,q),mix(12,7,q),mix(-.1,-.25,q));
  c.save();c.translate(oN[0],oN[1]);c.scale(mix(-1,1,sm((q-.3)/.3))<0?-1:1,1);c.restore();orb(oN,mix(14,17,q),mix(12,11,q),mix(.1,-.05,q));
  /* arcades */
  for(const [p,s,w,cl_] of[[oF,mix(14,8,q),1-.5*q,OS.l],[oN,mix(14,18,q),1,hx('#8a7750',OS.l,e)]])tr(c,sp([[p[0]-s*1.15,p[1]-1],[p[0]-s*.2,p[1]-s*.92],[p[0]+s*.98,p[1]-s*.8]],5),cl_,5*w);
  /* fosses nasales, suture */
  for(const s of[-1,1]){const p=at(.8,mix(-5.5*s,s>0?-9:4,q)),k=s>0?1:1-e;if(k>.05){c.save();c.translate(p[0],p[1]);c.rotate(th);c.scale(k,1);c.fillStyle='#0a0806';c.beginPath();c.ellipse(0,0,mix(4.6,4,q),mix(15,7,q),0,0,7);c.fill();c.restore()}}
  tr(c,[at(.02,mix(9,4,q)),at(.1,mix(13,6,q)),at(.15,mix(10,3,q)),at(.22,mix(14,7,q))],OS.k,1.2);
  if(ea>.02){oeil(c,oF[0],oF[1],mix(.92,.55,q),ea,false,0);c.globalAlpha=1;oeil(c,oN[0],oN[1],mix(.92,1,q),ea,q<.45,0);c.globalAlpha=1}}
/* la ramure en train de tourner : le même tracé que les pièces cuites, aux réglages intermédiaires ; g : pousse (la perche d'abord, puis les andouillers) */
const RA={d:[17,-4,1,1,0,1,1.05],g:[-17,-4,-1,1,0,1,1.05],n:[-12,-14,-1,1.05,26,.88,1.12],f:[8,-18,1,.72,34,.84,1]};
function ramT(c,A,B,q,g,p){if(g<=.02)return;const v=A.map((x,i)=>mix(x,B[i],q)),G=ram([v[0],v[1]],v[2],v[3],v[4],v[5],v[6]),n=Math.max(3,Math.round(27*sm(g/.7)));
  c.save();G.seg.slice(1).forEach((s,i)=>{const f=[.10,.30,.50,.68,.70,.85][i],k=sm((g-f*.7-.12)/.22);if(k<=.03)return;const m=Math.max(3,Math.round(s.P.length*k));rub(c,s.P.slice(0,m),s.W.map(w=>w*(.5+.5*k)),p,{sec:1,n:1,seed:i+3,li:.8,rim:1.3})});
  rub(c,G.bm.slice(0,n),G.seg[0].W.map(w=>w*(.55+.45*sm(g))),p,{sec:1,n:2,seed:9,nl:1,li:.8,rim:1.3});
  c.fillStyle=p.b;c.beginPath();c.ellipse(v[0],v[1]+1,11*v[6],5.5*v[6],0,0,7);c.fill();tr(c,[[v[0]-9,v[1]-1],[v[0],v[1]-3],[v[0]+9,v[1]-1]],p.l,2.2);c.restore()}
/* ---- la scène ---- */
const LVR=[[10,-214],[-10,-168],[14,-122],[-6,-82],[12,-40],[-4,60]];
function naissance(c,u,T,K){nd();const N=NA,p01=(a,b)=>cl((u-a)/(b-a),0,1),bt=N.bat.reduce((s,b,i)=>s+bump(u,b-.14,b,b+.34)*(.55+.25*i),0),X=K.STX,Y=K.STY;
  const mo=sm(p01(N.mort[0],N.mort[1])),sp_=u<N.fente[0]?0:.05+.29*ez(p01(N.fente[0],N.fente[0]+.35))*.5+.29*.5*ez(p01(N.fente[0]+.5,N.fente[1]))+.18*sm(p01(N.fn[0],N.fn[1]))+.48*ez(p01(N.saut[0]+.06,N.saut[1])),
    fog=sm(p01(N.saut[0]+.25,N.ebr[1]))*1,ph=Math.max(0,1-u/.5);
  /* 1. elle s'éteint, puis quelque chose bat dedans */
  if(sp_<=0){const S=K.stumpPose({t:T,crown:1,sh:{R:'torn'},eyes:Math.max(0,1-mo*1.05)*(u<.9?.6+.4*Math.sin(u*41):1),jaw:.25+.55*mo,vein:.75*(1-mo)+bt*.9,crack:.35*bt+.25*p01(N.bat[0],N.fente[0]),trail:0,lean:-.03*mo*(1-bt*.4),bs:[1+.035*bt,1+.014*bt-.012*mo],shake:ph*3+bt*2.4});
    drawStump(c,S);
    const A=K.armsRest(T);delete A.R;const g=ei(p01(N.mort[0]+.1,N.mort[1]));A.L.fi=[A.L.fi[0]-44*g,A.L.fi[1]+10*g];A.L.open=.5+.5*g;bras2(c,S,A,S.vein*.6);
    const f=p01(N.bat[0],N.fente[0]);if(f>0){const Z=sp([[0,-104],[-7,-82],[9,-44],[2,-14],[-4,14]].map(q=>[X+q[0],Y+q[1]]),6),n=Math.max(2,Math.round(Z.length*ez(f)));tr(c,Z.slice(0,n),'#050504',2+3.4*f+bt*2);tr(c,Z.slice(0,n),SEV(.35+.6*bt),1.2+bt)}
    return}
  /* 2. la fente : la moitié du fond, le creux, la bête, puis la moitié de devant ; elle passe devant en sautant */
  const hs=K.stumpPose({t:T,crown:1,noAnt:true,noTete:1,split:sp_,fog,shake:u<N.saut[1]?2.4*bt+1.6*bump(u,N.fente[0],N.fente[0]+.12,N.fente[0]+.4)+2*bump(u,N.fente[0]+.5,N.fente[0]+.62,N.fente[0]+.9)+3*bump(u,N.saut[0],N.saut[0]+.1,N.saut[1]):0});
  /* bras vide : couché contre la souche, il s'enfonce sous les dalles */
  {const A=K.armsRest(T);delete A.R;const k=ei(p01(N.saut[0]-.1,N.ebr[1]))*190,z=-60*sp_;if(k<189){for(const n of['sh','el','fi'])A.L[n]=[A.L[n][0]+z,A.L[n][1]+k+40*sp_];A.L.fi=[A.L.fi[0]-44-z*.6,A.L.fi[1]+10-40*sp_];A.L.open=1;bras2(c,Object.assign({},hs,{sh:{R:0,L:0},shake:0}),{L:A.L},0)}}
  drawStump(c,hs);
  const lv=sd=>LVR.map(q=>{const a=sd*sp_*.5,x=q[0]-sd*190,y=q[1];return[X+sd*190+x*Math.cos(a)-y*Math.sin(a),Y+x*Math.sin(a)+y*Math.cos(a)]}),RL=lv(1),LL=lv(-1);
  /* le creux : noir d'abord, il se vide de sa nuit quand il est ouvert */
  {const a=1-sm(p01(N.monte[1]-.3,N.saut[0]+.3));if(a>.01){c.save();c.globalAlpha=a;fil(c,LL.concat(RL.slice().reverse()),'#050605');c.restore()}}
  const q=sm(p01(N.tour[0],N.tour[1])),mt=eio_(p01(N.monte[0],N.monte[1])),sa=eio_(p01(N.saut[0],N.saut[1])),pr=bump(u,N.saut[0]-.32,N.saut[0]-.04,N.saut[0]+.2),
    sec=Math.sin(p01(N.ebr[0],N.ebr[1])*PI*5)*(1-p01(N.ebr[0],N.ebr[1])),rear=Math.sin(p01(N.brame[0],N.brame[1])*PI),pose=bump(u,N.saut[1]-.12,N.saut[1]+.05,N.saut[1]+.45);
  /* au départ, la tête du cerf est exactement là où pend le crâne : on place le corps en conséquence */
  const hd0=[(X+8-K.CX)/.84,(Y-224-K.CY)/.84],P={pitch:mix(.10,.30,mt)*(1-sa)-.12*bump(u,N.saut[0],N.saut[0]+.3,N.saut[1])+.02*pose,neck:mix(-.18,.10,mt)*(1-sa)-.12*pr-.10*pose+sec*.05,head:0};
  P.head=mix(-(P.pitch+P.neck),.02*(1-sa),q)+rear*.12+sec*.16-.08*pose;
  const cp=Math.cos(P.pitch),sn=Math.sin(P.pitch),a=P.pitch+P.neck,n0=[HIP[0]+(N0[0]-HIP[0])*cp-(N0[1]-HIP[1])*sn,HIP[1]+(N0[0]-HIP[0])*sn+(N0[1]-HIP[1])*cp],J=[n0[0]+JT[0]*Math.cos(a)-JT[1]*Math.sin(a),n0[1]+JT[0]*Math.sin(a)+JT[1]*Math.cos(a)];
  const bx0=hd0[0]-J[0],dr0=hd0[1]-J[1],bxM=118,drM=34,ar=Math.sin(sa*PI);
  P.pitch+=rear*.26;P.neck+=rear*.02;
  const bx=mix(mix(bx0,bxM,mt)+pr*16,0,sa),drop=mix(mix(dr0,drM,mt)+pr*12,0,sa)-ar*30+pose*13;
  const pas=(k,w,from,h)=>{const e=eio_(p01(w[0],w[1])),b=JB[k].foot;return[mix(from[0],b[0],e),mix(from[1],b[1],e)-Math.sin(e*PI)*h]};
  const feet=rear>.001?{fn:[-120-30*rear,-70*rear],ff:[-78-32*rear,-9-51*rear]}:{fn:pas('fn',N.fn,[bx-128,-96+drop*.5],64),ff:pas('ff',N.ff,[bx-96,-104+drop*.5],52),
    hn:pas('hn',[N.saut[0]+.06,N.saut[0]+.62],[118+bxM*.62,-2],58),hf:pas('hf',[N.saut[0]+.2,N.saut[1]],[150+bxM*.62,-9],50)};
  c.save();
  /* bord droit de ce qu'on voit de lui : la lèvre droite, qu'il franchit en sautant */
  const fr=ez(p01(N.saut[0]+.02,N.saut[0]+.42))*420;if(fr<419){const hc=[K.CX+(J[0]+bx)*.84,K.CY+(J[1]+drop)*.84],hr=1-sm(mt*1.6);c.beginPath();pl(c,[[-60,-300],[1100,-300],[1100,RL[0][1]+8],[RL[0][0]+8+fr*.7,RL[0][1]+8]].concat(RL.map(p=>[p[0]+fr*(.75+.25*Math.sin(p[1]*.05)),p[1]]),[[RL[5][0]+fr,K.CY+16],[-60,K.CY+16]]));c.closePath();if(hr>.02){c.moveTo(hc[0]+60*hr,hc[1]+42);c.ellipse(hc[0],hc[1]+42,60*hr,84*hr,0,0,TAU)}c.clip()}
  drawStag(c,B3.stagPose({t:T,x:K.CX,y:K.CY,pal:2,bx,drop,pitch:P.pitch,neck:P.neck,head:P.head,jaw:Math.max(rear,.5*(1-q)*(1-mt)),vein:rear*.6+.55*(1-sa)*(mt>0?1:0),eyes:sm(p01(N.oeil,N.oeil+.35)),ear:.7*Math.abs(sec),feet,sec:0,tour:q,pousse:p01(N.ram[0],N.ram[1]),lie:1}));
  /* ce qui est encore dans le creux reste dans l'ombre */
  {const a=(1-sm(p01(N.monte[0]+.3,N.fn[1])))*.72;if(a>.01){c.globalAlpha=a;fil(c,[[LL[2][0]-20,Y-104],[RL[2][0]+260,Y-150],[RL[2][0]+260,Y+30],[LL[4][0]-20,Y+30]],'#050605');c.globalAlpha=1}}
  c.restore();
  return rear}
const eio_=v=>{v=v<0?0:v>1?1:v;return v*v*v*(v*(v*6-15)+10)};
/* ce qui vole : écailles d'écorce à chaque poussée, éclats quand la souche s'ouvre, terre sous les sabots, mousse quand il s'ébroue */
function eclatsN(c,u,K){const N=NA,W=['#4a3a28','#241b13','#8c673c','#62553c'],s=(x,y,t,n,col,v,sd,dir,sp__)=>K.shards(c,x,y,u-t,n,col,v,sd,dir,sp__);
  N.bat.forEach((b,i)=>{s(K.STX-60,K.STY-190,b,6+i*3,W,120+i*40,301+i);s(K.STX+80,K.STY-180,b+.03,6+i*3,W,120+i*40,311+i)});
  s(K.STX+4,K.STY-200,N.fente[0],16,W,300,321);s(K.STX+4,K.STY-110,N.fente[0]+.5,16,W,280,322);s(K.STX-60,K.STY-150,N.tour[0]+.1,10,W,200,323);
  s(K.STX-90,K.STY+14,N.fn[1],9,['#3a3223','#221d14','#6b6143'],170,324);s(K.STX-54,K.STY+10,N.ff[1],8,['#3a3223','#221d14'],150,325);
  s(K.STX+40,K.STY-60,N.saut[0]+.05,24,W,380,326);s(K.STX+90,K.STY+12,N.saut[1],14,['#3a3223','#221d14','#6b6143'],210,327);
  for(let i=0;i<3;i++)s(K.CX-150+i*70,K.CY-300+i*24,N.ebr[0]+i*.12,8,['#365a27','#628a35','#4a3a28'],190,330+i)}
