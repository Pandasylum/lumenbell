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
/* volley (phase I): every piece dodged in the volley is drawn into the lantern of the Watcher's staff, which charges visibly (halo `halo` = [base, per piece] px, one gold mote
   per piece orbiting it, a ring at each arrival); once the series is clean, ALL of them leave the lantern together (same window as the other ripostes: CNT2) for the Voice's face,
   which cracks like a mirror (`n` cracks of `len` px, fading over the end of the riposte, from `fade`). If the series fails the charge goes out (`fadeOff` s).
   Damage, windows and timing are untouched: only the drawing. FRZ: PROVISIONAL, to tune by eye. */
const FRZ={glide:.35,size:13,halo:[26,8],cap:8,ring:.3,n:9,len:62,fade:.72,fadeOff:.4};
const frzLamp=()=>({x:S.orbX||HX+40,y:S.orbY||HY-40});
/* a dodged piece of a volley is sucked into the lantern (called by success, phase II) */
function frzAdd(th){if(!(th.k==='orb'||th.k==='back')||!th.pat||th.pat.spell!=='volley')return;const L=S.frz||(S.frz=[]);L.push({t:gt,i:L.length})}
/* one golden piece (a small shard turned towards where it goes), halo included */
function frzPiece(x,y,s,ang,al,gold){
  glowC(x,y,s*2.6,'255,214,120',.75*al*gold);if(gold<1)glowC(x,y,s*2.2,'190,150,255',.55*al*(1-gold));
  ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.globalAlpha*=al;ctx.fillStyle=gold>.5?'#ffe9a6':'#d8caff';ctx.beginPath();ctx.moveTo(0,-s*1.5);ctx.lineTo(s*.6,-s*.15);ctx.lineTo(s*.2,s*1.2);ctx.lineTo(-s*.7,s*.2);ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(255,255,244,.9)';ctx.beginPath();ctx.moveTo(0,-s*1.1);ctx.lineTo(s*.25,-s*.1);ctx.lineTo(-s*.2,s*.1);ctx.closePath();ctx.fill();ctx.restore()}
/* the charge of the lantern: halo that grows with the pieces taken in, motes in orbit, a ring at each arrival (al = 0..1) */
function frzCharge(lp,n,al,L){if(al<=0)return;const Z=FRZ,c=Math.min(n,Z.cap);
  glowC(lp.x,lp.y,Z.halo[0]+Z.halo[1]*c,'255,214,120',al*Math.min(.85,.2+.09*c));
  for(let j=0;j<c;j++){const a=gt*1.8+j*2.4,r=15+(j%3)*3.5;glowC(lp.x+Math.cos(a)*r,lp.y+Math.sin(a)*r*.8,6,'255,236,170',al*.9)}
  if(L)for(const q of L){const u=(gt-q.t-Z.glide)/Z.ring;if(u>=0&&u<1){ctx.strokeStyle=`rgba(255,236,170,${al*.8*(1-u)})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(lp.x,lp.y,10+22*u,0,Math.PI*2);ctx.stroke()}}}
/* the pieces on their way to the lantern, and its charge (drawOrbs); hidden once the riposte lets them go; fades if the series fails */
function frzDraw(){const L=S.frz;if(!L||!L.length||S.mode!=='play')return;
  if(S.cnt&&S.cnt.k===2&&S.cnt.spell==='volley'&&(gt-S.cnt.t)/S.cnt.dur>=CNT2.from)return;
  const off=S.frzOff==null?1:clamp(1-(gt-S.frzOff)/FRZ.fadeOff,0,1);if(off<=0)return;
  const c=hitPt(),lp=frzLamp();let n=0;
  for(const q of L){const u=clamp((gt-q.t)/FRZ.glide,0,1);
    if(u<1){const e=eout(u),o=bz(c,{x:lerp(c.x,lp.x,.5),y:Math.min(c.y,lp.y)-34},lp,e);frzPiece(o.x,o.y,FRZ.size*(1-.5*u),Math.atan2(lp.y-c.y,lp.x-c.x)+Math.PI/2,off,.4+.6*u)}else n++}
  frzCharge(lp,n,off,L)}
/* the Voice's face cracks like a mirror: radial cracks with a branch, white with a gold edge, growing with g (0..1) */
function voiceCrack(V,g,al){if(g<=0||al<=0)return;ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  for(let i=0;i<FRZ.n;i++){const a=i/FRZ.n*Math.PI*2+criH(i,7)*.5,L=FRZ.len*(.55+criH(i,8)*.6)*eout(g),m=[V.x,V.y],P=[m];
    for(let k=1;k<=3;k++){const r=L*k/3,w=(criH(i,10+k)-.5)*.5;P.push([V.x+Math.cos(a+w)*r,V.y+Math.sin(a+w)*r*1.25])}
    criLn(P,`rgba(255,214,120,${.5*al})`,4);criLn(P,`rgba(255,255,244,${.95*al})`,1.6);
    if(i%2===0){const b=P[2],a2=a+(i%4?.7:-.7),L2=L*.35;criLn([b,[b[0]+Math.cos(a2)*L2,b[1]+Math.sin(a2)*L2*1.25]],`rgba(255,255,244,${.8*al})`,1.1)}}
  ctx.restore()}
/* volley: the golden pieces leave the lantern of the staff all together and strike her face; it cracks like a mirror */
function counterVolley(k){
  const p=voicePos(0),V={x:p.x,y:p.y-84},A=hitPt(),L=S.frz||[],e=(k-CNT2.from)/(CNT2.to-CNT2.from);
  if(k>CNT2.from&&k<CNT2.to){
    const lp=frzLamp(),m0={x:lerp(lp.x,V.x,.5),y:lerp(lp.y,V.y,.5)},v=e*CNT2.reach;
    if(L.length){   // all at once, from the lantern, each by its own curve; the charge goes out as they leave
      frzCharge(lp,L.length,1-clamp(v*1.5,0,1));
      L.forEach(q=>{if(v>0&&v<1){const o=bz(lp,{x:m0.x,y:m0.y+[-70,40,-130,-20,60,-100,10,-50][q.i%8]*.8},V,v);frzPiece(o.x,o.y,FRZ.size,Math.atan2(V.y-o.y,V.x-o.x)+Math.PI/2,1,1)}});
      if(v>=1)faceRing(V,v)}
    else{   // no piece kept (never expected after a clean series): the three orbs of before
      glowC(S.orbX,S.orbY,40,'255,230,160',.7*(1-e));
      [[-70,0],[40,.14],[-130,.28]].forEach(([dy,r])=>{const v2=e*CNT2.reach-r;
        if(v2>0&&v2<1){const q=bz(A,{x:lerp(A.x,V.x,.5),y:lerp(A.y,V.y,.5)+dy*.8},V,v2);glowC(q.x,q.y,50,'255,246,204',.95);ctx.fillStyle='#fff6cc';ctx.beginPath();ctx.arc(q.x,q.y,15,0,Math.PI*2);ctx.fill()}
        else faceRing(V,v2)})}
    counterImpact(V,e)}
  if(L.length)voiceCrack(V,clamp((e*CNT2.reach-1)/.45,0,1),1-clamp((k-FRZ.fade)/(1-FRZ.fade),0,1))}
/* rain: the fragments stand up again, gold, and plant themselves in her mirror-face */
function counterRain(k){
  if(!(k>CNT2.from&&k<CNT2.to))return;
  const e=(k-CNT2.from)/(CNT2.to-CNT2.from),p=voicePos(0),V={x:p.x,y:p.y-84},A=hitPt(),m0={x:lerp(A.x,V.x,.5),y:lerp(A.y,V.y,.5)};
  [[-90,-120],[20,150],[-170,-30],[110,-150]].forEach(([dx,dy],i)=>{const v=e*CNT2.reach-i*.15*.8,Gp={x:lerp(A.x,V.x,.2+i*.2),y:GY-8};   // they rise from the floor (not from the Watcher: the volley's orbs do)
    if(v>0&&v<1){const q=bz(Gp,{x:Gp.x+dx*.3,y:m0.y+dy},V,v);glowC(Gp.x,Gp.y,40*(1-v),'255,240,170',.8*(1-v));ctx.fillStyle=`rgba(255,240,170,${.6*(1-v)})`;ctx.fillRect(Gp.x-3,Gp.y-90*(1-v),6,90*(1-v));glowC(q.x,q.y,34,'255,246,204',.9);ctx.save();ctx.translate(q.x,q.y);ctx.rotate(v*9+i);ctx.fillStyle='#fff2b8';
      ctx.beginPath();ctx.moveTo(0,-26);ctx.lineTo(11,-3);ctx.lineTo(3,20);ctx.lineTo(-11,4);ctx.fill();ctx.restore()}
    else faceRing(V,v)});
  counterImpact(V,e)}
function counterWail(k){
  if(!(k>CNT2.from&&k<CNT2.to))return;
  const e=(k-CNT2.from)/(CNT2.to-CNT2.from),vp=voicePos(0),V={x:vp.x,y:vp.y-84},bx=S.orbX+24,by=S.orbY-30,u=Math.min(1,e*CNT2.reach),env=1-e;
  // the little bell of the staff swings and rings (gold body, ring of sound at the bell)
  glowC(bx,by,34,'255,226,150',.5*env);
  ctx.save();ctx.translate(bx,by);ctx.rotate(Math.sin(gt*55)*.45*env);ctx.fillStyle=`rgba(255,236,170,${.35+.65*env})`;
  ctx.beginPath();ctx.moveTo(-9,6);ctx.quadraticCurveTo(-9,-8,0,-10);ctx.quadraticCurveTo(9,-8,9,6);ctx.closePath();ctx.fill();ctx.fillRect(-1.5,6,3,3);ctx.restore();
  for(let i=0;i<2;i++){const q=(e*2.2+i*.5)%1;ctx.strokeStyle=`rgba(255,236,170,${.5*(1-q)*env})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(bx,by,10+26*q,0,Math.PI*2);ctx.stroke()}
  // the echo of the bell rises to her face, each wave larger than the last (ECHO_N waves, the last one arrives at the usual hit moment)
  const ang=Math.atan2(V.y-by,V.x-bx),ECHO_N=5,TR=.45,dx=V.x-bx,dy=V.y-by;
  ctx.save();ctx.translate(bx,by);ctx.rotate(ang);
  for(let i=0;i<ECHO_N;i++){const w=clamp((u-i*(1-TR)/(ECHO_N-1))/TR,0,1);if(w<=0||w>=1)continue;
    const sz=1+i*.32,R=(18+34*w)*sz,ry=(26+120*w)*sz,x=Math.hypot(dx,dy)*eout(w)-R*.4,al=(1-w*.55)*(.55+.45*i/(ECHO_N-1));
    ctx.strokeStyle=`rgba(255,${226-i*6},${150-i*14},${.55*al})`;ctx.lineWidth=(11-i)*sz*.7;ctx.beginPath();ctx.ellipse(x,0,R,ry,0,-1.05,1.05);ctx.stroke();
    ctx.strokeStyle=`rgba(255,250,226,${al})`;ctx.lineWidth=2.2*sz;ctx.stroke()}
  ctx.restore();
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
/* riposte of the echo rage (phase I): charge at the lantern, silence, surge, then a gold circle that breaks the two reflections
   and strikes the Voice at the usual hit moment, with the apotheosis on her. Same window and same hit as every riposte. */
const ECHO_K={charge:[0,.12],surge:[.18,.22],end:.95};
function counterEcho(k){
  const L={x:S.orbX,y:S.orbY},vp=voicePos(0),V={x:vp.x,y:vp.y-84},kh=CNT2.from+(CNT2.to-CNT2.from)/CNT2.reach,E=ECHO_K;
  chargeFx(k,E.charge[0],E.charge[1],L.x,L.y,.55);   // then silence up to the surge: nothing moves
  const s=(k-E.surge[0])/(E.surge[1]-E.surge[0]);if(s>0&&s<1){const r=40+560*eout(s);ctx.strokeStyle=`rgba(255,226,140,${1-s})`;ctx.lineWidth=18*(1-s)+2;ctx.beginPath();ctx.arc(L.x,L.y,r,0,Math.PI*2);ctx.stroke();glowC(L.x,L.y,300*(1-s)+40,'255,248,225',1-s)}
  if(k>CNT2.from&&k<CNT2.to){
    const e=(k-CNT2.from)/(CNT2.to-CNT2.from),q=clamp((k-CNT2.from)/(kh-CNT2.from),0,1),al=1-e*.8,D=Math.hypot(V.x-L.x,V.y-L.y);
    ctx.strokeStyle=`rgba(255,200,90,${.3*al})`;ctx.lineWidth=20*(1-e)+4;ctx.beginPath();ctx.arc(L.x,L.y,D*eout(q),0,Math.PI*2);ctx.stroke();
    ctx.strokeStyle=`rgba(255,240,180,${al})`;ctx.lineWidth=6*(1-e)+2;ctx.stroke();
    goldLine([L,{x:lerp(L.x,V.x,eout(q)),y:lerp(L.y,V.y,eout(q))}],5*(1-e)+2,al);
    [1,2].forEach(i=>{const p=voicePos(i),d=Math.hypot(p.x-L.x,p.y-L.y);
      const bq=1-Math.pow(1-Math.min(.98,d/D),1/3),kk=CNT2.from+(kh-CNT2.from)*Math.min(bq,.9),f=clamp((k-kk)/.14,0,1);
      if(f<=0){glowC(p.x,p.y-40,70,'176,124,255',.5)}
      else{for(let j=0;j<8;j++){const a=j*.8+i,r0=10+60*f,r1=r0+30*(1-f);ctx.strokeStyle=`rgba(255,244,200,${1-f})`;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(p.x+Math.cos(a)*r0,p.y-40+Math.sin(a)*r0);ctx.lineTo(p.x+Math.cos(a)*r1,p.y-40+Math.sin(a)*r1);ctx.stroke()}glowC(p.x,p.y-40,90*(1-f)+20,'255,236,170',.8*(1-f))}});
    counterImpact(V,e)}
  apotheoseFx(k,kh,E.end,V.x,V.y,true)}
/* riposte of the mirror dance (phase I final assault, rage): same charge and same apotheosis as the echo, between them one gold ray
   that bounces from mirror to mirror of the hall before it strikes the Voice (maquette: RIP Chœur des reflets) */
function counterDance(k){
  const c=S.cnt,L={x:S.orbX,y:S.orbY},vp=voicePos(0),V={x:vp.x,y:vp.y-84},kh=CNT2.from+(CNT2.to-CNT2.from)/CNT2.reach,E=ECHO_K;
  if(!c.mi4)c.mi4=mirrorPick(4,HX+150,860);
  chargeFx(k,E.charge[0],E.charge[1],L.x,L.y,.55);
  if(k>CNT2.from&&k<CNT2.to){
    const e=(k-CNT2.from)/(CNT2.to-CNT2.from),al=1-e*.7,M=c.mi4.map(shardPos).sort((a,b)=>a.x-b.x);
    // the shot bounces on every mirror picked (up to 4), one segment each in equal time so each bounce is read, then strikes the face
    const pts=[L,...M,V],n=pts.length-1,h=clamp(e*CNT2.reach,0,1)*n,si=Math.min(n-1,Math.floor(h)),q=h-si;
    const part=[pts[0]];for(let i=1;i<=si;i++)part.push(pts[i]);part.push({x:lerp(pts[si].x,pts[si+1].x,q),y:lerp(pts[si].y,pts[si+1].y,q)});
    goldLine(part,6*(1-e*.6)+2,al);const hd=part[part.length-1];glowC(hd.x,hd.y,40,'255,246,204',.9*al);
    // each bounce: the mirror lights up, a flare, two rings and a short spray of sparks that fade over the next segment
    for(let i=1;i<n;i++){const t=h-i;if(t<0)continue;const f=clamp(1-t/1.1,0,1);if(f<=0)continue;const m=pts[i];
      glowC(m.x,m.y,46+40*(1-f),'255,244,190',.95*f);ctx.fillStyle=`rgba(255,250,226,${.9*f})`;ctx.beginPath();ctx.moveTo(m.x,m.y-20);ctx.lineTo(m.x+9,m.y);ctx.lineTo(m.x,m.y+20);ctx.lineTo(m.x-9,m.y);ctx.fill();
      for(let j=0;j<2;j++){const r=clamp(t*2.2-j*.25,0,1);ctx.strokeStyle=`rgba(255,246,204,${(1-r)*f})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(m.x,m.y,14+46*r,0,Math.PI*2);ctx.stroke()}
      for(let j=0;j<6;j++){const a=j*1.047+i,d=14+34*clamp(t*2,0,1);ctx.fillStyle=`rgba(255,246,204,${f})`;ctx.fillRect(m.x+Math.cos(a)*d-1.5,m.y+Math.sin(a)*d-1.5,3,3)}}
    counterImpact(V,e)}
  apotheoseFx(k,kh,E.end,V.x,V.y,true)}
/* riposte of the Cry (phase I rage 1): same charge and same apotheosis as the echo, between them the shout sent back, gold rings from the Watcher to the face
   (no flash on the reflections: that one stays the Echoes') */
function counterCri(k){
  const L={x:S.orbX,y:S.orbY},vp=voicePos(0),V={x:vp.x,y:vp.y-84},kh=CNT2.from+(CNT2.to-CNT2.from)/CNT2.reach,E=ECHO_K;
  chargeFx(k,E.charge[0],E.charge[1],L.x,L.y,.55);
  if(k>CNT2.from&&k<CNT2.to){
    const e=(k-CNT2.from)/(CNT2.to-CNT2.from),q=clamp(e*CNT2.reach,0,1),al=1-e*.6,a=Math.atan2(V.y-L.y,V.x-L.x);
    for(let j=0;j<4;j++){const u=q-j*.1;if(u<=0)continue;const r=14+u*70;ctx.save();ctx.translate(lerp(L.x,V.x,u),lerp(L.y,V.y,u));ctx.rotate(a);
      for(const[w,c]of[[10,`rgba(255,200,90,${.35*al})`],[5,`rgba(255,226,140,${al})`],[2,`rgba(255,250,226,${al})`]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.ellipse(0,0,r*.34,r,0,0,Math.PI*2);ctx.stroke()}ctx.restore()}
    counterImpact(V,e)}
  apotheoseFx(k,kh,E.end,V.x,V.y,true)}
function counterVariantFx(){
  const c=S.cnt;if(c&&c.k===1)return kingCounterFx(c);
  if(!c||c.k!==2)return;const k=(gt-c.t)/c.dur;
  if(k>=CNT2.from&&!c.s1){c.s1=1;if(c.spell==='wail')MUSIC.fx('bellChime')}
  if(c.spell==='rain'&&!c.s2&&(k-CNT2.from)/(CNT2.to-CNT2.from)>=1/CNT2.reach){c.s2=1;MUSIC.fx('glints')}}
function drawCounter(){
  if(!S.cnt)return;const k=(gt-S.cnt.t)/S.cnt.dur;ctx.save();ctx.globalCompositeOperation='lighter';
  if(S.cnt.k===1)counterKing(k);   // one counter per spell of the Elder (64-prologue.js)
  else if(S.cnt.k===2){
    /* phase I riposte, one variant per spell (same window and same hit moment, only the drawing and the sound change):
       volley = the blocked orbs fly back in gold; rain = the fragments plant themselves in her face; dance = a ray bouncing between two mirrors;
       wail = the bell of the staff rings and sends a light wave that unsettles the Voice and calms the despair */
    const sp=S.cnt.spell;
    if(sp==='rain')counterRain(k);else if(sp==='wail')counterWail(k);else if(sp==='echo')counterEcho(k);else if(sp==='cri')counterCri(k);else if(sp==='dance')counterDance(k);
    else counterVolley(k)}
  else if(S.cnt.k===3)counter3(k);   // 40-boss-drowned-beacon.js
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
  if(S.cine&&ph===1&&S.cine.k==='in'){const c=CA.cam(gt-S.cine.t0);if(c.z>1){ctx.translate(W/2,H/2);ctx.scale(c.z,c.z);ctx.translate(-c.vx,-c.vy)}}   // maquette A15: the view pulls back from the hatch
  if(S.cine&&ph===3&&S.cine.k==='in'){const C=CINE_P3,z=1+(C.revealZ-1)*(1-eio(clamp((gt-S.cine.t0)/C.reveal,0,1)));if(z>1){ctx.translate(C.revealX,C.revealY);ctx.scale(z,z);ctx.translate(-C.revealX,-C.revealY)}}
  if(S.cine&&ph===3&&S.cine.k==='out'){const C=CINE_P3,z=1+(C.zoomZ-1)*eio(clamp((gt-S.cine.t0-C.zoom)/C.zoomD,0,1));if(z>1){const cx=BELL_REST.x-20,cy=GY-40;ctx.translate(cx,cy);ctx.scale(z,z);ctx.translate(-cx,-cy)}}
  [bg1,bg2,bg3][ph-1]();
  ctx.save();ctx.translate(0,ACT_DY[ph]);
  if(S.cine)cineBoss();
  else{const rc=(S.mode==='play'||S.mode==='ko')?S.recoil*SHOCK.recoilPx:0,hk=gt-(S.bossHurtT==null?-9:S.bossHurtT),hu=hk>=0&&hk<SHOCK.hurt?Math.sin(Math.PI*hk/SHOCK.hurt):0;
    const body=f=>{if(!rc&&!hu){f();return}const c=bossCore();ctx.save();ctx.translate(c.x+rc,GY);ctx.rotate(hu*.035);ctx.translate(-c.x,-GY);f();ctx.restore()};
    if(ph===1){body(drawBoss1);drawRust()}
    else if(ph===2){body(drawBoss2)}
    else if(S.form===2)body(drawEclGame);else if(P3DA.ok()){if(S.mode==='ko'){beaconHide();body(drawBoss3)}else body(P3DA.tour);P3DA.fx()}else{beaconHide();body(drawBoss3);drawBeacon();drawBeaconFx()}}
  if(S.mode!=='dead'||gt-S.deadT<.6){ctx.save();ctx.translate(S.heroDX||0,S.heroDY||0);drawHero();ctx.restore()}
  else{ell(HX,GY+2,30,6,'rgba(0,0,0,.45)');ctx.save();ctx.translate(HX,GY);ctx.rotate(-Math.PI/2*.9);ctx.translate(-HX,-GY);heroShape(HX,GY,'down',{},.3);ctx.restore()}
  if(ph===1){CA.rim();finishFall()}
  if(S.post){const f=S.post;S.post=null;f()}
  if(ph===2)hatchRing();
  if(ph===2){mirrorFloor();if(S.cine&&S.cine.k==='out')sinkGlow(gt-S.cine.t0);if(S.cine&&S.cine.k==='in')CV.ripple(gt-S.cine.t0,voicePos(0))}
  if(ph===2)drawOrbs();
  if(ph===1&&!S.cine){drawRustHaze();drawToll();drawKingFx()}   // the veil covers the Watcher too; the attacks are drawn over it (never hidden)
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

