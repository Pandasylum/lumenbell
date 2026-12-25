/* ================= Roi, Difficile : les deux rages en plus, et ce que l'usure laisse d'une phase à l'autre =================
   (Kevin, 25 déc., 2 h 33 : « il manque les versions difficile rage 2 » ; 2 h 34 : rien ne vole tout seul ; 2 h 37 : « l'usure des boss doit être propre et se poursuivre » ;
    2 h 38 : « une rage 2 (difficile), les blessures se répercutent en finish normal si besoin »)
   Même repère que contres6.js : d = secondes depuis le choc. */
const LAMPE_B=[{t:0,Q:PC6.cd,m:'acier',s:-1,fond:1,P:[[34,-258],[70,-258],[70,-196],[50,-200],[44,-214],[52,-230],[36,-242]]},{t:.6,Q:PC6.ep,m:'acier',s:-1,P:[[-36,-62],[14,-62],[10,-36],[2,-20],[-12,-26],[-22,-14],[-36,-22]]}];
const ARRACHE_B=[{t:0,Q:PC6.cd,m:'acier',s:-1,P:[[-10,-252],[20,-252],[25,-236],[14,-222],[19,-206],[4,-194],[-10,-198]]},{t:.72,Q:PC6.bas,m:'etole',s:1,P:[[28,-124],[54,-124],[58,-8],[29,-8],[33,-60]]}];
/* une usure sans scène : les pièces manquent, rien d'autre */
const usure6=(...L)=>({marque(){},bris:L.flat()});
/* ce que le Roi porte en quittant le rempart : les mêmes entailles, dans les mêmes pièces, en selle, à terre et sur le Monstre */
const USURE_ROI=()=>usure6(GARDE_F().bris,LAMPE_B,BRAS_F({}).bris,ARRACHE_B,CHAINES_F().bris);
/* le Monstre a poussé dans l'armure du Roi : ses épaulières restent mordues au même endroit */
const USURE_M=()=>usure6([{t:0,Q:PC6.ml,m:'acier',P:[[-62,-16],[-40,-18],[-28,-4],[-34,14],[-20,22],[-30,48],[-62,48]]},{t:0,Q:PC6.mp,m:'acier',P:[[20,14],[52,6],[52,48],[22,48],[30,32]]}]);

/* ---- armure close, rage 2 : le réverbère ----
   L'esprit se dresse dans le trou de l'échauguette, derrière le Roi. Il empoigne le réverbère, le déracine, le rallume, et s'en sert comme d'une masse : dans le dos, puis d'en haut. */
const LAMPE6=()=>{const E=[0,.6],SOL=.72,K=1.95,S_=1.36,YB=-30,PIED=[892,424],HAUT_=[24,-134];
 const GE=gesteE([[-1.75,{}],[-1.3,{hx:46,hy:-44,sa:-1.52,le:.24}],[-.95,{hx:46,hy:-43,sa:-1.52,le:.26}],[-.66,{hx:42,hy:-86,sa:-1.6,le:0,ca:.5,ve:2.4}],[-.32,{hx:12,hy:-116,sa:-2.45,le:-.16}],[-.2,{hx:10,hy:-118,sa:-2.55,le:-.18}],[0,{hx:46,hy:-96,sa:-.36,le:.22,ca:1.4,ve:4.4},'vif'],[.09,{hx:46,hy:-84,sa:.12,le:.3}],[.38,{hx:12,hy:-118,sa:-2.3,le:-.12,ca:.6,ve:2}],[.46,{hx:10,hy:-120,sa:-2.4,le:-.14}],[.6,{hx:45,hy:-104,sa:-.62,le:.2,ca:1.5,ve:4.4},'vif'],[SOL,{hx:46,hy:-80,sa:.1,le:.34}],[1.2,{hx:44,hy:-80,sa:.06,le:.28,ca:.4,ve:1.4}],[1.9,{hx:28,hy:-94,sa:-1.5,le:0}]]);
 let L_=null;const lampe=()=>L_||(L_=cale(100,190,40,176,c=>B6.reverbere(c,0,0,1,0,1))),ZB=[[-40,-84],[-6,-88],[-2,-78],[2,-90],[6,-80],[60,-84]],
  moitie=(c,k)=>{c.save();c.beginPath();c.moveTo(-40,k<0?-180:20);ZB.forEach(q=>c.lineTo(...q));c.lineTo(60,k<0?-180:20);c.clip();pose(c,lampe());c.restore()};
 /* il lâche le pied brisé avant de s'effacer : le fer tombe, il ne reste pas en l'air */const LACHE=1.25;
 return{coups:E,chute:SOL,force:2.2,geste:GE,fin:2.1,PIED,/* l'œil se tourne vers le réverbère le temps qu'il l'arrache, puis revient avec le coup */travelC:d=>112*S(d,-1.85,-1.25)*(1-S(d,-.5,.02)),
 /* il s'avance d'un pas pour que chaque coup porte où il faut */
 E(d,X){if(!this.XX){const M=mainE(GE(-1)),q=X.Pt(X.t-d),but=(e,x)=>x-boutE({x:0,y:0,k:K,g:GE(e),mir:1},S_,YB,...HAUT_)[0];this.XX=[PIED[0]+K*M[0],but(0,q.x+46),but(.6,q.x-34)]}const[a,b,e]=this.XX;return{x:lp(lp(a,b,S(d,-.62,-.02)),e,S(d,.2,.58)),y:HYm-8,k:K,g:GE(d),mir:1,f:S01(d,-1.7,.42),z:S01(d,1.35,.6),mat:'or',buste:2,u:X.t}},
 bout(d,X){return boutE(this.E(d,X),S_,YB,...HAUT_)},
 porte:vol6([[0,0,0,0],[.12,-54,-4,-.2,'out'],[.42,-74,-8,-.12],[.6,-76,-8,-.1],[SOL,-80,10,-.16,'in'],[.95,-80,4,-.12],[2.4,-40,0,0]]),
 marque(c,d,X){/* le socle éventré, et ce qui reste du réverbère */if(d>-.8){const u=S01(d,-.8,.1);cratere(c,PIED[0],PIED[1]+4,34,2401,u,{n:7})}if(d>SOL){cratere(c,xA(this,'xf',X,d,SOL),HYm+13,96,2403,S01(d,SOL,.16),{n:12})}
  if(d>1.05)this.repos(c,-1,1);if(d>LACHE+.42)this.repos(c,1,1)},
 /* les deux moitiés au sol */
 repos(c,k){const x=(this.xf==null?500:this.xf);c.save();c.translate(k<0?x-104:x+176,k<0?HYm+30:HYm+20);c.scale(1,.62);c.rotate(k<0?-1.86:1.42);c.scale(S_,S_);c.translate(0,k<0?118:44);moitie(c,k);c.restore()},
 tient(c,d,X){const e=this.E(d,X);esprit(c,e);if(d>=LACHE&&d<=LACHE+.42){const h=this.E(LACHE,X),M=mainE(h.g),a0=-(h.g.sa+PI/2),C0=[h.x-K*M[0]+14*S_*Math.sin(a0),h.y+K*M[1]-14*S_*Math.cos(a0)],C1=[(this.xf==null?500:this.xf)+176,HYm+20],u=(d-LACHE)/.42,a1=1.42;c.save();c.translate(lp(C0[0],C1[0],u),lp(C0[1],C1[1],u*u)-10*Math.sin(PI*u));c.scale(1,lp(1,.62,u*u));c.rotate(lp(a0,a1,u));c.scale(S_,S_);c.translate(0,44);moitie(c,1);c.restore()}if(d>-1.02&&d<LACHE){const vib=d<-.72?1.6*Math.sin(d*90)*S01(d,-1,.2):0;c.save();c.translate(vib,0);poigne(c,e,S_,YB,q=>d<.6?pose(q,lampe()):moitie(q,1));c.restore()}
  /* il le rallume */if(d>-1&&d<.02){const P=this.bout(d,X),k=S01(d,-.95,.3);c.save();c.globalCompositeOperation='screen';lueur(c,P[0],P[1],120*k,.95*k,'255,196,104');lueur(c,P[0],P[1],36*k,k,'255,244,214');c.restore()}},
 fond(c,d,X){nuitE(c,.34*S(d,-1.6,-.9)*(1-S(d,1.5,2.3)));ombreV(c,X,66);seuilE(c,900,398,150,S(d,-1.7,-1.1)*(1-S(d,1.3,1.9)));/* la lumière du Veilleur court sur la dalle jusqu'au réverbère */court(c,[X.L,[HX+90,452],[430,472],[660,474],[840,452],[892,424],[892,300]],S01(d,-1.75,.62)*1.3,X.t,1.4);poudreE(c,930,400,120,30,d,-1.65,2405,24);if(d<-.12)this.tient(c,d,X)},
 dev(c,d,X){if(d>=-.12&&d<2.05)this.tient(c,d,X);const B=q=>this.bout(q,X);sillageE(c,B,d,-.17,.04,26);sillageE(c,B,d,.46,SOL,28);poudreE(c,860,400,180,220,d,1.35,2409,36);
  /* arraché du sol */const r=d+.8;if(r>0&&r<4)gerbe3(c,[PIED[0],PIED[1]-6],r,2411,{r:'pierre',n:14,z:6.5,f:.8,av:.3,vie:9});CD.bouffee(c,PIED[0],PIED[1]+4,r,90,50,2413,{dur:1});
  E.forEach((e,j)=>{const q=d-e,n='Q'+j;if(q<0){this[n]=null;return}const P=this[n]||(this[n]=B(e));chocE(c,P,q,1.2+.1*j,21+j);if(q<5)gerbe3(c,P,q,2415+j*8,{r:'acier',n:9+3*j,z:6,f:1,av:.35,vie:9});lambeaux(c,P[0],P[1],q-.02,6,2417+j*9,'acier',{fer:1,vx:40,d:-1,z:6});
   /* le verre éclate au premier coup */if(!j&&q<1.3)for(let i=0;i<22;i++){const a=H2(i,2421)*TAU,v=120+260*H2(i,2422),x=P[0]+Math.cos(a)*v*q-60*q,y=P[1]+Math.sin(a)*v*q*.8-60*q+520*q*q,s=(3+5*H2(i,2423))*(1-q/1.3);if(y>HYm+30)continue;c.save();c.translate(x,y);c.rotate(q*9+i);poly(c,[[-s,-s*.4],[s*.7,-s],[s*.3,s]],OR3[i%3]);c.restore()}});
  /* la tête du réverbère casse au second coup, vole, retombe */const m=d-.6;if(m>0&&d<=1.05){const P=this.PM||(this.PM=boutE(this.E(.6,X),S_,YB,0,-118)),x=this.xf==null?X.Pt(X.t-d+SOL).x-84:this.xf,u=m/.45,Z=[x-104,HYm+30];c.save();c.translate(lp(P[0],Z[0],u),lp(P[1],Z[1],u)-120*Math.sin(PI*u)*(1-.3*u));c.rotate(lp(-1.1,-1.86-TAU,u));c.scale(S_,S_);c.translate(0,118);moitie(c,-1);c.restore()}else if(m<0)this.PM=null;
  const s=d-SOL;if(s>0){const x=this.xf==null?X.P.x-80:this.xf;gerbe3(c,[x,HYm-8],s,2431,{r:'pierre',n:22,z:8.5,f:1.05,av:.35,vie:9});versNous(c,[x,HYm-30],s,2433,'pierre',1.1);ondeSol(c,x,HYm+14,s,.8);CD.bouffee(c,x,HYm+6,s,170,66,2435,{dur:1.3});/* l'huile de la lampe brûle sur lui et sur la dalle */surLuiF(c,X.coeur,[[34,-54,.9],[48,-14,.8],[6,-70,.7]],d,.1,3.2,X.t);feuSol(c,[[x-96,HYm+20,.9],[x+70,HYm+26,1]],s,X.t,3.6)}}}};
const LAMPE_L=()=>avecE(LAMPE6(),{el:'lum',bris:LAMPE_B,jour:[[-.95,.4,.5,.3,.45,()=>[880,250]],[-.02,.03,.12,.5,.55,'corps'],[.58,.03,.2,1,.6,'corps'],[1.2,.4,1.2,1.4,.24,'sol']],peau(b,d,X){plaie(b,d,dec(X.coeur,44,-24),44,2441,OR_)}});

/* ---- armure ouverte, rage 2 : les bras arrachés ----
   Ses bras serrent encore le dôme. L'esprit y passe son bâton, les enroule dessus, le feu court le long d'eux comme sur une mèche, et il tire : ils cassent à la racine. Puis le bâton retombe sur lui. */
const ARR6={R:[[-6,-198,12],[0,-188,14],[6,-206,11]]};
const ARRACHE6=()=>{const E=[0,.72],SOL=.86,K=2.55,X0=116;
 const GE=gesteE([[-1.7,{}],[-1.3,{hx:36,hy:-104,sa:-1.45,le:0}],[-.98,{hx:46,hy:-92,sa:-.5,le:.2,ca:.6,ve:2}],[-.7,{hx:46,hy:-94,sa:-.62,le:.16}],[-.3,{hx:46,hy:-96,sa:-.7,le:.12}],[-.2,{hx:46,hy:-96,sa:-.66,le:.14}],[0,{hx:26,hy:-108,sa:-1.5,le:-.14,ca:1.4,ve:4.4},'vif'],[.2,{hx:12,hy:-118,sa:-2.3,le:-.2,ca:.8,ve:2}],[.54,{hx:10,hy:-120,sa:-2.5,le:-.16}],[.72,{hx:46,hy:-104,sa:-.44,le:.26,ca:1.5,ve:4.4},'vif'],[SOL,{hx:47,hy:-80,sa:.2,le:.36}],[1.4,{hx:44,hy:-80,sa:.14,le:.28,ca:.4,ve:1.4}],[2,{hx:28,hy:-94,sa:-1.5,le:0}]]),
  LP=d=>{const p=lantE(GE(d));return[X0+K*p[0],HYm-2+K*p[1]]},/* où les bras s'enroulent : un peu sous la lanterne */NO_=d=>{const M=mainE(GE(d)),L=lantE(GE(d));return[X0+K*lp(M[0],L[0],.62),HYm-2+K*lp(M[1],L[1],.62)]};
 return{LP,NO_,coups:E,chute:SOL,force:2.3,geste:GE,fin:2.2,
 porte:vol6([[-.24,0,0,0],[0,-58,-14,-.2,'in'],[.18,-78,-20,-.12,'out'],[.6,-84,-6,-.05],[.72,-84,-4,0],[SOL,-86,10,-.18,'in'],[1.1,-86,4,-.14],[2.6,-30,0,0]]),
 marque(c,d,X){if(d>SOL){const x=xA(this,'xf',X,d,SOL);cratere(c,x,HYm+13,104,2501,S01(d,SOL,.16),{n:13});suieE(c,x,HYm+14,140,2503,S01(d,SOL,.3),d)}if(d>1.5)this.tas(c,1)},
 /* les bras coupés, à plat sur la dalle */
 tas(c,k){const x=(this.xf==null?486:this.xf)-70;for(let i=0;i<3;i++)brasS(c,[[x-30+i*22,HYm+12+i*9],[x+10+i*20,HYm-4+i*12],[x+40+i*16,HYm+34+i*4],[x+92+i*18,HYm+14+i*10]],12-i,{suc:i%2?1:-1,eff:.7})},
 bras(c,d,X){if(d<-1.62||d>1.5)return;const t=X.t,N=NO_(Math.max(d,-1.3)),a=GE(d).sa,D=[Math.cos(a),Math.sin(a)],n=[-D[1],D[0]],va=S(d,-1.6,-1),co=S01(d,-1.15,.35),tend=S01(d,-.7,.6);
  ARR6.R.forEach(([x,y,w],i)=>{const A=X.G.B(x,y),Z0=[HX+92-i*16,HY-60-i*46],Z=[lp(Z0[0],N[0]+D[0]*(i-1)*20,va),lp(Z0[1],N[1]+D[1]*(i-1)*20,va)];
   if(d<0){const mou=(1-tend)*(46-30*i),vb=tend*3*Math.sin(t*70+i*2);brasS(c,[A,[lp(A[0],Z[0],.33),lp(A[1],Z[1],.33)+mou+vb],[lp(A[0],Z[0],.7),lp(A[1],Z[1],.7)+mou*.7-vb],Z],w,{suc:i%2?1:-1,eff:.2});racineU(c,A,[lp(A[0],Z[0],.2),lp(A[1],Z[1],.2)+mou*.6],w,t+i)}
   else{/* cassés net : ils fouettent l'air au bout du bâton, puis retombent */const q=d>.95?S01(d,.95,.5):0,l=[150,175,130][i],f=1-S01(d,0,.5),dir=lp(.1+.35*i,1.2+.3*i,ez(S01(d,.02,.4)))+.3*Math.sin(d*13+i),Y=q*q*Math.max(0,HYm+14-Z[1]),p=u=>[Z[0]+Math.cos(dir)*l*u+16*Math.sin(u*5+d*16+i)*f,Math.min(HYm+16+i*8,Z[1]+Y+Math.sin(dir)*l*u+12*Math.sin(u*4-d*12+i))];brasS(c,[p(1),p(.66),p(.33),p(0)],w,{suc:i%2?1:-1,eff:.3})}
   /* deux tours autour du bâton */if(co>0&&d<.95)for(let j=0;j<2;j++){const C=[Z[0]+D[0]*(j*11-5),Z[1]+D[1]*(j*11-5)],r=17*co;brasS(c,[[C[0]-n[0]*r,C[1]-n[1]*r],[C[0]-n[0]*r*.3+D[0]*9,C[1]-n[1]*r*.3+D[1]*9],[C[0]+n[0]*r*.3+D[0]*9,C[1]+n[1]*r*.3+D[1]*9],[C[0]+n[0]*r,C[1]+n[1]*r]],w*.8,{suc:1,eff:.1})}
   /* la mèche */const u=S01(d,-.66,.62);if(u>0&&d<1.3)for(let j=0;j<7;j++){const v=d<0?u*(1-j*.12):(j/6),P=d<0?[lp(Z[0],A[0],v),lp(Z[1],A[1],v)+(1-tend)*(46-30*i)*4*v*(1-v)*.75]:[Z[0]+Math.cos(.8+.3*i)*150*v*.8,Z[1]+Math.sin(.8+.3*i)*150*v*.8];if(v<0)continue;fl6(c,P[0],P[1]+5,(d<0&&!j?12:7),(d<0&&!j?46:26)*(d<0?1:1-S01(d,.8,.5)),t*13+i*2+j*1.7,6,.95)}})},
 grand(c,d,X){esprit(c,{x:X0,y:HYm-2,k:K,g:GE(d),f:S01(d,-1.62,.5),z:S01(d,1.6,.65),mat:'or',buste:1,u:X.t})},
 fond(c,d,X){nuitE(c,.36*S(d,-1.6,-.9)*(1-S(d,1.7,2.5)));ombreV(c,X,76);seuilE(c,X0+20,HYm+4,170,S(d,-1.6,-1)*(1-S(d,1.6,2.2)));poudreE(c,X0+20,HYm-90,170,90,d,-1.55,2505,24);if(d<-1.05)this.grand(c,d,X)},
 dev(c,d,X){if(d>=-1.05){this.grand(c,d,X);/* deux tours passent devant le bâton */}this.bras(c,d,X);if(X.refait)X.refait(c);sillageE(c,LP,d,-.16,.06,20);sillageE(c,LP,d,.56,SOL,32);poudreE(c,X0+30,HYm-60,200,240,d,1.6,2509,40);
  const A=X.G.B(0,-196);if(d>=0){const P=this.P0||(this.P0=A.slice());chocE(c,P,d,1.15,31);lambeaux(c,P[0],P[1],d-.01,14,2511,'etole',{z:6,vx:60,d:-1});gerbe3(c,P,d,2513,{r:'acier',n:10,z:6.5,f:1,av:.35,vie:9});/* les racines saignent la nuit */if(d<1.8)for(let i=0;i<20;i++){const v=d*1.5-.05*i;if(v<0||v>1)continue;const x=A[0]-(40+110*H2(i,2515))*v,y=A[1]+(H2(i,2516)-.6)*90*v+260*v*v,s=(6+7*H2(i,2517))*(1-v);c.fillStyle=T(i%3?'etole':'lum',i%3?.2:.5);c.beginPath();c.ellipse(x,y,s,s*.6,1+i,0,TAU);c.fill()}}else this.P0=null;
  const e=d-.72;if(e>0)chocE(c,this.P2||(this.P2=LP(.74)),e,1.35,33);else this.P2=null;
  const s=d-SOL;if(s>0){const x=this.xf==null?X.P.x-86:this.xf;gerbe3(c,[x,HYm-8],s,2521,{r:'pierre',n:24,z:9,f:1.1,av:.35,vie:9});versNous(c,[x,HYm-30],s,2523,'pierre',1.3);ondeSol(c,x,HYm+14,s,.85);rondeF(c,x,HYm+14,s,.6,X.t);CD.bouffee(c,x,HYm+6,s,180,70,2525,{dur:1.3});surLuiF(c,X.coeur,[[-6,10,1.1],[18,-24,.9],[-26,34,.8]],d,.05,3.4,X.t);feuSol(c,[[x-120,HYm+20,1],[x-60,HYm+34,.9],[x+96,HYm+20,1]],s,X.t,4)}}}};
const ARRACHE_F=()=>avecE(ARRACHE6(),{el:'feu',bris:ARRACHE_B,jour:[[-.9,.6,.3,.3,.45,()=>[330,260]],[-.02,.03,.12,.5,.5,'corps'],[.7,.03,.3,1.2,.8,'sol'],[1.4,.4,1.4,1.4,.24,'sol']],peau(b,d,X){plaie(b,d,dec(X.coeur,0,8),52,2531,BRAISE)}});
