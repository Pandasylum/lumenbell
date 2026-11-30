/* ---------- phase II cinematics: drawing of maquette A15 (docs/decisions/da/maquette-a15-ancien.html) ----------
   Entry and death of the Rust Elder. Drawing only: the game's beats (CINE_P2, CSFX, steps, impacts) are unchanged; the maquette's instants are in CINE_A (52-cine-phases.js).
   The ceiling and its hatch (seen from below, in perspective) are drawn all through phase II: the leaf opens for the Watcher's drop, shuts behind him and stays shut for the fight.
   The Elder himself is AN15 (32-boss-rust-king.js); the anchor on the floor and the pieces that fall off in the death are AN15's own pieces (AN15.place). */
const CA=(()=>{
const TAU=Math.PI*2,sm=k=>k*k*(3-2*k),sg=(t,a,d)=>clamp((t-a)/d,0,1),rn=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const DX=-32;   // the maquette's hall is 32 px to the right of the game's (its Watcher stands at 262, the game's at HX)
function gl(x,y,r,rgb,a){if(a<=0||r<=0)return;const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},0)`);ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.restore()}
const poly=(pts,col)=>{ctx.fillStyle=col;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fill()};
/* maquette seconds of the fall / pull-back for game time t of the entry */
const mt=t=>t*CINE_A.len/CINE_P2.desc;
/* camera of the entry: from the hatch, close, to the wide shot (the maquette's `cam`, `suit`) */
function cam(t){const A=CINE_A,m=mt(t),c=sm(sg(m,A.cam.t,A.cam.d)),su=sm(sg(m,A.suit.t,A.suit.d));
  const z=lerp(A.cam.z,1,c),hw=W/(2*z),hh=H/(2*z);   // the centre of the view stays where the screen is still inside the hold
  return{z,vx:clamp(lerp(A.cam.vx+DX,W/2,c),hw,W-hw),vy:clamp(lerp(lerp(A.cam.vy,GY-A.cam.vy,su),H/2,c),hh,H-hh)}}
/* the Watcher drops through the hatch (px above his place) */
function drop(t){const A=CINE_A.fall,c=sg(mt(t),A.t,A.d);return c<1?-A.h*(1-c*c):0}
/* the leaf: 0 shut, 1 open (maquette time of the entry; after it, shut) */
function leaf(t){const A=CINE_A.leaf,m=mt(t);return sm(sg(m,A.open[0],A.open[1]))*(1-sm(sg(m,A.shut[0],A.shut[1])))}
/* ---- the ceiling seen from below, vanishing lines towards the middle of the hold ---- */
const FX=480,FY=250,fuite=(x,y0,y1)=>FX+(x-FX)*(FY-y1)/(FY-y0);
const T0=84,T1=348,P1=56,Q=[[T0,0],[T1,0],[fuite(T1,0,P1),P1],[fuite(T0,0,P1),P1]];
function plafond(){poly([[-80,0],[W+120,0],[W+120,58],[-80,58]],'#070f13');
  for(let x=-80;x<=1100;x+=95)poly([[x,0],[x+14,0],[fuite(x+14,0,58),58],[fuite(x,0,58),58]],'#0e1d22');
  poly([[-80,56],[W+120,56],[W+120,70],[-80,70]],'#13262b');poly([[-80,56],[W+120,56],[W+120,58.5],[-80,58.5]],'rgba(176,244,220,.28)')}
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
  const cv=ctx.canvas,sc=cv.width/W;if(!TENT||TENT.width!==Math.ceil(W*sc))TENT=LB.cacheLayer(W,H,()=>{},{k:sc});
  const x=TENT.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,TENT.width,TENT.height);x.setTransform(sc,0,0,sc,0,0);x.fillStyle='#010a10';const o=[AX,GR];
  [[-170,-130,-300,-40,48],[-190,10,-290,60,44],[-120,100,-230,135,38],[170,-130,265,-30,48],[180,20,250,70,44],[110,110,215,140,38]].forEach(([a,b,d,e,l],i)=>
    bras(x,o,[o[0]+a*g+w(i),o[1]+b*g],[o[0]+d*g,o[1]+e*g+w(i+2)],l));
  x.beginPath();x.ellipse(AX,GY-215,112,120,0,0,TAU);x.fill();x.fillRect(AX-95,GY-215,190,215);
  ctx.save();ctx.globalAlpha=v;if(hasFilter)ctx.filter='blur(2px)';ctx.drawImage(TENT,0,0,W,H);ctx.restore()}
/* called by bg1 (after the hold, before the figures) */
function ceiling(){const t=S.cine&&S.phase===1&&S.cine.k==='in'?gt-S.cine.t0:null;S.p2Open=t==null?0:leaf(t);
  ctx.save();ctx.translate(DX,0);plafond();hole(S.p2Open);ctx.restore();if(t!=null)shadow(t)}
/* called after the figures during the entry: the light of the hatch on the hold, the lip of the hole over what passes through the ceiling */
function rim(){if(!(S.cine&&S.phase===1&&S.cine.k==='in'))return;const o=S.p2Open;
  ctx.save();ctx.translate(DX,0);
  if(o>0){const g=ctx.createLinearGradient(0,P1,0,GY);g.addColorStop(0,`rgba(166,227,204,${.2*o})`);g.addColorStop(1,`rgba(166,227,204,${.03*o})`);ctx.save();ctx.globalCompositeOperation='screen';poly([Q[3],Q[2],[372,GY],[170,GY]],g);ctx.restore()}
  ctx.save();const m=new Path2D();m.rect(-10-DX,-10,W+20,66);Q.forEach((p,i)=>i?m.lineTo(p[0],p[1]):m.moveTo(p[0],p[1]));m.closePath();ctx.clip(m,'evenodd');plafond();ctx.restore();
  poly([[T0-14,0],[T1+14,0],[T1+9,9],[T0-9,9]],'#0e1d22');poly([[T0-9,9],[T1+9,9],[T1+9,11],[T0-9,11]],'rgba(176,244,220,.4)');
  ctx.restore()}
function dust(x,y,k,w,seed){if(k<=0||k>=1)return;const r=rn(seed),e=1-(1-k)*(1-k);for(let i=0;i<14;i++){const s=(i/13-.5)*2;ctx.fillStyle=`rgba(150,190,180,${.35*(1-k)*r()})`;ctx.beginPath();ctx.arc(x+s*w*e,y-r()*26*k,4+r()*10*k,0,TAU);ctx.fill()}}
/* ---- the haul of the anchor: maquette gestures laid on the game's beats (haul -> lift -> slung -> recover) ---- */
const cle=(m,l)=>{if(m<=l[0][0])return l[0][1];for(let i=1;i<l.length;i++)if(m<=l[i][0])return lerp(l[i-1][1],l[i][1],sm((m-l[i-1][0])/(l[i][0]-l[i-1][0])));return l[l.length-1][1]};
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
  AN15.place('anchor',p.x,p.y,p.r,p.s,p.q);chain(t,p,hand)}
/* ---- the death: pieces fall off the body and stay on the floor ---- */
const FALLEN=Object.keys(CINE_A.fallen);
/* start pose of a piece in the world, from its place on the kneeling body (same transform as kingKneel, once the King has sunk) */
function startPose(id,sink){const b=AN15.bodyPose(id),th=.08*sink/45,co=Math.cos(th),si=Math.sin(th),lx=b.x,ly=b.y+sink;return{x:700+lx*co-ly*si,y:GY+lx*si+ly*co,r:b.r+th,s:b.s}}
function fallenPose(id,t,sink){const f=CINE_A.fallen[id],[t0,d,x1,y1,r1,s1]=f,k=sg(t,t0,d),r=t-t0-d,a=startPose(id,sink);
  return{x:lerp(a.x,700+x1,k),y:lerp(a.y,GY+y1,k*k)-(r>0&&r<.3?Math.sin(Math.PI*r/.3)*14:0),r:lerp(a.r,r1,k),s:lerp(a.s,s1,k),k,t0,d,x1,y1}}
/* which pieces have left the body at instant t (S.omit, read by AN15) */
function omitAt(t){const o={};for(const id of FALLEN)if(t>=CINE_A.fallen[id][0])o[id]=1;return o}
/* an impact of the death (level 0 = the anchor planting, then the pieces in the order they land): shake, flash, sparks, from the table CINE_A.boom */
function boom(lv,x,y){const B=CINE_A.boom[lv],last=lv===CINE_A.boom.length-1;S.shake=Math.max(S.shake,B[0]);if(B[1]>0){S.flashT=gt;S.flashA=B[1]}
  burst(x,y,B[5],last?'#ffffff':'#cfeee6',5+lv,.7+.08*lv,.35);if(last){burst(x,y,50,'#ffd890',10,1.2,.3);burst(x,y-30,30,'#bfe9df',7,1.1,.4)}}
/* the held breath before the last impact: the screen darkens from the landing of the previous piece to the landing of the last (0 .. dim) */
function hold(t){const F=CINE_A.fallen,ids=FALLEN,l=ids[ids.length-1],p=ids[ids.length-2],t1=F[l][0]+F[l][1],t0=F[p][0]+F[p][1];return t>t0&&t<t1?CINE_A.hold.dim*sm(sg(t,t0,t1-t0)):0}
function fallen(t,sink,moon){FALLEN.forEach((id,i)=>{const f=CINE_A.fallen[id];if(t<f[0])return;const q=fallenPose(id,t,sink),B=CINE_A.boom[i+1],X=700+q.x1,Y=GY+q.y1,tl=q.t0+q.d,e=t-tl,last=i===FALLEN.length-1;
    if(q.k>=1){ctx.fillStyle='rgba(1,8,12,.55)';ctx.beginPath();ctx.ellipse(X,GY+Math.max(4,q.y1+28),56,8,0,0,TAU);ctx.fill()}
    AN15.place(id,q.x,q.y,q.r,q.s);
    if(e>=0&&once('bm'+id))boom(i+1,X,Y+20);
    dust(X,Y+26,sg(t,tl,.8),B[4],20+i);if(last)dust(X-60,Y+30,sg(t,tl+.1,.9),B[4]*.8,40);
    const p=sm(sg(t,tl,.12))*(1-sg(t,tl+.12,last?1.1:.6));gl(X,Y,B[2],'220,245,255',B[3]*p);
    if(e>0&&e<(last?1:.6)){const u=e/(last?1:.6),R=B[6]*(1-(1-u)*(1-u));ctx.strokeStyle=`rgba(210,250,240,${.7*(1-u)})`;ctx.lineWidth=(last?7:3)*(1-u)+1;ctx.beginPath();ctx.ellipse(X,GY+6,R,R*.09,0,0,TAU);ctx.stroke()}})}
/* the anchor planted behind him after the fall off his back (the game's pose, new drawing): clipped at the floor */
function planted(q){ctx.save();if(q.f>.8){ctx.beginPath();ctx.rect(0,0,W,GY+6);ctx.clip()}AN15.held(q.x,q.y,q.a);ctx.restore()}
return{boom,hold,cam,drop,leaf,ceiling,rim,dust,haul,anchor,anchorPose,farHand,chain,fallen,omitAt,planted,mt,sg,sm}})();
