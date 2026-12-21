/* ---------- boss 2: the Hollow Voice ---------- */
/* readability pass (6 Nov 2026, docs/decisions/2026-11-06-ch2-lisibilite-voix-ancien-phare.md). Seconds, never a speed multiplier. ALL PROVISIONAL, to tune by eye:
   ring     a dodged illusion fades at once (fade); a ring tightens `ring` s on the point where the returning orb will land, the orb reappears when it ends
            (replaces DG.backTurn in fooled(); the impact time of the return is unchanged);
   flash    glow on the Watcher at every successful dodge (`t` s, `r` px);
   margin   no two impacts of the Voice (real, illusory, returning) closer than the dodge action + `margin` s (so one press never covers two);
   finish   end of the Echoes rage: `silence` s after the last shard, the echoes (`n`; Hard: a second, inner crown) take place on a circle of radius `r0` round the
            Watcher during `form` s, then converge in a single wave in `conv` s; a well-placed dodge dissolves it (flash + wave of `dis` s);
   direct   Ultimate rage: the last counter kills at once and chains the end animation (no riposte shot before) */
const VOICE_FX={ring:{t:.6,r0:62,fade:.12},flash:{t:.3,r:110},margin:.1,
  finish:{silence:.4,n:8,r0:230,rIn:.62,form:.9,conv:.9,dis:.45,after:.5},direct:true,late:{slack:.12}};
/* minimum gap (s) between two impacts of the Voice of which at least one is not real; two real ones keep VX.gap */
const voiceWin=()=>LB.hero.dur('dodge').act+VOICE_FX.margin;
/* Hard, rage 2 of the Voice (the Echoes, permanent echo included): no impact lands before the Watcher has recovered, even after the latest press
   (the press at the very impact: action + recovery), plus `slack` s for the frames. VOICE_FX.late.slack: PROVISIONAL, to tune by eye */
const lateGap=()=>{const c=LB.hero.dur('dodge');return c.act+c.rec+VOICE_FX.late.slack};
/* the turquoise glow deep in the mirror (the keeper's lantern, unseen): faint at first, rising as the Voice weakens,
   brightest just before the mirror shatters. MIRROR_GLOW: base / max during the fight, end = before the shattering */
const MIRROR_GLOW={base:.06,max:.65,end:.95};
function mirrorLight(){if(S.phase!==2)return 0;const G=MIRROR_GLOW;
  if(S.cine&&S.cine.k==='out'){const t=gt-S.cine.t0;return t<CINE_P1.drop?lerp(G.max,G.end,clamp(t/CINE_P1.drop,0,1)):0}
  if(S.mode==='play'||S.mode==='ko'||S.mode==='dead')return G.base+(G.max-G.base)*(1-S.bossHp/S.bossMax);return G.base}
function voiceAnim(){
  let cast=0;for(const th of S.threats){if(th.k==='orb'&&gt>=th.t0&&gt<=th.tl+.15&&th.src===0)cast=Math.max(cast,1);if(th.k==='wail'&&!th.ill&&!th.pe&&!th.rp&&gt>=th.t0&&gt<=th.tl+.2)cast=Math.max(cast,1.4)}
  let echo=0;for(const th of S.threats){if(th.k==='orb'&&th.src>0&&th.src<3&&gt>=th.t0-.5&&gt<=th.ti+.2)echo=1;if(th.k==='shard'&&th.from!=null&&gt<th.t0+.05)echo=1}
  return{cast,echo};
}
const VPOS=[{x:735,y:248},{x:521,y:238},{x:931,y:222},{x:470,y:292},{x:850,y:225},{x:628,y:250}];   // the Voice, the two reflections of the rages, the permanent echo (Hard), the responding clone (right of the Voice, hand on the other side), the clone of the final assault
/* drawing scale of each body (maquette A14, Echo et cercle: the two reflections are smaller than the Voice; the Illusion of the wail too) */
const VK=[1,.62,.56,1,1,1];
/* is a point of the hall behind the clone of the final assault (slot 5)? the mirrors there are not used by the dance and fade while it shows */
const behindClone=(x,y)=>Math.hypot(x-VPOS[5].x,y-(VPOS[5].y-90))<150;
function voicePos(i){const v=VPOS[i],d=i?0:DYN.voix();return{x:v.x+d*DYN_T.voix.dx,y:v.y+Math.sin(rt*1.6+i*2)*8+d*DYN_T.voix.dy}}
/* ---- the hall closes in (refonte of 6 Nov, SP.room / SP.pres): the floating mirrors of the hall count the rages, the echoes leave a pale
   trace, the reflection of the Voice stretches towards the Watcher. All state in S.room / S.trace / S.presK, reset with the phase (resetPhaseState) ---- */
const roomState=()=>S.room||(S.room={k:{},n:0,t:0,d:0});
/* stage of the fight: 0, 1 after rage 1, 2 after rage 2 / in the final assault; only goes up until the reset */
function pTier(){const R=roomState(),n=S.finalDone||(S.rageN||0)>=2?2:(S.rageN||0)>=1?1:0;return R.t=Math.max(R.t,n)}
const roomOff=i=>!!(S.room&&S.room.k[i]);
function roomPick(){const c=SHARDS.map((m,i)=>i).filter(i=>!roomOff(i)&&!(S.shardGone&&S.shardGone[i]>gt));return c.length?c[Math.floor(Math.random()*c.length)]:-1}
/* each stage closes one mirror of the hall: rage 1 the mirror cracks, then goes out; the next ones go out */
function roomTick(){
  if(S.phase!==2)return;const R=roomState(),t=pTier();
  while(R.n<t){R.n++;const si=roomPick();if(si<0)continue;R.k[si]={t:gt,crack:R.n===1?SP.room.crack:0,fade:SP.room.fade};MUSIC.fx(R.n===1?'crackGlass':'glints')}}
/* the mirror dance breaks one more mirror (once per fight) */
function roomBreak(){const R=roomState();if(R.d)return;R.d=1;const si=roomPick();if(si<0)return;R.k[si]={t:gt,crack:0,fade:SP.room.breakFade};   // a broken mirror is gone for good (Kevin: no black mirror left in the hall)
  const m=shardPos(si);burst(m.x,m.y,18,'#ece4ff',6,.9,.2);MUSIC.fx('crackGlass')}
/* opacity factor of a mirror of the hall (1 = intact, then flickering out) and the crack lines drawn on it (in its own frame) */
function roomShard(si){const k=S.room&&S.room.k[si];if(!k)return 1;const e=gt-k.t;if(e<k.crack)return 1;const u=(e-k.crack)/k.fade;return u>=1?0:(1-u)*(.55+.45*Math.sin(rt*40))}
function roomCrack(si,s){const k=S.room&&S.room.k[si];if(!k||!k.crack)return;
  const P=[[.05,-.6],[-.1,-.1],[.25,.35],[.1,.7]],B=[[-.1,-.1],[-.4,.12]],u=clamp((gt-k.t)/k.crack,0,1)*P.length;
  ctx.save();ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=1.3;ctx.beginPath();
  P.forEach((q,m)=>{const w=clamp(u-m,0,1);if(m===0){ctx.moveTo(q[0]*s,q[1]*s);return}const a=P[m-1];ctx.lineTo(lerp(a[0],q[0],w)*s,lerp(a[1],q[1],w)*s)});
  if(u>1.5){ctx.moveTo(B[0][0]*s,B[0][1]*s);ctx.lineTo(lerp(B[0][0],B[1][0],clamp(u-1.5,0,1))*s,lerp(B[0][1],B[1][1],clamp(u-1.5,0,1))*s)}
  ctx.stroke();ctx.restore()}
/* pale trace left by a rage echo (slots 1 and 2), until the end of the fight */
const traceA=i=>S.trace&&S.trace[i]?SP.room.trace*(.8+.2*Math.sin(rt*1.3+i)):0;
function drawTrace(i){const a=traceA(i);if(a>0)drawVoice(i,a,0,0)}
/* the reflection of the Voice in the water stretches by one notch after each rage (drawing only; called by mirrorFloor, inside the clip of the water) */
function voiceStretch(){
  if(S.phase!==2)return;const Z=SP.pres,d=Math.min(.1,Math.max(0,rt-(S.presR==null?rt:S.presR)));S.presR=rt;
  S.presK=(S.presK||0)+(Z.len[pTier()]-(S.presK||0))*Math.min(1,d*Z.ease);const L=S.presK;if(L<2)return;
  const x1=voicePos(0).x-10,x2=x1-L,N=24,yT=GY+2;
  const g=ctx.createLinearGradient(x2,0,x1,0);g.addColorStop(0,'rgba(120,90,170,0)');g.addColorStop(.4,'rgba(70,50,110,.38)');g.addColorStop(1,'rgba(30,18,50,.6)');
  ctx.save();ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x1,yT);
  for(let m=1;m<=N;m++){const u=m/N;ctx.lineTo(lerp(x1,x2,u),yT+Math.sin(u*9-rt*2)*1.5)}
  for(let m=N;m>=0;m--){const u=m/N;ctx.lineTo(lerp(x1,x2,u),yT+lerp(30,2,u*u)*(1+.2*Math.sin(rt*2.2+u*11)))}
  ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(200,170,255,.16)';ctx.lineWidth=1;ctx.beginPath();
  for(let m=0;m<=N;m++){const u=m/N,x=lerp(x1,x2,u),y=yT+lerp(30,2,u*u)*(1+.2*Math.sin(rt*2.2+u*11));m?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();ctx.restore()}
/* where an orb leaves from: the clones of the rage fire from their mirror-face, the Voice from the claws or the mirror-face in turn (the arm that throws, maquette) */
function voiceHand(i,cast,th){const p=voicePos(i);if(i===4)return{x:p.x+84,y:p.y-62};
  if(i===1||i===2)return{x:p.x,y:p.y-96*VK[i]};
  if(i===0&&th&&th.k==='orb'&&VA.par(th))return{x:p.x,y:p.y-96};
  return cast?{x:p.x-84,y:p.y-62}:{x:p.x-46,y:p.y+30}}
/* ---------- the Voice: gestures ----------
   The keys below are the gestures of the maquette A14 (docs/decisions/da/maquette-a14-gestes.html): instants come from the threats. The body itself is drawn by 25-voix-corps.js.
   VOICE_ART: s scale, oy vertical offset (origin = the Voice's anchor) */
const VOICE_ART={s:.95,oy:-6};
const VA=(()=>{
/* ---- gestures (maquette A14 keys; instants come from the threats, never the other way round) ---- */
const sm=k=>k*k*(3-2*k);
const cle=(t,l)=>{if(t<=l[0][0])return l[0][1];for(let i=1;i<l.length;i++)if(t<=l[i][0])return lerp(l[i-1][1],l[i][1],sm((t-l[i-1][0])/(l[i][0]-l[i-1][0])));return l[l.length-1][1]};
const lancer=(t,h,a)=>cle(t,[[h-.45,0],[h-.15,-a*.9],[h+.05,a],[h+.2,a*.8],[h+.55,0]]);
const G={
 plainte:{bg:[[0,0],[.5,1],[1,1.1],[1.25,-.7],[2.2,-.55],[3,0]],bd:[[0,0],[.5,-2.2],[1,-2.35],[1.25,-.9],[2.2,-.7],[3,0]],serre:[[0,0],[.5,-.7],[1,-.9],[1.25,1.4],[2.4,.6],[3,0]],tete:[[0,0],[.5,.4],[1,.5],[1.25,-.5],[2.2,-.35],[3,0]],buste:[[0,0],[1,.17],[1.25,-.18],[2.2,-.1],[3,0]],y:[[0,0],[1,14],[1.3,-12],[2.2,-6],[3,0]],vent:[[0,0],[1,.2],[1.25,1.4],[2.4,.6],[3.2,0]],choc:[[0,0],[1.1,0],[1.3,1],[2.1,.6],[2.8,0]]},
 touchee:{bg:[[.45,0],[.6,1.2],[1.1,.8],[2,0]],bd:[[.45,0],[.6,-1.7],[1.1,-1],[2,0]],serre:[[.45,0],[.6,1.5],[1.8,0]],tete:[[.45,0],[.6,-.6],[.9,.35],[1.8,0]],buste:[[.45,0],[.6,-.24],[.95,.12],[1.8,0]],x:[[.45,0],[.6,34],[1.8,0]],y:[[.45,0],[.65,-12],[1,12],[1.9,0]],vent:[[.45,0],[.6,2],[2,0]],choc:[[.45,0],[.55,1],[1.4,0]]}};
/* mirror dance (final assault, maquette G14.danse / poseSort): the arms trace a big circle; instants counted from d0 = first release - 1.6 */
G.danse={bg:[[0,0],[.45,.9],[.8,-.6],[1.25,.9],[1.95,-.7],[2.4,.4],[2.75,-.8],[2.95,1.2],[3.45,-.8],[3.7,1.2],[4.8,0]],bd:[[0,0],[.45,-.3],[.8,-1.9],[1.25,-.3],[1.95,-1.9],[2.4,-.8],[2.75,.5],[2.95,-1.8],[3.45,.5],[3.7,-1.8],[4.8,0]],
 serre:[[0,0],[.4,1],[2.75,-1],[2.95,1.4],[3.45,-1],[3.7,1.4],[4.8,0]],buste:[[0,0],[.45,.1],[.8,-.1],[1.25,.1],[1.95,-.12],[2.95,.1],[3.7,.12],[4.8,0]],x:[[0,0],[.6,-18],[1.2,18],[1.9,-12],[2.6,0]],vent:[[0,0],[.5,1],[3.7,1],[4.6,0]]};
/* wail of the Voice itself (maquette poseSort): the first gesture, then a second one when the Illusion answers (arms up again, then down) */
G.plainte2={bg:[[0,0],[.4,1],[1,1.1],[1.18,-.7],[2.3,-.4],[3,.6],[3.35,-.6],[4.2,0]],bd:[[0,0],[.4,-2.2],[1,-2.35],[1.18,-.9],[2.3,-.6],[3,-1],[3.35,-.8],[4.2,0]],serre:[[0,0],[.4,-.8],[1,-.9],[1.18,1.4],[3.9,.6],[4.4,0]],tete:[[0,0],[.4,.4],[1,.5],[1.18,-.5],[2.4,-.2],[3.4,-.4],[4.3,0]],
 buste:[[0,0],[1,.17],[1.18,-.18],[2.4,-.05],[3.4,-.14],[4.3,0]],y:[[0,0],[1,14],[1.2,-12],[2.4,-4],[3.4,-10],[4.3,0]],vent:[[0,0],[1,.2],[1.18,1.4],[3.9,.7],[4.6,0]],choc:[[.9,0],[1.15,1],[2,.5],[2.7,0]]};
const REL_P=1.05;   // instant of the burst inside the G.pluie keys
G.pluie={bg:[[0,0],[.55,1.4],[.95,1.55],[1.1,1.05],[2.4,1.15],[3,.2],[3.5,0]],bd:[[0,0],[.55,-.35],[2.4,-.3],[3.2,0]],serre:[[0,0],[.5,1.3],[.9,-1],[1.05,1.5],[2.4,.8],[3.2,0]],tete:[[0,0],[.6,-.3],[2.2,-.1],[2.6,.2],[3.3,0]],buste:[[0,0],[.9,-.14],[1.1,.06],[3.2,0]],vent:[[0,0],[.9,.3],[1.05,1.2],[3,0]],choc:[[.8,0],[1,1],[1.7,0]]};
const REL=1.25;   // instant of the release inside the G.plainte keys: aligned on the end of the wail's charge (th.tl)
/* which threats belong to which body (slots: 0 the Voice, 1-2 rage reflections, 3 permanent echo, 4 responding clone, 5 clone of the final assault) */
const mine=(th,i,ill)=>ill?th.k==='wail'&&!!th.ill:i===0?(th.k==='orb'?th.src===0&&!th.pe&&!th.rp&&!th.re:th.k==='cri'?th.w===0:th.k==='shard'?!!th.fly&&th.fi===0&&th.from==null&&!th.pe&&!th.rp&&!th.re:th.k==='wail'&&!th.ill&&!th.pe&&!th.rp):i===3?!!th.pe:i===4?!!th.rp:i===5?!!th.re:(th.k==='orb'&&th.src===i)||(th.k==='cri'&&th.w===i);
function pose(i,cast,ko,ill){
  if(i===0&&!ill&&S.vPose)return S.vPose;   // cinematics of phase I (84-cine-phases.js): the pose comes from the maquette keys, not from the threats
  const P={bg:0,bd:0,serre:0,tete:0,buste:0,vent:0,mains:false,choc:0,x:0,y:0},add=(k,v)=>{if(Math.abs(v)>Math.abs(P[k]))P[k]=v};let found=false;const quiet=i===0&&S.threats.some(o=>o.re&&gt>=o.t0-.5&&gt<=o.ti+.2);   // the clone of the final assault fires: the Voice stands still
 
  for(const th of S.threats){if(!mine(th,i,ill))continue;
    if(th.k==='cri'){const E=criEtat(i),g=E.gonf*(1+.25*E.big),k=E.cri*(1+.2*E.big);   // the Cry (maquette SC.p1 `pose`): crouch and breathe in, then unfold and shout
      if(E.gonf>0||E.cri>0){found=true;add('bg',-g*.95+k*1.1);add('bd',g*1.15-k*1.75);add('serre',g*1.2-k*.7);add('tete',g*.34-k*.34);add('buste',g*.2-k*.12);add('vent',k*1.5);P.y=g*34-k*30;P.x=k*Math.sin(gt*55)*2.5}continue}
    if(th.k==='orb'&&th.vsi!=null&&th.d0!=null){const u=gt-th.d0;if(!quiet&&u>0&&u<4.8){found=true;for(const k in G.danse){const v=cle(u,G.danse[k]);if(k==='x')P.x=v;else add(k,v)}}continue}   // mirror dance: its own gesture
    if(th.k==='orb'){if(gt<th.t0-.45||gt>th.tl+.7)continue;found=true;const par=parity(th);
      if(par)add('bd',-lancer(gt,th.tl,1.1));else add('bg',lancer(gt,th.tl,.55));   // the two arms throw in turn (maquette)
      add('buste',lancer(gt,th.tl,par?-.09:.1));
      add('serre',cle(gt,[[th.t0-.4,0],[th.t0,1],[th.tl+.4,1],[th.tl+.9,0]]));add('vent',cle(gt,[[th.t0-.4,0],[th.t0,.6],[th.tl+.4,.6],[th.tl+.9,0]]))}
    else if(th.k==='shard'){const u=gt-th.t0+REL_P;if(u<=0||u>=3.5)continue;found=true;for(const k in G.pluie){const v=cle(u,G.pluie[k]);if(k==='y')P.y=v;else add(k,v)}}   // rain: arm up, claws closing, fist opening on the burst of the mirror
    else{let u=gt-th.tl+REL,K=G.plainte,lim=3.2;
      if(i===0&&!ill){K=G.plainte2;lim=4.7;   // the Illusion answers: the instants of the maquette (2nd release at 2.8) are laid on the real ones, no jump
        const il=S.threats.find(o=>o.k==='wail'&&o.ill&&o.t0>th.t0&&o.t0-th.t0<3);if(il){const D=il.tl-th.tl;if(D>.2){const g=gt-th.tl;u=g<D?REL+g/D*(2.8-REL):2.8+(g-D)}}}
      if(u<=0||u>=lim)continue;found=true;for(const k in K){const v=cle(u,K[k]);if(k==='y')P.y=v;else add(k,v)}if(u>.45&&u<1.05)P.mains=true}}
  if(i<3&&!ill){const e=S.echoA||0;if(e>0){add('bg',.5*e);add('bd',-1.3*e);add('serre',1.2*e);add('tete',-.2*e);add('vent',.9*e);P.choc=Math.max(P.choc,.3*e)}}   // rage: arms opened in a cross, still
  if(i===0&&S.vdA>0&&!found&&!quiet){const d=S.vdA,s=Math.sin(rt*2.6);add('bg',.9*s*d);add('bd',(-1.1-.8*Math.sin(rt*2.6+1.2))*d);add('buste',.1*Math.sin(rt*2.6+.5)*d);add('serre',d);add('vent',d)}   // final assault: the mirror dance
  if(i===0&&!ill){const u=gt-S.bossFlash+.45;if(S.bossFlash!=null&&u>=.45&&u<2){for(const k in G.touchee){const v=cle(u,G.touchee[k]);if(k==='x')P.x=v*.6;else if(k==='y')P.y=v;else P[k]=v}P.mains=false}}   // hit: thrown open, then back
  if(i===0&&!ill){const d=DYN.voix(),V=DYN_T.voix;if(d>0){add('serre',V.serre*d);add('tete',V.tete*d);add('vent',V.vent*d);add('bg',V.bg*d);add('bd',V.bd*d);add('buste',V.buste*d)}}
  if(cast&&!found){add('bg',.55*Math.min(cast,1));add('serre',1);add('vent',.5)}
  if(ko>0){add('vent',.6+ko*1.4);add('tete',ko*.4);add('bg',ko*.8);add('bd',-ko*1.2)}
  return P}
const parity=th=>th.vp==null?(th.vp=(S.vpN=(S.vpN||0)+1)%2):th.vp;
return{pose,par:parity}})();
/* ---------- the grand spell « Le Cri » (1st rage of the Voice): drawing code of the maquette c2-grands-sorts-fx (SC.p1), carried over as is ----------
   Instants: CRI (38-spells.js); threats {k:'cri', w: who (0 the Voice, 1-2 reflections), t0: start of the breath in, tl: the shout, ti: impact, big: the last, bigger one}.
   No word, no visual aid (no outline, no dotted line, no gauge). */
const criLin=(t,a,d)=>clamp((t-a)/d,0,1),criH=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
const criLn=(p,col,w)=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.stroke()};
const criPt=()=>({x:HX+16,y:HY-10});   // where the shout lands: the Watcher (as the orbs)
/* swelling (breath in) and shout of a body, from its threats */
function criEtat(w){let gonf=0,cri=0,big=0;
  for(const th of S.threats){if(th.k!=='cri'||th.w!==w)continue;const a=th.t0,h=th.tl,g=eio(criLin(gt,a,h-a-CRI.hush))*(1-criLin(gt,h,.07)),k=criLin(gt,h,.07)*(1-criLin(gt,h+(th.ti-th.tl),.35));
    if(g>gonf)gonf=g;if(k>cri)cri=k;if(th.big&&(g>0||k>0))big=1}
  return{gonf,cri,big}}
const criSc=E=>1-.22*E.gonf+.34*E.cri;
const criLueur=(o,g,s)=>{if(g>0)glowC(o[0],o[1],(20+90*g)*s,'210,170,255',.95*g)};
/* the active group of the Cry (latest pattern) */
const criGroup=()=>{let p=null;for(const th of S.threats)if(th.k==='cri')p=th.pat;return p?S.threats.filter(th=>th.k==='cri'&&th.pat===p):[]};
/* behind the bodies: the violet veil of the sound, the cracks of the arches at the first shout */
function criBack(){const L=criGroup();if(!L.length)return;
  const t0=Math.min(...L.map(x=>x.t0)),tl=Math.min(...L.map(x=>x.tl)),end=Math.max(...L.map(x=>x.ti)),env=criLin(gt,t0-.4,.4)*(1-criLin(gt,end+.2,.4));
  if(env<=0)return;
  const act=L.find(x=>gt>=x.t0&&gt<x.ti),al=(act?.5*criLin(gt,act.t0,.5):.18)*env;
  if(al>0){ctx.fillStyle=`rgba(10,2,24,${al})`;ctx.fillRect(-40,-40,W+80,H+80)}
  ctx.save();[[96,0],[268,1],[433,2],[908,3]].forEach(([x,i])=>{const f=criLin(gt,tl+.1+(3-i)*.07,.2)*.55*(1-criLin(gt,end+.5,.5));if(f<=0)return;
    if(i===3&&!L[0].crk){L[0].crk=1;MUSIC.fx('crackGlass')}
    for(let k=0;k<5;k++){let px=x,py=190,an=k/5*Math.PI*2+i;const p=[[px,py]];for(let n=0;n<3;n++){px+=Math.cos(an+(criH(k,n+i)-.5)*1.4)*18;py+=Math.sin(an+(criH(k,n+i)-.5)*1.4)*26;p.push([px,py])}ctx.globalAlpha=f;criLn(p,'#d9c8ff',1.3)}});ctx.restore()}
/* the reflections: dark at rest, the one that swells lights up and shouts */
function criBodies(){const L=criGroup();if(!L.length)return;
  const tl=Math.min(...L.map(x=>x.tl)),end=Math.max(...L.map(x=>x.ti));
  for(const i of[1,2]){const ne=criLin(gt,tl+.1+i*.15,.35)*(1-criLin(gt,end+.5,.5));if(ne<=0)continue;
    const E=criEtat(i),v=Math.max(E.gonf,E.cri),p=voicePos(i),sc=criSc(E);
    if(v>0)glowC(p.x,p.y-80*VK[i],130,'180,130,255',.55*v);
    ctx.save();ctx.translate(p.x,p.y+E.gonf*16);ctx.scale(sc,sc);ctx.translate(-p.x,-p.y);drawVoice(i,ne*(.28+.72*v),0,0);ctx.restore()}}
function drawBoss2(){
  criBack();
  const A=voiceAnim();
  let ko=S.mode==='ko'&&S.phase===2?clamp((gt-S.koT)/2,0,1):0;
  if(A.echo){if(!(S.echoA>0)){MUSIC.fx('echoArrive');S.echoT=gt}S.echoA=Math.min(1,(S.echoA||0)+.06)}else{S.echoA=Math.max(0,(S.echoA||0)-.05);if(!(S.echoA>0))S.echoT=null}   // S.echoT : début de l'apparition des reflets (ils se lèvent de l'eau, WX.V.echo)
  if(S.echoA>0){for(const i of[1,2]){
    // rage: a reflection shatters, sending a shard at the Watcher
    const br=S.threats.find(t=>t.k==='shard'&&t.from===i&&gt>=t.t0);
    if(br){if(!br.bk){br.bk=1;(S.trace||(S.trace={}))[i]=gt;const p=voicePos(i);burst(p.x,p.y-80,26,'#ece4ff',6,.9,.2);burst(p.x,p.y-20,16,'#9a86c8',4,1,.3);MUSIC.fx('crackGlass')}
      drawTrace(i);continue}
    const has=S.threats.some(t=>t.k==='orb'&&t.src===i&&gt>=t.t0&&gt<=t.tl+.15),rs=S.echoT!=null?1-eio(clamp((gt-S.echoT)/WX.V.echo.rise,0,1)):0;   // planche C2 P1 : le reflet se lève de la surface de l'eau au lieu d'apparaître d'un coup
      if(rs>0){ctx.save();ctx.beginPath();ctx.rect(0,0,W,GY+4);ctx.clip();ctx.translate(0,rs*WX.V.echo.drop)}
      drawVoice(i,Math.max(S.echoA*.5,traceA(i)),has?1:0,0);if(rs>0)ctx.restore()}}
  else if(S.trace)for(const i of[1,2])drawTrace(i);   // the rage echoes leave a pale trace in the hall until the end of the fight
  // permanent echo (Hard): its own body (slot 3) stays beside the Voice all fight, rages and final assault included,
  // and fires the orb after each spell
  if(S.d.hard){const on=S.mode==='play';S.peA=on?Math.min(1,(S.peA||0)+.04):Math.max(0,(S.peA||0)-.05);
    if(S.peA>0)drawVoice(3,S.peA*.5,S.threats.some(t=>t.pe&&gt>=t.t0&&gt<=t.tl+.15)?1:0,0)}
  // the responding clone (Normal and Hard): shows for its answer; for an orb it casts with the hand on the other side of the face (drawn flipped)
  {const rp=S.threats.find(t=>t.rp&&gt>=t.t0-.5&&gt<=(t.k==='wail'?t.tl:t.ti)+.25);if(rp)S.rpFlip=rp.k==='orb'?1:0;
    S.rpA=rp?Math.min(1,(S.rpA||0)+.07):Math.max(0,(S.rpA||0)-.06);
    if(S.rpA>0){const p=voicePos(4),cs=S.threats.some(t=>t.rp&&gt>=t.t0&&gt<=t.tl+.15)?1:0;ctx.save();if(S.rpFlip){ctx.translate(2*p.x,0);ctx.scale(-1,1)}drawVoice(4,S.rpA*.5,cs,0);ctx.restore()}}
  // final assault: the extra clone stays visible and fires without a warning (Normal and Hard)
  {const on=S.mode==='play'&&S.finalDone&&!!SP.rageEcho[vdk()],show=on&&S.threats.some(t=>t.re&&gt>=t.t0-.5&&gt<=t.ti+.2);   // the clone only shows 0.5 s before each of its shots, until its orb lands
    S.reA=show?Math.min(1,(S.reA||0)+.08):Math.max(0,(S.reA||0)-.06);
    S.vdA=on?Math.min(1,(S.vdA||0)+.04):Math.max(0,(S.vdA||0)-.05);
    if(S.reA>0)drawVoice(5,S.reA*.5,S.threats.some(t=>t.re&&gt>=t.t0&&gt<=t.tl+.15)?1:0,0)}
  // the Illusion of the wail: appears on the left, throws the second wave towards the Watcher, vanishes
  const iw=S.threats.find(t=>t.k==='wail'&&t.ill&&gt>=t.t0&&gt<=t.ti+.7);
  if(iw){const a=Math.min(clamp((gt-iw.t0)/.35,0,1),clamp((iw.ti+.7-gt)/.5,0,1)),I=SP.wail.ill;
    ctx.save();ctx.translate(2*I.x,0);ctx.scale(-1,1);drawVoice(1,a*.5,gt<=iw.tl+.2?1.4:0,0,{x:I.x,y:I.y+Math.sin(rt*1.6)*8});ctx.restore()}
  criBodies();
  ctx.save();
  if(hasFilter&&gt-S.bossFlash<.15)ctx.filter='brightness(1.8)';
  drawVoice(0,1-clamp((ko-.4)/.6,0,1),A.cast,ko);
  ctx.restore();
  if(ko>0&&!S.koBurst){S.koBurst=true;const p=voicePos(0);for(let i=0;i<4;i++)burst(p.x,p.y-82,16,'#f2ecff',7,1.6,.25)}
}
/* the keeper's lantern (a Watcher's lantern, turquoise flame): position after the mirror face shatters */
function lanternPos(t,fx,fy){const C=CINE_P1,d=t-C.drop;
  if(d<C.fall){const k=d/C.fall;return{x:fx-20*k,y:lerp(fy,GY,k*k),a:k*2.4,splash:false}}
  const s=eout(clamp((d-C.fall)/C.sink,0,1));return{x:fx-20+Math.sin(d*1.3)*4,y:GY+8+s*C.depth,a:2.4+Math.sin(d*1.1)*.25,splash:true,sub:s}}
/* a Watcher's lantern cage, unlit, hanging at the Rust King's belt */
function keeperLantern(x,y,a,t){const p=.55+.45*Math.sin(t*3.4);   // maquette A13 (lanterneEau)
  ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(1.7,1.7);
  ctx.save();ctx.globalCompositeOperation='lighter';glow(0,0,46,'rgba(79,224,204,.9)',Math.min(1,.6*p+.2));ctx.restore();
  ctx.strokeStyle='#8fb8ac';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,-17,4,Math.PI,0);ctx.stroke();
  ctx.fillStyle='#22423c';ctx.beginPath();ctx.moveTo(-6,-13);ctx.lineTo(6,-13);ctx.lineTo(9,-8);ctx.lineTo(-9,-8);ctx.closePath();ctx.fill();
  ctx.fillStyle=`rgba(150,255,235,${.4+.45*p})`;ctx.fillRect(-6,-9,12,15);
  ctx.fillStyle='#eafffa';ctx.beginPath();ctx.ellipse(0,-1,3,5.5,0,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#173430';ctx.lineWidth=1.5;for(const x0 of[-6,0,6]){ctx.beginPath();ctx.moveTo(x0,-9);ctx.lineTo(x0,6);ctx.stroke()}
  ctx.fillStyle='#22423c';ctx.fillRect(-8,6,16,3);ctx.restore()}
/* phase I end, over the water: the hatch opening on the hold, and the lantern's pulse once it has sunk */
function sinkGlow(t){
    // the hatch: the winch of the beam starts to turn (`HATCH.pre` s before the leaves lift), the chains tauten, then the leaves are pulled up and stay open (drawn with the hall, so the water reflects it)
    const C=CINE_P1;{const k=clamp((t-C.dim)/C.dimD,0,1);S.lampDim=k>0&&k<1?Math.sin(Math.PI*k)*(Math.sin(t*37)>-.3?1:.6):0}
    S.hatchPre=clamp((t-(C.hatch-HATCH.pre))/HATCH.pre,0,1);if(S.hatchPre>0&&once('winch')){MUSIC.fx('chainSlip');MUSIC.fx('clank')}
    S.hatchK=eio(clamp((t-C.hatch)/.8,0,1));if(S.hatchK>0&&once('hatch')){MUSIC.fx('plant');S.shake=6}
    if(S.hatchK>0)glow(HATCH.x,GY-30,90,'rgba(79,224,204,.8)',.3*S.hatchK);
  if(t<CINE_P1.drop+CINE_P1.fall)return;const vp=voicePos(0),q=lanternPos(t,vp.x,vp.y-96),p=.5+.5*Math.sin(t*3.4);
  ctx.save();ctx.globalCompositeOperation='lighter';glow(q.x,q.y,60+20*p,'rgba(79,224,204,.9)',.35+.3*p);ell(q.x,q.y-1,2.5,4,`rgba(220,255,248,${.5+.4*p})`);ctx.restore()}
function shard(x,y,s,a){ctx.save();ctx.translate(x,y);ctx.rotate(a*1.5);mirLame(s*.8,0);ctx.restore()}

