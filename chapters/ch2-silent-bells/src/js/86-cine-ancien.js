/* ---------- phase II cinematics: entry and death of the Rust Elder (board of 21 Dec 2026, docs/planches/c2-ancien.html) ----------
   Instants in CINE_P2 and CINE_A (84-cine-phases.js), sounds in CSFX (87). The ceiling and its hatch (seen from below, in perspective) are drawn all through phase II: the leaf opens for
   the Watcher's drop, shuts behind him and stays shut for the fight. The Elder himself is ANCIEN (35-ancien-corps.js); his poses here go through S.cp, S.walkLegs, S.bodyBob, S.omit.
   Entrée : le Veilleur tombe porté par sa cape, touche, plie, se relève ; la vue recule et l'Ancien arrive à pas lourds, hisse son ancre, abat le pied.
   Fin : l'ancre l'entraîne, une jambe lâche, il se retient au harpon, le harpon glisse, il s'écroule sur sa cloche ; ce qui se détache tombe de sa vraie place, rebondit, reste au sol. */
const CA=(()=>{
const PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,exp=Math.exp,min=Math.min,max=Math.max,c1=v=>v<0?0:v>1?1:v,sm=k=>{k=c1(k);return k*k*(3-2*k)},sg=(t,a,d)=>c1((t-a)/d),mix=lerp,E=CINE_A,M=CINE_A.mort,CH=CINE_A.tombe,CAPE=CINE_A.cape;
/* suite de clés lissées [t, valeur] */
const cle=(t,K)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<=K[i][0]){const[a,x]=K[i-1],[b,y]=K[i];return x+(y-x)*sm((t-a)/(b-a))}return K[K.length-1][1]};
const DX=-32;   // the maquette's hall is 32 px to the right of the game's (its Watcher stands at 262, the game's at HX)
function gl(x,y,r,rgb,a){if(a<=0||r<=0)return;const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},0)`);ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.restore()}
const poly=(pts,col)=>{ctx.fillStyle=col;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fill()};
/* ---- the ceiling seen from below, vanishing lines towards the middle of the hold ---- */
const FX=480,FY=250,fuite=(x,y0,y1)=>FX+(x-FX)*(FY-y1)/(FY-y0);
const T0=84,T1=348,P1=56,Q=[[T0,0],[T1,0],[fuite(T1,0,P1),P1],[fuite(T0,0,P1),P1]];
function plafond(){ctx.save();ctx.translate(-DX,0);DEC.CALE.plafond(ctx);ctx.restore()}   /* pont vu de dessous, cuit (20-decor-cale.js), ailes comprises */
/* the leaf in the hole: hinged on its left edge, it swings up into the hall above (seen from below it folds towards the hinge) */
function battant(o){const w=1-o*.9,up=o*9,A=Q[0],D=Q[3],B=[A[0]+(Q[1][0]-A[0])*w,Q[1][1]-up],C=[D[0]+(Q[2][0]-D[0])*w,Q[2][1]-up];
  const g=ctx.createLinearGradient(0,0,0,P1);g.addColorStop(0,'#5a2e16');g.addColorStop(1,'#33190d');
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(A[0],A[1]);ctx.lineTo(B[0],B[1]);ctx.lineTo(C[0],C[1]);ctx.lineTo(D[0],D[1]);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(12,6,3,.85)';ctx.lineWidth=2;ctx.stroke();
  ctx.strokeStyle='rgba(20,10,5,.7)';ctx.lineWidth=2.5;
  for(const u of[.33,.66]){const x=T0+(T1-T0)*u,top=[A[0]+(x-A[0])*w,0-up*0],bot=[D[0]+(fuite(x,0,P1)-D[0])*w,P1-up];ctx.beginPath();ctx.moveTo(top[0],top[1]);ctx.lineTo(bot[0],bot[1]);ctx.stroke()}
  if(o<.5){const cx=(B[0]+C[0])/2,cy=(B[1]+C[1])/2-6;ctx.strokeStyle='#2a1408';ctx.lineWidth=3;ctx.beginPath();ctx.arc(cx-6*w,cy,6,0,TAU);ctx.stroke();ctx.fillStyle='rgba(79,170,150,.35)';ctx.beginPath();ctx.ellipse(cx-6*w,cy,5,2.4,0,0,TAU);ctx.fill()}}
function hole(o){
  poly(Q,'#04090c');
  if(o>0){ctx.save();ctx.globalAlpha=o;poly(Q,'#9ee9d6');ctx.restore();gl((T0+T1)/2+20,24,150,'166,227,204',.75*o)}
  poly([Q[3],Q[2],[Q[2][0],P1-9],[Q[3][0],P1-9]],'#2b4a4c');
  poly([Q[0],Q[3],[Q[3][0]+8,P1-9],[Q[0][0]+11,0]],'#1b3438');poly([Q[1],Q[2],[Q[2][0]-8,P1-9],[Q[1][0]-11,0]],'#142a2e');
  battant(o);
  ctx.strokeStyle='#05090d';ctx.lineWidth=4;ctx.beginPath();Q.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.stroke()}
/* the shadow of the Elder on the hull, from which tentacles ripple for a second (maquette `ombre`) */
let TENT=null;
function bras(x,p0,p1,p2,w){const f=u=>[0,1].map(k=>(1-u)*(1-u)*p0[k]+2*(1-u)*u*p1[k]+u*u*p2[k]),sp=[];for(let i=0;i<=20;i++)sp.push(f(i/20));
  let[px,py]=sp[20],ang=Math.atan2(py-sp[19][1],px-sp[19][0]);const sens=p2[0]<p0[0]?-1:1;for(let i=1;i<=22;i++){ang+=sens*(.1+i*.008);const d=5.5*(1-i/34);px+=Math.cos(ang)*d;py+=Math.sin(ang)*d;sp.push([px,py])}
  const N=sp.length-1,bord=(i,s)=>{const a=sp[Math.max(0,i-1)],b=sp[Math.min(N,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy)||1,e=w*(1-i/N*.88)/2*s;return[sp[i][0]-dy/n*e,sp[i][1]+dx/n*e]};
  x.beginPath();for(let i=0;i<=N;i++)x.lineTo(...bord(i,1));for(let i=N;i>=0;i--)x.lineTo(...bord(i,-1));x.closePath();x.fill()}
function shadow(t){const A=CINE_A.shadow,v=sm(sg(t,A.t,A.fi))*(1-sm(sg(t,A.t+A.fi+A.hold,A.fo)));if(v<=0)return;
  const g=sm(sg(t,A.t,A.grow)),w=i=>Math.sin(t*7+i*1.9)*30,AX=700,GR=GY-205;
  ctx.save();ctx.translate(AX,GR);ctx.scale(1,.7);const n=ctx.createRadialGradient(0,0,60,0,0,370);n.addColorStop(0,`rgba(190,250,234,${.95*v})`);n.addColorStop(.7,`rgba(120,214,202,${.7*v})`);n.addColorStop(1,'rgba(110,200,190,0)');ctx.fillStyle=n;ctx.beginPath();ctx.arc(0,0,370,0,TAU);ctx.fill();ctx.restore();
  const L=LB.ailes.X,w0=W+2*L;if(!TENT)TENT=document.createElement('canvas');if(TENT.width!==w0||TENT.height!==H){TENT.width=w0;TENT.height=H}   // the shadow is soft: one pixel per unit is enough; the side wings are covered
  const x=TENT.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,TENT.width,TENT.height);x.setTransform(1,0,0,1,L,0);x.fillStyle='#010a10';const o=[AX,GR];
  [[-170,-130,-300,-40,48],[-190,10,-290,60,44],[-120,100,-230,135,38],[170,-130,265,-30,48],[180,20,250,70,44],[110,110,215,140,38]].forEach(([a,b,d,e,l],i)=>
    bras(x,o,[o[0]+a*g+w(i),o[1]+b*g],[o[0]+d*g,o[1]+e*g+w(i+2)],l));
  x.beginPath();x.ellipse(AX,GY-215,112,120,0,0,TAU);x.fill();x.fillRect(AX-95,GY-215,190,215);
  ctx.save();ctx.globalAlpha=v;if(hasFilter)ctx.filter='blur(2px)';ctx.drawImage(TENT,-L,0);ctx.restore()}
/* called by bg1 (after the hold, before the figures) */
function ceiling(){const t=S.cine&&S.phase===1&&S.cine.k==='in'?gt-S.cine.t0:null;S.p2Open=t==null?0:leaf(t);
  ctx.save();ctx.translate(DX,0);plafond();hole(S.p2Open);ctx.restore();if(t!=null)shadow(t)}
/* called after the figures during the entry: the light of the hatch on the hold, the lip of the hole over what passes through the ceiling */
function rim(){if(!(S.cine&&S.phase===1&&S.cine.k==='in'))return;const o=S.p2Open;
  ctx.save();ctx.translate(DX,0);
  if(o>0)faisceau(o);
  ctx.save();const m=new Path2D();m.rect(-10-DX-LB.ailes.X,-10,W+20+2*LB.ailes.X,66);Q.forEach((p,i)=>i?m.lineTo(p[0],p[1]):m.moveTo(p[0],p[1]));m.closePath();ctx.clip(m,'evenodd');plafond();ctx.restore();
  poly([[T0-14,0],[T1+14,0],[T1+9,9],[T0-9,9]],'#0e1d22');poly([[T0-9,9],[T1+9,9],[T1+9,11],[T0-9,11]],'rgba(176,244,220,.4)');
  ctx.restore()}
/* ---- the haul of the anchor: maquette gestures laid on the game's beats (haul -> lift -> slung -> recover) ---- */
function hm(t){const C=CINE_P2,H=CINE_A.hand,R=CINE_A.rec;   // game time -> maquette time of the haul
  if(t<C.haul)return H[0];if(t<C.lift)return lerp(H[0],H[1],(t-C.haul)/(C.lift-C.haul));if(t<C.slung)return lerp(H[1],H[2],(t-C.lift)/(C.slung-C.lift));return lerp(H[2],H[3],clamp((t-C.slung)/R,0,1))}
function haul(t){const m=hm(t);return{lean:cle(m,[[3.7,0],[4.1,-.09],[4.3,-.09],[5,.05],[5.75,.02],[5.9,-.03],[6.3,0]]),br:cle(m,[[3.7,0],[4.1,22],[4.35,22],[5,-8],[5.7,0],[5.85,10],[6.2,0]]),
  bras:cle(m,[[3.7,0],[4.1,.34],[4.35,.34],[5.1,-.3],[5.75,-.12],[6.2,0]]),k:cle(m,[[4.25,0],[4.7,.2],[4.95,.22],[5.75,1]]),m}}
/* the anchor between the floor and the back (world coordinates) */
function anchorPose(t){const h=haul(t),A=CINE_A,S0=A.sol,D=A.dos,k=h.k,q=sm(clamp(k/.45,0,1));
  return{x:700+lerp(S0.x,D.x,k),y:GY+lerp(S0.y,D.y,k)-Math.sin(Math.PI*k)*80,r:lerp(S0.r,D.r,sm(clamp(k*1.1,0,1)))+(h.m>4&&h.m<4.3?Math.sin(h.m*50)*.012:0),s:lerp(S0.s,D.s,k),q:lerp(S0.q,1,q),k,m:h.m}}
/* the far hand of the Elder (where the chain starts), world, for the body offset dx / bust sink bb / arm swing bras */
function farHand(dx,bb,bras){const FS=[-70,-250],v=[-175-FS[0],-123-FS[1]],c=Math.cos(bras),s=Math.sin(bras);return{x:700+dx+FS[0]+v[0]*c-v[1]*s,y:GY+bb+FS[1]+v[0]*s+v[1]*c}}
function chain(t,p,hand){const m=p.m,ch=sm(sg(m,4,.2))*(1-sm(sg(m,5.45,.2)));if(ch<=0)return;
  const co=Math.cos(p.r),si=Math.sin(p.r),rx=p.x+p.s*(128*co+200*si),ry=p.y+p.s*p.q*(128*si-200*co),mou=34*(1-sg(m,4.2,.3));
  ctx.save();ctx.globalAlpha=ch;for(let i=0;i<=11;i++){const k=i/11,x=lerp(hand.x,rx,k),y=lerp(hand.y,ry,k)+Math.sin(Math.PI*k)*mou;ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(ry-hand.y,rx-hand.x));ctx.beginPath();ctx.ellipse(0,0,i%2?7:9,i%2?3:6,0,0,TAU);ctx.strokeStyle='#14090c';ctx.lineWidth=5;ctx.stroke();ctx.strokeStyle='#a35f40';ctx.lineWidth=2.4;ctx.stroke();ctx.restore()}ctx.restore()}
/* the anchor on the floor, flat, with its shadow; `front` = in front of the Elder (until it goes behind his back) */
function anchor(t,hand,front){const p=anchorPose(t),sol=1-clamp(p.k/.5,0,1);
  if(front!==(p.k<.5))return;
  if(sol>0){ctx.fillStyle=`rgba(1,6,10,${.5*sol})`;ctx.beginPath();ctx.ellipse(p.x,GY+36,185,34,0,0,TAU);ctx.fill()}
  ANCIEN.place(p.x,p.y,p.r,p.s,p.q);chain(t,p,hand)}
/* the anchor planted behind him after the fall off his back (the game's pose, new drawing): clipped at the floor */
function planted(q){ctx.save();if(q.f>.8){ctx.beginPath();ctx.rect(0,0,W,GY+6);ctx.clip()}ANCIEN.held(q.x,q.y,q.a);ctx.restore()}
const LAND=E.fall.t+E.fall.d;
const leaf=t=>sm(sg(t,E.leaf[0],E.leaf[1]))*(1-sm(sg(t,E.leaf[2],E.leaf[3])));
/* chute : la cape se gonfle, la vitesse monte puis reste constante (deux fois plus douce que l'ancienne à l'arrivée) */
function drop(t){const F=E.fall,u=t-F.t;if(u<=0)return-F.h;if(u>=F.d)return 0;const V=F.h/(F.d-F.ramp/2);return-F.h+(u<F.ramp?V*u*u/(2*F.ramp):V*(u-F.ramp/2))}
function cam(t){const C=E.cam,k=sg(t,C.t,C.d),e=k*k*k*(k*(k*6-15)+10),z=mix(C.z,1,e),hw=W/(2*z),hh=H/(2*z),u=t-LAND,
    y=GY-52+drop(t+.10)+(u>0?10*exp(-8*u)*sin(u*20):0);
  return{z,vx:clamp(mix(226,W/2,e),hw,W-hw),vy:clamp(mix(y,H/2,e),hh,H-hh)}}
/* le Veilleur : porté par la cape, jambes qui cherchent le sol, puis genoux pliés, le bâton touche avec les bottes, il se relève */
function veilleur(t){const u=t-LAND;S.heroDY=drop(t);
  if(u>1.7){S.heroAnim=null;S.heroPose=null;S.heroDX=0;return}
  if(u<0){const a=sm(sg(t,E.fall.t,.45)),b=sm(sg(u,-.3,.3)),w=sin(t*7);
    S.heroPose=u<-.1?{staffA:mix(-1.78,-1.5,b),lean:0}:null;S.heroDX=-9*sin(PI*sg(t,E.fall.t,E.fall.d))*a;
    S.heroAnim={q:-.10*a+.12*b,iy:1.03-.05*b,ix:.99,tete:.16*a,souffle:0,cape:.12*a+.16*w*a,capeUp:.36*a+.06*sin(t*9)*a,vent:2.4,lampe:.22*w*a,pr:mix(-3,-7,b),lr:mix(11,3,b),an:mix(.55,.1,b),pv:mix(5,9,b),lv:mix(4,0,b),av:mix(.4,-.12,b),deux:.8,flamme:1.1};return}
  const p=cle(u,[[0,0],[.13,1],[.34,.94],[1.05,0]]),r=exp(-3.2*u);
  S.heroPose=null;S.heroDX=0;
  S.heroAnim={iy:1.0-.20*p,ix:1+.05*p,q:.30*p-.03*sin(c1((u-.7)/.7)*PI),tete:.24*p-.10*sm(sg(u,.75,.4))*(1-sm(sg(u,1.35,.35))),by0:0,souffle:0,pr:-8*p,pv:9*p,lr:0,lv:0,an:0,av:0,deux:min(1,p*1.4),til:.05*p,
    cape:.12*exp(-6*u)+.10*p,capeUp:.36*exp(-9*u),vent:1+1.6*r,lampe:.34*sin(u*11)*r,flamme:1+.5*exp(-5*u)}}
/* pas de l'Ancien : les pieds restent plantés, le corps passe par-dessus ; dernier petit pas pour se mettre d'aplomb */
function marche(t){const P=E.pas,X=P.x,q=X/P.n,T=t-P.t,i=max(0,min(P.n-1,Math.floor(T/P.d))),f=c1(T/P.d-i),z=P.n*P.d;
  const dx=T<=0?X:T>=z?0:X-q*(i+mix(f,sm(f),.75));
  const w=[X,X],lv=[0,0],rr=[0,0];
  for(let s=0;s<P.n;s++){const j=s%2,g=c1((T/P.d-s-.06)/(P.u-.06)),but=s===P.n-1?0:X-q*(s+1)-P.av;if(T/P.d<s)break;const a=w[j];w[j]=mix(a,but,sm(g));if(g<1){lv[j]=20*sin(PI*Math.pow(g,.85));rr[j]=-.16*sin(PI*2*g)}}
  if(T>z){const j=1-(P.n-1)%2,g=c1((T-z-.05)/(P.fin-.1));w[j]=mix(w[j],0,sm(g));if(g<1)lv[j]=11*sin(PI*g)}
  /* temps depuis le dernier appui */
  let app=-9;for(let s=0;s<P.n;s++){const a=(s+P.u)*P.d;if(T>=a)app=a}if(T>=z+P.fin-.05)app=z+P.fin-.05;const d=T-app,on=T>0&&T<z?1:0,sens=i%2?1:-1;
  return{dx,legs:[0,1].map(j=>({dx:w[j]-dx,dy:lv[j],r:rr[j]})),bb:(d<1?13*exp(-7*d)*sin(min(1,d*9)*PI/2+d*6):0)-5*sin(PI*c1(f/P.u))*on,
    sp:(-.055+.05*sin(PI*2*f))*on*sm(T/.3),ps:.13*sens*cos(PI*f)*on*-1,vx:on?-X/z*.8:0,n:T<P.u*P.d?0:1+Math.floor(T/P.d-P.u),j:i%2}}
const poussiere=(n,big)=>{for(let i=0;i<n;i++)addPart({x:Math.random()*W,y:-4,vx:(Math.random()-.5)*.25,vy:.2+Math.random()*.4,g:.28,t0:gt,life:1.4+Math.random()*.9,c:Math.random()<.25?'#6a5a48':'#9a8a76',r:big&&Math.random()<.3?3.5:1.6+Math.random()*1.4})};
/* souffle au sol : deux bouffées basses qui filent de chaque côté */
function souffle(x,y,k,w,a){if(k<=0||k>=1)return;const c=ctx,e=1-Math.pow(1-k,3);c.save();for(const s of[-1,1])for(let i=0;i<7;i++){const q=i/6,px=x+s*w*e*(.35+.65*q),r=(5+11*q)*(.6+.8*k),py=y-r*.45-10*k*q;c.fillStyle=`rgba(158,178,164,${a*.17*(1-k)*(1-.4*q)})`;c.beginPath();c.ellipse(px,py,r*1.7,r*.75,0,0,PI*2);c.fill()}c.restore()}
function entree(t){const C=CINE_P2;if(ANCIEN.cuire())for(const n of[1,2])if(once('mur'+n)){DEC.CALE.cuireMur(ctx,n);break}   // pieces, then the two broken states of the wall, one per frame
  veilleur(t);
  if(t>=LAND&&once('land')){S.shake=max(S.shake,6);for(let i=0;i<8;i++){const s=i%2?1:-1;addPart({x:HX+s*(6+Math.random()*18),y:GY-2,vx:s*(1+Math.random()*2.6),vy:-.4-Math.random()*1.3,g:.09,t0:gt,life:.5+Math.random()*.4,c:i%3?'#7f7a66':'#a89a78',r:.8+Math.random()*1})}}
  souffle(HX,GY+5,sg(t,LAND,.9),92,1);
  const m=marche(t),hk=haul(t);S.noAnchor=t<C.slung;S.cineBras=hk.bras;S.walkLegs=t<E.pas.t+E.pas.n*E.pas.d+E.pas.fin+.1?m.legs:null;S.bodyBob=m.bb+hk.br;
  /* l'ancre en place, il lève le pied et l'abat : c'est ce coup qui fait trembler la cale */
  const k1=t-C.slung,pi=k1<C.slam?cle(k1,[[.3,0],[.78,1],[.88,1]])*(1-Math.pow(sg(k1,.88,C.slam-.88),2)):0,ap=k1>=C.slam?exp(-5*(k1-C.slam)):0;
  if(k1>.3&&k1<C.slam+.5)S.walkLegs=[{dx:-14*sm(sg(k1,.3,.5)),dy:48*pi,r:.22*pi},{dx:0,dy:0}];S.bodyBob+=-5*pi+15*ap*Math.abs(cos((k1-C.slam)*9));
  S.cp={N:{},sp:m.sp+hk.lean*1.7+.10*pi-.09*ap,ps:m.ps+.16*pi+(t>C.haul-.3&&t<C.slung?-.34*cle(t,[[C.haul-.3,0],[C.lift,1],[C.lift+.7,-.5],[C.slung,0]]):0),vx:m.vx,tete:-.05*sm(sg(t,C.slung+1.05,.3))};
  if(m.n&&once('pas'+m.n)){S.shake=max(S.shake,m.n<=3?9+m.n*2.5:17);poussiere(22,true);const j=(m.n-1)%2,x=700+(j?52:-50)+330*(1-m.n/E.pas.n)-E.pas.av;S.cinePas={x,t:gt};burst(x,GY,14,'#8a7a6a',3,.6,.25)}
  if(S.cinePas)souffle(S.cinePas.x,GY+6,(gt-S.cinePas.t)/.8,110,.9);
  const q=ANCIEN.q,main=q&&q.hF&&S.cineVu?{x:700+S.cineVu+q.hF[0],y:GY+q.hF[1]}:farHand(m.dx,S.bodyBob,hk.bras);S.cineVu=m.dx||1e-6;
  if(t<C.slung)anchor(t,main,false);
  if(t>=C.lift&&once('haul')){S.shake=8;poussiere(20,false);burst(ANCHOR_FLOOR.x-120,GY,20,'#8a7a6a',4,.8,.3);MUSIC.fx('chainSlip')}
  if(t>=C.slung&&once('slam'))S.threats.push({k:'slam',t0:gt,ti:gt+1,real:true,done:true,ls:.25});
  ctx.save();ctx.translate(m.dx,0);drawBoss1();ctx.restore();
  if(t<C.slung)anchor(t,main,true);
  if(t>=C.slung+C.slam&&once('imp')){const x=636;S.impX=x;S.impT=gt;S.shake=22;poussiere(70,true);burst(x,GY-6,50,'#cfeee6',8,1,.35);burst(x,GY,26,'#8a7a6a',5,1,.3)}
  if(S.impT){const u=gt-S.impT;souffle(S.impX,GY+8,u/1.2,300,1.3);if(u<.9){const e=1-Math.pow(1-u/.9,3);ctx.save();ctx.strokeStyle=`rgba(200,236,220,${.6*(1-u/.9)})`;ctx.lineWidth=1+7*(1-u/.9);ctx.beginPath();ctx.ellipse(S.impX,GY+6,30+430*e,4+34*e,0,PI*.04,PI*.96);ctx.stroke();ctx.restore()}
    if(u<1.6)S.heroAnim={iy:1-.10*exp(-3*u),q:-.10*exp(-4*u)*c1(u*9),deux:1-sm(sg(u,.9,.6)),cape:.55*exp(-2.6*u)*c1(u*8),capeUp:.25*exp(-3*u),vent:1.2+3*exp(-2.4*u),lampe:-.3*cos(u*10)*exp(-2.6*u)*c1(u*8)};else S.heroAnim=null}
  fadeAll(.5*(1-c1(t/2.6)),'12,9,6')}
function voile(t,k){if(k==='in'){fadeAll(1-sm(t/.45),0);title(t,CINE_P2.title,PH[1].eye(),PH[1].boss(),CH_COL[2])}else fadeAll(sm((t-(CINE_LEN[1].out-1.15))/.8))}
/* ---- la fin ---- */
const ORD=['armUp','harp','ep0','armLow','ep1'],G=1900;
function piece(id,t,N){const f=CH[id],[x1,y1,r1]=f.o,u=t-f.t;let n=N&&N[id];if(!n){if(u<2)return null;n={x:x1-1,y:y1-1,r:r1,s:f.s}}
  const a=n.r,ca=cos(a)*n.s,sa=sin(a)*n.s,x0=n.x-700+f.A[0]*ca-f.A[1]*sa,y0=n.y-GY+f.A[0]*sa+f.A[1]*ca,h=max(20,y1-y0),T=max(.24,Math.sqrt(2*h/G)),dr=((r1-a+PI)%(2*PI)+2*PI)%(2*PI)-PI,k=c1(u/T),v=u-T;
  let x,y,r;if(v<0){x=x0+(x1-x0)*.86*k;y=y0+(y1-y0)*k*k;r=a+dr*(.25*k+.6*k*k)}
  else{const b=min(18,h*.075),B=2*Math.sqrt(2*b/G),z=v/B,b2=b*.22,B2=2*Math.sqrt(2*b2/G),z2=(v-B)/B2;x=x1-(x1-x0)*.14*exp(-6.5*v);y=y1-(z<1?4*b*z*(1-z):z2<1?4*b2*z2*(1-z2):0);r=r1-dr*.15*exp(-5.5*v)*cos(v*12)}
  return{x:700+x,y:GY+y,r,s:n.s,T,v}}
function poser(id,p){const f=CH[id],c=ctx;ANCIEN.memo();if(p.v>-.2){const k=sm(1+p.v*5);c.save();c.globalAlpha*=.55*k;c.fillStyle='#01080c';c.beginPath();c.ellipse(p.x,GY+f.o[1]+(id==='harp'?6:24),id==='harp'?120:id==='armUp'?40:56,id==='harp'?5:9,0,0,PI*2);c.fill();c.restore()}
  c.save();c.translate(p.x,p.y);c.rotate(p.r);c.scale(p.s,p.s);c.translate(-f.A[0],-f.A[1]);ANCIEN.put2(c,f.p,p.r);if(f.main){c.translate(0,89);c.rotate(PI/2);ANCIEN.put2(c,'poingL',p.r+PI/2)}c.restore()}
/* pose du corps à l'instant t */
function corps(t){const m=M,ch=t-m.choc,re=ch>0?exp(-5*ch):0;
  const bb=t<m.glisse?cle(t,[[m.ancre,0],[m.ancre+.3,5],[m.jambe,3],[m.jambe+.3,36],[m.jambe+.45,32],[m.glisse,38]]):t<m.choc?38+42*Math.pow((t-m.glisse)/(m.choc-m.glisse),2):80-7*re*Math.abs(sin(ch*13));
  const tr=t>m.tient-.2&&t<m.glisse?sin(t*46)*.008:0;
  const sp=cle(t,[[0,.05],[.3,.09],[m.ancre+.35,.20],[m.jambe,-.02],[m.jambe+.32,-.15],[m.glisse,-.13],[m.choc,-.20],[m.choc+.25,-.05],[m.choc+.9,-.10],[m.toll-.2,-.16],[m.toll+.8,-.185]])+tr;
  const ps=cle(t,[[0,0],[m.ancre+.3,-.34],[m.jambe+.3,.30],[m.glisse,.26],[m.choc,-.12],[m.toll,-.06]]);
  const tete=cle(t,[[0,.05],[m.ancre+.35,.24],[m.jambe+.3,-.10],[m.glisse,-.06],[m.choc-.05,.10],[m.choc+.14,-.30],[m.choc+.5,-.06],[m.toll-.35,-.16],[m.toll,-.02],[m.toll+.5,-.26],[m.toll+1.4,-.30]]);
  const legs=[{dx:cle(t,[[m.ancre,0],[m.jambe-.02,0],[m.jambe+.3,-34],[m.glisse,-34],[m.choc,-52]]),dy:0,r:0},{dx:cle(t,[[m.ancre+.1,0],[m.ancre+.45,24],[m.glisse,24],[m.choc,52]]),dy:9*sin(PI*sg(t,m.ancre+.1,.35)),r:0}];
  /* main proche : elle s'ouvre, part en avant, puis se pose au sol et porte le poids */
  const hN=[cle(t,[[0,150],[m.ancre+.3,186],[m.jambe+.3,92],[m.glisse,104],[m.choc,176],[m.choc+.8,170],[m.toll+.9,178]]),cle(t,[[0,-80],[m.ancre+.3,-150],[m.jambe+.3,-96],[m.glisse,-84],[m.choc,-14],[m.toll+.9,-8]])];
  /* harpon planté : sa pointe tient, puis glisse vers le Veilleur */
  const an=cle(t,[[0,2.13],[m.ancre+.35,2.25],[m.jambe+.3,1.80],[m.glisse-.05,1.84],[m.glisse+.2,2.5]]),px=cle(t,[[0,-248],[m.glisse-.05,-248],[m.glisse+.2,-306]]),libre=t>=CH.harp.t;
  const hF=libre?[cle(t,[[CH.harp.t,-206],[m.choc,-168],[m.choc+.9,-162]]),cle(t,[[CH.harp.t,-96],[m.choc,-44],[m.choc+.9,-40]])]:[px-cos(an)*138,-6-sin(an)*138];
  return{bb,legs,p:{sp,ps,tete,hN,wN:sm(sg(t,.1,.5)),main:cle(t,[[0,.5],[m.ancre+.3,.05],[m.jambe+.3,.7],[m.glisse,.8],[m.choc-.1,.1],[m.toll,.22]]),hF,wF:sm(sg(t,0,.3)),hang:libre?mix(2.13,1.7,sg(t,CH.harp.t,.4)):an,
    eN:cle(t,[[m.ancre,0],[m.ancre+.3,-.2],[m.jambe+.3,.12],[m.choc,.34]]),eL:cle(t,[[m.jambe,0],[m.jambe+.3,.15],[m.choc,-.2],[m.choc+.4,-.45]]),
    batt:.9*sin((t-m.choc)*9)*re+(t>m.toll-.3?.75*sin((t-m.toll+.3)*7)*exp(-1.3*(t-m.toll+.3)):0),
    lampe:(1-.35*sm(sg(t,m.choc,.3)))*(t>m.choc&&t<m.choc+.5?.75+.25*sin(t*70):1)*(1-sm(sg(t,m.toll+.15,1.2))),sangle:t>m.ancre}}}
function corpsMort(t,N,anc){const b=corps(t),c=ctx,om={};for(const id of ORD)if(t>=CH[id].t)om[id]=1;
  b.p.N=N;b.p.M0=N.inv;
  if(t>=CAPE.t){const n=N.cape0||(N.cape0=N.cape||{x:CAPE.o[0],y:CAPE.o[1]}),k=c1((t-CAPE.t)/.95);b.p.cape=[mix(n.x,CAPE.o[0],sm(k))+sin(k*PI*2)*9*(1-k),mix(n.y,CAPE.o[1],k*k*(1.6-.6*k))]}
  S.cp=b.p;S.bodyBob=b.bb;S.walkLegs=b.legs;S.omit=om;S.noAnchor=t>=M.ancre;S.cineBras=0;
  if(anc)anc();drawBoss1();
  ORD.forEach((id,i)=>{if(t<CH[id].t)return;const p=piece(id,t,N);if(!p)return;poser(id,p);souffle(p.x,GY+CH[id].o[1]+24,p.v/.8,78,.8);
    if(p.v>=0&&t<20&&once('sol'+id)){S.shake=max(S.shake,id==='harp'?4:8);MUSIC.fx(id==='ep0'||id==='ep1'?'bellHit':'chunk');burst(p.x,GY+CH[id].o[1]+14,id==='harp'?6:12,'#8a6a52',2.6,.55,.28)}})}
function ancre(t,N){const k=c1((t-M.ancre)/M.dA),n=N.ancre||{x:800,y:GY-312,r:ANCIEN.PHI},a0=n.r-ANCIEN.PHI+BACK_DIR,v=t-M.ancre-M.dA,e=k*k;
  const a=k<1?mix(a0,1.93,e*.9+.1*k):1.95-.02*exp(-4*v)*cos(v*22);planted({x:mix(n.x,880,.35*k+.65*e),y:mix(n.y,GY-150,e),a,f:e})}
function mort(t){const N=S.finN&&t>.02&&S.finT===S.cine.t0?S.finN:(S.finT=S.cine.t0,S.finN={});N.inv=ctx.getTransform().inverse();
  S.heroDY=0;S.heroPose=null;
  corpsMort(t,N,()=>{if(t>=M.ancre)ancre(t,N)});
  if(t>=M.ancre+M.dA&&once('an')){S.shake=max(S.shake,12);burst(872,GY,24,'#cff7ef',6,.7,.4)}souffle(872,GY+6,sg(t,M.ancre+M.dA,.9),120,1);
  if(t>=M.jambe+.28&&once('genou')){S.shake=max(S.shake,8);poussiere(16,true)}
  if(t>=M.choc&&once('choc')){S.shake=20;poussiere(60,true);burst(700,GY-10,30,'#a5563a',5,.9,.3);burst(690,GY-190,16,'#d98a58',4,.8,.3)}
  souffle(700,GY+10,sg(t,M.choc,1.3),260,1.5);
  {const u=t-M.choc;S.heroAnim=u>0&&u<1.7?{iy:1-.07*exp(-3*u),q:-.07*exp(-4*u)*c1(u*9),cape:.4*exp(-2.6*u)*c1(u*8),capeUp:.18*exp(-3*u),vent:1.2+2.4*exp(-2.4*u)}:null}
  if(t>M.toll)ANFX.glasFin(t-M.toll)}
/* jour de la trappe : un faisceau doux, sans bord net */
let FA=null;function faisceau(o){if(!FA){FA=document.createElement('canvas');FA.width=96;FA.height=128;const x=FA.getContext('2d'),I=x.createImageData(96,128);for(let j=0;j<128;j++)for(let i=0;i<96;i++){const v=j/127,d=Math.abs(i/95-.5)*2,l=.62+.36*v,h=1-sm((d-l*.55)/(l*.45)),k=(j*96+i)*4;I.data[k]=166;I.data[k+1]=227;I.data[k+2]=204;I.data[k+3]=255*.24*h*Math.pow(1-v,1.3)*sm(v/.05)}x.putImageData(I,0,0)}const c=ctx;c.save();c.globalCompositeOperation='screen';c.globalAlpha=o;c.drawImage(FA,126,56,296,GY-40);c.restore()}
/* image fixe derrière la carte de fin : même tableau, tout est au sol */
function fige(){bg1(true);const N={};N.inv=ctx.getTransform().inverse();const ci=S.cine;S.cine={k:'out',t0:gt-99};corpsMort(99,N,()=>planted({x:880,y:GY-150,a:1.95,f:1}));S.cine=ci;S.omit=null;S.noAnchor=false;S.cp=null;S.walkLegs=null;S.bodyBob=0;
  ell(HX,GY+2,30,6,'rgba(0,0,0,.45)');heroShape(HX,GY,'idle',{},0)}
/* l'épave seule, sans décor ni Veilleur : l'entrée de la phase III part d'elle (49-p3-cine.js) */
function epave(){const N={};N.inv=ctx.getTransform().inverse();const ci=S.cine,ph=S.phase,dy=S.heroDY,hp=S.heroPose;S.cine={k:'out',t0:gt-99};S.phase=1;try{corpsMort(99,N,()=>planted({x:880,y:GY-150,a:1.95,f:1}))}finally{S.cine=ci;S.phase=ph;S.omit=null;S.noAnchor=false;S.cp=null;S.walkLegs=null;S.bodyBob=0;S.heroDY=dy;S.heroPose=hp}}
return{cam,ceiling,rim,entree,mort,voile,fige,epave}})();
