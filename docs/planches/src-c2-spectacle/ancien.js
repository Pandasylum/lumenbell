/* ================= 1. Le coup final de l'Ancien =================
   Instants du jeu (SP.finish) : coups à .6, 1.4, 2.2 et 3.35 s, chute à 3.65 s. Rien ne change que le dessin. */
const GLAS=(()=>{const T=[0,1,2,3].map(finishAt),CH=SP.finish.hit+T[3],BELL=['epL','epN','buste','teteA'];
  /* quand sommes-nous ? u : secondes depuis le départ du contre, qui continue après la chute et dans la scène de mort */
  let t0=null,Sx=null;const tps=()=>{if(S!==Sx){Sx=S;t0=null}if(S.phase!==1)return null;if(S.cnt&&S.cnt.spell==='finish')t0=S.cnt.t;if(t0==null)return null;const u=gt-t0;return u<0||u>20?null:u};
  /* ---- le fer rougit : la même pièce, teintée de braise, posée par-dessus ; plus vive à la lèvre ---- */
  const CU=new Map(),braise=(key,s)=>{let e=CU.get(key);if(e&&e.s===s.e)return e.c;const c=document.createElement('canvas');c.width=s.e.width;c.height=s.e.height;const x=c.getContext('2d');x.drawImage(s.e,0,0);x.globalCompositeOperation='multiply';const g=x.createLinearGradient(0,0,0,c.height);g.addColorStop(0,'#ff7a3c');g.addColorStop(.55,'#ff8a34');g.addColorStop(1,'#ffc05a');x.fillStyle=g;x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='lighter';x.globalAlpha=1;x.drawImage(c,0,0);x.globalAlpha=.30;x.fillStyle='#c8380c';x.fillRect(0,0,c.width,c.height);x.globalAlpha=1;x.globalCompositeOperation='destination-in';x.drawImage(s.e,0,0);CU.set(key,{s:s.e,c});return c};
  const QUI={epL:0,epLf:0,epN:1,epNf:1,buste:2,teteA:3,levre:3},pos=[null,null,null,null];
  /* la chaleur d'une cloche : elle monte d'un coup, tremble, et ne redescend qu'à moitié ; tout retombe pendant la scène */
  const chaleur=(i,u)=>{const v=u-T[i];if(v<0)return 0;const a=cl2(v/.05),f=u<CH?1:1-.86*ez2((u-CH-.5)/2.6),b=u>=T[3]?.25*Math.exp(-Math.max(0,u-T[3])*1.2):0;return a*f*(.62+.38*Math.exp(-v*2.2)+b)*(1+.06*Math.sin(u*23+i))};
  const vibre=(i,u)=>{const v=u-T[i],w=u-T[3];return(v>0?Math.exp(-v*2.6)*Math.sin(v*78)*3.2:0)+(w>0&&i<3?Math.exp(-w*2.6)*Math.sin(w*84+i)*2:0)};
  X2.piece=(c,key,s,im)=>{const i=QUI[key];if(i==null||!s.e)return false;const u=tps();if(u==null)return false;if(key===BELL[i])pos[i]=c.getTransform();const h=chaleur(i,u),j=vibre(i,u);if(h<=0&&!j)return false;
    c.save();if(j){c.rotate(j*.006);c.translate(j*.5,0)}im(c,s);if(h>.01){const a=c.globalAlpha;c.globalAlpha=a*Math.min(1,h);c.drawImage(braise(key,s),s.x,s.y,s.w,s.h);c.globalAlpha=a}c.restore();return true};
  /* où est la lèvre de la cloche i, dans le repère où l'on dessine */
  const CE=[[-6,26],[0,28],[-14,-150],[-14,-34]],ou=i=>{const m=pos[i];if(!m)return[[620,190],[806,200],[700,250],[664,170]][i];const q=ctx.getTransform().inverse().multiply(m),p=CE[i];return[q.a*p[0]+q.c*p[1]+q.e,q.b*p[0]+q.d*p[1]+q.f]};
  /* ---- le corps : chaque coup le tord d'un autre côté, il plie, il se redresse pour crier, le dernier le casse en arrière ---- */
  function pose(P,st,u){const k=l=>CRANS(u,l),A=T[0],B=T[1],C=T[2],D=T[3];
    P.ps+=k([[A-.02,0],[A+.08,.62,1],[A+.45,.44],[B-.02,.40],[B+.08,-.50,1],[B+.45,-.34],[C-.02,-.30],[C+.08,.10,1],[D-.35,.04],[D-.02,0],[D+.07,.24,1],[CH+.3,.30]]);
    P.sp+=k([[A-.02,0],[A+.08,.12,1],[B-.02,.04],[B+.08,.05,1],[C-.02,-.02],[C+.09,-.27,1],[D-.55,-.24],[D-.10,-.02],[D-.01,.02],[D+.07,.22,1],[CH,.20],[CH+.12,.34,1],[CH+.6,.26]]);
    P.hx+=k([[A-.02,0],[A+.08,16,1],[B-.02,8],[B+.08,-20,1],[C-.02,-10],[C+.09,12,1],[D-.1,2],[D+.07,24,1],[CH+.12,40,1],[CH+.8,24]]);
    P.bb+=k([[A-.02,0],[A+.1,7,1],[B-.02,5],[B+.10,24,1],[C-.02,20],[C+.10,44,1],[D-.55,42],[D-.08,12],[D+.08,-10,1],[CH+.14,8,1],[CH+.8,10]]);
    P.tete+=k([[A-.02,0],[A+.07,-.30,1],[A+.4,-.08],[B-.02,0],[B+.07,.32,1],[B+.45,.12],[C-.02,.12],[C+.08,.44,1],[D-.55,.40],[D-.10,-.10],[D+.06,.72,1],[D+.24,.52],[CH+.05,.62,1],[CH+.8,.30]]);
    P.eL+=k([[A-.02,0],[A+.06,-.55,1],[A+.5,-.15],[C,-.1],[C+.1,.25,1],[D-.05,0],[D+.08,-.6,1],[CH+.8,-.2]]);
    P.eN+=k([[B-.02,0],[B+.06,.55,1],[B+.5,.15],[C,.1],[C+.1,-.2,1],[D-.05,0],[D+.08,.6,1],[CH+.8,.2]]);
    P.batt+=[A,B,C,D].reduce((a,q,i)=>{const v=u-q;return v>0?a+Math.exp(-v*2.4)*Math.sin(v*13)*(.5+.35*i):a},0);
    /* il tremble tant qu'il retient son souffle */if(u>C+.3&&u<D){const f=ez2((u-C-.3)/.5);P.sp+=f*Math.sin(u*47)*.008;P.bb+=f*Math.sin(u*61)*.9;P.tete+=f*Math.sin(u*39)*.02}
    /* jambes : au deuxième coup le genou proche cède ; au dernier il recule d'un pas pour ne pas tomber */
    const g=k([[B-.02,0],[B+.12,1,1],[C,.8],[C+.12,1,1],[D-.5,1],[D-.05,.35],[D+.1,.1,1]]),r=k([[D-.02,0],[D+.14,1,1],[CH+.4,1],[CH+.9,.6]]);
    st.legs=[{dx:-10*g-8*r,dy:0,r:0},{dx:16*g+22*r,dy:9*r*Math.sin(Math.PI*cl2((u-D)/.3)),r:-.05*g}];
    /* mains : la proche saisit son épaule qui sonne, puis se plante au sol ; à la fin les deux bras sont jetés en arrière */
    const m=(n,w,x,y,q)=>{if(q<=0)return;const o=P[n]||[x,y],a=P[w]||0,z=a+q*(1-a);P[n]=[lp2(o[0],x,q/z),lp2(o[1],y,q/z)];P[w]=z};
    m('hN','wN',150,-118,k([[B-.02,0],[B+.1,1,1],[C-.1,1],[C+.1,0]]));
    m('hN','wN',112,-22,k([[C,0],[C+.16,1,1],[D-.45,1],[D-.1,0]]));
    m('hN','wN',212,-250,k([[D-.32,0],[D-.05,.7],[D+.08,1,1],[CH+.3,1],[CH+1,0]]));
    m('hF','wF',-176,-96,k([[A-.02,0],[A+.08,1,1],[B-.05,.6],[B+.2,.8],[C+.2,1],[D-.4,1],[D-.1,.2],[D+.02,0]]));
    m('hF','wF',-150,-262,k([[D-.3,0],[D-.04,.8],[D+.08,1,1],[CH+.25,1],[CH+1,0]]));
    P.main=u>C+.05&&u<D-.4?.1:.7}
  const c0=AG.corps;AG.corps=st=>{const u=X2.on?tps():null;if(u==null||S.cine)return c0(st);const P={ps:0,sp:0,hx:0,bb:0,tete:0,eL:0,eN:0,batt:0};pose(P,st,u);return P};
  /* la scène de mort part de cette pose : elle s'y fond en .7 s */
  const p0=AM.pose;AM.pose=(t,b)=>{const u=X2.on&&t<2?tps():null;const o=p0(t,b);if(u==null)return o;const f=1-ez2(t/.75);if(f<=0)return o;const P={ps:0,sp:0,hx:0,bb:0,tete:0,eL:0,eN:0,batt:0},st={};pose(P,st,CH+.62);const p=o.p;p.ps+=P.ps*f;p.sp+=P.sp*f;p.tete+=P.tete*f;o.bb+=P.bb*f;p.eL+=P.eL*f;p.eN+=P.eN*f;p.hx=(p.hx||0)+P.hx*f;
    if(P.hN&&p.hN){const w=f*P.wN;p.hN=[lp2(p.hN[0],P.hN[0],w),lp2(p.hN[1],P.hN[1],w)]}if(P.hF&&p.hF){const w=f*P.wF;p.hF=[lp2(p.hF[0],P.hF[0],w),lp2(p.hF[1],P.hF[1],w)]}return o};
  /* ---- le Veilleur : quatre coups de bâton, de plus en plus grands ; il se ramasse avant le dernier ---- */
  const BA=[[0,-1.42],[.22,-1.95],[T[0]-.30,-2.0],[T[0]-.16,-.95,1],[T[0]+.2,-1.1],[T[1]-.34,-2.05],[T[1]-.18,-.85,1],[T[1]+.2,-1.05],[T[2]-.34,-2.2],[T[2]-.18,-.75,1],[T[2]+.25,-1.0],[T[3]-.55,-2.55],[T[3]-.24,-2.62],[T[3]-.12,-.42,1],[CH+.5,-.55],[CH+1.1,-1.42]],
    LE=[[0,0],[.25,-.07],[T[0]-.16,.09,1],[T[1]-.34,-.08],[T[1]-.18,.11,1],[T[2]-.34,-.10],[T[2]-.18,.13,1],[T[3]-.55,-.18],[T[3]-.24,-.2],[T[3]-.12,.21,1],[CH+.5,.15],[CH+1.1,0]];
  const r0=riposteArm;riposteArm=function(){r0();const u=X2.on?tps():null;if(u!=null&&S.mode==='play'&&S.cnt){S.heroPose={staffA:cle2(u,BA),lean:cle2(u,LE)};S.heroAnim=null}};
  /* ---- la lumière qui part de la lanterne vers la cloche visée : un ruban plein qui file, un chemin différent à chaque coup ---- */
  const lam=()=>[S.orbX||HX+40,S.orbY||HY-40],BZ=(a,m,b,q)=>[(1-q)*(1-q)*a[0]+2*(1-q)*q*m[0]+q*q*b[0],(1-q)*(1-q)*a[1]+2*(1-q)*q*m[1]+q*q*b[1]];
  const TR=[[-10,-150],[60,150],[0,-40],[-20,-250]];
  function trait_(i,u){const d=i===3?.15:.24,a=T[i]-d,q=(u-a)/d;if(q<=0||q>1.9)return;const A=lam(),B=ou(i),m=[lp2(A[0],B[0],.55)+TR[i][0],lp2(A[1],B[1],.5)+TR[i][1]],e=q<1?q*q*(1.4-.4*q):1,f=z=>BZ(A,m,B,z),w=[1.5,1.8,2.2,3.4][i];
    const k0=Math.max(0,q<1?e-.75:(q-1)/.9);VS.rub(z=>f(z)[0],z=>f(z)[1],k0,e,1,VS.TON.ambre||VS.TON.or,w);if(i===3)for(const s of[-1,1])VS.rub(z=>f(z)[0]+s*16*Math.sin(z*9+u*30)*(1-z),z=>f(z)[1]+s*12*Math.cos(z*9+u*30)*(1-z),k0,e,.9,VS.TON.or,1);
    if(q<1){const p=f(e);glowC(p[0],p[1],46+22*i,'255,190,96',.7);G2.tete(ctx,p[0],p[1],7+3*i)}}
  /* le fer cogné par sa propre voix : écailles, braises, et le son qui sort de la cloche sur les côtés */
  function touche(i,u){const v=u-T[i];/* rien ne cache son corps : la gerbe reste sur la cloche */if(v<0||v>1.3)return;const p=ou(i),g=[.8,.95,1.15,1.7][i];
    glowC(p[0],p[1],110*g,'255,150,60',.55*(1-c12(v,.05,.7)));G2.coup(ctx,p,v,.85*Math.min(1.25,g),[.3,-.5,.1,-1.2][i],3+i);G2.braises(ctx,p[0],p[1],v,16+8*i,170*g,11+i*5,[-.6,-.9,-.3,-1.57][i],3.4,1.1);
    CK.bris(p[0],p[1],v,{n:10+5*i,dir:[-.5,-1.2,-.4,-1.57][i],ev:2.8,v:300*g,r:6.5,pal:'rouille',pal2:'or',sd:17+i*9,lx:70,ly:30,sol:GY+8});
    for(let j=0;j<3;j++){const q=c12(v,.02+j*.10,.48+j*.10);if(q>0&&q<1)for(const s of[-1,1]){ctx.save();ctx.globalAlpha*=(1-q)*.9;ctx.translate(p[0]+s*(40+70*vf2(q))*g,p[1]-6);ctx.scale(s,1);VS.croissant((40+52*q)*g,(10*(1-q)+1)*g,15*g,'#b8501a');VS.croissant((38+51*q)*g,(6*(1-q)+.6)*g,17*g,'#ffc665');ctx.restore()}}}
  /* ---- la nuit tombe sur la cale autour de lui, juste assez pour que le fer rouge éclaire ---- */
  const nuit=u=>u<0?0:.16*ez2(u/.5)+.12*ez2((u-T[1])/.4)+.12*ez2((u-T[2])/.4)+.30*ez2((u-T[2]-.35)/.6)-(u>T[3]-.06?.70*ez2((u-T[3]+.06)/.14):0);
  const m0=ANFX.murSol;ANFX.murSol=()=>{m0();const u=X2.on?tps():null;if(u==null||S.cine)return;const k=nuit(u);if(k>.01)src(c=>{c.fillStyle=`rgba(4,5,16,${k*1.15})`;c.fillRect(-60,-120,W+120,H+240)});
    if(u>CH&&u<CH+1.6)src(c=>{const v=u-CH;for(let i=0;i<16;i++){const q=v/(1+.6*hz2(i,91)),a=i/16*TAU2,d=(90+190*hz2(i,92))*vf2(Math.min(1,q)),r=(46+44*hz2(i,93))*(.4+.8*q);if(q>=1)continue;c.globalAlpha=.42*(1-q)*Math.min(1,q*9);c.drawImage(G2.bouffee(POU,i%4),V[0]+Math.cos(a)*d*1.3-r,V[1]+30+Math.sin(a)*d*.8-r,2*r,2*r)}});
    /* lueur des cloches sur le pont */
    const h=[0,1,2,3].reduce((a,i)=>a+chaleur(i,u),0);src(()=>{for(let i=0;i<4;i++){const q=chaleur(i,u);if(q>0){const p=ou(i);glowC(p[0],p[1]+10,150,'255,96,30',.30*q)}}if(h>.1)CK.flaque(706,190,Math.min(.75,.2*h),GY+14)})};
  /* ---- la dernière onde : elle part de lui, plie l'air, arrache le pont et la muraille ---- */
  const POU=['#3a4a4c','#8fa39a','#e6dcb8'],V=[706,190],ARR=.34,rayon=u=>{const v=u-CH;return v<=0?0:vf2(cl2(v/ARR))*760};
  const DEB=[...Array(48)].map((_,i)=>{const pl=i<34,x=pl?590+hz2(i,3)*380:600+hz2(i,3)*360,y=pl?20+hz2(i,4)*40:66+hz2(i,4)*46,a=Math.atan2(y-V[1]-60,x-V[0])+(hz2(i,5)-.5)*.5,s=420+420*hz2(i,6);return{x,y,vx:Math.cos(a)*s,vy:Math.min(-120,Math.sin(a)*s),w:(hz2(i,7)-.5)*15,l:60+130*hz2(i,8),t:Math.hypot(x-V[0],y-V[1])/2300,z:hz2(i,9)}});
  function debris(u,dev){for(let i=0;i<DEB.length;i++){const d=DEB[i];if((d.z>.72)!==dev)continue;const v=u-CH-d.t;if(v<0||v>2.6)continue;const X=d.x+d.vx*v*(dev?1.15:1),Y=d.y+d.vy*v+560*v*v;const sol=GY+10+d.z*34;if(Y>sol+(dev?200:0))continue;const s=dev?1.25:.8+.3*d.z;ctx.save();ctx.translate(X,Y);ctx.scale(1,.35+.65*Math.abs(Math.cos(d.w*.6*v+i)));plancheCale(0,0,d.w*v+i,d.l*s,1);if(v<.5){ctx.globalAlpha*=.5*(1-v/.5);ctx.rotate(d.w*v+i);ctx.fillStyle='#ffb45c';ctx.fillRect(-d.l*s*.45,-2,d.l*s*.9,3)}ctx.restore()}}
  const f0=ANFX.fall;ANFX.fall=()=>{const u=X2.on?tps():null;if(u==null||u<CH-.01)return X2.on&&u!=null?undefined:f0();const v=u-CH;if(!S.koFinB){S.koFinB=true;S.shake=Math.max(S.shake,FINISH_FX.fall.shake)}
    src(()=>{if(v<1){glowC(V[0]-20,V[1],240,'255,150,60',.26*(1-ez2(v/.6)));if(S.mode==='ko')S.parts.length=0;G2.braises(ctx,V[0],V[1],v,46,420,51,-1.57,5.6,1.7);
        /* le souffle rase le pont des deux côtés */for(let i=0;i<14;i++){const sg=i%2?1:-1,q=v/(.7+.3*hz2(i,81)),X=V[0]+sg*(70+(120+330*hz2(i,82))*vf2(Math.min(1,q))),r=(16+20*hz2(i,83))*(.5+.9*q);if(q<1){ctx.globalAlpha=.5*(1-q)*Math.min(1,q*8);ctx.drawImage(G2.bouffee(POU,i%3),X-r*1.6,GY+10+10*hz2(i,84)-r*1.1,r*3.2,r*1.7)}}ctx.globalAlpha=1}
      debris(u,true);
      /* la poussière du pont arraché retombe dans la lune */
      if(v>.1&&v<3)for(let i=0;i<60;i++){const q=(v-.1)/(1.4+1.6*hz2(i,71));if(q<=0||q>=1)continue;const x=570+400*hz2(i,72)+Math.sin(v*2+i)*9,y=50+q*(GY-40)*(.6+.5*hz2(i,73));ctx.globalAlpha=.55*Math.sin(Math.PI*q);ctx.fillStyle=i%3?'#bfe6da':'#e9c48c';ctx.beginPath();ctx.ellipse(x,y,1.3,2,0,0,TAU2);ctx.fill()}ctx.globalAlpha=1});
    /* l'air ne plie qu'une fois l'onde sortie de lui : sur son corps, ça le hachait */if(v<.5&&rayon(u)>230&&LB.quality.level>=0)G2.plie(ctx,V[0]-rayon(u),60,6*(1-v/.5))};
  /* ---- le contre lui-même ---- */
  const k0=ANFX.counter;ANFX.counter=k=>{if(!X2.on||!S.cnt||S.cnt.spell!=='finish')return k0(k);const u=tps();src(()=>{/* la lanterne boit la lumière avant le dernier coup */if(u>T[2]+.45&&u<T[3])G2.charge(ctx,lam(),u-T[2]-.45,.6);for(let i=0;i<4;i++)trait_(i,u);for(let i=0;i<4;i++)touche(i,u)})};
  const dc0=drawCounter;drawCounter=function(){dc0();const u=X2.on?tps():null;if(u!=null&&!S.cnt&&S.mode==='ko')src(()=>{trait_(3,u);touche(3,u)})};
  /* ---- la coque ouverte : le pont est arraché au-dessus de lui, planche par planche, et le reste ---- */
  const BRI=[[561,78],[572,60],[584,46],[606,31],[600,47],[628,38],[618,28],[640,15],[634,29],[668,17],[652,7],[671,-14]];
  const trouP=(dx,dy)=>{const p=new Path2D();BRI.forEach((q,i)=>i?p.lineTo(q[0]+dx,q[1]+dy):p.moveTo(q[0]+dx,q[1]+dy));p.lineTo(1200,-14);p.lineTo(1200,172);p.lineTo(966,172);[[958,150],[950,166],[938,140],[929,156],[920,134]].forEach(q=>p.lineTo(q[0]-dx,q[1]-dy));p.lineTo(700,120);p.lineTo(566+dx,112);p.closePath();return p};
  let M3=null;const calque=()=>{if(M3&&M3.k===SC)return M3.c;const K=X2.K,c=document.createElement('canvas');c.width=Math.ceil(W*SC);c.height=Math.ceil((GY+12)*SC);const x=c.getContext('2d');x.scale(SC,SC);const g=ctx;ctx=x;try{K.bande(x,'c-murG',K.mur(0),0,K.G0+8,K.XL,K.MI[0]);K.pan(x,2);CA.ceiling();DEC.CALE.haut(x)}finally{ctx=g}
    const P=trouP(0,0);x.globalCompositeOperation='destination-out';x.fill(P);x.globalCompositeOperation='source-over';
    /* l'épaisseur du bois cassé, prise par la lune */
    x.save();x.clip(P);const R=new Path2D();R.rect(-20,-20,W+300,H);R.addPath(trouP(9,-3));x.clip(R,'evenodd');x.beginPath();x.rect(540,-20,150,140);x.clip();for(let y=-14;y<90;y+=9){x.fillStyle=K.ton(K.BOIS,.62+.25*hz2(y,3));x.fillRect(540,y,160,9);x.fillStyle='#08131a';x.fillRect(540,y+7.6,160,1.4)}x.restore();
    x.strokeStyle='rgba(3,9,12,.9)';x.lineWidth=2.2;x.lineJoin='round';const L=new Path2D();BRI.forEach((q,i)=>i?L.lineTo(q[0],q[1]):L.moveTo(q[0],q[1]));x.stroke(L);x.strokeStyle='rgba('+K.LIS+',.95)';x.lineWidth=1.5;x.save();x.translate(8,-3);x.stroke(L);x.restore();M3={k:SC,c};return c};
  const ouvert=()=>X2.on&&S.phase===1&&tps()!=null&&tps()>=CH;
  const avec=(c,f,dedans)=>{const u=tps(),R=rayon(u);c.save();c.beginPath();if(dedans)c.arc(V[0],V[1],R,0,TAU2);else{c.rect(-200,-200,1500,1000);c.arc(V[0],V[1],R,0,TAU2,true)}c.clip(dedans?'nonzero':'evenodd');f();c.restore()};
  X2.coque=(c,avant)=>{if(!ouvert())return false;const u=tps(),fini=u>CH+ARR+.1,K=X2.K,neuf=()=>{c.save();c.beginPath();c.rect(K.VG,-20,W+200,K.G0+60);c.clip();c.fillStyle='#0c2342';c.fillRect(K.VG,-20,W,60);c.translate(0,K.G0-424);K.E.lointain(c,rt,'c',K.VG,1030);c.restore();
      /* rais de lune par le pont ouvert */c.drawImage(calque(),0,0,W,Math.ceil((GY+12)*SC)/SC)};
    if(fini)neuf();else{avant();avec(c,neuf,true)}src(()=>debris(u,false));return true};
  const h0=DEC.CALE.haut,ce0=CA.ceiling,cl0=drawCloches;let dansM=false;
  const deb=f=>function(){if(!ouvert()||ctx!==ctxMain)return f.apply(this,arguments);if(tps()>CH+ARR+.1)return;avec(ctx,()=>f.apply(this,arguments),false)};
  DEC.CALE.haut=deb(h0);CA.ceiling=deb(ce0);
  drawCloches=function(t){if(!ouvert())return cl0(t);ctx.save();ctx.beginPath();ctx.rect(-100,-100,660,800);ctx.clip();cl0(t);ctx.restore();
    /* celle qui pendait au-dessus de lui est emportée */const v=tps()-CH;CALE.CLOCHES.forEach(([x,l,s],i)=>{if(x<560||v>1.6)return;const q=CALE.clocheSprite(x,l,s,i);ctx.save();ctx.translate(x+190*v,20+l-260*v+620*v*v);ctx.rotate(v*5);ctx.translate(0,-l);ctx.drawImage(q,-55,-10,q.width/SC,q.height/SC);ctx.restore()})};
  /* aucun voile blanc sur le coup final */
  const db0=damageBoss;damageBoss=function(n){const f=S.cnt&&S.cnt.spell==='finish';db0(n);if(X2.on&&f){S.flashHit=0;S.rings=[]}};
  const kc0=kingCounterFx;kingCounterFx=function(c){const n=c.fi||0,p=S.parts.length;kc0(c);if(X2.on&&c.spell==='finish'){S.flashHit=0;S.parts.length=Math.min(S.parts.length,p);if((c.fi||0)>n)S.shake=Math.max(S.shake,[7,10,15,26][n])}};
  return{tps,T,CH}})();
