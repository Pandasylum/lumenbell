/* ---------- Form II gameplay: L'Éclaté ---------- */
/* Last assault of form II (implode): provisional values. charge = pieces converge to the core from t0 to tb (pull = share of the way), glow floor/rise, growing tremor (shake px, rumble screen), quiet = still instant before the blast, squeeze = contraction of the core;
   blast at tb: wave reaches the Watcher (reach x distance, in waveT of the 1.1 s), flash, spray. No timing change (ta, tb unchanged). */
const IMPLODE_FX={pull:.97,glowMin:.35,shake:3,rumble:6,quiet:.18,squeeze:.25,reach:1.15,waveT:.55,flashT:.2,sprayN:50,sprayV:13,shake2:14};
function drawP(k,x,y,r,heat,sc){ctx.save();ctx.translate(x,y);ctx.rotate(r||0);if(sc)ctx.scale(sc,sc);PDRAW[k](heat==null?.85:heat);ctx.restore()}
function tent(x0,y0,cx1,cy1,cx2,cy2,x1,y1,w,on){ctx.lineCap='round';ctx.strokeStyle='rgba(4,20,26,.9)';ctx.lineWidth=w+3;ctx.beginPath();ctx.moveTo(x0,y0);ctx.bezierCurveTo(cx1,cy1,cx2,cy2,x1,y1);ctx.stroke();
  ctx.strokeStyle=`rgba(111,232,255,${.55*on+.15})`;ctx.lineWidth=w*.45;ctx.stroke();
  for(let d=1;d<6;d++){const t=d/6,m=1-t;ell(m*m*m*x0+3*m*m*t*cx1+3*m*t*t*cx2+t*t*t*x1,m*m*m*y0+3*m*m*t*cy1+3*m*t*t*cy2+t*t*t*y1,1.6,1.6,`rgba(200,255,255,${.5*on})`)}}
function base(){ell(LX,GY+8,160,18,'#050e12');for(const r of RIBS){ctx.strokeStyle='#0a1418';ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(r.x,GY+4);ctx.quadraticCurveTo(r.x+r.l*10,GY-r.h,r.x+r.l*26,GY-r.h*.9);ctx.stroke()}}
const RINGS=TOWER.map((p,i)=>p.k==='ring'?i:-1).filter(i=>i>=0);
function P3b(stage,f,b,final,rage){
  const T=[],BF=BEACON_FX,Q=PD(),TL=Q.tell;let t=b,sp='';   // TL: x on the warning times (PHARE_DIFF)
  const ring=n=>{const t0=t;for(let i=0;i<n;i++){const s=t0+i*.34*f;S.ringNext=((S.ringNext||0)+1)%6;T.push({k:'ring',t0:s,tl:s+.5*TL*f,ti:s+(.5*TL+.45)*f,ri:S.ringNext})}t=t0+(n-1)*.34*f+1.35*f;sp='ring'};
  // the anchor: a sweep (hold), the Watcher releases, the chain rings as the anchor lifts, then the blow (tap): "hold... release... tap"
  const moon=()=>{const A=BF.anchor,ts=t+.9*TL*f,D=1.25*f,e=ts+D;T.push({k:'moon',t0:t,ts,D,ta:ts+D*((1000-(HX+90))/1080),tb:ts+D*((1000-(HX-70))/1080),hold:true});
    T.push({k:'anch',t0:e,tl:e+A.rel*f,ti:e+(A.rel+A.lift)*f,real:true});t=e+(A.rel+A.lift+.45)*f;sp='anchor'};
  // the beam played twice (there and back), `cross.dark` s of black between the two to let go
  // Hard signature (sig, Part 2 only): a bolt lands `sig.at` s after the end of the first sweep: release, tap, hold again
  const cross=sig=>{for(let i=0;i<2;i++){const ts=t+.75*TL*f,D=1.25*f;T.push({k:'lbeam',side:i?0:1,t0:t,ts,D,ta:ts+D*((940-HX-80)/1000),tb:ts+D*((940-HX+80)/1000),hold:true});
    if(sig&&!i){const Z=BF.bolt,ti=ts+D+BF.sig.at*f;T.push({k:'bolt',t0:ti-(Z.tell*TL+Z.fly)*f,tell:Z.tell*TL*f,ti,real:true,seed:Math.random(),side:Math.random()<.5?0:1})}
    t=ts+D+(i?0:Q.crossDark*f)}t+=.7*f;sp='cross'};
  // the big bell (hold): its shadow grows on the Watcher, three blows each with a visible ring
  const trap=()=>{const Z=BF.bell,span=bellSpan(Q),ta=t+Z.ta*TL*f;T.push({k:'trap',t0:t,tl:t+Z.tl*TL*f,ta,tb:ta+span*f,hold:true,blows:Q.blows,step:Z.step*f});t=ta+span*f+Z.after*f;sp='bell'};
  // the shard of the tower (hold): a glow climbs in the cracks, then the blast
  const burstOut=()=>{const Z=BF.shard,g=Z.glow*TL;T.push({k:'burst',t0:t,ta:t+g*f,tb:t+(g+Z.blast)*f,hold:true});t+=(g+Z.blast+.5)*f;sp='shard'};
  const reform=()=>{const tr=t+.9*TL*f,ts=tr+.35*f,D=1.5*f;T.push({k:'reform',t0:t,tr,ts,D,ta:ts+D*((940-HX-80)/1000),tb:ts+D*((940-HX+80)/1000),hold:true});const td=ts+D+.5*f;T.push({k:'disp',t0:ts+D,ti:td,rf:1});t=td+.7*f;sp='cross'};
  // rage, the bell storm (kept in the rotation): rings fired in turn from the two side lanterns (taps), then the trap bell (hold)
  const storm=()=>{const Q=SP.storm,N=PD().storm||Q.n;for(let i=0;i<N;i++){const s=t+i*Q.gap*f;T.push({k:'sring',side:i%2,t0:s,tl:s+Q.tl*f,ti:s+Q.ti*f,fx:'2-bells3'})}t+=(N-1)*Q.gap*f+Q.ti*f+Q.trapGap*f;
    T.push({k:'trap',t0:t,tl:t+Q.trapTl*f,ta:t+Q.trapTa*f,tb:t+Q.trapTb*f,hold:true,fx:'2-bells3'});t+=Q.trapTb*f+Q.after*f;sp='bell'};
  /* rage 1, the Gulf (refonte 1 Dec 2026, maquette SC.p4; BEACON_FX.gulf): her mouth opens and pulls (hold from ta to tb: three bells swallowed), it snaps shut at tb,
     then the three bells are spat back one by one (taps): each climbs in her body for `climb` s, flies `fly` s; the last one is the biggest */
  const gulf=()=>{const Z=BF.gulf,ta=t+Z.open*TL*f,tb=ta+Z.hold;T.push({k:'gulf',t0:t,ta,tb,hold:true});let s=tb;
    Z.spit.forEach((g,i)=>{s+=g*f;const ti=s,tl=ti-Z.fly*f;T.push({k:'spit',t0:tl-Z.climb*f,tl,ti,i,big:i===Z.spit.length-1?1:0})});t=s+Z.after*f;sp='rain'};
  /* rage 2 (Hard), Bell rain: a round of bells turns about her, thrown one by one at the rhythm of the old rain (BF.rain.pattern, Q.rain of them, each comes back to the round),
     then the round closes into a wheel of light that rolls onto the Watcher (hold from ta to tb). The big bell of the old rage 2 is gone from the rage (it stays in the rotation) */
  const bellRain=()=>{const Z=BF.rain,W_=BF.wheel;let s=t+.5*f+Z.fall*TL*f;for(let i=0;i<Q.rain;i++){T.push({k:'sbl',thr:1,ronde:1,ri:i,rn:Q.rain,t0:s-Z.fall*TL*f,tl:s-Z.fall*TL*f+.15*f,ti:s,x:HX+20});s+=Z.pattern[i%Z.pattern.length]*f}
    const tr=s+Z.back*f,ta=tr+W_.form*TL*f;T.push({k:'wheel',t0:tr,ta,tb:ta+W_.hold,hold:true,rn:Q.rain});t=ta+W_.hold+W_.after*f;sp='bell'};
  const bellWaves=bellRain;
  // rage 3, Knell: n knells at a tempo that slows down (taps), the last one is held in a bubble (the implosion) then released as a wave that breaks the bell
  // (refonte 1 Dec 2026, drawing only: she lets everything fall, rides the big bell and rings it; each knell is a ring sent to the Watcher; ride = start of the assault)
  const glas=()=>{const Z=BF.glas;let s=t+Z.pre*f,d=Z.g0;S.p4glas={a:t,back:S.p4glas?gt:null};   /* a restarted assault: the pieces still on the ground rise back from now (back) before falling again at its start */for(let i=0;i<Q.glas;i++){T.push({k:'sbl',knell:1,t0:s-Z.fall*TL*f,tl:s-Z.fall*TL*f+.1*f,ti:s,x:HX+12});s+=d*f;d*=Z.k}
    T.push({k:'implode',t0:s-d/Z.k*f+.2*f,ta:s-d/Z.k*f+1.9*f,tb:s-d/Z.k*f+2.5*f,hold:true});t=s-d/Z.k*f+3*f;sp='glas'};
  if(rage){(rage>1?bellWaves:gulf)();T.spell=sp;T.rage=rage;return T}   // T.rage : donnée seulement, pour que le contre de la Sans-Fond distingue la rage 2 (46-p3-form2-da-game.js)
  if(final){glas();T.spell=sp;return T}
  // single spells; a combo (PHARE_COMBO) chains n different ones, one counter for the whole series
  const p0=[()=>ring(Q.ring[0]),moon,trap,()=>cross(),burstOut,reform];
  const p1=[()=>ring(Q.ring[1]),moon,trap,()=>cross(),burstOut,reform,storm];
  if(Q.sig)p1.push(()=>cross(true));   // Hard signature, in the normal rotation (not in the rages)
  comboOf(stage?p1:p0,comboSize(2,stage)).forEach(fn=>fn());
  T.spell=sp;return T;
}

