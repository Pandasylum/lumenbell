/* ---------- counters ---------- */
/* phase I riposte: window of the laser / wave (share of the riposte), and the part of it the head needs to reach the Voice */
const CNT2={from:.22,to:.7,reach:3};
/* gold of the riposte, drawn with stacked strokes and cached glow sprites (no gradient per frame): halo, body, white core */
function goldLine(pts,w,al){ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y);for(let i=1;i<pts.length;i++)ctx.lineTo(pts[i].x,pts[i].y);
  ctx.strokeStyle=`rgba(255,200,90,${.28*al})`;ctx.lineWidth=w*3.2;ctx.stroke();ctx.strokeStyle=`rgba(255,226,140,${.9*al})`;ctx.lineWidth=w;ctx.stroke();ctx.strokeStyle=`rgba(255,255,244,${al})`;ctx.lineWidth=w*.38;ctx.stroke()}
/* the hit on the Voice's face, once the light has arrived (same instant as before): sparks once, an expanding ring, a flash */
function counterImpact(V,e){const g=clamp((e*CNT2.reach-1)/2,0,1);if(e*CNT2.reach<1)return;
  if(!S.cnt.fx1){S.cnt.fx1=1;burst(V.x,V.y,16,'#fff3c4',6,.5)}
  glowC(V.x,V.y,70*(1-g*.4),'255,226,150',.8*(1-g));ctx.strokeStyle=`rgba(255,230,160,${1-g})`;ctx.lineWidth=5*(1-g)+1;ctx.beginPath();ctx.ellipse(V.x,V.y,18+80*eout(g),18+80*eout(g),0,0,Math.PI*2);ctx.stroke()}
/* the maquette's ripostes (docs/decisions/da/maquette-a14-gestes.html, RIP): same window and same hit moment, only the drawing changes.
   bz = point of a quadratic curve; the light of each riposte is born at the Watcher's hit point and flies to the Voice's face */
const bz=(a,m,b,q)=>({x:(1-q)*(1-q)*a.x+2*(1-q)*q*m.x+q*q*b.x,y:(1-q)*(1-q)*a.y+2*(1-q)*q*m.y+q*q*b.y});
const hitPt=()=>({x:HX+30,y:HY-6});
/* ring on the face when a gold piece lands (v = 1..1.4 of its own flight) */
function faceRing(V,v){if(v<1||v>=1.4)return;const q=(v-1)/.4;ctx.strokeStyle=`rgba(255,246,204,${1-q})`;ctx.lineWidth=4;ctx.beginPath();ctx.arc(V.x,V.y,20+60*q,0,Math.PI*2);ctx.stroke()}
/* Counters of the Hollow Voice (phase I, internal phase 2): ONE counter per spell, amber only (violet belongs to the attacks), one simple shape and one main movement each, nothing that
   hides an incoming attack or looks like a projectile, no full-screen flash. Same window as every riposte (CNT2), same impact instant (KH, share of the riposte): everything that
   leads to the impact happens between 0 and KH (about .4 s), the impact itself and its aftermath between KH and CNT2.to. Damage, windows, durations unchanged: only the drawing.
   volley  each dodged orb becomes a big amber pearl that turns in a ring round the Watcher; at the end the ring tightens, leaves in one block with a thick trail and bursts on her mask;
   rain    the dodged fragments are drawn into the lantern of the staff (it charges), then spring from the staff in a spray towards her;
   wail    the little bell rings, its echo rises to her growing and stifles her tears;
   cri     the flame of the lantern swells into an amber dome that pushes back the waves and cracks the great arch behind her;
   echo    the Watcher's reflection in the water stands up and strikes the real Voice from below, the false ones dissolve;
   dance   the shot bounces from mirror to mirror, each bounce readable, before it touches her.
   FRZ: PROVISIONAL, to tune by eye (pearl r / rx / ry / cy = size, ellipse and height of the ring round the Watcher, tight / tf = share of the run spent tightening and the size it tightens to, trail, spin = rad/s, gap = rad between two pearls, show = s to appear; gerbe n + per x pieces, max,
   spread; dome r = radius; crack = cracks of the great arch; echo.rise = share of the run spent standing up; dance: from = k of the first bounce, mirrors = number of mirrors). */
const KH=CNT2.from+(CNT2.to-CNT2.from)/CNT2.reach;
const FRZ={glide:.3,halo:[26,8],cap:8,ring:.3,fadeOff:.4,
  pearl:{r:12,rx:92,ry:72,cy:-16,spin:.9,gap:1.15,show:.3,tight:.4,tf:.35,trail:.3,burst:14,len:56},
  gerbe:{from:.04,n:5,per:3,max:18,spread:.55},
  dome:{r:170,w:[10,5,2]},crack:{n:9,len:90,grow:.3,fade:.72},
  echo:{rise:.3},dance:{from:.02,mirrors:3,fade:.25}};
const frzLamp=()=>({x:S.orbX||HX+40,y:S.orbY||HY-40});
/* a dodged piece of a volley (pearl) or of a rain (drawn into the lantern) is kept (called by success, phase II) */
function frzAdd(th){const sp=th.pat&&th.pat.spell,kd=sp==='volley'&&(th.k==='orb'||th.k==='back')?'p':sp==='rain'&&th.k==='shard'?'s':null;if(!kd)return;const L=S.frz||(S.frz=[]);L.push({t:gt,i:L.length,kd})}
/* the charge of the lantern: halo that grows with the pieces taken in, motes in orbit, a ring at each arrival (al = 0..1) */
function frzCharge(lp,n,al,L){if(al<=0)return;const Z=FRZ,c=Math.min(n,Z.cap);
  glowC(lp.x,lp.y,Z.halo[0]+Z.halo[1]*c,'255,190,90',al*Math.min(.85,.2+.09*c));
  for(let j=0;j<c;j++){const a=gt*1.8+j*2.4,r=15+(j%3)*3.5;glowC(lp.x+Math.cos(a)*r,lp.y+Math.sin(a)*r*.8,6,'255,214,130',al*.9)}
  if(L)for(const q of L){const u=(gt-q.t-Z.glide)/Z.ring;if(u>=0&&u<1){ctx.strokeStyle=`rgba(255,214,130,${al*.8*(1-u)})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(lp.x,lp.y,10+22*u,0,Math.PI*2);ctx.stroke()}}}
/* a big pearl of bright amber with a clear edge */
function pearl(x,y,r,al){if(al<=0)return;glowC(x,y,r*2.4,'255,176,50',.6*al);ctx.save();ctx.globalAlpha*=al;ctx.fillStyle='#ffa81f';ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#ffd25e';ctx.beginPath();ctx.arc(x-r*.18,y-r*.22,r*.68,0,Math.PI*2);ctx.fill();ctx.fillStyle='#fff6d6';ctx.beginPath();ctx.arc(x-r*.34,y-r*.4,r*.3,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='rgba(255,248,226,.95)';ctx.lineWidth=1.8;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.stroke();ctx.restore()}
/* the kept pieces (drawOrbs): the necklace of pearls round the Voice (it tightens during the riposte), or the glints on their way to the lantern and its charge; they fade if the series fails */
function frzDraw(){const L=S.frz;if(!L||!L.length||S.mode!=='play')return;
  const off=S.frzOff==null?1:clamp(1-(gt-S.frzOff)/FRZ.fadeOff,0,1);if(off<=0)return;
  const k=S.cnt&&S.cnt.k===2?(gt-S.cnt.t)/S.cnt.dur:-1;
  if(L[0].kd==='p'){if(k>=KH)return;   // the ring of pearls round the Watcher: it tightens for a moment, then leaves in one block for the Voice with a thick trail
    const Z=FRZ.pearl,vp=voicePos(0),V={x:vp.x,y:vp.y-84},C={x:HX+10,y:HY+Z.cy},u=k>=0?k/KH:-1,tq=clamp(u/Z.tight,0,1),f=u>=0?1-(1-Z.tf)*eio(tq):1;
    const ang=(i,t,kk)=>t*Z.spin+(kk>0?Z.spin*kk*kk/KH:0)+i*Z.gap;
    for(const q of L){const al=off*clamp((gt-q.t)/Z.show,0,1),a=ang(q.i,gt,k),px=C.x+Math.cos(a)*Z.rx*f,py=C.y+Math.sin(a)*Z.ry*f;
      if(u<Z.tight){pearl(px,py,Z.r,al);continue}
      const kl=Z.tight*KH,al0=ang(q.i,gt-(k-kl),kl),sx=C.x+Math.cos(al0)*Z.rx*Z.tf,sy=C.y+Math.sin(al0)*Z.ry*Z.tf,w=(u-Z.tight)/(1-Z.tight),e=eout(w),e0=eout(Math.max(0,w-Z.trail)),
        x=lerp(sx,V.x,e),y=lerp(sy,V.y,e);
      ctx.save();ctx.lineCap='round';ctx.strokeStyle=`rgba(255,168,40,${.45*al})`;ctx.lineWidth=Z.r*1.5;ctx.beginPath();ctx.moveTo(lerp(sx,V.x,e0),lerp(sy,V.y,e0));ctx.lineTo(x,y);ctx.stroke();
      ctx.strokeStyle=`rgba(255,236,170,${.9*al})`;ctx.lineWidth=Z.r*.6;ctx.stroke();ctx.restore();pearl(x,y,Z.r,al)}return}
  if(S.cnt&&S.cnt.k===2&&S.cnt.spell==='rain'&&k>=KH)return;
  const c=hitPt(),lp=frzLamp();let n=0;
  for(const q of L){const u=clamp((gt-q.t)/FRZ.glide,0,1);
    if(u<1){const e=eout(u),x=lerp(c.x,lp.x,e),y=lerp(c.y,lp.y,e)-Math.sin(Math.PI*u)*14,e0=eout(Math.max(0,u-.12));
      ctx.strokeStyle=`rgba(255,226,150,${.7*off})`;ctx.lineWidth=2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(lerp(c.x,lp.x,e0),lerp(c.y,lp.y,e0)-Math.sin(Math.PI*Math.max(0,u-.12))*14);ctx.lineTo(x,y);ctx.stroke();glowC(x,y,12,'255,200,110',.8*off)}
    else n++}
  frzCharge(lp,n,off*(k>=0?1-clamp(k/KH,0,1):1),L)}
/* the Voice's face cracks like a mirror: radial cracks with a branch, white with a gold edge, growing with g (0..1) */
function voiceCrack(V,g,al,n,len){if(g<=0||al<=0)return;ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2+criH(i,7)*.5,L=len*(.55+criH(i,8)*.6)*eout(g),P=[[V.x,V.y]];
    for(let k=1;k<=3;k++){const r=L*k/3,w=(criH(i,10+k)-.5)*.5;P.push([V.x+Math.cos(a+w)*r,V.y+Math.sin(a+w)*r*1.25])}
    criLn(P,`rgba(255,190,90,${.5*al})`,4);criLn(P,`rgba(255,240,200,${.95*al})`,1.6);
    if(i%2===0){const b=P[2],a2=a+(i%4?.7:-.7),L2=L*.35;criLn([b,[b[0]+Math.cos(a2)*L2,b[1]+Math.sin(a2)*L2*1.25]],`rgba(255,240,200,${.8*al})`,1.1)}}
  ctx.restore()}
/* a few amber sparks flying out of a point (aftermath of an impact; t = 0..1) */
function sparkOut(x,y,t,n,len,al){if(t<=0||t>=1)return;for(let j=0;j<n;j++){const a=j/n*Math.PI*2+.4,d=len*eout(t);ctx.fillStyle=`rgba(255,214,130,${al*(1-t)})`;ctx.fillRect(x+Math.cos(a)*d-1.5,y+Math.sin(a)*d-1.5,3,3)}}
/* volley: the ring of pearls (drawn by frzDraw: it tightens round the Watcher, then flies to her) bursts on her mask at the impact */
function counterVolley(k){
  const p=voicePos(0),V={x:p.x,y:p.y-84},e=(k-CNT2.from)/(CNT2.to-CNT2.from);
  if(k>=KH&&k<CNT2.to){counterImpact(V,e);sparkOut(V.x,V.y,(k-KH)/(CNT2.to-KH),FRZ.pearl.burst,FRZ.pearl.len,1)}}
/* rain: the fragments drawn into the lantern spring from the staff in a spray towards her face */
function counterRain(k){
  const lp=frzLamp(),p=voicePos(0),V={x:p.x,y:p.y-84},Z=FRZ.gerbe,m=Math.min(Z.max,Z.n+Z.per*(S.frz?S.frz.length:0)),D=Math.hypot(V.x-lp.x,V.y-lp.y),nx=-(V.y-lp.y)/D,ny=(V.x-lp.x)/D;
  if(k>=Z.from&&k<KH+.12)for(let j=0;j<m;j++){const u=clamp((k-Z.from-j*.004)/(KH-Z.from),0,1);if(u<=0)continue;const o=(j/(m-1||1)-.5)*2*Z.spread*D*Math.sin(Math.PI*u)*.45,e=eout(u),x=lerp(lp.x,V.x,e)+nx*o,y=lerp(lp.y,V.y,e)+ny*o;
    if(u<1){glowC(x,y,11,'255,200,110',.85);ctx.fillStyle='rgba(255,236,190,.95)';ctx.fillRect(x-1.5,y-1.5,3,3)}}
  if(k>=KH&&k<CNT2.to)counterImpact(V,(k-CNT2.from)/(CNT2.to-CNT2.from))}
function counterWail(k){
  if(!(k>CNT2.from&&k<CNT2.to))return;
  const e=(k-CNT2.from)/(CNT2.to-CNT2.from),vp=voicePos(0),V={x:vp.x,y:vp.y-84},bx=S.orbX+24,by=S.orbY-30,u=Math.min(1,e*CNT2.reach),env=1-e;
  // the little bell of the staff swings and rings (gold body, ring of sound at the bell)
  glowC(bx,by,34,'255,226,150',.5*env);
  ctx.save();ctx.translate(bx,by);ctx.rotate(Math.sin(gt*55)*.45*env);ctx.fillStyle=`rgba(255,236,170,${.35+.65*env})`;
  ctx.beginPath();ctx.moveTo(-9,6);ctx.quadraticCurveTo(-9,-8,0,-10);ctx.quadraticCurveTo(9,-8,9,6);ctx.closePath();ctx.fill();ctx.fillRect(-1.5,6,3,3);ctx.restore();
  for(let i=0;i<2;i++){const q=(e*2.2+i*.5)%1;ctx.strokeStyle=`rgba(255,236,170,${.5*(1-q)*env})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(bx,by,10+26*q,0,Math.PI*2);ctx.stroke()}
  // the echo of the bell rises to her face, each wave larger than the last (ECHO_N waves, the last one arrives at the usual hit moment)
  // planche C2 P1 : les ondes de la clochette courent d'abord sur l'eau jusqu'à la Voix, puis montent jusqu'à son visage (chemin plus lisible) : bouche de la clochette -> eau -> pied de la Voix -> visage
  const ECHO_N=5,TR=.45,Pp=[{x:bx,y:by},{x:bx+10,y:GY+3},{x:V.x-40,y:GY+3},V],Ls=[0,1,2].map(q=>Math.hypot(Pp[q+1].x-Pp[q].x,Pp[q+1].y-Pp[q].y)),Lt=Ls[0]+Ls[1]+Ls[2];
  for(let i=0;i<ECHO_N;i++){const w=clamp((u-i*(1-TR)/(ECHO_N-1))/TR,0,1);if(w<=0||w>=1)continue;
    const sz=1+i*.32,R=(18+34*w)*sz,ry=(26+120*w)*sz,al=(1-w*.55)*(.55+.45*i/(ECHO_N-1));let sd=Math.max(0,Lt*eout(w)-R*.4),j=0;while(j<2&&sd>Ls[j]){sd-=Ls[j];j++}
    const f=sd/(Ls[j]||1),px=lerp(Pp[j].x,Pp[j+1].x,f),py=lerp(Pp[j].y,Pp[j+1].y,f),an=Math.atan2(Pp[j+1].y-Pp[j].y,Pp[j+1].x-Pp[j].x),fl=j===1?.2:1;   // sur l'eau l'onde est plate
    ctx.save();ctx.translate(px,py);ctx.rotate(an);
    ctx.strokeStyle=`rgba(255,${226-i*6},${150-i*14},${.55*al})`;ctx.lineWidth=(11-i)*sz*.7;ctx.beginPath();ctx.ellipse(0,0,R,ry*fl,0,-1.05,1.05);ctx.stroke();
    ctx.strokeStyle=`rgba(255,250,226,${al})`;ctx.lineWidth=2.2*sz;ctx.stroke();ctx.restore()}
  // her cries are stifled: the tears of her face stop and turn to gold motes as the waves swell around her, then the last wave strikes
  {const sm=clamp((u-.35)/.65,0,1);ctx.save();ctx.globalCompositeOperation='source-over';
    for(let i=0;i<12;i++){const sx=V.x-22+(i*29)%46,sy=V.y+18+(i*53)%190,th=.35+i/12*.55;
      if(u<th)tearDrop(sx,sy+((gt*90+i*20)%40),4,0,.9);
      else{const v=clamp((u-th)/.22,0,1);if(v<1){ctx.globalCompositeOperation='lighter';glowC(sx,sy-50*v,14,'255,246,204',1-v);ctx.fillStyle=`rgba(255,246,204,${1-v})`;ctx.beginPath();ctx.arc(sx,sy-50*v,3*(1-v)+.5,0,Math.PI*2);ctx.fill();ctx.globalCompositeOperation='source-over'}}}
    ctx.restore();
    if(sm>0&&u<1)glowC(V.x,V.y,60+60*sm,'255,226,150',.35*sm)}
  if(u>=1){const w=(e*CNT2.reach-1)/(CNT2.reach-1);for(let i=0;i<3;i++){const d=w*.4-i*.08;if(d>0)faceRing(V,1+d)}counterImpact(V,e)}}
/* rage counters, built in three reusable pieces (the maquette's charge / apotheose, in the riposte's own k scale, no sound):
   chargeFx = the lantern gathers light (rays closing in, rings, white core) between ka and kb; apotheoseFx = the burst on the Voice
   after the hit (pillar, rays, rings, spark motes) between kb and kc. Phases II and III reuse them with their own windows. */
function chargeFx(k,ka,kb,x,y,dark){
  const u=(k-ka)/(kb-ka);if(u<=0||u>=1)return;const o=Math.min(1,u*4,(1-u)*6+.2);
  if(dark){ctx.save();ctx.globalCompositeOperation='source-over';ctx.fillStyle=`rgba(1,3,12,${dark*o})`;ctx.fillRect(0,0,W,H);ctx.restore()}   // the room darkens round the gathering light (maquette: charge)
  glowC(x,y,150,'255,200,90',.55*o);
  for(let i=0;i<30;i++){const a=i*2.399,q=(u*2.2+i*.137)%1,r=(1-q)*(150+(i%7)*26),r2=r+14+26*q;
    ctx.strokeStyle=`rgba(255,214,120,${q*o})`;ctx.lineWidth=1.5+2.5*q;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*r2,y+Math.sin(a)*r2);ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);ctx.stroke()}
  for(let i=0;i<3;i++){const q=(u*2.4+i/3)%1,r=120*(1-q)+8;ctx.strokeStyle=`rgba(255,214,120,${.9*q*o})`;ctx.lineWidth=2+3*q;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.stroke()}
  glowC(x,y,30+80*u,'255,252,230',u*o);glowC(x,y,12+16*u,'255,253,240',u)}
function apotheoseFx(k,kb,kc,x,y,flash){
  const u=(k-kb)/(kc-kb);if(u<0||u>1)return;const a=1-clamp((u-.1)/.5,0,1),w=130*eout(clamp(u/.1,0,1))*a;
  if(a>0){const g=ctx.createLinearGradient(x-w,0,x+w,0);g.addColorStop(0,'rgba(255,200,90,0)');g.addColorStop(.5,`rgba(255,255,244,${a})`);g.addColorStop(1,'rgba(255,200,90,0)');ctx.fillStyle=g;ctx.fillRect(x-w,0,w*2,GY+10);
    for(let i=0;i<18;i++){const an=i*Math.PI*2/18+.13,r0=22+240*u,r1=r0+(i%3?80:170)*a;ctx.strokeStyle=`rgba(255,226,140,${a})`;ctx.lineWidth=(i%3?3:6)*a;ctx.beginPath();ctx.moveTo(x+Math.cos(an)*r0,y+Math.sin(an)*r0);ctx.lineTo(x+Math.cos(an)*r1,y+Math.sin(an)*r1);ctx.stroke()}}
  for(let i=0;i<3;i++){const v=(u-i*.12)/.6;if(v>0&&v<1){const r=30+330*eout(v);ctx.strokeStyle=`rgba(255,226,140,${1-v})`;ctx.lineWidth=14*(1-v)+1;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.stroke()}}
  for(let i=0;i<30;i++){const px=x+((i*97)%300-150)+Math.sin(u*5+i)*10,py=y+80-((i*53)%140)-u*(50+(i%5)*30),al=(1-clamp((u-.6)/.4,0,1))*clamp(u/.15,0,1);glowC(px,py,5+(i%3)*2,'255,236,170',.9*al)}
  if(u<.2)glowC(x,y,260,'255,248,220',.5*(1-u/.2));
  if(flash&&u<.3){ctx.fillStyle=`rgba(255,248,220,${.45*(1-u/.3)})`;ctx.fillRect(-30,-30,W+60,H+60)}}   // white flash over the whole screen (maquette: apotheose); phase I only (flash = true)
/* a silhouette of the Watcher in amber (his reflection): head, cloak, lantern; sy < 0 = upside down (the reflection in the water), standing at sy = 1 */
function reflet(x,y,s,sy,al){ctx.save();ctx.translate(x,y);ctx.scale(s,s*sy);ctx.globalAlpha*=al;glowC(0,-34,56,'255,190,90',.4);
  ctx.fillStyle='#f0b25a';ctx.beginPath();ctx.moveTo(-9,-40);ctx.lineTo(9,-40);ctx.lineTo(15,0);ctx.lineTo(-15,0);ctx.closePath();ctx.fill();ctx.beginPath();ctx.arc(0,-50,7.5,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#fff0c8';ctx.beginPath();ctx.arc(15,-22,3.2,0,Math.PI*2);ctx.fill();ctx.restore()}
/* the spectacle of the rage counters (Echoes, Cry, mirror dance): rays and rings of amber round a point, local (never a full-screen flash, no veil), only after the series is closed
   (no attack is in the air then). t = 0..1 over the burst; n rays of length len, width w. `SPEC`: end = k at which the aftermath stops (the riposte lasts until 1). */
const SPEC={end:.88};
function rayBurst(x,y,t,n,len,w,al){if(t<=0||t>=1)return;const e=eout(t);ctx.save();ctx.lineCap='round';
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2+.2,l=(i%2?.6:1)*len,r0=len*.08+e*l*.55,r1=r0+l*.45*(1-t)+4,c=Math.cos(a),s=Math.sin(a);
    ctx.strokeStyle=`rgba(255,190,70,${.35*al*(1-t)})`;ctx.lineWidth=w*2.6;ctx.beginPath();ctx.moveTo(x+c*r0,y+s*r0);ctx.lineTo(x+c*r1,y+s*r1);ctx.stroke();
    ctx.strokeStyle=`rgba(255,244,206,${al*(1-t)})`;ctx.lineWidth=w;ctx.stroke()}
  for(let j=0;j<3;j++){const v=(t-j*.12)/.7;if(v>0&&v<1){ctx.strokeStyle=`rgba(255,214,130,${al*(1-v)})`;ctx.lineWidth=7*(1-v)+1;ctx.beginPath();ctx.arc(x,y,len*.12+len*.7*eout(v),0,Math.PI*2);ctx.stroke()}}
  glowC(x,y,len*.8*(1-t)+30,'255,200,110',.75*al*(1-t));ctx.restore()}
const specT=(k,a)=>(k-(a==null?KH:a))/(SPEC.end-(a==null?KH:a));
/* echoes: his reflection stands up out of the water (rings on the water), runs under the hall leaving afterimages and strikes the real Voice from below in a column of amber;
   the false ones dissolve in bursts */
function counterEcho(k){
  const vp=voicePos(0),V={x:vp.x,y:vp.y-84},u=clamp(k/KH,0,1),R=FRZ.echo.rise;
  if(k>=0&&k<KH){
    for(let j=0;j<3;j++){const v=(u-j*.07)/.4;if(v>0&&v<1){ctx.strokeStyle=`rgba(255,214,130,${.8*(1-v)})`;ctx.lineWidth=3*(1-v)+1;ctx.beginPath();ctx.ellipse(HX+10,GY+4,14+90*eout(v),3+14*eout(v),0,0,Math.PI*2);ctx.stroke()}}
    if(u<R)reflet(HX+10,GY+4,1,-Math.cos(Math.PI*u/R),1);
    else{const w=eio((u-R)/(1-R)),pt=ww=>bz({x:HX+10,y:GY},{x:V.x-70,y:GY+60},V,ww);
      for(let j=4;j>=1;j--){const q=pt(Math.max(0,w-j*.07));reflet(q.x,q.y,1-.4*Math.max(0,w-j*.07),1,.32/j+.06)}   // afterimages
      const q=pt(w);reflet(q.x,q.y,1-.4*w,1,1)}}
  if(k>=KH&&k<SPEC.end){const t=specT(k),e=(k-CNT2.from)/(CNT2.to-CNT2.from);
    if(k<CNT2.to)counterImpact(V,e);
    // the column of amber that rises under the Voice, then the burst on her
    if(t<.6){const c=1-t/.6;ctx.fillStyle=`rgba(255,170,50,${.35*c})`;ctx.fillRect(V.x-34*c-6,V.y,68*c+12,GY-V.y);ctx.fillStyle=`rgba(255,238,190,${.85*c})`;ctx.fillRect(V.x-10*c-2,V.y,20*c+4,GY-V.y)}
    rayBurst(V.x,V.y,t,14,150,3,1);
    for(const i of[1,2]){const p=voicePos(i),f=clamp((k-KH)/.2,0,1),y=p.y-60*VK[i];if(f<1){glowC(p.x,y,70*(1-f)+24,'255,200,110',.6*(1-f));sparkOut(p.x,y,f,10,50,.9);rayBurst(p.x,y,f,8,60,2,.8)}}}}
/* mirror dance (final assault): the shot bounces from mirror to mirror, one segment each in equal time between FRZ.dance.from and the impact, each bounce lights its mirror (star, flare, ring)
   and stays readable for FRZ.dance.fade, the whole path stays lit and fades after the strike; the strike on the Voice is a big star. Three mirrors (not four) so that every bounce
   lasts long enough to be seen in the time before the impact. */
function counterDance(k){
  const c=S.cnt,L={x:S.orbX,y:S.orbY},vp=voicePos(0),V={x:vp.x,y:vp.y-84},Z=FRZ.dance;
  if(!c.mi)c.mi=mirrorPick(Z.mirrors,HX+150,860);
  if(k>=Z.from&&k<SPEC.end){
    const M=c.mi.map(shardPos).sort((a,b)=>a.x-b.x),pts=[L,...M,V],n=pts.length-1,w=clamp((k-Z.from)/(KH-Z.from),0,1),h=w*n,si=Math.min(n-1,Math.floor(h)),q=h-si,al=k<KH?1:1-clamp((k-KH)/(SPEC.end-KH),0,1);
    const part=[pts[0]];for(let i=1;i<=si;i++)part.push(pts[i]);part.push({x:lerp(pts[si].x,pts[si+1].x,q),y:lerp(pts[si].y,pts[si+1].y,q)});
    goldLine(part,k<KH?7:5,al);if(k<KH){const hd=part[part.length-1];glowC(hd.x,hd.y,44,'255,214,130',.95)}
    for(let i=1;i<n;i++){const kb=Z.from+(KH-Z.from)*i/n,t=(k-kb)/Z.fade;if(t<0||t>=1)continue;const f=1-t,m=pts[i];
      glowC(m.x,m.y,56+50*t,'255,200,110',.95*f);ctx.fillStyle=`rgba(255,240,196,${.95*f})`;ctx.beginPath();ctx.moveTo(m.x,m.y-26);ctx.lineTo(m.x+11,m.y);ctx.lineTo(m.x,m.y+26);ctx.lineTo(m.x-11,m.y);ctx.fill();
      ctx.strokeStyle=`rgba(255,226,160,${f})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(m.x,m.y,14+52*t,0,Math.PI*2);ctx.stroke();rayBurst(m.x,m.y,t,8,56,2,.9)}
    if(k>=KH){if(k<CNT2.to)counterImpact(V,(k-CNT2.from)/(CNT2.to-CNT2.from));rayBurst(V.x,V.y,specT(k),18,190,3.2,1)}}}
/* the Cry: the flame of the lantern swells into a dome of amber that pushes the waves back (one movement), shock rings run across the hall, then the great arch behind the Voice cracks
   and the light bursts out of it */
const ARCH_C={x:MIR_CX,y:110};
function counterCri(k){
  const L=frzLamp(),vp=voicePos(0),V={x:vp.x,y:vp.y-84},Z=FRZ.dome;
  if(k>=0&&k<SPEC.end){const r=Z.r*eout(clamp(k/KH,0,1)),al=k<KH?1:1-clamp((k-KH)/(SPEC.end-KH),0,1);
    glowC(L.x,L.y,r*1.15,'255,190,90',.34*al);ctx.lineCap='round';
    [[Z.w[0],`rgba(255,170,70,${.3*al})`],[Z.w[1],`rgba(255,214,130,${.9*al})`],[Z.w[2],`rgba(255,244,214,${al})`]].forEach(([w,c])=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.arc(L.x,L.y,r,Math.PI,0);ctx.stroke()});
    // the shock rings the dome sends across the hall
    for(let j=0;j<3;j++){const v=(k-KH*.55-j*.07)/.42;if(v>0&&v<1){const rr=Z.r+560*eout(v);ctx.strokeStyle=`rgba(255,200,100,${.7*(1-v)})`;ctx.lineWidth=9*(1-v)+1.5;ctx.beginPath();ctx.arc(L.x,L.y,rr,Math.PI*1.12,Math.PI*1.88);ctx.stroke()}}}
  if(k>=KH&&k<SPEC.end){if(k<CNT2.to)counterImpact(V,(k-CNT2.from)/(CNT2.to-CNT2.from));const t=specT(k);
    voiceCrack(ARCH_C,clamp((k-KH)/FRZ.crack.grow,0,1),1-clamp((k-FRZ.crack.fade)/(1-FRZ.crack.fade),0,1),FRZ.crack.n,FRZ.crack.len);
    rayBurst(ARCH_C.x,ARCH_C.y+40,t,16,210,3.4,1);rayBurst(V.x,V.y,t,10,110,2.6,.9)}}
/* the Voice's ripostes are drawn on their own k scale (impact at KH); with the longer ripostes (R_CNT) the game's k is mapped so that KH falls on the real hit */
const cnt2k=(c,k)=>{const h=c.hitAt/c.dur;return k<h?k*KH/h:KH+(k-h)*(1-KH)/(1-h)};
/* every riposte: the Watcher raises his staff until the hit, then thrusts (RIPOSTE_FX.arm) */
function riposteArm(){const c=S.cnt,A=RIPOSTE_FX.arm;if(S.mode!=='play'||S.cine)return;if(!c){if(S.armSet){S.armSet=0;S.heroPose=null}return}
  const e=gt-c.t,h=c.hitAt;S.armSet=1;
  S.heroPose=e<h?{staffA:lerp(A.rest,A.up,eio(clamp(e/h,0,1))),lean:-.05*clamp(e/h,0,1)}:e<h+A.thrust?{staffA:lerp(A.up,A.hit,eout(clamp((e-h)/.1,0,1))),lean:.08*(1-clamp((e-h)/A.thrust,0,1))}:{staffA:lerp(A.hit,A.rest,clamp((e-h-A.thrust)/.3,0,1)),lean:0}}
function counterVariantFx(){
  riposteArm();
  const c=S.cnt;if(c&&c.k===1)return kingCounterFx(c);
  if(!c||c.k!==2)return;const k=cnt2k(c,(gt-c.t)/c.dur);
  if(k>=CNT2.from&&!c.s1){c.s1=1;if(c.spell==='wail')MUSIC.fx('bellChime')}
  if(c.spell==='rain'&&!c.s2&&(k-CNT2.from)/(CNT2.to-CNT2.from)>=1/CNT2.reach){c.s2=1;MUSIC.fx('glints')}}
function drawCounter(){
  if(!S.cnt)return;const k0=(gt-S.cnt.t)/S.cnt.dur,k=S.cnt.k===2?cnt2k(S.cnt,k0):k0;ctx.save();ctx.globalCompositeOperation='lighter';
  {const e=gt-S.cnt.t,Z=RIPOSTE_FX;if(e<Z.flare)glow(S.orbX,S.orbY,60+90*(e/Z.flare),'rgba(255,240,190,.95)',.9*(1-e/Z.flare))}   // every riposte: the lantern flares at the launch (no common ray: each counter keeps its own drawing)
  if(S.cnt.k===1)counterKing(k);   // one counter per spell of the Elder (38-spells.js)
  else if(S.cnt.k===2){
    /* phase I riposte, one variant per spell (same window and same hit moment, only the drawing and the sound change):
       see the table FRZ above: one amber counter per spell */
    const sp=S.cnt.spell;
    if(sp==='rain')counterRain(k);else if(sp==='wail')counterWail(k);else if(sp==='echo')counterEcho(k);else if(sp==='cri')counterCri(k);else if(sp==='dance')counterDance(k);
    else counterVolley(k)}
  else if(S.cnt.k===3&&!P4DA.ok())counter3(k);   // 40-boss-drowned-beacon.js
  ctx.restore();
}

/* ---------- visual help ---------- */
/* the cue of the series for a real attack (LB.cue, decision 8 of 28 October, as in Chapter I): a bar above the head in Normal and
   Hard, a ring closing round the Watcher in Easy. This chapter keeps its own cues: the half-circle of the beams (hold: dashed to get
   ready, full to hold) and the dashed ring of a reflection (fake). CUE_Y: height of the bar above the feet, per internal phase (in
   phase III the stamina bar sits at 206, the bar goes above it). */
const CUE_Y={1:206,2:206,3:218};
/* displayed phases II (Elder, internal 1) and III (Lighthouse, internal 3): the Watcher and the boss stand mid-floor (A18: AV = 32 px lower than the floor's back edge); the scenery stays put, everything else of the frame (shadows, spells, impacts, counters, cues) follows */
const ACT_DY={1:32,2:0,3:32};
function drawHelp(){
  if(!LB.help.on()||S.mode!=='play')return;
  const easy=S.dk==='easy';let next=null;
  for(const th of S.threats){
    if(th.done)continue;
    if(th.hold){if(gt>=th.t0&&gt<=th.tb){const on=gt>=th.ta;ctx.save();ctx.strokeStyle=on?'#e8fdff':'rgba(232,253,255,.6)';ctx.lineWidth=on?4:2;if(!on)ctx.setLineDash([5,6]);ctx.beginPath();ctx.arc(HX,GY-40,on?100:100+40*clamp((th.ta-gt)/1.2,0,1),Math.PI,0);ctx.stroke();ctx.restore()}continue}
    if(gt<th.t0)continue;
    if(th.real){if(th.ti>gt&&(!next||th.ti<next.ti))next=th;continue}   // the series' cue shows the next real attack only, as in Chapter I
    const span=Math.min(1,th.ti-th.t0),k=(th.ti-gt)/span;if(k>1||k<-.3)continue;
    const r=26+64*Math.max(0,k);
    ctx.save();ctx.strokeStyle='rgba(200,180,255,.75)';ctx.lineWidth=2;ctx.setLineDash([5,6]);
    ctx.beginPath();ctx.arc(HX+10,HY-10,r,0,Math.PI*2);ctx.stroke();ctx.restore();
  }
  if(next){ctx.save();LB.cue(ctx,{x:HX,y:GY-CUE_Y[S.phase],cx:HX+10,cy:HY-10,r:70,tt:next.ti-gt,act:PT().act,easy});ctx.restore()}
  ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(HX+10,HY-10,26,0,Math.PI*2);ctx.stroke();
}

/* ---------- frame ---------- */
let last=performance.now();
function draw(){
  ctx.setTransform(SC,0,0,SC,0,0);
  if(S.mode==='epilogue'||S.mode==='prologue'){ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);return}   // drawn by LB.cine in its own frame (72-flow.js)
  if(S.mode==='card'&&S.still){ctx.save();drawStill(S.still);ctx.restore();const vs=ctx.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.9);vs.addColorStop(0,'rgba(0,0,0,0)');vs.addColorStop(1,'rgba(0,0,0,.55)');ctx.fillStyle=vs;ctx.fillRect(0,0,W,H);return}
  ctx.save();
  if(S.shake>.3)ctx.translate((Math.random()-.5)*S.shake,(Math.random()-.5)*S.shake);
  const ph=S.phase;
  if(S.punchT!=null&&!S.cine){const u=(gt-S.punchT)/RIPOSTE_FX.punch.d;if(u>=0&&u<1){const c=bossCore(),z=1+RIPOSTE_FX.punch.z*(1-u)*(1-u),cy=c.y+ACT_DY[ph];ctx.translate(c.x,cy);ctx.scale(z,z);ctx.translate(-c.x,-cy)}}   // the hit of a riposte: a small zoom on the boss (always >= 1: the scenery still covers the frame)
  if(S.cine&&ph===1&&S.cine.k==='in'){const c=CA.cam(gt-S.cine.t0);if(c.z>1){ctx.translate(W/2,H/2);ctx.scale(c.z,c.z);ctx.translate(-c.vx,-c.vy)}}   // maquette A15: the view pulls back from the hatch
  if(S.cine&&ph===3&&S.cine.k==='in'){const C=CINE_P3,z=1+(C.revealZ-1)*(1-eio(clamp((gt-S.cine.t0)/C.reveal,0,1)));if(z>1){ctx.translate(C.revealX,C.revealY);ctx.scale(z,z);ctx.translate(-C.revealX,-C.revealY)}}
  if(S.cine&&ph===3&&S.cine.k==='out'){const c=outCam(gt-S.cine.t0);if(c&&c.z>1){ctx.translate(W/2,H/2);ctx.scale(c.z,c.z);ctx.translate(-clamp(c.x,W/2/c.z,W-W/2/c.z),-clamp(c.y,H/2/c.z,H-H/2/c.z))}}   // maquette A12, plan final : serré sur la fêlure, lent recul (84-cine-phases.js) ; la vue reste dans le cadre
  [bg1,bg2,bg3][ph-1]();
  ctx.save();ctx.translate(0,ACT_DY[ph]);
  if(S.cine)cineBoss();
  else{if(ph===1)WX.water(1);   // planche C2 P2 : l'eau de cale (sous les personnages)
    const rc=(S.mode==='play'||S.mode==='ko')?S.recoil*SHOCK.recoilPx:0,hk=gt-(S.bossHurtT==null?-9:S.bossHurtT),hu=hk>=0&&hk<SHOCK.hurt?Math.sin(Math.PI*hk/SHOCK.hurt):0;
    const body=f=>{if(!rc&&!hu){f();return}const c=bossCore();ctx.save();ctx.translate(c.x+rc,GY);ctx.rotate(hu*.035);ctx.translate(-c.x,-GY);f();ctx.restore()};
    if(ph===1){body(drawBoss1);drawRust()}
    else if(ph===2){body(drawBoss2)}
    else if(S.form===2){if(P4DA.ok()){body(P4DA.tour);P4DA.fx()}else if(S.mode==='card')body(P4DA.tour);else body(drawEclGame)}else if(P3DA.ok()){body(P3DA.tour);P3DA.fx()}else if(S.mode==='card')body(P3DA.tour);else{   // cards (phase entry, defeat): the same Lighthouse / Bottomless as the fight, never the old drawing
      beaconHide();body(drawBoss3);drawBeacon();drawBeaconFx()}}   // form I: the KO too is drawn with the fight's tower (as the start of the transition: no cut to the old renderer)
  if(S.mode!=='dead'||gt-S.deadT<.6){ctx.save();ctx.translate(S.heroDX||0,S.heroDY||0);drawHero();ctx.restore()}
  else{ell(HX,GY+2,30,6,'rgba(0,0,0,.45)');ctx.save();ctx.translate(HX,GY);ctx.rotate(-Math.PI/2*.9);ctx.translate(-HX,-GY);heroShape(HX,GY,'down',{},.3);ctx.restore()}
  if(ph!==3&&!S.cine)WX.garde();   // planche C2 P1 / P2 : la garde partagée avec la phase III (éclat bleu à la pointe de l'arc, ride, cratère)
  if(ph===1){CA.rim();finishFall()}
  if(S.post){const f=S.post;S.post=null;f()}
  if(ph===2)hatchRing();
  if(ph===2){mirrorFloor();if(S.cine&&S.cine.k==='out')sinkGlow(gt-S.cine.t0);if(S.cine&&S.cine.k==='in')CV.ripple(gt-S.cine.t0,voicePos(0))}
  if(ph===2&&!S.cine)WX.water(2);   // planche C2 P1 : l'eau du sol de la salle (le reflet des miroirs vient d'être posé)
  if(ph===2){DEC.SALLE.avant(ctx);DEC.SALLE.vieAvant(ctx,rt);drawOrbs()}   // premier plan de la salle (arc proche, coins) : sous les attaques
  if(ph===1){ctx.save();ctx.translate(0,-ACT_DY[1]);DEC.CALE.avant(ctx);DEC.CALE.vieAvant(ctx,rt);ctx.restore()}   // premier plan de la cale (épontille, coins, crochet) : sous le voile et les attaques
  if(ph===1&&!S.cine){drawRustHaze();WX.film();drawToll();drawKingFx()}   // the veil covers the Watcher too; the attacks are drawn over it (never hidden)
  drawCounter();
  // particles
  ctx.save();ctx.globalCompositeOperation='lighter';
  for(const p of S.parts){const t=gt-p.t0,k=1-t/p.life;ctx.globalAlpha=k;ctx.fillStyle=p.c2?lerpC(p.c,p.c2,t/p.life):p.c;ctx.fillRect(p.x+p.vx*t*30,p.y+p.vy*t*30+p.g*t*t*300,p.r,p.r)}
  ctx.restore();
  drawHelp();
  ctx.globalAlpha=1;ctx.restore();ctx.restore();
  // vignette & hurt flash
  const vg=ctx.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.9);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
  if(S.cine)cineOverlay();
  if(S.rings)for(const r of S.rings){const u=1-r.life/SHOCK.ringLife;ctx.save();ctx.translate(0,ACT_DY[ph]);ctx.globalAlpha=1-u;ctx.strokeStyle=r.c;ctx.lineWidth=5*(1-u)+1;ctx.beginPath();ctx.arc(r.x,r.y,18+120*u,0,Math.PI*2);ctx.stroke();ctx.restore()}
  if(S.flashHit>0){ctx.fillStyle=`rgba(255,255,255,${S.flashHit})`;ctx.fillRect(0,0,W,H)}
  if(S.mode==='play'&&gt-S.roarT<.35){ctx.fillStyle=`rgba(230,250,245,${.3*(1-(gt-S.roarT)/.35)})`;ctx.fillRect(0,0,W,H)}
  const hk=gt-S.hurtT;if(hk<.3){ctx.fillStyle=`rgba(255,40,30,${.25*(1-hk/.3)})`;ctx.fillRect(0,0,W,H)}
  if(S.mode==='ko'){const k=gt-S.koT;if(k<.5){ctx.fillStyle=`rgba(255,255,255,${.5*(1-k/.5)})`;ctx.fillRect(0,0,W,H)}}
}

