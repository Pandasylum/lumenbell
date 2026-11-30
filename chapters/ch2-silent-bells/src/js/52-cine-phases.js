/* ---------- cinematics: phase entries and exits ---------- */
const CINE_LEN={1:{in:8.9,out:7.8},2:{in:4.8,out:7.4},3:{in:13.8,out:12.8,p2:7.4}};
/* beats inside the cinematics (s): phase I end (internal 2): the lantern drops at `drop`, touches the water after `fall`,
   sinks `depth` units in `sink`; the hatch opens at `hatch`. Phase II entry (internal 1): the King hauls the anchor off the
   floor by its chain (`haul`) and slings it on his back (`lift`, until `slung`); before that the Watcher drops through the hatch of the ceiling and the camera pulls back (`desc` s, CINE_A). Phase II end: the set stays as in the fight; the pieces fall (CINE_A.fallen).
   Phase III entry: the Watcher already stands in the open hull; the camera starts close on him (`revealZ`, on (`revealX`,
   `revealY`)) and pulls back over `reveal` s. Phase III end: the camera closes in on the bell from `zoom` over `zoomD`, up to `zoomZ`. */
const CINE_P1={drop:3.1,fall:.65,sink:3.2,depth:70,hatch:5.5,snap:.45,dim:3.8,dimD:1.1};
/* Phase I cinematics, drawing of maquette A13 (docs/decisions/da/maquette-a13-voix.html); the instants are the maquette's, the game's own beats (CINE_P1) are unchanged.
   Entry: the fragments of the great mirror come from the hall mirrors (`born`: start, stagger between fragments, travel), the violet cracks run (`crack`),
   it bursts at `go` (fragments fly off for `goD`) and the Voice unfolds (`birth`); the water shows the keeper late (`lag`: fade in / out) and rings at `ripple`.
   Death: the mirrors of the hall go out one by one from `die.t` (stagger, duration, order of the mirrors), the Voice comes apart from `undo.t`.
   Poses of the Voice = keys [instant, value] smoothed, as maquette poseVoixT (angles in rad, x / y in px at the maquette's scale). */
const CINE_V={born:{t:.9,step:.055,d:.8,go:2.4,goD:1.3},crack:{t:1.9,d:.5},lum:{t:1.2,d:1.2,off:.6},
  lit:{step:.07,d:.3,dimT:2.6,dimD:1,dim:.82,keep:.18},birth:{t:2.4,d:.7,from:.55},rings:{t:3.05,d:1.15},
  lag:{on:3.35,onD:.3,off:4.15,offD:.35,ripple:4.1,rippleD:.7},
  die:{t:3.9,step:.18,d:.28,off:.78,order:[6,10,12,9,1,11,5,4,7,0,8,13,3,2,14,15]},undo:{t:3.15,d:1.35,fadeT:3.5,fadeD:1,gone:3.2,goneD:1.4},ko:{blend:.45}};   // ko.blend: the Voice's pose at the final blow melts into the cinematic's over this time
const VPOSE_IN={bg:[[2.4,-1.0],[2.7,-1.1],[3.05,.55],[3.35,.32],[3.9,.3],[4.6,0]],bd:[[2.4,.5],[2.75,.6],[3.1,-.75],[3.5,-.5],[3.9,-.5],[4.6,0]],
  serre:[[2.6,-1],[3.05,1.3],[3.9,.9],[4.6,0]],tete:[[2.4,-.55],[2.85,-.6],[3.12,.3],[3.4,.18],[3.9,.2],[4.5,0]],
  buste:[[2.4,-.2],[2.8,-.23],[3.15,.1],[3.5,.03],[4.5,0]],vent:[[2.4,.7],[3,.4],[3.15,1],[3.9,.8],[4.7,0]],
  y:[[2.4,45],[2.8,40],[3.15,-7],[3.6,0]],choc:[[2.9,0],[3.15,1],[3.9,.7],[4.4,0]]};
const VPOSE_OUT={bg:[[.3,0],[.9,.45],[1.4,.6],[1.72,-.35],[2.15,1.0],[3.05,1.1],[3.25,-.5],[4.4,-.9]],bd:[[.3,0],[.9,-.3],[1.4,-.5],[1.72,.7],[2.15,-2.25],[3.05,-2.4],[3.25,-1.2],[4.4,-.6]],
  serre:[[.4,0],[1.4,1],[1.72,1.4],[2.2,-.6],[3.05,-.9],[3.25,1.6]],tete:[[.4,0],[1,-.2],[1.72,-.3],[1.95,.42],[3.05,.5],[3.2,.75]],
  buste:[[.4,0],[1.3,.09],[1.72,-.2],[1.95,.16],[3.05,.2],[3.2,.3]],x:[[.5,0],[1.3,18],[1.72,-40],[1.95,22],[3.1,28]],y:[[.5,0],[1.3,-6],[1.72,14],[2.4,6],[3.1,-4],[4.4,60]],
  vent:[[.4,0],[1.4,.5],[1.75,.8],[2.4,1.4],[3.1,2],[4.4,1]],choc:[[1.72,0],[1.9,1]]};
const CINE_P2={haul:4.0,lift:4.35,slung:5.85,slam:1.0,title:7.4,desc:1.8};
/* Phase II cinematics, drawing of maquette A15 (docs/decisions/da/maquette-a15-ancien.html). The game's beats (CINE_P2, CINE_LEN) are unchanged: the maquette's instants
   (seconds of its own 7.8 s entry) are laid on them. Entry: `len` = maquette seconds of the fall + pull-back, played over CINE_P2.desc; `fade` black-in; `fall` the Watcher drops
   (start, duration, height in px); `cam` pull-back (start, duration, zoom, view centre at the start); `suit` the view follows him; `land` he lands; `leaf` the hatch leaf opens, then
   shuts behind him and stays shut (rule of 30 Nov 2026, docs/decisions/2026-11-30-c2-trappe-p2.md); `sol` / `dos` the anchor lying on the floor / on the back (x from the King's
   centre, y from the floor, angle, scale, squash); `hand` haul: maquette instants [crouch, lift, slung, end] laid on [haul, lift, slung, slung + rec]; `shadow` the shadow of the
   tentacles on the hull (start, fade in / hold / out in s).
   Death: pieces that fall off the body and stay on the floor [fall instant, duration, x from the King's centre, y from the floor, angle, scale] (x, y: centre of the piece). */
const CINE_A={len:2.7,fade:.5,fall:{t:.5,d:1.15,h:392},cam:{t:1,d:1.7,z:1.75,vx:270,vy:154},suit:{t:.7,d:1.1},land:{t:1.65,d:.8},leaf:{open:[0,.55],shut:[1.3,.45]},
  sol:{x:-168,y:30,r:1.17,s:.8,q:.27},dos:{x:20,y:-190,r:0,s:1,q:1},hand:[3.7,4.25,5.75,6.3],rec:.55,shadow:{t:4.5,fi:.35,hold:1.0,fo:.35,grow:.9},
  fallen:{harp:[3.0,.55,-250,20,1.0,.95],ep0:[3.5,.55,-146,34,-1.62,.9],ep1:[4.0,.55,186,36,1.68,.9],armLow:[4.4,.5,-60,52,1.2,1],armUp:[4.55,.5,-4,24,.7,1],fist:[5.15,.5,78,50,-1.35,.9]},
  /* death of phase II: the impacts of the Elder's pieces (the anchor planting, then the six pieces in the order they land) grow one after the other; row = [shake, white flash (x .55), glow radius, glow opacity, dust width, sparks, shock ring radius].
     The last one (the fist, held back: it lands `hold` s after the previous one, the screen darkening meanwhile up to `dim`) is far above the others. */
  boom:[[6,0,70,.3,90,8,90],[8,0,85,.4,100,12,110],[10,.06,100,.5,115,16,130],[12,.1,115,.58,130,22,150],[15,.14,130,.66,145,28,175],[18,.2,150,.75,160,36,200],[36,1.7,400,1,340,120,760]],hold:{dim:.45}};
const CINE_P3={zoom:9.4,zoomD:2.6,zoomZ:2.1,reveal:3.2,revealZ:1.7,revealX:HX,revealY:GY-60,
  /* entry, first beam (it crosses the Watcher at about 12.7 s): the lantern pulses from `pulse` (the press), the dome is held from `on` to `off` (s of the cinematic) */
  guard:{pulse:11.5,on:11.95,off:13.2}};
/* the Watcher shows the gesture in the entry of phase III: pulse of the lantern then held dome while the beam passes (nothing is drawn after `off`) */
function cineGuard(t){const G=CINE_P3.guard,on=t>=G.on&&t<G.off;S.holding=on;S.domeT0=on?(S.domeT0==null?gt:S.domeT0):null;
  S.pulse=t>=G.pulse&&t<G.off?.5-.5*Math.cos(2*Math.PI*PULSE_FX.freq*(t-G.pulse)):0}
function once(k){if(S.cineDone[k])return false;S.cineDone[k]=1;return true}
function resetCine(s){s.hatchK=0;s.hatchSnap=0;s.lampDim=0;s.ripT=0;s.cine=null;s.zapT=0;s.walkLegs=null;s.bodyBob=0;s.impT=0;s.heroPose=null;s.ghost=0;s.noAnchor=false;s.noFace=false;s.vPose=null;s.lagRef=null;s.omit=null;s.flashA=null;s.cineBras=null;s.p2Open=0;s.heroDX=0;s.heroDY=0;s.tfT=null;s.threats=[];s.pat=null;s.holding=false;s.domeT0=null;s.pulse=0;s.cineDone={}}
function fadeAll(a,c){if(a<=0)return;ctx.fillStyle=`rgba(${c||'0,0,0'},${clamp(a,0,1)})`;ctx.fillRect(0,0,W,H)}
/* chapter colours (docs/CH2-SPEC.md): II tide turquoise, III roots moss green leaning yellow */
const CH_COL=LB.CH_COL;   // table commune (shared/js/24-cine.js)
/* title card of a cinematic: `cap` = cap height of the name (× its font size), `gap` = space between the eyebrow and the name (px) */
const TITLE_T={cap:.78,gap:14};
function title(t,t0,eye,name,col,ncol){if(t<t0)return;const a=clamp((t-t0)/.5,0,1);ctx.save();ctx.globalAlpha=a;ctx.textAlign='center';
  // the name first (its size may shrink to fit), then the eyebrow above it: its baseline clears the cap height of the name (TITLE_T.cap) whatever the size
  ctx.font='800 64px '+LB.FONT.display;let fs=64;{const mw=ctx.measureText(name.toUpperCase()).width;if(mw>W-120){fs=Math.floor(64*(W-120)/mw);ctx.font=`800 ${fs}px ${LB.FONT.display}`}}
  const y=H*.42+(1-a)*8;ctx.fillStyle='rgba(0,0,0,.7)';ctx.fillText(name.toUpperCase(),W/2+3,y+3);ctx.fillStyle=ncol||'#f4eee4';ctx.fillText(name.toUpperCase(),W/2,y);
  ctx.font='700 16px '+LB.FONT.body;ctx.fillStyle=col;ctx.fillText(eye.toUpperCase().split('').join(String.fromCharCode(8202)),W/2,y-fs*TITLE_T.cap-TITLE_T.gap);
  ctx.fillStyle=col;ctx.fillRect(W/2-60*a,H*.42+18,120*a,3);ctx.restore()}
const FALL=(()=>{const R=mulberry(91);let rank=0;const ids=TOWER.map((p,i)=>i).filter(i=>!FIXED(TOWER[i].k)).sort((a,b)=>TOWER[a].e.y-TOWER[b].e.y);
  const out={};ids.forEach(i=>{const p=TOWER[i],dir=rank%2?1:-1;let x=clamp(p.e.x+dir*(50+rank*20)+(R()-.5)*20,380,945),y=GY-13,r=(R()-.5)*.5;
    if(p.k==='sbell'){y=GY-34;r=dir*Math.PI/2}else if(p.k==='seg'){y=GY-10;r=(R()-.5)*.3}else if(p.k==='head'){x=470;y=GY-38;r=-Math.PI/2}
    out[i]={x,y,r,ft:2.2+rank*.22};rank++});return out})();

