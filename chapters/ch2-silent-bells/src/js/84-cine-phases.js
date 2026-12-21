/* ---------- cinematics: phase entries and exits ---------- */
const CINE_LEN={1:{in:10.45,out:7.4},2:{in:4.8,out:7.4},3:{in:13.8,out:20.8,p2:12}};   // 3 : maquettes A16 (in) et A12 (out : la mort entière, 12,3 s, + fondu + plan final 8 s), p2 : la Sans-Fond sort de la caisse (CINE_PH, refonte du 1er décembre 2026)
/* beats inside the cinematics (s): phase I end (internal 2): the lantern drops at `drop`, touches the water after `fall`,
   sinks `depth` units in `sink`; the hatch opens at `hatch`. Phase II entry (internal 1): the King hauls the anchor off the
   floor by its chain (`haul`) and slings it on his back (`lift`, until `slung`); before that the Watcher drops through the hatch, lands, and the camera pulls back while the Elder walks in (CINE_A). Phase II end: the set stays as in the fight; the pieces fall (CINE_A.tombe).
   Phase III entry: the Watcher already stands in the open hull; the camera starts close on him (`revealZ`, on (`revealX`,
   `revealY`)) and pulls back over `reveal` s. Phase III end: the camera closes in on the bell from `zoom` over `zoomD`, up to `zoomZ`. */
const CINE_P1={drop:3.1,fall:.65,sink:3.2,depth:70,hatch:5.5,dim:3.8,dimD:1.1};
/* Phase I cinematics, drawing of maquette A13 (docs/decisions/da/maquette-a13-voix.html); the instants are the maquette's, the game's own beats (CINE_P1) are unchanged.
   Entry: the fragments of the great mirror come from the hall mirrors (`born`: start, stagger between fragments, travel), the violet cracks run (`crack`),
   it bursts at `go` (fragments fly off for `goD`) and the Voice unfolds (`birth`); the water shows the keeper late (`lag`: fade in / out) and rings at `ripple`.
   Death: the mirrors of the hall go out one by one from `die.t` (stagger, duration, order of the mirrors), the Voice comes apart from `undo.t`.
   Poses of the Voice = keys [instant, value] smoothed, as maquette poseVoixT (angles in rad, x / y in px at the maquette's scale). */
/* voile de nuit des entrées et fins de phase (LB.fx.nuit) : il remplace tout éclair blanc plein écran. ko, coup : [force, durée] du coup final et d'un coup de cinématique */
const CINE_NUIT={k:1.15,max:.62,rgb:'3,10,14',ko:[.5,.5],coup:[.55,.45]};
/* entree : la Voix approche dans la glace (t0, hold s insérées avant l'éclatement, taille loin puis près), la traverse (cross s), teinte de la glace sur elle.
   chute : la robe vide retombe (t0, durée, hauteur et largeur finales), puis s'enfonce [instant, durée, profondeur] ; fin du dessin. */
const CINE_V={entree:{t0:2.2,hold:.6,loin:.34,pres:.66,cross:.6,teinte:.62},chute:{t0:3.45,d:1.25,plat:.13,large:.24,coule:[4.75,1.3,52],fin:6.2},born:{t:.9,step:.055,d:.8,go:2.4,goD:1.3},crack:{t:1.9,d:.5},lum:{t:1.2,d:1.2,off:.6},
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
const CINE_P2={haul:5.55,lift:5.9,slung:7.4,slam:1.0,title:8.95};
/* Phase II cinematics (board of 21 Dec 2026, docs/planches/c2-ancien.html ; decision docs/decisions/2026-12-21-ancien.md), all in seconds of the cinematic.
   Entry: `leaf` the hatch opens [start, duration], then shuts behind the Watcher (rule of 30 Nov 2026) and stays shut; `fall` he drops, carried by his cape (start, duration, time to reach
   his speed, height in px); `cam` pull-back (start, duration, zoom); `pas` the Elder's steps (start, count, duration, share of the step in the air, distance, stride ahead, last small step);
   `sol` / `dos` the anchor lying on the floor / on the back (x from the Elder's centre, y from the floor, angle, scale, squash); `hand` haul: instants [crouch, lift, slung, end] of the gesture
   curves laid on [haul, lift, slung, slung + rec]; `shadow` the shadow of the tentacles on the hull (start, fade in / hold / out).
   Death: `mort` = the anchor drags him (`ancre`, falls in `dA`), a leg gives way (`jambe`), he holds on to the harpoon (`tient`), it slips (`glisse`), he falls on his bell (`choc`), last toll (`toll`);
   `tombe` = the pieces that come off: instant, rest on the floor [x, y, angle] from the Elder's place, drawing, centre of the piece, scale; `cape` = the same for the cloth. */
const CINE_A={leaf:[.05,.4,1.95,.5],fall:{t:.42,d:1.3,ramp:.4,h:470},cam:{t:2.0,d:1.7,z:1.75},pas:{t:1.95,n:5,d:.72,u:.7,x:330,av:26,fin:.5},
  sol:{x:-168,y:30,r:1.17,s:.8,q:.27},dos:{x:20,y:-190,r:0,s:1,q:1},hand:[3.7,4.25,5.75,6.3],rec:.55,shadow:{t:6.05,fi:.35,hold:1.0,fo:.35,grow:.9},
  mort:{ancre:.38,dA:.62,jambe:1.12,tient:1.55,glisse:1.95,choc:2.42,toll:4.15}};
{const M=CINE_A.mort;
CINE_A.tombe={ep1:{t:M.choc+.05,o:[204,34,1.72],p:'epN',A:[0,-20],s:1.2},ep0:{t:M.choc+.42,o:[-236,52,-1.66],p:'epL',A:[0,-20],s:1},harp:{t:M.glisse+.06,o:[-262,14,Math.PI+.07],p:'harpon',A:[-20,0],s:1},
  armUp:{t:M.choc+.95,o:[-66,30,1.25],p:'hautL',A:[0,36],s:1},armLow:{t:M.choc+.98,o:[-132,60,1.75],p:'basL',A:[0,46],s:1,main:1}};
CINE_A.cape={t:M.choc+.5,o:[-196,12]}}
const CINE_P3={zoom:9.4,zoomD:2.6,zoomZ:2.1,reveal:3.2,revealZ:1.7,revealX:HX,revealY:GY-60,
  /* entry, first beam (it crosses the Watcher at about 12.7 s): the lantern pulses from `pulse` (the press), the dome is held from `on` to `off` (s of the cinematic) */
  guard:{pulse:11.5,on:11.95,off:13.2}};
/* the Watcher shows the gesture in the entry of phase III: pulse of the lantern then held dome while the beam passes (nothing is drawn after `off`) */
function cineGuard(t){const G=CINE_P3.guard,on=t>=G.on&&t<G.off;S.holding=on;S.domeT0=on?(S.domeT0==null?gt:S.domeT0):null;
  S.pulse=t>=G.pulse&&t<G.off?.5-.5*Math.cos(2*Math.PI*PULSE_FX.freq*(t-G.pulse)):0}
function once(k){if(S.cineDone[k])return false;S.cineDone[k]=1;return true}
function resetCine(s){s.cp=null;s.heroAnim=null;s.cinePas=null;s.cineVu=0;s.finN=null;s.hatchK=0;s.hatchPre=0;s.lampDim=0;s.ripT=0;s.cine=null;s.zapT=0;s.walkLegs=null;s.bodyBob=0;s.impT=0;s.heroPose=null;s.ghost=0;s.noAnchor=false;s.noFace=false;s.vPose=null;s.lagRef=null;s.omit=null;s.cineBras=null;s.p2Open=0;s.heroDX=0;s.heroDY=0;s.tfT=null;s.threats=[];s.pat=null;s.holding=false;s.domeT0=null;s.pulse=0;s.cineDone={}}
function fadeAll(a,c){if(a<=0)return;ctx.fillStyle=`rgba(${c||'0,0,0'},${clamp(a,0,1)})`;ctx.fillRect(0,0,W,H)}
/* chapter colours (chapters/ch2-silent-bells/CH2-SPEC.md): II tide turquoise, III roots moss green leaning yellow */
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

/* ---------- les trois cinématiques du Phare (refonte du 1er décembre 2026, docs/decisions/2026-12-01-c2-phare-rages.md) ----------
   Dessin porté des maquettes A16 (entrée : la Sans-Fond sort de la carcasse et bâtit le Phare) et A12 (mort, plan final), dans DA3 (42-p3-da.js)
   et DA4 (45-p3-form2-da.js) ; ici les effets communs des maquettes (CFX), les temps et la liaison avec le jeu (repère, caméra, secousses, voix d'écran).
   Repère : la maquette a son sol en 424 et sa tour en 686 ; le jeu les pose en GY et LX (une translation), sous ACT_DY. */
const CFX=(()=>{const TAU=Math.PI*2,rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,k)=>a+(b-a)*k,eo=k=>1-(1-k)*(1-k),GOR='#ffe9a0',CRM='#fffbea';
  function glow(c,x,y,r,rgb,a){if(r<=0||a<=0)return;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(.35,`rgba(${rgb},${a*.4})`);g.addColorStop(1,`rgba(${rgb},0)`);c.save();c.globalCompositeOperation='screen';c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
  function etoile(c,x,y,r,col,n=8,rot=0){c.fillStyle=col;c.beginPath();for(let i=0;i<n*2;i++){const a=i/(n*2)*TAU+rot,d=i%2?r*.3:r*(i%4?1:.7);c.lineTo(x+Math.cos(a)*d,y+Math.sin(a)*d)}c.closePath();c.fill()}
  function eclats(c,x,y,k,n,dist,col,seed){if(k<=0||k>=1)return;const r=rnd(seed);c.fillStyle=col;for(let i=0;i<n;i++){const a=r()*TAU,d=dist*(.3+r())*eo(k),s=(3+r()*6)*(1-k),px=x+Math.cos(a)*d,py=y+Math.sin(a)*d*.8+k*k*40;c.beginPath();c.moveTo(px+Math.cos(a)*s*2,py+Math.sin(a)*s*2);c.lineTo(px-Math.sin(a)*s,py+Math.cos(a)*s);c.lineTo(px+Math.sin(a)*s,py-Math.cos(a)*s);c.fill()}}
  function poussiere(c,x,y,k,w,seed){if(k<=0||k>=1)return;const r=rnd(seed);for(let i=0;i<9;i++){const s=(i/8-.5)*2,px=x+s*w*eo(k)+(r()-.5)*14,py=y-r()*16*k,rr=(8+r()*13)*(.4+eo(k)*.6);c.fillStyle=`rgba(${i%2?'112,150,148':'70,104,108'},${.7*(1-k)})`;c.beginPath();c.moveTo(px-rr,py);c.quadraticCurveTo(px-rr*.7,py-rr,px,py-rr*.8);c.quadraticCurveTo(px+rr*.8,py-rr*1.1,px+rr,py);c.closePath();c.fill()}}
  function foudre(c,x0,y0,x1,y1,w,a,seed){if(a<=0)return;const r=rnd(seed+1),n=7,pts=[];for(let i=0;i<=n;i++){const u=i/n,dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy)||1,j=(i&&i<n)?(r()-.5)*44:0;pts.push([x0+dx*u-dy/l*j,y0+dy*u+dx/l*j])}
    c.save();c.globalAlpha*=a;c.lineJoin='miter';c.lineCap='butt';[[w*3.2,'rgba(255,214,110,.35)'],[w,GOR],[w*.42,CRM]].forEach(([lw,col])=>{c.strokeStyle=col;c.lineWidth=lw;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke()});c.restore()}
  /* l'éclair (flash plein écran) : en repère écran, pour couvrir tout le cadre quels que soient caméra et tremblement */
  let ecl=0,eclN=0;
  function eclair(c,a){if(a>eclN)eclN=a}   /* plus de voile blanc : la force est gardée pour le voile de nuit de l'image suivante (cineNuit) */
  function eclairLu(){const a=ecl;ecl=eclN;eclN=0;return a}
  function air(c,t){const r=rnd(8);for(let i=0;i<30;i++){const x=(r()*960+t*(3+r()*5))%960,y=60+(r()*360+t*5)%360;c.fillStyle=`rgba(200,255,236,${.1+r()*.25})`;c.fillRect(x,y,1.5,1.5)}}
  /* la fêlure de la grande cloche (A12 fele) */
  function fele(c,q,k){if(k<=0||!q)return;c.save();c.translate(q.x,q.y);c.rotate(q.r||0);c.scale(q.sx||1,q.sy||1);c.translate(0,30);
    const pts=[[2,-80],[10,-68],[22,-58],[16,-44],[30,-34],[24,-18],[36,-4]];let L=0;for(let i=1;i<pts.length;i++)L+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
    const rest=L*k,chemin=()=>{let r=rest;c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length&&r>0;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]),f=Math.min(1,r/d);c.lineTo(lp(pts[i-1][0],pts[i][0],f),lp(pts[i-1][1],pts[i][1],f));r-=d}};
    c.lineJoin='miter';chemin();c.strokeStyle='#050208';c.lineWidth=5.4;c.stroke();c.translate(2.8,0);chemin();c.strokeStyle='rgba(230,255,244,.95)';c.lineWidth=1.5;c.stroke();c.restore()}
  /* la Rémanence : la lumière volée s'évapore, du turquoise au blanc (A12) */
  function remanence(c,x,y,t){if(t<=0)return;const r=rnd(61);for(let i=0;i<150;i++){const d=r()*2.2,v=34+r()*62,u=t-d;if(u<=0)continue;const k=cl(u/4.6);if(k>=1)continue;
    const px=x+(r()-.5)*90+Math.sin(u*1.4+i)*16*k,py=y-v*u-(r()*14),w=cl(k*2.1),col=`${Math.round(lp(111,255,w))},${Math.round(lp(240,255,w))},255`;c.fillStyle=`rgba(${col},${(1-k)*.95})`;c.beginPath();c.arc(px,py,1+r()*2.4*(1-k*.5),0,TAU);c.fill();if(i%11===0)glow(c,px,py,14,col,.6*(1-k))}}
  /* bandes cinéma (repère du jeu, appelées après tout le reste) */
  function bandes(c,k){if(k<=0)return;c.fillStyle='#000';c.fillRect(0,0,W,52*k);c.fillRect(0,H-52*k,W,52*k)}
  return{glow,etoile,eclats,poussiere,foudre,eclair,eclairLu,air,fele,remanence,bandes,rnd}})();
/* la nuit se referme derrière les personnages : coup final (S.koT), coup d'une cinématique (S.flashT), éclairs du Phare (CFX.eclair). Appelé après le décor, avant le boss. */
function cineNuit(){const N=CINE_NUIT,fk=gt-(S.flashT||-9),kk=S.mode==='ko'?gt-S.koT:9;
  LB.fx.nuit(ctx,Math.max(S.cine&&fk>=0&&fk<N.coup[1]?N.coup[0]*(1-fk/N.coup[1]):0,kk>=0&&kk<N.ko[1]?N.ko[0]*(1-kk/N.ko[1]):0,CFX.eclairLu()),N)}
/* temps des cinématiques du Phare (s).
   in   : 13.8 s, celle de la maquette A16 (instants de la maquette, inchangés) ; le geste appris (CINE_P3.guard) et le titre restent ceux du jeu.
   p2   : passage forme I -> forme II, une seule scène : `fall` les pièces du Phare s'effondrent [début, étalement entre deux pièces, durée de chute] et restent au sol ;
          `push` la caisse tremble, la Sans-Fond pousse dedans ; `haul` elle s'en extirpe par à-coups (instants des hissées, mouvement de l'ancienne transition A12),
          `snap` les filaments cassent, `open` elle s'ouvre (dépassement), `rise` elle monte à sa place ; `pick` elle ramasse les pièces une à une [début, écart, prise, vol] ;
          `back` retour au combat ; `bars` = entrée et sortie des bandes cinéma.
   out  : la mort A12 reprise à `from` s (le coup final est déjà joué par le Glas, en combat), fondu de `fade` s, puis le plan final (`final` s). */
const CINE_PH={p2:{fall:[.3,.07,.55],push:[2.2,.7],haul:[3.0,3.2,3.45,3.7,3.95],snap:4.0,open:4.05,rise:[4.5,.9],pick:[5.6,.17,.25,.6],back:11.2,bars:[.5,.6]},
  out:{from:0,fade:.5,final:8}};   // from 0: the whole death of A12, the Watcher's lightning included (the real finish), starting from the Glas's ride
const outMortLen=()=>12.3-CINE_PH.out.from;
/* temps de jeu de la cinématique -> repère de la maquette */
const phOx=()=>LX-686,phOy=()=>GY-424;
/* la caméra du plan final (A12 planFinal : serré sur la fêlure, lent recul), en repère du jeu (avant ACT_DY) ; null hors du plan */
function outCam(t){const O=CINE_PH.out,u=t-outMortLen()-O.fade;if(u<0)return null;const D=DA4(),k=D.eio(D.cl((u-.6)/5.6)),C=D.CLOCHE;
  return{z:D.lp(4.4,1,k),x:D.lp(C[0],W/2-phOx(),k)+phOx(),y:D.lp(C[1]-6,H/2+4-phOy(),k)+phOy()+ACT_DY[3]}}
/* entrée (A16) : dessinée par DA3().entree dans le repère de la maquette ; secousses de la maquette -> S.shake ; la voix d'écran reste celle du jeu */
function pharEntree(t){const D=DA3();ctx.save();ctx.translate(phOx(),phOy());D.pts({x:HX+30-phOx(),y:HY-40-phOy()},{x:(S.orbX!=null?S.orbX:HX+60)-phOx(),y:(S.orbY!=null?S.orbY:GY-100)-phOy()});
  const sh=D.entree(ctx,t,rt);ctx.restore();S.shake=Math.max(S.shake,sh*.9);
  tfSay(t)}
/* passage forme I -> forme II : DA4().naissance */
function pharNaissance(t){const Z=CINE_PH.p2,P=[{x:HX+30-phOx(),y:HY-40-phOy()},{x:(S.orbX!=null?S.orbX:HX+60)-phOx(),y:(S.orbY!=null?S.orbY:GY-100)-phOy()}];ctx.save();ctx.translate(phOx(),phOy());
  const W=(S.woundTs||[]).map(w=>rt-99);   // the wounds of the fight: their pieces already lie on the reef
  if(t<Z.fall[0]){const D3=DA3();D3.pts(...P);D3.tour(ctx,rt,{cast:[],vise:[],woundTs:W});ctx.restore();return}   // first the tower exactly as in the fight (and its KO), then it gives way
  if(once('pnGive')){S.flashT=gt;S.shake=Math.max(S.shake,14);burst(LX,LY,40,'#bff6ff',8,.9,.3)}
  const D=DA4();D.pts(...P);const sh=D.naissance(ctx,t,rt,Z,DA3().WOUNDS.slice(0,W.length).map(c=>c.n));ctx.restore();S.shake=Math.max(S.shake,sh*.9)}
/* fin (A12) : la mort reprise après le Glas, fondu, plan final ; le Veilleur marche vers la cloche (S.heroDX) */
function pharMort(t){const D=DA4(),O=CINE_PH.out,L=outMortLen();ctx.save();ctx.translate(phOx(),phOy());D.pts({x:HX+30-phOx(),y:HY-40-phOy()},{x:(S.orbX!=null?S.orbX:HX+60)-phOx(),y:(S.orbY!=null?S.orbY:GY-100)-phOy()});
  let sh=0;if(t<L+O.fade){const u=O.from+Math.min(t,L+O.fade),r=D.mort(ctx,u,rt,true);sh=r.sh;S.heroDX=r.dx;
    const up=eio(clamp(u/.4,0,1)),th=eout(clamp((u-1.95)/.2,0,1));S.heroPose=u>3.4?null:u<1.95?{staffA:lerp(-1.42,-1.86,up),lean:-.06*up}:{staffA:lerp(-1.86,-.5,th),lean:.12*th}}   // the Watcher raises his staff, then strikes (A12, as the old finisher)
  else{D.planFinal(ctx,t-L-O.fade,rt);S.heroDX=D.CLOCHE[0]-420;S.heroPose=null}
  ctx.restore();S.shake=Math.max(S.shake,sh*.9)}
