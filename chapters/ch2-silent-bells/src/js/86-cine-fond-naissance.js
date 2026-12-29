/* ================= Le passage du Phare à la Sans-Fond (C2, phase III, forme I -> II) =================
   12 s : le Phare cède à 0,3 s, elle sort de la lanterne à 4,05 s, première pièce à 5,6 s, tout est en place à 9,7 s, son nom à 10 s.
   La tour casse à la taille : la souche reste debout, le haut s'écrase et la lanterne tombe avec elle dedans. Elle s'en arrache, grimpe sur la souche, puis arrache ses armes au récif une à une.
   Repère des maquettes (sol G, centre TX), avec les pièces et les places de DA4 (45-p3-form2-da.js) ; la dernière image est celle du combat.
   Planche validée : docs/planches/c2-passage-sans-fond.html ; décision : docs/decisions/2026-12-23-c2-animations.md. */
const FNA=K=>{const{G,TX,TAU,lp,ei,gl,mix,abs,P_,PC,LISTE,SOUCHE,SOL,POSE0,POSE1,MED,mettre,ring,lambeau}=K,{piste,pic,arcB}=CDA;
const cl1=v=>v<0?0:v>1?1:v,ez=v=>{v=cl1(v);return v*v*(3-2*v)},sg=(t,a,d)=>cl1((t-a)/d),hz=NV.H1,RB=80;
const RU=.3,SORT=4.05,HI=[3.0,3.2,3.45,3.7,3.95];
/* ---------- les pièces du haut : [départ, x, y, angle au sol, élan vers le haut] ; grosse cloche et ancre sont déjà au sol (blessures du combat) ---------- */
const TB={epL:[.34,-306,-22,-1.62,150],veilleuse:[.36,58,6,1.5,190],yL:[.38,-262,4,.3,170],brasLB:[.42,-26,8,-1.2,60],brasRH:[.44,168,2,1.25,120],epR:[.48,262,-20,1.6,150],brasLH:[.52,-352,-6,1.9,90],rR2:[.5,-60,10,-.15,130],yR:[.54,112,6,-.4,190],rR1:[.58,66,12,.1,60]};
const GR=980,NOMS=LISTE.map(l=>l[0]).filter(n=>n!=='cape'),HAUT=NOMS.filter(n=>!SOUCHE.has(n));
const P0=POSE0(),P1=POSE1(0),SOLP={};
for(const n in TB){const b=TB[n],p=P0[n],y1=G+b[2];b.t=(b[4]+Math.sqrt(b[4]*b[4]+2*GR*(y1-p.y)))/GR;SOLP[n]={x:TX+b[1],y:y1,r:b[3],sx:p.sx,sy:p.sy}}
for(const n of['tete','ancre'])SOLP[n]=abs({...SOL[n]});
/* la lanterne bascule du haut de la souche, rebondit sur le bord d'un étage, tombe au pied, se recale de travers */
const CX_=piste([[RU,TX],[.55,TX-16],[.78,TX-66],[.95,TX-92],[1.3,TX-122],[1.52,TX-134],[1.7,TX-138],[2.36,TX-138],[2.44,TX-143],[2.7,TX-139],[2.78,TX-133],[3,TX-137]]),
  CR_=piste([[RU,0],[.55,-.16],[.78,-.55],[.95,-.42],[1.3,.10],[1.5,-.24],[1.7,-.13],[1.85,-.16],[2.36,-.16],[2.44,-.25],[2.6,-.13],[2.74,-.16],[2.82,-.05],[2.96,-.16]]);
const CY0=G-286,CY1=G-46;const cageY=t=>t<.55?CY0+22*ez(sg(t,RU,.25)):t<.82?lp(CY0+22,G-196,sg(t,.55,.27)**1.7):t<1.3?(()=>{const u=(t-.82)/.48;return lp(G-196,CY1,u*u)-26*4*u*(1-u)*.5})():t<1.52?CY1-17*Math.sin((t-1.3)/.22*Math.PI):t<1.68?CY1-5*Math.sin((t-1.52)/.16*Math.PI):CY1;
SOLP.cage={x:TX-137,y:CY1,r:-.16,sx:P0.cage.sx,sy:P0.cage.sy};
/* le choc de chaque chute, senti par la souche */
const CHOC=[[.82,7],[1.3,11],[1.52,4]];for(const n in TB)CHOC.push([TB[n][0]+TB[n].t,n[0]==='e'?5:3]);
/* ---------- elle s'arme : [pièce, prise, vol] ---------- */
const PR=[['yL',5.62,.55],['yR',5.80,.55],['veilleuse',6.02,.5],['rR2',6.20,.6],['brasLB',6.42,.6],['rR1',6.62,.6],['brasRH',6.86,.62],['brasLH',7.08,.66],['epR',7.36,.7],['epL',7.62,.72],['cage',7.98,.72],['ancre',8.42,.72],['tete',8.86,.82]].map(([n,t0,d])=>({n,t0,d,m:n==='tete'?1:n==='ancre'?.8:n==='cage'?.7:n[0]==='e'?.55:.25})),PRN={};PR.forEach(p=>PRN[p.n]=p);
const BR0=9.85;
function poseC(n,t,tombe){
  let q;const s=SOLP[n],b=TB[n];
  if(n==='cage'){q={x:CX_(t),y:cageY(t),r:CR_(t),sx:s.sx,sy:s.sy}}
  else if(!b){if(tombe.includes(n)||t>1.2)q={...s};else{const u=ei(sg(t,RU+.05,.8));q=mix(P0[n],s,u)}}
  else{const u=t-b[0],p=P0[n];if(u<0){q={...p};q.x+=Math.sin(t*70)*1.6;q.r=(q.r||0)+.03*sg(t,RU,.2)}
    else if(u<b.t){const k=u/b.t;q={x:lp(p.x,s.x,k),y:p.y-b[4]*u+.5*GR*u*u,r:lp(p.r||0,s.r,ez(k*.9+.1*k*k)),sx:p.sx,sy:p.sy}}
    else{const v=u-b.t,d=s.x<TX?-1:1;q={...s};q.x-=d*0;if(v<.24){q.y-=13*Math.sin(v/.24*Math.PI);q.r+=.13*d*Math.sin(v/.24*Math.PI)}else if(v<.38)q.y-=3.5*Math.sin((v-.24)/.14*Math.PI)}}
  const p=PRN[n],T=P1[n];q.z=n==='cage'||(s.y>G-14)?1:-1;if(!p)return q;
  const u=t-p.t0;if(u>-.14&&u<0){const k=(u+.14)/.14;q.x+=Math.sin(t*66)*2*k;q.r+=.05*p.m*Math.sin(t*60)*k}
  if(u>=0){const k=sg(u,0,p.d),e=k<1?1-Math.pow(1-k,2.6)*(1+1.2*k):1,x0=q.x,y0=q.y,r0=q.r,side=T.x<TX?-1:1;
    q={x:lp(x0,T.x,e)+side*26*(1-p.m*.5)*Math.sin(Math.PI*e)*(1-.3*e),y:lp(y0,T.y,ez(k)*.35+e*.65)-14*Math.sin(Math.PI*k),r:lp(r0,T.r||0,ez(k))+side*.32*Math.sin(Math.PI*k),sx:lp(q.sx,T.sx,ez(k)),sy:lp(q.sy,T.sy,ez(k)),z:0};
    /* arrivée : la pièce dépasse, tire sur son bras, se cale */
    const v=u-p.d;if(v>0){const w=Math.exp(-v*4.2);q.y+=(9+9*p.m)*Math.sin(v*11)*w;q.x+=side*7*Math.sin(v*9)*w;q.r+=side*.10*Math.sin(v*10)*w}
    q.z=(T.z??-1)>=0?1:(k<.55?(s.y>G-14?1:-1):-1)}
  /* le geste de défi : toutes les armes s'écartent d'un coup, puis reviennent à leur place de combat */
  const g=pic(t,BR0,.16,.30)*(1-sg(t,10.9,.5));if(g>0){const dx=q.x-TX,dy=q.y-(G-270);q.x+=dx*.13*g;q.y+=dy*.10*g-6*g;q.r+=(dx<0?-1:1)*.13*g}
  return q}
/* ---------- le corps ---------- */
const BXC=TX-138,X_=piste([[2.2,BXC],[2.36,BXC],[2.44,BXC-6],[2.7,BXC],[2.78,BXC+6],[3.0,BXC-2],[3.2,BXC-10],[3.45,BXC-5],[3.7,BXC-16],[3.95,BXC-12],[SORT,BXC-12],[4.28,BXC-6],[4.7,BXC-18],[4.95,BXC-22],[5.25,BXC+66],[5.56,TX]]),
  Y_=piste([[2.2,G-42],[2.9,G-40],[3.02,G-42],[3.12,G-66],[3.2,G-63],[3.32,G-92],[3.45,G-88],[3.57,G-118],[3.7,G-113],[3.82,G-146],[3.95,G-140],[SORT,G-138],[4.24,G-232],[4.44,G-216],[4.72,G-208],[4.95,G-200],[5.25,G-292],[5.56,MED.y]]),
  K_=piste([[2.2,.40],[3.0,.41],[3.95,.50],[SORT,.50],[4.22,.90],[4.4,.82],[4.95,.84],[5.56,1]]),
  ET=piste([[2.3,.1],[3.0,.14],[3.12,.42],[3.2,.18],[3.32,.46],[3.45,.18],[3.57,.5],[3.7,.18],[3.82,.55],[3.95,.24],[SORT,.18],[4.18,-.22],[4.42,.12],[4.8,.06],[4.95,-.20],[5.2,.22],[5.45,-.10],[5.75,0]]),
  SE=piste([[2.3,.24],[3.0,.26],[3.7,.30],[3.95,.36],[SORT,.42],[4.18,-.10],[4.45,.02],[4.8,0]]),
  RO=piste([[2.3,-.16],[3.0,-.14],[3.12,-.02],[3.32,-.26],[3.57,-.02],[3.82,-.24],[SORT,-.14],[4.3,.05],[4.6,-.16],[4.95,-.12],[5.2,.20],[5.56,0]]),
  GO=piste([[4.1,0],[4.3,0],[4.46,.32],[4.85,.22],[5.1,0]]),GU=piste([[2.2,.35],[3,.5],[3.95,.8],[4.2,.5],[4.42,1.5],[4.85,1.3],[5.1,.7],[5.56,.74]]);
/* tangage pendant l'armement : elle se penche vers la pièce, tire, encaisse son poids */
const poids=t=>{let x=0,y=0,r=0;for(const p of PR){const s=SOLP[p.n],d=Math.max(-1,Math.min(1,(s.x-TX)/190)),a=ez(sg(t,p.t0-.34,.32))*(1-ez(sg(t,p.t0+.04,.26))),b=pic(t,p.t0+p.d*.9,.05,.14)*Math.cos(Math.max(0,t-p.t0-p.d)*9);x+=p.m*(d*17*a-d*6*b);y+=p.m*(13*a+8*b);r+=p.m*(d*.13*a-d*.05*b)}const g=pic(t,BR0,.16,.3),c=ez(sg(t,BR0-.22,.2))*(1-ez(sg(t,BR0,.1)));y+=-12*g+9*c;return{x,y,r}};
function corpsB(t,rt_){const e=.03,vx=(X_(t+e)-X_(t-e))/(2*e),vy=(Y_(t+e)-Y_(t-e))/(2*e),on=ez(sg(t,5.3,.7)),W_=poids(t),tr=pic(t,4.36,.08,.3)*2.6+(t>2.2&&t<SORT?1.3*sg(t,2.2,.4):0),re={x:MED.x+Math.sin(rt_*TAU/4.8)*5,y:MED.y+Math.sin(rt_*TAU/2.4)*6,o:.72+.2*Math.sin(rt_*TAU/4.8+1),k:1+.03*Math.sin(rt_*TAU/2.4)};
  return{t,vx,vy,x:X_(t)+Math.sin(t*59)*tr+(re.x-MED.x)*on+W_.x,y:Y_(t)+(re.y-MED.y)*on+W_.y,k:K_(t)*lp(1,re.k,on),rot:RO(t)+W_.r,o:lp(GU(t),re.o,on)+.55*pic(t,BR0,.14,.4),af:.10*pic(t,4.2,.06,.14)-.0*on,et:ET(t),se:SE(t),lean:RO(t)*.5*(1-on),plie:Math.max(-.4,Math.min(.4,-vx/620))*(1-on),gon:GO(t)}}
/* au repos la déformation rend exactement le corps de combat (nage comprise) */
const defD=(B,rt_)=>{const af=B.af,k=af>0?1-.93*af:1-af*.5,q0={r:1,t:rt_,pli:0};return(X,Y)=>{const p=NV.projD(q0,X,Y);X=p[0];Y=p[1];const h=.14-Y;if(h>=0){const v=Math.min(1.35,h);let H_=h*k*(1+B.et),x=X*(1-.5*B.et*v)*(1-B.se*(.55+.25*v))*(1+af*(.30-.10*v))*(1+B.gon*.42*Math.sin(Math.PI*Math.min(1,v/1.25)));H_*=1+B.gon*.16;x+=B.lean*H_+B.plie*H_*h*.8;return[x,.14-H_]}
   const q=-h;return[X*(1-B.se*.5)*(1+af*.34)+B.plie*-.25*q,.14+q*(1-.62*Math.max(0,af))]}};
const mondeB=(B,X,Y)=>{const p=B.def?B.def(X,Y):NV.projD({r:1,t:B.t,pli:0},X,Y),a=Math.cos(B.rot),b=Math.sin(B.rot),r=RB*B.k;return[B.x+(p[0]*a-p[1]*b)*r,B.y+(p[0]*b+p[1]*a)*r]};
const TA=[];for(let i=0;i<9;i++)TA.push(new Float32Array(128));
/* deux bras d'appui : ils sortent par le haut de la lanterne, l'un prend le sol, l'autre le bord d'un étage ; ils la hissent, puis la montent sur la souche et rentrent */
const APP=[[{t:2.5,x:piste([[2.5,BXC-4],[2.68,BXC-30],[2.84,BXC-76],[2.96,BXC-92]]),y:piste([[2.5,G-86],[2.68,G-128],[2.84,G-92],[2.96,G+12]])},[[4.98,TX-66,G-192]]],
  [{t:2.66,x:piste([[2.66,BXC+4],[2.82,BXC+22],[2.98,TX-78],[3.06,TX-74]]),y:piste([[2.66,G-86],[2.82,G-146],[2.98,G-140],[3.06,G-99]])},[[4.78,TX+50,G-192]]]];
/* tant qu'elle est dans la lanterne, le bras passe par-dessus la couronne : racine, bord, coude, prise */
const RIM_=[[-34,-60],[30,-62]];
function parBord(out,r,q,cg,x,y,s,i,t){const ca=Math.cos(cg.r),sa=Math.sin(cg.r),e=RIM_[i],bx=cg.x+e[0]*ca-e[1]*sa,by=cg.y+e[0]*sa+e[1]*ca,loin=Math.min(1,Math.hypot(x-bx,y-by)/70),K=[r,[bx-s*3,by-4],[lp(bx,x,.52)+s*8*loin,Math.min(by-26*loin,lp(by,y,.62))+2*Math.sin(t*5+i)],[x,y]],n=26,T_=[0,.34,.66,1];
  for(let j=0;j<n;j++){const u=j/(n-1);let a=u<.34?0:u<.66?1:2;const P=k=>K[Math.max(0,Math.min(3,k))],v=(u-T_[a])/(T_[a+1]-T_[a]),v2=v*v,v3=v2*v,f=m=>.5*(2*P(a)[m]+(P(a+1)[m]-P(a-1)[m])*v+(2*P(a-1)[m]-5*P(a)[m]+4*P(a+1)[m]-P(a+2)[m])*v2+(3*P(a)[m]-P(a-1)[m]-3*P(a+1)[m]+P(a+2)[m])*v3),X=f(0),Y=f(1);out[j*2]=lp(X,out[j*2],q);out[j*2+1]=lp(Y,out[j*2+1],q)}}
function appuis(c,B,t,cg){APP.forEach(([d,S_],i)=>{if(t<d.t)return;const ret=1-ez(sg(t,5.5,.4));if(ret<=.02)return;const s=i?1:-1;let x=d.x(t),y=d.y(t);for(const a of S_){const u=ez(sg(t,a[0]-.3,.3));x=lp(x,a[1],u);y=lp(y,a[2],u)-54*Math.sin(Math.PI*u)}
    const r=mondeB(B,s*.62,.14),x0=lp(r[0],x,ret*ez(sg(t,d.t,.12)+.2)),n=arcB(TA[i],r[0],r[1],lp(r[0],x,ret),lp(r[1],y,ret),1.16+.04*Math.sin(t*2.6+i*2),s*-1,t,i*2,.10,.9);const sortie=ez(sg(t,SORT-.02,.26));if(sortie<1)parBord(TA[i],r,sortie,cg,x,y,s,i,t);/* bras lissé : plus de coude au bord */for(let z=0;z<14;z++)for(let j=1;j<n-1;j++)for(const m of[0,1]){const q=j*2+m;TA[i][q]=.5*TA[i][q]+.25*(TA[i][q-2]+TA[i][q+2])}const w=(12+13*ez(sg(t,3.9,.5)))*(.4+.6*ret);
    NV.tentacule(c,TA[i],n,w,Math.max(1,w*.10),{v:s,crocs:1,pw:.85,racine:.2})})}
function monstre(c,t,rt_,B){const fin=t>5.95,o=B.o;if(!fin)B.def=defD(B,rt_);B.t=rt_;
  const J=(X,Y)=>{const a=B.def(X,Y),b=B.def(X+.3,Y),d=B.def(X-.3,Y),h=B.def(X,Y-.3),g=B.def(X,Y+.3);return[(b[0]-d[0])/.6,(b[1]-d[1])/.6,(g[0]-h[0])/.6,(g[1]-h[1])/.6,a[0],a[1]]};
  let sx=0,sy=0,w=.001;for(const p of PR){const a=ez(sg(t,p.t0-.4,.3))*(1-ez(sg(t,p.t0+p.d*.6,.25)));if(a>0){const q=SOLP[p.n];sx+=a*Math.max(-1,Math.min(1,(q.x-B.x)/150));sy+=a;w+=a}}const f=ez(cl1(w)),vx=lp(-.72,sx/w,f*.9),vy=lp(.5,Math.min(1,sy/w),f*.8);
  const ou=t<4.0?.15+.6*ez(sg(t,2.45,.3)):1,yx=[0,1,2,3].map(i=>Math.max(0,Math.min(1.05,(.86*ou*(1-.85*pic(t,4.12,.05,.1))+.2*pic(t,4.4,.1,.4)+.18*pic(t,BR0,.1,.4))*(1-(((t+i*.05)%2.9)<.12?.9:0)))));
  const Q={rot:B.rot,lum:1};if(t<11.0){Q.yeux=yx;Q.vise=[vx,vy];Q.ys=1}
  if(!fin){Q.def=B.def;const m=J(0,-.34);m[0]=Math.min(m[0],1.35);const gy=-.34*RB,md=Math.max(.12,m[3]);Q.face=[m[0],m[1],m[2],md,m[4]*RB-m[2]*gy,m[5]*RB-md*gy];Q.ys=Math.max(.3,Math.min(1,Math.abs(m[3])*1.15));
    if(t<SORT)Q.bras=()=>{};c.save();c.translate(B.x,B.y);c.scale(B.k,B.k);NV.corps(c,0,0,RB,rt_,1,o,Q);c.restore()}
  else NV.corps(c,B.x,B.y,RB*B.k,rt_,1,o,Q)}
/* ---------- les bras qui prennent : le bras de combat lui-même, dont la boucle part de dessous la jupe, petite, et s'ouvre sur la pièce ---------- */
const prise=(n,q,B,t)=>{const p=PRN[n];if(!p)return null;const u=t-(p.t0-.36);if(u<=0)return null;const k=ez(u/.30);if(k>=1)return q;const s=q.x<B.x?-1:1,x0=B.x+s*(24+50*hz(p.t0*10|0,2)),y0=B.y+RB*.55,e=1-(1-k)**1.6;return{...q,x:lp(x0,q.x,e)+s*26*Math.sin(Math.PI*k),y:lp(y0,q.y,k)-34*Math.sin(Math.PI*k)*(q.y<G-60?0:1),sx:lp(.16,q.sx,k*k),sy:lp(.16,q.sy,k*k)}};
/* ---------- la rupture : les bras lâchent la tour et rentrent dans la lanterne ---------- */
const LACHE=[[-1,-150,64],[1,-128,66],[-1,-70,96],[1,-40,104],[-1,-214,50],[1,-230,52]];
function lache(c,t,cg){const u=(t-RU)/.62;if(u<=0||u>=1)return;const k=1-ez(u);LACHE.forEach(([s,y,x],i)=>{const tx=lp(cg.x,TX+s*(x+64*Math.sin(Math.PI*Math.min(1,u*1.5))),k),ty=lp(cg.y,G+y-40*Math.sin(Math.PI*u),k),n=arcB(TA[3+i],cg.x+s*16,cg.y+30,tx,ty,1.25,s*(i%2?1:-1),t*3,i,.5,1.6);NV.tentacule(c,TA[3+i],n,19*(.35+.65*k),1.4,{v:s,pw:.9,racine:.3})})}
/* tôles et vis arrachées à la taille de la tour */
const VIS=[];for(let i=0;i<24;i++){const a=-Math.PI*(.06+.88*hz(i,71)),v=130+270*hz(i,72);VIS.push([Math.cos(a)*v,Math.sin(a)*v-40,2.5+6*hz(i,73),(hz(i,74)-.5)*18,G+4+30*hz(i,75)])}
function eclats(c,t){const u=t-RU;if(u<=0||u>2.4)return;VIS.forEach(([vx,vy,s,w,yf],i)=>{const y0=G-214,b=vy,tf=(-b+Math.sqrt(b*b+2*GR*(yf-y0)))/GR,v=Math.min(u,tf),r=u-tf,x=TX+(hz(i,76)-.5)*70+vx*v,y=y0+b*v+.5*GR*v*v-(r>0&&r<.2?7*Math.sin(r/.2*Math.PI):0);c.save();c.globalAlpha*=1-sg(u,1.7,.7);c.translate(x,y);c.rotate(w*v);c.beginPath();c.moveTo(-s,-s*.45);c.lineTo(s*.3,-s*.7);c.lineTo(s,s*.1);c.lineTo(-s*.4,s*.6);c.closePath();c.strokeStyle='#1b0e19';c.lineWidth=1.3;c.stroke();c.fillStyle=i%4?'#8a4a38':'#d89a5c';c.fill();c.restore()})}
/* sortie : encre et eau de cale en gerbe, anneau au sol */
function souffle(c,t){const x0=BXC-10,y0=G-150,u=(t-SORT)/.8;if(u<=0||u>=1)return;const e=1-(1-u)**3;gl(c,x0,y0,70+170*e,'120,240,232',.9*(1-u)**1.6);c.save();for(let i=0;i<46;i++){const a=-Math.PI/2+(hz(i,41)-.5)*3.0,v=170+300*hz(i,42),q=u*.95,x=x0+Math.cos(a)*v*(q+.08),y=y0+Math.sin(a)*v*(q+.08)+460*q*q,s=(1.5+3.2*hz(i,43)**2)*(1-u*.7);if(y>G+24)continue;c.fillStyle=i%3===0?'#0f3b48':i%3===1?'#5fd6cc':'#d9fff2';c.beginPath();c.ellipse(x,y,s*.62,s*1.35,Math.atan2(Math.sin(a)*v+920*q,Math.cos(a)*v)-Math.PI/2,0,TAU);c.fill()}c.restore();ring(c,BXC,G+6,50+260*e,8+20*e,`rgba(214,255,244,${.5*(1-u)})`,4*(1-u)+1)}
/* filaments visqueux entre elle et la lanterne ; ils s'étirent et cassent à la sortie */
function fils(c,t,B,cg){if(t<3.15||t>4.5)return;const casse=sg(t,SORT-.03,.4),ca=Math.cos(cg.r),sa=Math.sin(cg.r);
  /* un fil de bave : à peine plus large là où il colle, fin au milieu, une goutte au bout quand il casse ; il part de l'ourlet de la jupe */
  const brin=(a,m,b,wa,wb,wm)=>{const nx=[],R=[];for(let j=0;j<=10;j++){const u=j/10,v=1-u,x=v*v*a[0]+2*u*v*m[0]+u*u*b[0],y=v*v*a[1]+2*u*v*m[1]+u*u*b[1],w=wm+(wa-wm)*v**3+(wb-wm)*u**3;nx.push([x-w,y]);R.unshift([x+w,y])}c.beginPath();nx.concat(R).forEach((q,k)=>k?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fill();for(const[p,w]of[[a,wa],[b,wb]]){c.beginPath();c.arc(p[0],p[1],w,0,TAU);c.fill()}};
  [-29,-14,2,17,30].forEach((dx,i)=>{const a=[cg.x+dx*ca+46*sa,cg.y+dx*sa-46*ca],b=mondeB(B,dx*.017,.27),e=1+(i%2)*.5;if(b[1]>a[1]-6)return;c.fillStyle=i%2?'#8fdccf':'#4fb3aa';
    if(casse<=0)brin(a,[(a[0]+b[0])/2+Math.sin(t*9+i)*3,(a[1]+b[1])/2+4],b,1.1*e,.9*e,.4*e);
    else if(casse<1){const k=1-casse,h=26*k;brin(a,[a[0]+dx*.1,a[1]-h*.6],[a[0]+dx*.3*casse,a[1]-h],1.1*e*k,.3,.4*e*k);const y=b[1]+h;brin(b,[b[0],b[1]+h*.5],[b[0]+dx*.1,y],.9*e*k,.4,.4*e*k);c.beginPath();c.ellipse(b[0]+dx*.1,y,1*e*k,1.6*e*k,0,0,TAU);c.fill()}})}
/* la gerbe de la sortie : ses deux pieds à l'écran, avant et après le recul de la vue */
const GERBE_=t=>({m:cam(t),a:[448,236],b:[505,292],z:.72,v:560,t:5.87});
/* ---------- la scène ---------- */
const scene=(c,t,rt_,tombe)=>{let sh=0;for(const[h,a]of CHOC)sh=Math.max(sh,a*pic(t,h,.01,.12));sh=Math.max(sh,9*pic(t,RU,.01,.2),4*pic(t,2.40,.01,.1),5*pic(t,2.74,.01,.1),4*pic(t,2.95,.01,.1),15*pic(t,SORT,.01,.24),5*pic(t,4.4,.1,.4),7*pic(t,5.0,.01,.1),9*pic(t,BR0,.05,.22));for(const h of HI)sh=Math.max(sh,3*pic(t,h,.02,.1));for(const p of PR)sh=Math.max(sh,8*p.m*pic(t,p.t0,.01,.1),5*p.m*pic(t,p.t0+p.d,.01,.1));if(sh<.4)sh=0;
  c.fillStyle='rgba(1,8,12,.55)';c.beginPath();c.ellipse(TX,G+6,230,11,0,0,TAU);c.fill();lambeau(c,rt_);
  const P={};for(const n of HAUT)P[n]=poseC(n,t,tombe);
  /* ombres au sol des pièces en l'air et de celles qui sont tombées */
  c.save();c.fillStyle='#010a0e';for(const n of HAUT){const s=SOLP[n],h=Math.max(0,s.y-P[n].y);if(h>150)continue;c.globalAlpha=.34*(1-h/150);c.beginPath();c.ellipse(P[n].x,G+Math.max(6,s.y-G+10),n==='tete'?58:n==='cage'?46:n[0]==='e'?36:24,5.5,0,0,TAU);c.fill()}c.restore();
  /* la souche reste debout ; les chocs la font frémir */
  const f=CHOC.reduce((v,[h,a])=>v+(t>h&&t<h+.5?a*.32*Math.exp(-(t-h)*9)*Math.sin((t-h)*36):0),0)+4*pic(t,5.0,.02,.12);
  const S0=NOMS.filter(n=>SOUCHE.has(n)),socle=x=>{RPR.souche(NV,x,P0,S0,mettre,PC,P_);NV.ceinture2(x)},ps={};S0.forEach(n=>ps[n]=P0[n]);c.save();c.translate(0,f);NV.lot('souche',c,[...NV.clePose(ps,S0),1],TX-260,110,540,G-78,socle);c.restore();
  c.save();c.translate(0,f);RIP.plaiesPh(c,P0,1);c.restore();const B=corpsB(t,rt_),med={x:B.x,y:B.y,r:RB*B.k},cg=P.cage,dedans=t<SORT+.16&&t>.0,TE=.75;if(t<2.3){const z=1-ez(sg(t,1.9,.36)),o_=1-ez(sg(t,.35,.9));B.x=med.x=lp(B.x,cg.x,z);B.y=med.y=lp(B.y,cg.y+5,z);B.rot=lp(B.rot,cg.r,z);B.o=lp(B.o,.62,o_)}
  const une=n=>{const q=P[n],v=prise(n,q,B,t);if(v){NV.sansJupe=n==='cage'?false:NV.sansJupe;SF.lien(c,n,v,med,TE,0,rt_)}
    if(n==='cage'){mettre(c,PC.cageFond,q);if(dedans){const k=1;c.save();c.globalAlpha*=k;c.translate(cg.x,cg.y);c.rotate(cg.r);c.beginPath();if(t>3.02)c.rect(-400,-54,800,54-44*cg.sy);else c.rect(-400,-700,800,700-44*cg.sy);/* au-dessus du bord, elle est redessinée par-dessus la façade : pas deux fois */c.rect(-40*cg.sx,-46*cg.sy,80*cg.sx,84*cg.sy);c.clip();c.rotate(-cg.r);c.translate(-cg.x,-cg.y);gl(c,cg.x,cg.y,56+20*sg(t,2.2,.8),'111,240,255',.55);if(t>=2.5){appuis(c,B,t,cg)}monstre(c,t,rt_,B);c.restore()}mettre(c,PC.cageFace,q);if(dedans&&t>=2.5){c.save();c.translate(cg.x,cg.y);c.rotate(cg.r);c.beginPath();c.rect(-500,-700,1000,1300);c.moveTo(-47,-56);c.lineTo(-50,62);c.lineTo(50,62);c.lineTo(47,-56);c.closePath();c.clip('evenodd');c.rotate(-cg.r);c.translate(-cg.x,-cg.y);appuis(c,B,t,cg);c.restore();
      c.save();c.translate(cg.x,cg.y);c.rotate(cg.r);c.beginPath();c.rect(-300,-700,600,648);c.clip();c.rotate(-cg.r);c.translate(-cg.x,-cg.y);if(t>3.02)monstre(c,t,rt_,B);c.restore()}if(t>3&&dedans)fils(c,t,B,cg)}
    else mettre(c,PC[RPR.brasP(n,P,P_)],q);if(v)SF.lien(c,n,v,med,TE,1,rt_)};
  if(t<RU+.62)lache(c,t,cg);
  NV.sansJupe=true;const der=HAUT.filter(n=>P[n].z<0),dev=HAUT.filter(n=>P[n].z>=0);der.filter(n=>!(n==='tete'&&P.tete.z===-2)).forEach(une);NV.sansJupe=false;
  if(!dedans){if(t<4.6)dev.splice(0,dev.length,...dev.filter(n=>n!=='cage'),...dev.filter(n=>n==='cage'));if(t<4.6)fils(c,t,B,cg);appuis(c,B,t,cg);monstre(c,t,rt_,B)}
  if(!dedans&&dev.some(n=>prise(n,P[n],B,t))&&t>5.95){NV.sansJupe=true;dev.forEach(n=>{const v=prise(n,P[n],B,t);if(v)SF.lien(c,n,v,med,TE,0,rt_)});NV.sansJupe=false;NV.jupe(c);
    dev.forEach(n=>{const q=P[n],v=prise(n,q,B,t);if(n==='cage'){mettre(c,PC.cageFond,q);mettre(c,PC.cageFace,q)}else mettre(c,PC[RPR.brasP(n,P,P_)],q);if(v)SF.lien(c,n,v,med,TE,1,rt_)})}
  else dev.forEach(une);
  RIP.plaiesPh(c,P,2);RIP.breches(c,t,P,P0,NV,TX,G);eclats(c,t);souffle(c,t);RIP.gerbe(c,t-SORT+.14,GERBE_(t));
  /* poussière et rouille à chaque choc */
  for(const n in TB){const k=(t-TB[n][0]-TB[n].t)/.6;if(k>0&&k<1)CFX.poussiere(c,SOLP[n].x,G+Math.max(3,TB[n][2]),k,n[0]==='e'?46:30,TB[n][0]*90|0)}
  for(const[h,r]of[[1.3,64],[1.52,34],[2.44,26],[2.78,26]]){const k=(t-h)/.65;if(k>0&&k<1)CFX.poussiere(c,TX-134,G+6,k,r,h*31|0)}
  {const k=(t-.82)/.5;if(k>0&&k<1)CFX.poussiere(c,TX-74,G-170,k,26,5)}for(const[h,x,y]of[[2.96,BXC-92,G+8],[3.06,TX-74,G-96],[4.78,TX+50,G-190],[4.98,TX-66,G-190]]){const k=(t-h)/.5;if(k>0&&k<1)CFX.poussiere(c,x,y,k,22,h*13|0)}
  for(const p of PR){const k=(t-p.t0)/.55;if(k>0&&k<1)CFX.poussiere(c,SOLP[p.n].x,G+6,k,20+26*p.m,p.t0*17|0)}
  {const u=(t-BR0)/.7;if(u>0&&u<1){const e=1-(1-u)**3;ring(c,B.x,B.y-20,60+240*e,50+170*e,`rgba(180,250,240,${.4*(1-u)**1.5})`,5*(1-u)+1)}}
  CFX.air(c,t);return sh};
/* ---------- caméra (repère du jeu) et Veilleur ---------- */
const CZ=piste([[0,1],[RU,1],[.95,1.16],[1.35,1.30],[2.1,1.52],[2.9,1.86],[3.95,1.96],[4.02,1.98],[4.24,1.40],[4.8,1.32],[5.2,1.18],[5.9,1.06],[8.3,1.05],[9.0,1.13],[9.75,1.09],[9.98,1.03],[10.9,1],[12,1]]),
  CX=piste([[0,480],[RU,480],[.95,560],[1.35,560],[2.1,510],[2.9,622],[3.95,628],[4.02,628],[4.24,560],[4.8,556],[5.5,560],[7.4,560],[8.3,556],[9.0,530],[9.75,540],[9.98,510],[10.9,480],[12,480]]),
  CY=piste([[0,270],[RU,270],[.95,290],[1.35,352],[2.1,366],[2.9,382],[3.95,362],[4.02,358],[4.24,306],[4.8,300],[5.2,236],[5.9,258],[8.3,262],[9.0,276],[9.75,258],[9.98,264],[10.9,270],[12,270]]);
const cam=t=>{const z=CZ(t),hw=480/z,hh=270/z;return{z,x:Math.max(hw,Math.min(960-hw,CX(t))),y:Math.max(hh,Math.min(540-hh,CY(t)))}};
const VX=piste([[0,0],[.5,0],[.8,-11],[1.4,-11],[2.2,14],[2.4,14],[2.6,5],[3.9,2],[4.08,2],[4.34,-10],[4.9,-10],[5.2,-24],[8.7,-24],[9.7,0],[12,0]]),
  VA=piste([[0,-1.42],[RU,-1.42],[.6,-1.05],[1.3,-1.1],[1.9,-1.5],[2.35,-1.62],[2.5,-1.28],[3.9,-1.34],[4.2,-.95],[4.8,-1.0],[5.5,-1.36],[9.75,-1.46],[9.95,-1.06],[10.6,-1.2],[11.2,-1.42]]),
  VL=piste([[0,0],[.6,-.15],[1.3,-.06],[1.9,.05],[2.35,.08],[2.5,-.08],[3.9,-.04],[4.2,-.20],[4.8,-.13],[5.5,-.05],[8.8,-.05],[9.95,-.14],[10.6,-.08],[11.2,0]]);
const heros=t=>{S.heroDX=VX(t);const v=(VX(t+.02)-VX(t-.02))/.04;S.heroVit=(t>1.4&&t<2.2||t>8.7&&t<9.7)&&Math.abs(v)>8?v:0;const libre=t<.1||t>11.2||!!S.heroVit;S.heroPose=libre?null:{staffA:VA(t),lean:VL(t)};
  const e=(a,f)=>{const u=t-a;return u>0&&u<1.7?f*Math.exp(-2.1*u):0},m=e(RU+.1,.6)+e(1.32,.55)+e(SORT+.03,1)+e(4.45,.8)+e(BR0+.05,.7),haut=ez(sg(t,4.1,.4))*(1-ez(sg(t,10.9,.4)));
  S.heroAnim=libre?null:{cape:.5*m+.08*Math.sin(t*17)*m,capeUp:.28*m,vent:1.2+3*m,lampe:.3*Math.cos(t*9)*m,tete:-.13*haut-.10*ez(sg(t,.35,.2))*(1-ez(sg(t,.9,.4)))}};
return{scene,cam,heros,PR,TB}};
