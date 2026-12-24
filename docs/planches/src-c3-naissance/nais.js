/* De la souche au cerf, animée : elle s'affaisse, son bras claque au sol, trois battements de plus en plus forts ; elle éclate en deux coups ; la tête force, retombe, force encore ;
   un sabot, l'autre, il se ramasse et bondit en rejetant les deux moitiés ; il s'ébroue, se cabre et retombe de tout son poids. u : secondes depuis la foudre du dernier contre. */
const NB={bras:.98,bat:[1.5,1.95,2.3],fente:[2.52,3.02],oeil:2.72,tour:[3.06,3.8],ram:[3.4,4.85],fn:[4.12,4.5],ff:[4.6,4.92],saut:[5.18,5.78],dehors:5.46,ebr:[5.98,6.6],cabre:[6.62,6.84,7.14,7.54,7.68],fin:8.5};
const suitN=(T,u)=>{let n=1;while(n<T.length-1&&T[n][0]<u)n++;const a=T[n-1],b=T[n],q=cl((u-a[0])/((b[0]-a[0])||1),0,1),k=b.length>a.length||b.length>2+0&&b.e?q:q;return mix(a[1],b[1],b[2]===1?q*q*q:b[2]===2?1-Math.pow(1-q,3):sm(q))};
const onN=(v,a,b)=>v<=0||v>=a+b?0:v<a?sm(v/a):1-sm((v-a)/b);
const FE=[[2.52,.02],[2.6,.27,2],[2.8,.19],[3.02,.2],[3.1,.42,2],[3.34,.33],[4.42,.35],[4.54,.42,2],[4.8,.39],[4.94,.45,2],[5.18,.42],[5.46,1.22,2],[5.85,.95],[6.12,1],[1e9,1]],
 LEV_=[[3.18,0],[3.6,.6,2],[3.92,.42],[4.04,.4],[4.42,1.06,2],[4.7,1],[1e9,1]];
function naitre(c,u,T,K){nd();const N=NB,p01=(a,b)=>cl((u-a)/(b-a),0,1),X=K.STX,Y=K.STY,bt=N.bat.reduce((z,b,i)=>z+onN(u-b+.07,.07,.3)*(.6+.3*i),0);
  /* 1. la foudre passée, elle s'affaisse d'un coup ; le bras se crispe, monte et claque au sol ; puis elle gonfle à chaque battement */
  if(u<N.fente[0]){const mo=sm(p01(.3,1.05)),ch=onN(u-.62,.3,.5),sp_=p01(1.5,N.fente[0]),S=K.stumpPose({t:T,crown:1,sh:{R:'torn'},eyes:Math.max(0,1-mo*1.1)*(u<.8?.55+.45*Math.sin(u*47):1),jaw:.25+.75*mo-.3*bt,vein:.75*(1-mo)+bt*.9,crack:.4*bt+.25*sp_,trail:0,
      lean:.035*onN(u,.1,.5)-.045*mo-.03*ch+.022*Math.sin(u*31)*bt,bs:[1+.02*ch+.055*bt,1-.02*mo-.03*ch+.035*bt],shake:3*Math.max(0,1-u/.5)+bt*3+1.6*ei(p01(2.36,2.52))});
    drawStump(c,S);const A=K.armsRest(T);delete A.R;const F=A.L.fi,h=suitN([[0,0],[.12,0],[.5,150,2],[.66,156],[N.bras,-8,1],[1.1,2,2],[1.3,-6],[1e9,-6]],u),g=sm(p01(.5,N.bras));A.L.fi=[F[0]-44*g+(h>20?30*h/156:0),F[1]+10*g-Math.max(0,h)];A.L.dir=[mix(-.3,-.6,h/156),mix(1,.2,cl(h/156,0,1))];A.L.open=h>10?.95:.5+.4*g+.5*bt;bras2(c,S,A,S.vein*.6);
    if(sp_>0){const Z=sp([[0,-104],[-7,-82],[9,-44],[2,-14],[-4,14]].map(q=>[X+q[0],Y+q[1]]),6),e=suitN([[1.5,0],[1.58,.35,2],[1.95,.38],[2.03,.7,2],[2.3,.72],[2.38,1,2],[9,1]],u),n=Math.max(2,Math.round(Z.length*e));tr(c,Z.slice(0,n),'#06090b',2+4*e+bt*3);tr(c,Z.slice(0,n),SEV(.35+.6*bt),1.2+bt)}
    return}
  /* 2. les deux moitiés, le creux, la bête ; elle passe devant au plus haut du bond */
  const sp_=suitN(FE,u),fog=sm(p01(N.saut[1]+.05,N.ebr[1])),ch=N.fente.reduce((z,f)=>z+onN(u-f,.03,.3),0),
    hs=K.stumpPose({t:T,crown:1,noAnt:true,noTete:1,split:sp_,fog,shake:4.5*ch+2.5*onN(u-N.fn[1],.03,.25)+2.5*onN(u-N.ff[1],.03,.25)+3.5*onN(u-N.saut[0],.05,.4)+1.2*sm(p01(3.2,3.5))*(1-sm(p01(4.3,4.5)))});
  {const A=K.armsRest(T);delete A.R;const k=ei(p01(N.saut[0]+.1,N.ebr[1]))*190,z=-60*sp_,sa=22*ch;if(k<189){for(const n of['sh','el','fi'])A.L[n]=[A.L[n][0]+z,A.L[n][1]+k+40*sp_];A.L.el=[A.L.el[0],A.L.el[1]-sa];A.L.fi=[A.L.fi[0]-44-z*.6,A.L.fi[1]+10-40*sp_];A.L.open=1;bras2(c,Object.assign({},hs,{sh:{R:0,L:0},shake:0}),{L:A.L},0)}}
  drawStump(c,hs);
  const lv=sd=>LVR.map(q=>{const a=sd*sp_*.5,x=q[0]-sd*190,y=q[1];return[X+sd*190+x*Math.cos(a)-y*Math.sin(a),Y+x*Math.sin(a)+y*Math.cos(a)]}),RL=lv(1),LL=lv(-1);
  {const a=1-sm(p01(4,N.dehors));if(a>.01){c.save();c.globalAlpha=a;fil(c,LL.concat(RL.slice().reverse()),'#060a0b');c.restore()}}
  const q=eio_(p01(N.tour[0],N.tour[1])),mt=suitN(LEV_,u),w=p01(N.saut[0],N.saut[1]),sa=1-Math.pow(1-p01(N.saut[0],N.saut[0]+.42),2.2),arc=w>0&&w<1?Math.pow(Math.sin(Math.pow(w,.85)*PI),.8):0,
    ram=onN(u-4.93,.2,.14),pose=onN(u-N.saut[1]+.02,.09,.4),eb=p01(N.ebr[0],N.ebr[1]),sec=Math.sin(eb*PI*6)*Math.sin(eb*PI)*1.25,C=N.cabre,
    plie=onN(u-C[0],.16,.16),rear=suitN([[C[1]-.02,0],[C[2],1,2],[C[3],.96],[C[4],0,1],[9,0]],u),choc=onN(u-C[4],.06,.38),force=Math.sin(u*37)*(onN(u-3.25,.2,.25)+onN(u-4.08,.2,.2));
  const hd0=[(X+8-K.CX)/.84,(Y-224-K.CY)/.84],P={pitch:mix(.10,.30,mt)*(1-sa),neck:mix(-.18,.10,mt)*(1-sa),head:0};
  P.head=mix(-(P.pitch+P.neck),.02*(1-sa),q);
  const cp=Math.cos(P.pitch),sn=Math.sin(P.pitch),a=P.pitch+P.neck,n0=[HIP[0]+(N0[0]-HIP[0])*cp-(N0[1]-HIP[1])*sn,HIP[1]+(N0[0]-HIP[0])*sn+(N0[1]-HIP[1])*cp],J=[n0[0]+JT[0]*Math.cos(a)-JT[1]*Math.sin(a),n0[1]+JT[0]*Math.sin(a)+JT[1]*Math.cos(a)];
  const bx0=hd0[0]-J[0],dr0=hd0[1]-J[1],bxM=118,drM=34;
  const bx=mix(mix(bx0,bxM,mt)+ram*24+force*2,0,sa)-6*sec+8*plie,drop=mix(mix(dr0,drM,mt)+ram*30+6*onN(u-N.fn[1],.05,.3),0,sa)-arc*32+pose*36+plie*20+rear*44+choc*30-4*Math.abs(sec);
  P.pitch+=-.10*ram+.10*onN(u-N.saut[0],.16,.3)-.13*onN(u-N.saut[0]-.34,.2,.22)-.05*pose+rear*.36-.07*plie-.05*choc;
  P.neck+=-.16*ram-.16*arc-.17*pose+sec*.07-.14*plie+rear*.02-.2*choc+.02*force;P.head+=-.10*pose+sec*.2+.55*arc+force*.05-.12*plie+rear*(.62+.03*Math.sin(u*33))-.12*choc-.06*ram;
  const pas=(k,z,from,h)=>{const e=sm(p01(z[0],z[1])),b=JB[k].foot;return[mix(from[0],b[0],e),mix(from[1],b[1],e*e)-Math.sin(Math.pow(e,.8)*PI)*h]};
  let feet;
  if(rear>.001){const pa=Math.sin((u-C[2])*13)*rear;feet={fn:[mix(-122,-196,rear)+16*pa,mix(0,-172,rear)-18*pa],ff:[mix(-80,-168,rear)-14*pa,mix(-9,-122,rear)+20*pa]}}
  else if(w>0){const v=(a,b)=>p01(N.saut[0]+a,N.saut[0]+b),g=(k,x0,a,b,h,dx)=>{const e=v(a,b),f=JB[k].foot,z=Math.sin(Math.pow(e,.9)*PI);return[mix(x0,f[0],sm(e))+dx*z,f[1]-h*z]};
    feet={fn:g('fn',-122,0,.5,104,-26),ff:g('ff',-80,.02,.56,92,-34),hn:g('hn',118+bxM*.62,.1,.6,112,34),hf:g('hf',150+bxM*.62,.14,.64,98,40)}}
  else feet={fn:pas('fn',N.fn,[bx-128,-96+drop*.5],92),ff:pas('ff',N.ff,[bx-96,-104+drop*.5],70),hn:[118+bxM*.62,-2],hf:[150+bxM*.62,-9]};
  c.save();
  if(u<N.dehors){const hc=[K.CX+(J[0]+bx)*.84,K.CY+(J[1]+drop)*.84],hr=1-sm(mt*1.6);c.beginPath();pl(c,[[-60,-300],[1100,-300],[1100,RL[0][1]+8],[RL[0][0]+8,RL[0][1]+8]].concat(RL,[[RL[5][0],K.CY+16],[-60,K.CY+16]]));c.closePath();if(hr>.02){c.moveTo(hc[0]+60*hr,hc[1]+42);c.ellipse(hc[0],hc[1]+42,60*hr,84*hr,0,0,TAU)}c.clip()}
  drawStag(c,B3.stagPose({t:T,x:K.CX,y:K.CY,pal:2,bx,drop,pitch:P.pitch,neck:P.neck,head:P.head,jaw:Math.max(sm(p01(C[1]+.05,C[2]-.05))*(1-sm(p01(C[3],C[4]))),.35*pose,.5*onN(u-4.05,.2,.3),.6*(1-q)*(1-cl(mt,0,1))),vein:.7*rear+.55*(1-sa)*(mt>0?1:0),eyes:sm(p01(N.oeil,N.oeil+.12))*(1-.8*onN(u-N.oeil-.16,.05,.1)),ear:Math.max(.9*Math.abs(sec),.8*rear,.7*ram),feet,sec:0,tour:q,pousse:p01(N.ram[0],N.ram[1]),lie:1}));
  {const a=(1-sm(p01(3.5,N.fn[1])))*.72;if(a>.01){c.globalAlpha=a;fil(c,[[LL[2][0]-20,Y-104],[RL[2][0]+260,Y-150],[RL[2][0]+260,Y+30],[LL[4][0]-20,Y+30]],'#060a0b');c.globalAlpha=1}}
  c.restore()}
