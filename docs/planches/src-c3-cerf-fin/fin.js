/* ================= La fin du Cerf : poses et corps =================
   v = secondes depuis le départ du dernier contre (le premier coup de foudre porte à .9). Tout est fonction de v : aucun ressort à mémoire, chaque image se redessine seule.
   Repère : celui du cerf (sol en y 0, unités du corps, échelle .84). Les pieds sont donnés dans le sol, pas dans le corps : un sabot posé ne bouge plus. */
const FC=(()=>{
const T={hit:.9,b2:1.24,b3:1.58,pose:2.55,brame:3.9,muet:4.7,l1:4.55,l2:4.85,l3:5.15,lant:5.63,genou:5.97,flanc:6.73,tete:7.13,nuit:7.85,pousse:8.05};
/* piste : [temps, valeur, 'c' = choc (il arrive à pleine vitesse et s'arrête net)] ; entre les clés, une courbe sans à-coup ni dépassement */
function piste(K){const n=K.length,m=[];for(let i=0;i<n;i++){if(!i||i===n-1||K[i][2]==='c'){m.push(0);continue}const a=(K[i][1]-K[i-1][1])/(K[i][0]-K[i-1][0]),b=(K[i+1][1]-K[i][1])/(K[i+1][0]-K[i][0]);m.push(a*b<=0?0:2*a*b/(a+b))}
  return v=>{if(v<=K[0][0])return K[0][1];if(v>=K[n-1][0])return K[n-1][1];let i=0;while(K[i+1][0]<v)i++;const h=K[i+1][0]-K[i][0],u=(v-K[i][0])/h,s=(K[i+1][1]-K[i][1]),m1=K[i+1][2]==='c'?2*s/h:m[i+1],u2=u*u,u3=u2*u;
    return K[i][1]+s*(3*u2-2*u3)+h*(m[i]*(u3-2*u2+u)+m1*(u3-u2))}}
/* réponse à un choc : oscillation amortie, partie de T0 */
const osc=(v,T0,A,w,z)=>v<=T0?0:A*Math.exp(-z*w*(v-T0))*Math.sin(w*(v-T0));
const Z={
  /* buste autour des hanches : + il se cabre, - il pique */
  pit:piste([[.9,0],[1.14,.4],[1.26,.37],[1.44,.5],[1.62,.44],[1.8,.53],[2.12,.47],[2.55,-.05,'c'],[2.85,-.13],[3.3,.0],[3.75,-.07],[4.35,.12],[4.95,.08],[5.4,-.04],[T.genou,-.44,'c'],[6.24,-.42],[T.flanc,-.05,'c'],[7.05,0]]),
  drop:piste([[.9,0],[1.2,20],[1.8,34],[2.55,8],[2.77,34],[3.25,10],[3.65,24],[4.35,2],[5.15,14],[T.genou,38],[6.24,42],[T.flanc,154,'c'],[7.05,150]]),
  bx:piste([[.9,0],[1.2,26],[1.8,58],[2.55,64],[3.25,88],[3.85,104],[4.45,100],[5.35,96],[T.genou,86],[T.flanc,104],[7.1,110]]),
  /* il roule sur le flanc, le dos s'éloigne, les pattes viennent vers nous */
  r:piste([[6.25,0],[T.flanc,.72],[7.07,1]]),
  /* encolure (0 = debout) et tête (0 = de trois quarts, .55 = le mufle à l'horizontale) */
  na:piste([[.9,0],[1.06,-.12],[1.4,.72],[1.6,.6],[1.85,.74],[2.15,.66],[2.67,-.3],[2.91,-.5],[3.35,-.16],[3.77,-.4],[4.35,.4],[4.85,.33],[5.4,-.12],[5.85,-.02],[6.15,-.34],[6.55,-.12],[T.tete,-1.27,'c'],[7.27,-1.21],[7.41,-1.27,'c'],[9.35,-1.27]]),
  ha:piste([[.9,0],[1.06,-.3],[1.45,.8],[1.66,.62],[2.25,.86],[2.73,-.42],[3.05,-.2],[3.4,-.36],[3.75,-.06],[3.95,-.2],[4.43,.62],[4.9,.5],[5.45,-.16],[5.95,-.3],[6.2,-.52],[6.65,.12],[T.tete,.3,'c'],[7.3,.36],[7.5,.42],[9.35,.42]]),
  jaw:piste([[.9,0],[1.02,.2],[1.3,1],[2.35,.8],[2.6,.1],[2.95,.35],[3.75,.15],[4.25,.95],[4.75,.8],[5.25,.25],[5.97,.3],[6.05,.6],[6.65,.35],[7.15,.55],[7.65,.22],[9.35,.16]]),
  ear:piste([[.9,0],[1.05,1],[2.25,.9],[2.95,.5],[3.65,.2],[4.25,.7],[5.15,.3],[5.55,-.1],[6.05,.8],[6.75,.9],[7.75,.55],[8.75,.7]]),
  yeux:piste([[.9,1],[1.1,.25],[1.3,1],[1.62,.35],[2.35,.95],[4.45,1],[5.15,.8],[5.63,.62],[5.77,.18],[5.95,.42],[6.75,.3],[7.15,.12],[7.4,.24],[T.nuit,0]]),
  seve:piste([[.9,.4],[1.0,1],[2.55,.75],[3.85,.5],[4.45,.9],[5.15,.45],[5.65,.16],[7.65,0]]),
  trem:piste([[2.45,0],[2.85,1],[3.75,.6],[4.35,.25],[5.05,.5],[5.65,1],[5.97,.3],[6.35,0]]),
  /* pattes : x et y du sabot, dans le sol */
  fnx:piste([[.9,-122],[1.2,-168],[1.45,-142],[1.7,-176],[2.3,-150],[2.55,-92,'c'],[3.35,-92],[3.67,-62],[5.25,-62],[5.55,-54],[T.genou,14,'c'],[6.38,14],[6.8,-112],[7.15,-132]]),
  fny:piste([[.9,0],[1.2,-150],[1.45,-214],[1.7,-168],[2.3,-120],[2.55,0,'c'],[3.35,0],[3.51,-16],[3.67,0,'c'],[5.3,0],[5.55,-20],[T.genou,-3,'c'],[6.38,-3],[6.65,-20],[6.97,18,'c'],[9.35,18]]),
  ffx:piste([[.9,-80],[1.24,-150],[1.5,-112],[1.78,-146],[2.4,-90],[2.67,-34,'c'],[3.85,-34],[4.13,-10],[5.45,-10],[5.75,14],[6.1,40,'c'],[6.35,40],[6.85,-70],[7.21,-84]]),
  ffy:piste([[.9,-9],[1.24,-196],[1.5,-150],[1.78,-206],[2.4,-110],[2.67,-9,'c'],[3.85,-9],[3.99,-24],[4.13,-9,'c'],[5.5,-9],[5.8,-22],[6.1,-8,'c'],[6.4,-8],[6.7,-6],[7.05,30,'c'],[9.35,30]]),
  hnx:piste([[.9,118],[1.66,118],[2.35,126],[2.95,126],[3.25,192],[6.15,192],[6.45,196],[6.95,78],[7.2,64]]),
  hny:piste([[.9,0],[2.95,0],[3.1,-22],[3.25,0,'c'],[6.15,0],[6.45,-8],[7.05,24,'c'],[9.35,24]]),
  hfx:piste([[.9,154],[1.24,154],[1.5,170],[3.41,170],[3.71,238],[6.15,238],[6.5,236],[6.95,140],[7.25,122]]),
  hfy:piste([[.9,-9],[3.41,-9],[3.55,-27],[3.71,-9,'c'],[6.15,-9],[6.5,-14],[7.09,34,'c'],[9.35,34]]),
};
const mxp=(p,q,u)=>{if(u<=0)return p;if(u>=1)return q;const o={};for(const k in p){const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),A=h(p[k]),B=h(q[k]||p[k]);o[k]='rgb('+A.map((x,i)=>Math.round(x+(B[i]-x)*u)).join(',')+')'}return o};
/* la pose complète à l'instant v */
function pose(v,t){const P={v,t};for(const k in Z)P[k]=Z[k](v);
  const q=P.trem*(Math.sin(v*37)*.6+Math.sin(v*53+1)*.4);P.pit+=q*.008+osc(v,T.pose,-.05,15,.22);P.drop+=q*1.6;P.na+=q*.018+osc(v,T.genou,-.1,11,.25);P.ha+=q*.02;
  /* debout il respire ; couché, trois souffles de plus en plus faibles, puis rien */
  const so=v<6.65?Math.sin(t*2.4)*1.6*(1-cl((v-6.25)/.4,0,1)):v<9.55?Math.sin((v-6.85)*3.5)*3.4*Math.pow(1-cl((v-6.85)/2.7,0,1),1.3):0;P.br=so;
  /* le poids s'écrase à l'impact puis se rétablit */
  P.sq=1-Math.max(0,osc(v,T.flanc-.02,.2,13,.3))-osc(v,T.pose,.05,16,.3)-osc(v,T.genou,.035,16,.3);
  P.ky=mix(1,.7,P.r)*P.sq;P.kx=1+(1-P.sq)*.35;P.strip=34*P.r*P.sq;
  /* ramure : lourde, elle suit avec un retard et fouette à chaque choc */
  P.ram=osc(v,T.hit+.04,-.2,12,.22)+osc(v,T.pose,.22,13,.17)+osc(v,3.85,.05,8,.3)+osc(v,T.genou,.13,13,.18)+osc(v,T.flanc,.08,14,.2)+osc(v,T.tete,.34,14,.13)-.16*sm((v-6.75)/.5);
  P.queue=osc(v,T.hit,1,14,.12)*12+osc(v,T.flanc,1,12,.2)*16;
  const cp=Math.cos(P.pit),sn=Math.sin(P.pit),BY=-182;
  P.M=[cp*P.kx,sn*P.kx,-sn*P.ky,cp*P.ky,0,0];
  /* ancrage : la hanche, puis (couché) la ligne du ventre */
  const lo=p=>{const y=BY+(p[1]-BY)*P.ky-HIP[1],x=(p[0]-HIP[0])*P.kx;return[HIP[0]+x*cp-y*sn+P.bx,HIP[1]+x*sn+y*cp+P.drop]};
  const o=lo([0,0]);P.M[4]=o[0];P.M[5]=o[1];P.tb=lo;
  const n0=lo(N0),an=P.na,ca=Math.cos(an),sa=Math.sin(an);P.n0=n0;P.J=[n0[0]+JT[0]*ca-JT[1]*sa,n0[1]+JT[0]*sa+JT[1]*ca+P.br*.4*(1-P.r)];
  const ch=Math.cos(P.ha)*HSC,sh=Math.sin(P.ha)*HSC;P.hp=p=>[P.J[0]+p[0]*ch-p[1]*sh,P.J[1]+p[0]*sh+p[1]*ch];
  /* point de la ramure (repère de la tête) → repère du cerf */
  const cr=Math.cos(P.ram),sr=Math.sin(P.ram),B=[8,-18];P.rp=p=>{const x=p[0]-B[0],y=p[1]-B[1];return P.hp([B[0]+x*cr-y*sr,B[1]+x*sr+y*cr])};
  return P}
/* les pétales qui restaient à la ramure : chacun a son heure ; il tombe d'où il était */
const HF=(f,i)=>[1.0,1.3,1.66,2.58,2.64,3.05,3.65,4.25,4.75,5.35,6.01,6.05,6.77,7.15,7.17,7.21,7.25,7.65][(i*7)%18]+.04*(i%3);
let TOM=null;
function tombes(){if(TOM)return TOM;TOM=[];SP.cF2.fl.forEach((f,i)=>{const td=HF(f,i),P=pose(td,40+9.2+td),p=P.rp(f.p),r=rnd(700+i*13);TOM.push({td,p,s:f.s/9,v:f.v,sol:-12+r()*40,dx:-20+r()*70+(td<2?60:0),ph:r()*6,d:1.3+r()*.9,a:r()*6})});return TOM}
function petalesFin(c,v,av){for(const q of tombes()){const e=v-q.td;if(e<0)continue;const h=q.sol-q.p[1],D=q.d*Math.max(.35,Math.sqrt(Math.max(0,h)/260)),u=cl(e/D,0,1),y=q.p[1]+h*(u*.55+u*u*.45),x=q.p[0]+q.dx*u+Math.sin(e*3.4+q.ph)*18*(1-u)*Math.min(1,e*3);if((q.sol>4)!==av)continue;
    c.save();c.translate(x,y);c.scale(1,u<1?.55+.45*Math.abs(Math.cos(e*4+q.ph)):.5);poser(c,0,0,q.s*.95,q.a+(u<1?e*2.4:D*2.4),q.v,1);c.restore()}}
/* racines de la cage : tenues, tendues, puis rompues (chaque moitié se rétracte en crosse) ; L = [0..1 ×3] */
const CAGE=[[[-38,-26],[-14,-20],[-20,6],[-34,24]],[[38,-30],[18,-22],[24,4],[14,34]],[[-36,26],[-6,20],[22,28]]];
function liens(c,L){CAGE.forEach((Q,i)=>{const k=L[i],W=i===2?[1.6,4,5]:[5.2,4.6,4,1.4];if(k<=0){rub(c,sp(Q,5),W,EC,{li:.9});return}
  const P=sp(Q,8),n=P.length,h=n>>1,e=ez(k);for(const sd of[0,1]){const R=(sd?P.slice(h).reverse():P.slice(0,h+1)),a=R[0],G=R.map((q,j)=>{const u=j/(R.length-1);return[a[0]+(q[0]-a[0])*(1-.35*e*u)+(sd?1:-1)*9*e*u*u,a[1]+(q[1]-a[1])*(1-.45*e*u)-12*e*Math.sin(u*2.6)*u]});rub(c,G,[4.8,3.6,.5],EC,{li:.9});const z=G[G.length-1];fil(c,[[z[0]-2,z[1]-2],[z[0]+3,z[1]-5],[z[0]+2,z[1]+2]],CO.h)}})}
/* le ventre, qui vient à la vue quand il roule : racines en travers, ombre dessous */
function ventre(c,P){if(P.strip<1.5)return;const tb=P.tb,s=P.strip,X=[-150,-112,-60,0,56,110,150],Y=[-212,-184,-176,-186,-198,-206,-214],H=X.map((x,i)=>tb([x,Y[i]-6])),B=H.map((q,i)=>[q[0]+4,q[1]+s*[.7,1.05,1.15,1.05,.95,.9,.6][i]+4]);
  const F=spc(H.concat(B.slice().reverse()),4);forme(c,F,EO.b,[[F.map(q=>[q[0],q[1]+s*.62]),EO.s]],null);
  c.save();c.beginPath();pl(c,F);c.clip();for(let i=0;i<9;i++){const u=i/8,a=m2(H[0],H[6],u),x=a[0]+4,y=mix(H[Math.min(6,Math.round(u*6))][1],B[Math.min(6,Math.round(u*6))][1],.5);rub(c,sp([[x+9,y-s*.75],[x-3,y],[x+7,y+s*.75]],5),[3,6.4,3],i%2?EO:EC,{n:1,seed:120+i,li:.5,sec:1})}c.restore();
  rub(c,sp(H.map((q,i)=>[q[0],q[1]+s*.18]),4),[.4,7,10,9,8,7,.4],EC,{n:2,seed:131,li:.55,sec:1})}
const mxp2=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k)];
/* encolure et tête. L'axe de l'encolure se courbe : la nuque est en retard sur le garrot, puis elle se couche dans la courbe */
function cou(c,P,S,ep){const tb=P.tb,hp=P.hp,J=P.J,t=P.t,n0=P.n0,g1=tb([-72,-306]),g0=tb([-150,-222]),nu=hp([14,-6]),go=hp([-14,38]);
  const cb=m2(g1,g0,.5),ce=m2(nu,go,.5),dx=ce[0]-cb[0],dy=ce[1]-cb[1],l=Math.hypot(dx,dy)||1,nx=dy/l,ny=-dx/l,s=nx*0+ny*-1>=0?1:1,lag=cl(-(Z.na(P.v)-Z.na(P.v-.09))*1.1,-.35,.35)*l*.5+osc(P.v,T.tete,5,16,.2),
    /* n : normale vers la nuque (côté g1) */sg=((g1[0]-cb[0])*nx+(g1[1]-cb[1])*ny)>=0?1:-1,ct=m2(cb,ce,.52-.08*P.r);ct[0]+=nx*sg*(lag+4);ct[1]+=ny*sg*(lag+4)+7*P.r;
  const w1=mix(44,20,P.r),w2=mix(40,34,P.r);
  /* couchée, la nuque recouvre le bout des deux racines de l'échine */const cu_=[ct[0]+nx*sg*w1,ct[1]+ny*sg*w1],eq=mxp2(m2(g1,cu_,.45),tb([-139,-303]),sm((P.r-.45)/.4));
  const up=sp([tb([-52,-288]),mxp2(g1,tb([-86,-318]),sm((P.r-.45)/.4)),...(P.r>.45?[eq]:[]),cu_,nu,hp([4,-10])],7),cl_=[ct[0]-nx*sg*w2,ct[1]-ny*sg*w2],lo=sp([tb([-122,-190]),g0,...(P.r>.45?[m2(g0,cl_,.45)]:[]),cl_,go,hp([-10,22])],7),n=up.length,at=(i,v)=>m2(lo[i],up[i],v);
  /* crinière : elle pend, vole à contretemps, puis s'étale au sol */
  const vx=(pose0(P.v)[0]-pose0(P.v-.07)[0])/.07,vy=(pose0(P.v)[1]-pose0(P.v-.07)[1])/.07;
  for(let q=0;q<2;q++)for(let i=0;i<(q?5:8);i++){const e=at(Math.round(5+i*(q?4.1:2.6)),q?.16:.03),L=(q?40:58)*(.75+.25*Math.sin(i*2.3+q))*(1-.05*i),w=Math.sin(t*1.3+i*.9+q*2)*L*.08,bx_=cl(-vx*.05,-26,26)+w,by=cl(-vy*.03,-14,10);
    /* le sol arrête la mèche : ce qui dépasse se couche dessus */const fl=y=>Math.min(y,9),pose_=(x,y,k)=>{const o=Math.max(0,y-9);return[x-o*.55*k,fl(y)+Math.min(5,o*.08)]};
    rub(c,sp([[e[0]+3,e[1]-5],pose_(e[0]+bx_*.6+3,e[1]+L*.5+by*.5,1),pose_(e[0]+bx_*1.2+1,e[1]+L+by,1.1)],4),q?[6.5,5,.5]:[8,6.4,.5],q?EC:EO,{li:.7,rim:.9,sec:1})}
  forme(c,up.concat(lo.slice().reverse()),EC.b,[[lo.concat(up.map((_,i)=>at(i,.34+.06*Math.sin(i*.7))).reverse()),EC.s],[up.concat(up.map((_,i)=>at(i,1-(.31-.06*Math.sin(i*.6+1))*Math.min(1,i/7))).reverse()),EC.l]],EC.h,2.3);
  for(const [v0,v1,w] of[[.24,.44,2.2],[.5,.66,2.2],[.72,.86,1.8]]){const Q=[],R=[];for(let i=3;i<n-3;i++){const v=mix(v0,v1,i/n)+.05*Math.sin(i*.5+v0*9),q=at(i,v);Q.push(q);R.push([q[0]+1.8,q[1]-1])}if(v0>.3)fus(c,R.map(q=>[q[0]+1.6,q[1]-1.6]),6.5,EC.g);fus(c,Q,w*1.9,EC.k)}
  if(S.vein>.04){const Q=[];for(let i=2;i<n-2;i++)Q.push(at(i,.58+.08*Math.sin(i*.45)));flux(c,Q,S.vein,t,.75,1.6)}
  ep();
  c.save();c.translate(J[0],J[1]);c.rotate(P.ha);c.scale(HSC,HSC);
  c.save();c.translate(8,-18);c.rotate(P.ram);c.translate(-8,18);put(c,SP.rF2);fleursFin(c,SP.cF2,P);c.restore();
  const fk=Math.max(0,Math.sin(t*.83+1))**14*Math.sin(t*30)*.3*(P.v<6.35?1:0),ear=P.ear;
  c.save();c.translate(10,-14);c.rotate(-.42+ear*.75);c.scale(.8,.8);put(c,SP.orF);c.restore();
  const j=P.jaw;if(j>.02)fil(c,[[-90,58],[-60,52],[-24,46],[-26,54+j*6],[-60,60+j*13],[-86,64+j*20]],'#0a0a0b');
  c.save();c.translate(-10,40);c.rotate(-j*.34);c.translate(10,-40);put(c,SP.mach);c.restore();put(c,SP.tete);
  const ea=S.eyes;oeil(c,-37,15,1,ea,false,.6*P.seve);c.globalAlpha=1;oeil(c,-50,-1,.55,ea*.85,false,.3*P.seve);c.globalAlpha=1;
  c.save();c.translate(12,-6);c.rotate(-.08+ear*.7+fk);c.scale(.95,.95);put(c,SP.or);c.restore();moignon(c,-12,-14);c.restore()}
/* position de la tête seule, pour la vitesse de la crinière */
const PC=new Map();function pose0(v){const k=Math.round(v*500);if(PC.has(k))return PC.get(k);if(PC.size>4000)PC.clear();const J=pose(v,0).J;PC.set(k,J);return J}
/* fleurs fanées encore tenues, puis les bourgeons neufs */
function fleursFin(c,G,P){const gp=P.v-T.pousse;G.fl.forEach((f,i)=>{if(P.v<HF(f,i))poser(c,f.p[0],f.p[1],f.s/9*.85,f.a+Math.sin(P.t*1.3+f.ph)*.09,f.v,1);
  /* la ramure reverdit de la base vers les pointes : feuille d'abord, fleur pâle ensuite */
  const h=1-cl((-18-f.p[1])/190,0,1),q=gp-1.5-(1-h)*2.4-(i%3)*.12;if(q>0){const k=1-Math.pow(1-cl(q/.8,0,1),3);feuille(c,f.p[0]-2,f.p[1]+2,7.5*k,f.a*.3-2.4+Math.sin(P.t*1.6+i)*.08,i);feuille(c,f.p[0]+3,f.p[1]+1,6.5*k,f.a*.3-.6+Math.sin(P.t*1.4+i)*.08,i+1);if(i%3===0){const b=cl((q-.5)/.6,0,1);poser(c,f.p[0],f.p[1]-2,.72*b*(1+.3*Math.sin(b*PI)),f.a,f.v,0)}}})}
function feuille(c,x,y,s,a,i){if(s<.4)return;c.save();c.translate(x,y);c.rotate(a);c.fillStyle=i%2?'#3f6d35':'#4d7a38';c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(s*.6,-s*.55,s*1.6,0);c.quadraticCurveTo(s*.6,s*.5,0,0);c.fill();c.fillStyle='#8cb95a';c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(s*.6,-s*.55,s*1.6,0);c.closePath();c.fill();c.restore()}
/* la forêt le reprend : mousse, racines et pousses gagnent son corps couché (n : 0 à 1) */
const MOU=[[60,-300,74,15,.0,71],[-52,-306,64,14,.12,72],[124,-292,56,12,.2,73],[4,-286,60,11,.3,74],[-96,-262,44,11,.42,75],[96,-232,50,11,.5,76]];
function reprise(c,P){const g=P.v-T.pousse;if(g<=0)return;MOU.forEach(([x,y,w,h,d,s])=>{const k=ez(cl((g-d*3)/1.9,0,1));if(k<=.02)return;const q=P.tb([x,y]);mousse(c,q[0],q[1]+2,w*(.35+.65*k),h*k,s)});
  const fl=[[40,-306,0,1.5],[78,-303,1,2.1],[-40,-312,2,2.5],[112,-296,1,2.9],[-70,-306,0,3.1]];for(const [x,y,v,d] of fl){const k=cl((g-d)/.7,0,1);if(k<=0)continue;const q=P.tb([x,y]);feuille(c,q[0],q[1]-3,7*ez(k),-2.6,1);feuille(c,q[0],q[1]-3,7*ez(k),-.5,2);poser(c,q[0],q[1]-6,.8*k*(1+.35*Math.sin(k*PI)),x,v,0)}}
/* racines qui partent du ventre et rentrent en terre, devant lui */
const RT=[[-90,-22,-168,28,0,8],[-52,-18,-108,38,.25,9],[16,-18,-26,40,.1,8.5],[84,-18,64,42,.4,8],[140,-22,236,24,.2,8]];
function racines(c,P){const g=P.v-T.pousse+.3;if(g<=0)return;RT.forEach(([x0,y0,x1,y1,d,w],i)=>{const k=ez(cl((g-d*2)/1.7,0,1));if(k<=.03)return;const bx=P.bx,Q=sp([[x0+bx,y0],[mix(x0,x1,.3)+bx,mix(y0,y1,.12)],[mix(x0,x1,.68)+bx,mix(y0,y1,.5)+(i%2?4:-3)],[x1+bx,y1]],8),n=Math.max(3,Math.ceil(Q.length*k)),R=Q.slice(0,n);
  c.save();c.translate(2,6);c.globalAlpha*=.35;rub(c,R,[w,w*.8,w*.6,.5],{s:'#081822',b:'#081822',l:'#081822',h:'#081822',k:'#081822'},{li:0,sh:0,rim:0,sec:1});c.restore();
  rub(c,R,[w,w*.95,w*.7,.5],EC,{n:1,seed:140+i,li:.75,sec:1});if(k>.9){const m=ez(cl((g-d*2-1.5)/1,0,1));if(m>0){const z=Q[Math.round(Q.length*.45)];mousse(c,z[0],z[1]-2,22,6*m,150+i)}}})}
function ombre(c,P){const h=cl(P.drop/150,0,1),F={fn:[P.fnx,P.fny,0],ff:[P.ffx,P.ffy,-9],hn:[P.hnx,P.hny,0],hf:[P.hfx,P.hfy,-9]};
  c.fillStyle='rgba(10,28,38,'+(.3+.26*h)+')';c.beginPath();c.ellipse(16+P.bx+20*P.pit,mix(3,9,h),mix(186,204,h)*(1-.18*Math.max(0,P.pit)),mix(15,24,h),0,0,TAU);c.fill();
  /* sous l'encolure et la tête, dès qu'elles s'approchent du sol */const q=P.hp([-40,40]),hh=cl(1+q[1]/150,0,1);if(hh>0){c.fillStyle='rgba(8,24,34,'+.5*hh+')';c.beginPath();c.ellipse(q[0]+20,8,mix(40,96,hh),mix(5,11,hh),0,0,TAU);c.fill()}
  for(const k in F){const f=F[k],l=cl(-(f[1]-f[2])/110,0,1);c.fillStyle='rgba(8,24,34,'+(.55*(1-l))+')';c.beginPath();c.ellipse(f[0]-2,Math.max(f[2],f[1])+1.5,17+12*l,4*(1-.4*l),0,0,TAU);c.fill()}}
function pattes(c,P,S,far){const tb=P.tb,r=P.r,pp=far?mxp(EF,EO,sm(r*1.4)):EC,sh=s=>P.strip*s;
  const D=(k,up,dw)=>Object.assign({},JB[k],{pp,L:JB[k].L.map(x=>x*mix(1,k==='hf'?.68:.8,r))});
  const A=k=>{const a=tb(JB[k].A),f=k[0]==='f';return[a[0]-(f?(far?34:30):0)*r,a[1]+sh(f?(far?-.2:-.5):far?.8:.2)]};
  const pli=k=>k[0]==='f'?sm((P.v-5.65)/.3)*(1-sm((P.v-6.45)/.3)):0;
  return{h:()=>jambe(c,D(far?'hf':'hn'),A(far?'hf':'hn'),far?[P.hfx,P.hfy]:[P.hnx,P.hny],S,P.t,far?Math.max(-9,P.hfy):Math.max(0,P.hny),0),
    f:()=>jambe(c,D(far?'ff':'fn'),A(far?'ff':'fn'),far?[P.ffx,P.ffy]:[P.fnx,P.fny],S,P.t,far?-9+Math.max(0,P.ffy+9):Math.max(0,P.fny),pli(far?'ff':'fn'))}}
/* épaule du jeu (epaulePlan) ; couché (k), ses deux brins se fondent en pointe dans l'encolure au lieu de finir en coupe */
function epauleC(c,tb,K0,k){const q=(x,y)=>tb([x,y]),K=[K0[0]+34*k,K0[1]+16*k],z=(u,dx)=>[K[0]+dx,K[1]-u*(1-.7*k)];
  rub(c,sp([q(-66,-298),q(-78,-262),q(-94,-226),m2(q(-102,-192),z(30,8),.5),z(20,6+10*k)],7),[5,14,16,mix(12,9,k),mix(4,.4,k)],EC,{n:1,seed:94,nl:1,li:.5,sec:1});
  rub(c,sp([q(-92,-306),q(-110,-272),q(-120,-232),m2(q(-114,-194),z(26,-2),.5),z(14,0)],7),[6,19,21,mix(14,11,k),mix(6,.4,k)],EC,{n:3,seed:95,nl:1,li:.7,rim:1.2,sec:1})}
function cerf(c,v,t,o){o=o||{};nd();v=Math.max(.9,v);const P=pose(v,t),r=P.r,ve=P.seve,L=[T.l1,T.l2,T.l3].map(a=>cl((v-a)/.22,0,1));
  const S={t,sec:0,pal:4,vein:ve,eyes:P.yeux,open:1,bloom:0,grow:1,trail:0,lanternGone:v>=T.l1,liens:v>=T.l1?L:null,gal:0,sc:.84,x:700,lie:0,moss:0};
  c.save();c.translate(700,498);c.scale(.84,.84);ombre(c,P);petalesFin(c,v,false);
  {const q=P.tb([166,-264]),w=P.queue+Math.sin(t*1.1)*3*(1-r),fl=Math.min(9,q[1]+34);rub(c,sp([q,[q[0]+13+w*.4,q[1]+8+r*6],[q[0]+15+w+r*22,Math.min(6,q[1]+34+Math.abs(w)*-.4)]],5),[8,9,1.4],EC,{n:1,seed:5,li:.8})}
  const N=pattes(c,P,S,0),F=pattes(c,P,S,1),dv=r>.4;
  if(!dv){F.h();F.f()}
  racines(c,P);ventre(c,P);
  c.save();c.transform(P.M[0],P.M[1],P.M[2],P.M[3],P.M[4],P.M[5]);torse(c,[0,-300],[100,-300],P.br,true);
  if(v>=T.l1&&v<T.l3)lanterneTenue(c,v,t);
  c.restore();
  c.save();c.transform(P.M[0],P.M[1],P.M[2],P.M[3],P.M[4],P.M[5]);tronc2(c,S,t,MF,p=>p,P.br/2.2,()=>0);c.restore();
  if(v>=T.l1&&v<T.l3){c.save();c.transform(P.M[0],P.M[1],P.M[2],P.M[3],P.M[4],P.M[5]);lanterneTenue(c,v,t);c.restore()}
  reprise(c,P);
  if(dv){F.h();F.f()}
  const kh=N.h().K,tbK=P.tb;cuisse(c,tbK,kh);const kf=N.f().K;
  cou(c,P,S,()=>epauleC(c,tbK,kf,sm((r-.35)/.5)));
  petalesFin(c,v,true);c.restore();return P}
const MF={t:null,s:{},f:{},neuf:true,dt:0};   /* tissus sans mémoire : tronc2 les remet à la pose à chaque image */
/* la lanterne dans la poitrine : elle ne tient plus que par les racines qui restent, elle balance */
function lanterneTenue(c,v,t){const a=cl((v-T.l1)/.3,0,1),b=cl((v-T.l2)/.3,0,1);c.save();c.translate(-70+3*a+7*b,-217+5*a+13*b);LB.drawLantern(c,0,0,0,null,.16*a-.42*b+Math.sin((v-T.l2)*13)*.16*b,0);c.restore()}
function lanterneTient(v){const P=pose(v,0),q=P.tb([-60,-199]);return[700+q[0]*.84,498+q[1]*.84]}
return{T,piste,osc,pose,cerf,liens,choc:{v:0},lanterneTient,feuille,Z}})();
