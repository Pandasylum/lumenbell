/* ---------- cinematics: phase entries and exits ---------- */
const CINE_LEN={1:{in:8.9,out:7.8},2:{in:4.8,out:7.4},3:{in:13.8,out:12.8,p2:13}};   // 3:p2 : la scène de la chute du Phare (CINE_FALL, refonte du 1er décembre 2026)
/* beats inside the cinematics (s): phase I end (internal 2): the lantern drops at `drop`, touches the water after `fall`,
   sinks `depth` units in `sink`; the hatch opens at `hatch`. Phase II entry (internal 1): the King hauls the anchor off the
   floor by its chain (`haul`) and slings it on his back (`lift`, until `slung`); before that the Watcher drops through the hatch of the ceiling and the camera pulls back (`desc` s, CINE_A). Phase II end: the set stays as in the fight; the pieces fall (CINE_A.fallen).
   Phase III entry: the Watcher already stands in the open hull; the camera starts close on him (`revealZ`, on (`revealX`,
   `revealY`)) and pulls back over `reveal` s. Phase III end: the camera closes in on the bell from `zoom` over `zoomD`, up to `zoomZ`. */
const CINE_P1={drop:3.1,fall:.65,sink:3.2,depth:70,hatch:5.5,dim:3.8,dimD:1.1};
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
  fallen:{harp:[3.0,.55,-250,20,1.0,.95],ep0:[3.5,.55,-146,34,-1.62,.9],ep1:[4.0,.55,186,36,1.68,.9],armLow:[4.4,.5,-60,52,1.2,1],armUp:[4.55,.5,-4,24,.7,1],fist:[4.9,.5,78,50,-1.35,.9]}};
const CINE_P3={zoom:9.4,zoomD:2.6,zoomZ:2.1,reveal:3.2,revealZ:1.7,revealX:HX,revealY:GY-60,
  /* entry, first beam (it crosses the Watcher at about 12.7 s): the lantern pulses from `pulse` (the press), the dome is held from `on` to `off` (s of the cinematic) */
  guard:{pulse:11.5,on:11.95,off:13.2}};
/* the Watcher shows the gesture in the entry of phase III: pulse of the lantern then held dome while the beam passes (nothing is drawn after `off`) */
function cineGuard(t){const G=CINE_P3.guard,on=t>=G.on&&t<G.off;S.holding=on;S.domeT0=on?(S.domeT0==null?gt:S.domeT0):null;
  S.pulse=t>=G.pulse&&t<G.off?.5-.5*Math.cos(2*Math.PI*PULSE_FX.freq*(t-G.pulse)):0}
function once(k){if(S.cineDone[k])return false;S.cineDone[k]=1;return true}
function resetCine(s){s.hatchK=0;s.hatchPre=0;s.lampDim=0;s.ripT=0;s.cine=null;s.zapT=0;s.walkLegs=null;s.bodyBob=0;s.impT=0;s.heroPose=null;s.ghost=0;s.noAnchor=false;s.noFace=false;s.vPose=null;s.lagRef=null;s.omit=null;s.cineBras=null;s.p2Open=0;s.heroDX=0;s.heroDY=0;s.tfT=null;s.threats=[];s.pat=null;s.holding=false;s.domeT0=null;s.pulse=0;s.cineDone={}}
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

/* ---------- passage de la forme I à la forme II (cinématique 3:p2, refonte du 1er décembre 2026, docs/decisions/2026-12-01-c2-phare-rages.md) ----------
   Une seule scène, sans coupure. Instants (s de la cinématique) :
   drink  1 gros plan : la lanterne du Veilleur avale le faisceau [début, durée], puis noir (`dark` : montée du noir), seule la petite flamme ;
   strike 2 il lève son bâton puis frappe le sol à `strike` ; `trait` : la lumière file au ras du sol jusqu'au pied du Phare [départ, durée] ;
   crack  3 ralenti : une fissure blanche monte le long du Phare [début, durée] ;
   fall   4 plan large : les deux moitiés tombent dans la mer [début, durée] ; `wave` : la vague énorme [départ, durée] ;
   wreck  5 épaves, brume, lueur sous l'eau [début, durée] ;
   rise   6 la Sans-Fond jaillit vers la caméra [début, durée], se déploie devant la lune (`spread` [début, durée]), aspire les débris (`suck`), reconstruit sa tour (`build` [début, durée]) ;
   back   7 retour au combat : le voile s'efface d'ici à la fin (CINE_LEN[3].p2).
   cam = zoom de la caméra [instant, zoom, x, y] (repère du jeu ; zoom >= 1 : le décor couvre toujours le cadre). */
const CINE_FALL={drink:[.2,1.0],dark:[.9,.6],strike:1.95,raise:[1.4,.45],trait:[2.05,.6],crack:[3.0,2.0],fall:[5.2,1.5],wave:[5.7,1.4],wreck:[7.0,1.6],
  rise:[8.6,1.2],spread:[9.8,.8],suck:[9.6,1.4],build:[10.5,1.5],back:12.0,
  cam:[[0,2.3,HX+56,GY-70],[1.5,2.3,HX+56,GY-70],[2.3,1.25,HX+150,GY-90],[3.0,1.45,LX,GY-180],[5.0,1.6,LX,GY-210],[5.3,1,W/2,H/2],[8.6,1,W/2,H/2],[9.4,1.18,LX-20,GY-250],[10.6,1,W/2,H/2]]};
/* la caméra de la scène (appliquée par draw() avant le décor) */
function fallCam(t){const K=CINE_FALL.cam;let a=K[0],b=K[K.length-1];for(let i=1;i<K.length;i++)if(t<K[i][0]){a=K[i-1];b=K[i];break}else a=b=K[i];
  const u=a===b?0:eio(clamp((t-a[0])/(b[0]-a[0]),0,1));return{z:lerp(a[1],b[1],u),x:lerp(a[2],b[2],u),y:lerp(a[3],b[3],u)}}
/* débris de la chute : [x, dérive, échelle, type (0 planche, 1 cloche)], repère du jeu */
const FALL_DEBRIS=(()=>{const R=mulberry(23);return[...Array(12)].map((_,i)=>[420+R()*520,(R()-.5)*30,.6+R()*.6,i%3===1?1:0,R()*6])})();
function phareChute(t){
  const Z=CINE_FALL,D=DA3(),D4=DA4(),ox=LX-686,oy=GY-424,s01=(a,d)=>clamp((t-a)/d,0,1),lan={x:S.orbX!=null?S.orbX:HX+60,y:S.orbY!=null?S.orbY:GY-100};
  D.pts({x:HX+30-ox,y:HY-40-oy},{x:lan.x-ox,y:lan.y-oy});
  S.lampDim=0;
  /* 2 : le geste du bâton (pose du Veilleur), secousse et gerbe à l'impact */
  const up=eio(s01(Z.raise[0],Z.raise[1])),hit=s01(Z.strike,.12);
  S.heroPose=t<Z.raise[0]||t>Z.strike+.9?null:{staffA:t<Z.strike?lerp(-1.42,-2.05,up):lerp(-2.05,-1.25,eout(hit)),lean:t<Z.strike?-.06*up:.1*(1-s01(Z.strike+.3,.6))};
  if(t>=Z.strike&&once('pfStrike')){S.shake=16;S.flashT=gt;burst(HX+24,GY,30,'#fff3c4',7,.7,.3)}
  const crack=s01(Z.crack[0],Z.crack[1]),fall=s01(Z.fall[0],Z.fall[1]),trem=crack>0&&fall<=0?Math.sin(t*38)*1.5*crack:0;
  /* le Phare : entier, fendu, puis en deux moitiés qui basculent et sombrent */
  const zig=[];for(let i=0;i<=12;i++){const u=i/12;zig.push([686+(i%2?9:-8)*(1-u*.3)+(i===0?0:Math.sin(i*2.7)*5),424+14-u*350])}
  const st={cast:[],vise:[],eteinte:()=>t>Z.drink[0]+Z.drink[1]*.6};
  if(fall<1){const fk=eio(fall);
    if(fk<=0){ctx.save();ctx.translate(ox+trem,oy);D.tour(ctx,rt,st);ctx.restore()}
    else for(const sd of[-1,1]){ctx.save();ctx.translate(ox,oy);const px=686+sd*46;ctx.translate(px,424+fk*fk*170);ctx.rotate(sd*fk*.75);ctx.translate(-px,-424);
      ctx.beginPath();ctx.moveTo(sd*-400+686,-300);zig.slice().reverse().forEach(p=>ctx.lineTo(p[0],p[1]));ctx.lineTo(sd*-400+686,520);ctx.closePath();   // la moitié opposée est hors du tracé
      ctx.clip();D.tour(ctx,rt,st);ctx.restore()}
    /* 3 : la fissure blanche monte (elle reste visible sur les deux bords pendant la chute) */
    if(crack>0){const n=Math.max(1,Math.round(crack*12)),P=zig.slice(0,n+1).map(p=>[p[0]+ox+trem,p[1]+oy]);ctx.save();ctx.globalAlpha=1-fall;ctx.lineCap='round';ctx.lineJoin='round';
      ctx.strokeStyle='rgba(200,250,255,.45)';ctx.lineWidth=12;ctx.beginPath();P.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.stroke();ctx.restore();
      const tip=P[P.length-1];glow(tip[0],tip[1],60,'rgba(240,255,255,.95)',.9*(1-fall));if(crack<1&&Math.sin(t*30)>.3)burst(tip[0],tip[1],2,'#ffffff',3,.3)}}
  if(t>=Z.fall[0]&&once('pfFall')){S.shake=12;MUSIC.fx('explosion')}
  if(t>=Z.fall[0]+Z.fall[1]*.7&&once('pfSplash')){S.shake=24;burst(LX-120,GY,40,'#dffcff',9,1,.4);burst(LX+140,GY,40,'#dffcff',9,1,.4)}
  /* 4 : la vague énorme part du pied du Phare et passe sur toute la rive */
  const wv=s01(Z.wave[0],Z.wave[1]);if(wv>0&&wv<1){ctx.save();ctx.translate(ox,oy);const x=lerp(686-60,-260,eio(wv)),h=300*Math.sin(Math.PI*Math.min(1,wv*1.3))+40;D.vague(ctx,x+90,h*.8,.6);D.vague(ctx,x,h,1);ctx.restore()}
  /* 5 : épaves qui flottent, brume, lueur sous l'eau ; 6 : la Sans-Fond les aspire */
  const wr=s01(Z.wreck[0],.6),su=s01(Z.suck[0],Z.suck[1]),M={x:LX,y:GY-270};
  if(wr>0){for(let i=0;i<4;i++){const k=Math.sin(rt*.6+i*1.7);glow(lerp(0,W,(i+.5)/4)+k*30,GY-30-i*8,220,'rgba(160,225,208,.9)',.12*wr)}
    const lu=wr*(1-s01(Z.rise[0],.4));if(lu>0)glow(LX,GY+20,180+20*Math.sin(rt*3),'rgba(80,220,255,.9)',.55*lu);
    for(const[x0,dr,sc,ty,o]of FALL_DEBRIS){const k=eio(clamp((su-o/12)/.7,0,1));if(k>=1)continue;let x=x0+Math.sin(rt*.8+o)*8+dr*wr,y=GY-6+Math.sin(rt*1.6+o)*3;x=lerp(x,M.x,k);y=lerp(y,M.y,k)-Math.sin(Math.PI*k)*60;
      ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(rt+o)*.2+k*8);ctx.scale(sc*(1-k*.7),sc*(1-k*.7));ctx.globalAlpha=wr;
      if(ty){ctx.fillStyle='#4a2c22';ctx.beginPath();ctx.moveTo(-14,10);ctx.quadraticCurveTo(-12,-14,0,-14);ctx.quadraticCurveTo(12,-14,14,10);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(160,236,216,.7)';ctx.lineWidth=1.5;ctx.stroke()}
      else{ctx.fillStyle='#2a1a16';ctx.fillRect(-40,-6,80,12);ctx.fillStyle='rgba(180,245,222,.35)';ctx.fillRect(-40,-6,80,2)}ctx.restore()}}
  /* 6 : elle jaillit vers la caméra (rayon qui enfle), se déploie devant la lune, puis se pose au centre de sa tour qui se reconstruit */
  const ri=s01(Z.rise[0],Z.rise[1]),sp=eio(s01(Z.spread[0],Z.spread[1])),bd=s01(Z.build[0],Z.build[1]);
  if(ri>0){if(once('pfRise')){S.shake=14;burst(LX,GY,50,'#bff6ff',10,1.1,.4)}
    const D4ox=ox,D4oy=oy;D4.pts({x:HX+30-ox,y:HY-40-oy},{x:lan.x-ox,y:lan.y-oy});
    const jet=eout(ri),r0=lerp(26,250,jet),y0=lerp(GY+40,GY-230,jet)-oy;
    ctx.save();ctx.translate(D4ox,D4oy);
    D4.scene(ctx,rt,{T:0,tent:.75*bd,
      med:m=>{m.x=lerp(686,m.x,sp);m.y=lerp(y0,m.y,sp);m.r=lerp(r0,m.r,sp);m.o=lerp(1,m.o,sp)},
      pose4:p=>{const MX=686,MY=424-270;let i=0;for(const n in p){const k=eio(clamp((bd-(i%9)*.06)/.5,0,1));i++;if(k<=0){delete p[n];continue}const q=p[n];q.x=lerp(MX,q.x,k);q.y=lerp(MY,q.y,k);q.sx=(q.sx||1)*lerp(.15,1,k);q.sy=(q.sy||1)*lerp(.15,1,k);q.r=(q.r||0)+(1-k)*4}}});
    ctx.restore();
    if(sp>0&&sp<1)glow(LX,GY-270,260,'rgba(170,240,255,.9)',.4*Math.sin(Math.PI*sp))}
  /* le noir et la petite flamme, par-dessus le Veilleur (S.post) ; le faisceau bu par la lanterne */
  const dr=s01(Z.drink[0],Z.drink[1]),blk=Math.max(.85*s01(Z.dark[0],Z.dark[1])*(1-.35*s01(Z.trait[0],.4))*(1-.6*s01(Z.fall[0],.5)),.45*wr*(1-s01(Z.rise[0],Z.back-Z.rise[0])));
  S.post=()=>{
    if(blk>0){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle=`rgba(0,3,8,${blk})`;ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);ctx.restore()}
    if(dr<1){const b=D.boucheL(0),src={x:b[0]+ox,y:b[1]+oy},w=26*(1-dr);ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createLinearGradient(src.x,src.y,lan.x,lan.y);g.addColorStop(0,'rgba(150,244,255,.15)');g.addColorStop(1,'rgba(230,255,255,.9)');
      ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(src.x,src.y-w);ctx.lineTo(lan.x,lan.y-3);ctx.lineTo(lan.x,lan.y+3);ctx.lineTo(src.x,src.y+w);ctx.fill();
      const head=lerp(0,1,dr);glow(lerp(src.x,lan.x,head),lerp(src.y,lan.y,head),40,'rgba(230,255,255,.9)',.8);ctx.restore()}
    const fl=t<Z.strike?1:1-s01(Z.strike,.25);glow(lan.x,lan.y,lerp(30,90,dr)*(.9+.1*Math.sin(rt*9)),'rgba(255,214,120,.95)',.9*fl);
    /* 2 : la lumière part d'un trait, du bâton jusqu'au pied du Phare */
    const tr=s01(Z.trait[0],Z.trait[1]);if(tr>0&&tr<1.6&&t<Z.crack[0]+.8){const x1=lerp(HX+24,LX-70,eout(tr)),a=1-s01(Z.trait[0]+Z.trait[1],.6);ctx.save();ctx.globalCompositeOperation='lighter';
      ctx.strokeStyle=`rgba(255,246,204,${a})`;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(HX+24,GY);ctx.lineTo(x1,GY);ctx.stroke();ctx.strokeStyle=`rgba(255,255,255,${a})`;ctx.lineWidth=1.6;ctx.stroke();glow(x1,GY,70,'rgba(255,246,204,.95)',a);ctx.restore();
      if(tr>=1&&once('pfFoot')){burst(LX-70,GY,24,'#fff3c4',6,.6,.3);S.shake=8}}};
}
