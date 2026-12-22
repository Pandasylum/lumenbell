/* ---------- Form II: L'Éclaté ---------- */
const ECY=GY-200;
/* form II: the three torso bells left standing on the reef, stacked (mouth heights) */
const STUMP={tb0:GY,tb1:GY-50,tb2:GY-94};
/* where the Lighthouse's bell comes to rest at the end of phase III (mouth centre, tilt) */
const BELL_REST={x:LX-150,y:GY-10,r:-.28};
function ecPose(T){let ri=0,si=0,bi=0;return TOWER.map(p=>{
  if(p.k.startsWith('tb'))return{x:p.e.x,y:STUMP[p.k],r:Math.sin(T*.6)*.04,z:-3};
  if(p.k==='fist'||p.k==='harp')return{x:p.e.x,y:p.e.y,r:p.e.r,z:-3};
  if(p.k==='ring'){const a=T*.55+ri*2*Math.PI/7;ri++;return{x:LX+Math.cos(a)*112,y:ECY+Math.sin(a)*36,r:a*.5,z:Math.sin(a)}}
  if(p.k==='seg'){const a=-T*.7+si*Math.PI/2;si++;return{x:LX+Math.cos(a)*168,y:ECY+28+Math.sin(a)*44,r:a,z:Math.sin(a)}}
  if(p.k==='sbell'){const s=bi?1:-1;bi++;return{x:LX+s*(142+Math.sin(T+s)*8),y:ECY-96+Math.cos(T*1.2+s)*8,r:-s*Math.PI/2,z:.5}}
  return{x:LX,y:ECY-132+Math.sin(T*1.3)*5,r:Math.PI,z:.5}})}
function drawAnchorQ(q){ctx.save();if(q.clip){ctx.beginPath();ctx.rect(0,0,W,GY+6);ctx.clip()}ctx.translate(q.x,q.y);ctx.scale(q.sc,q.sc);drawAnchor(0,0,Math.cos(q.a),Math.sin(q.a),0);ctx.restore()}
/* finale timing: the orbit stops with the gap facing the Watcher */
const EPHI05=Math.PI-12*Math.PI/7;
function ePhi(t){if(t<.6)return EPHI05+.55*(t-.5);const d=Math.min(t-.6,1.2);return EPHI05+.055+.55*(d-d*d/2.4)}
const EFALL=(()=>{const O=ecPose(ePhi(5)/.55),R=mulberry(73),out={};let rank=0;
  TOWER.forEach((p,i)=>{if(FIXED(p.k))return;const o=O[i];let x=clamp(o.x+(o.x-LX)*.35+(R()-.5)*30,360,945),y=GY-13,r=(R()-.5)*.5;
    if(p.k==='sbell'){y=GY-34;r=(o.x<LX?-1:1)*Math.PI/2}else if(p.k==='seg'){y=GY-10;r=(R()-.5)*.3}else if(p.k==='head'){x=BELL_REST.x;y=BELL_REST.y;r=BELL_REST.r}
    out[i]={x,y,r,ft:p.k==='head'?3:2.2+rank*.08};rank++});return out})();
const EHEAD=TOWER.findIndex(p=>p.k==='head');
/* the bell after the last blow: lying in the wreckage;
   the word « Crown » is no longer engraved here: it only shows in the close-up of the outro (88-cine-outro.js) */
const bellMarks=(crack)=>({crack:crack===undefined?true:crack});

/* the Watcher's finisher: a chain of lightning, then a pillar through the window */
const ZAPS=[.5,.72,.94,1.16,1.38,1.6,1.8];
const CSFX=(()=>{const L={'2:in':[[0,'glints'],[.3,'weepFar'],[1.1,'swell'],[1.95,'crackGlass'],[2.4,'shatter'],[2.4,'swell'],[3.05,'bellHit'],[3.1,'sting'],[3.15,'echoArrive']],
  '2:out':[[.3,'charge'],[1.45,'throw'],[1.75,'impactLight'],[1.75,'plant'],[1.8,'overload'],[2.0,'crackGlass'],[2.5,'swell'],[3.1,'explosion'],[3.1,'shatter'],[3.1,'bellBig'],[3.15,'wailLast'],[3.3,'glassRain'],[3.6,'echoArrive'],[3.75,'lanternSplash'],[3.8,'flameDim'],[3.9,'lanternSink'],[4.4,'voice'],[4.6,'hatchGroan'],[5.4,'rumble'],[5.6,'bilge']],
  '1:in':[[0,'rumble'],[.05,'hatchGroan'],[.1,'bilge'],[CINE_A.fall.t+.1,'whoosh'],[CINE_A.fall.t+CINE_A.fall.d,'step'],[CINE_A.pas.t,'anchorDrag'],[CINE_A.shadow.t,'heart'],[CINE_P2.slung+.05,'draw'],[CINE_P2.slung+.75,'whoosh'],[CINE_P2.slung+CINE_P2.slam,'slam'],[CINE_P2.slung+CINE_P2.slam,'plant'],[CINE_P2.slung+CINE_P2.slam+.05,'bellBig'],[CINE_P2.title,'sting']],
  '1:out':(M=>[[M.ancre,'chainSlip'],[M.ancre+M.dA,'plant'],[M.jambe,'crackRun'],[M.glisse,'chainSlip'],[M.choc,'slam'],[M.choc,'plant'],[M.choc+.03,'bellBig'],[M.choc+.1,'rumble'],[M.toll,'tollLast'],[M.toll+.9,'hush'],[M.toll+1.5,'lanternHum']])(CINE_A.mort),
  '3:in':[[1.6,'heart'],[3.5,'burst'],[3.7,'creature'],[9.2,'plant'],[9.3,'creature'],[10.1,'ignite'],[11.7,'beam'],[12.3,'sting']],
  '3:out':[[.5,'thunder'],[.7,'scream'],[4.4,'fallWhine'],[5,'stars'],[6,'dissolve'],[8.3,'sting']]};
  {const P=CINE_A.pas;for(let i=0;i<P.n;i++){const u=P.t+(i+P.u)*P.d;L['1:in'].push([u,'step'],[u+.04,'chainStep'])}}
  /* 3:in : un « clank » par pièce posée, aux instants de la maquette A16 (départ + durée de LISTE, 42-p3-da.js) ; ajoutés au premier son de la scène (cineSfx) */
  Object.values(FALL).forEach(F=>L['3:out'].push([F.ft+.55,'chunk']));
  return L})();
CINE_V.die.order.forEach((si,o)=>CSFX['2:out'].push([CINE_V.die.t+o*CINE_V.die.step,o%2?'glints':'crackGlass']));   // la Voix meurt : chaque miroir qui s'éteint a son éclat (avant, le silence)
CSFX['3:out']=[[0,'charge'],...ZAPS.map(z=>[z,'zap']),[1.95,'swell'],[2.7,'thunder'],[2.72,'explosion'],[2.9,'scream'],[5.3,'whooshDown'],[5.7,'bellBig'],[5.75,'plant'],[5.9,'fallWhine'],[7.5,'dissolve'],[7.6,'stars'],[9.2,'sting'],[9.2,'crackedBell'],[10,'hush'],[10.4,'tideFar']];   // la mort A12 entière (le coup de grâce du Veilleur compris) ; les pièces sont déjà au sol (Glas) : seule la grande cloche tombe
CSFX['3:p2']=[[0,'rumble'],[.4,'chunk'],[.7,'bellHit'],[1.0,'chunk'],[1.3,'bellBig'],[1.6,'chunk'],[2.2,'heart'],[3.0,'creature'],[3.2,'chunk'],[3.45,'chunk'],[3.7,'chunk'],[4.0,'refill'],[4.05,'burst'],[4.1,'murmur'],[5.6,'chainSlip'],[6.4,'bellSoft'],[7.2,'bellSoft'],[8.0,'bellSoft'],[8.8,'bellSoft'],[9.6,'bellChime'],[10.3,'ignite']];   // le Phare s'effondre, la Sans-Fond sort de la caisse et se bâtit (CINE_PH.p2)
/* secousse des entrées et fins de phase des Chapitres I et II de la Voix et de l'Ancien : chaque coup lourd du son secoue l'écran (celles du Phare viennent de la maquette) */
const CSHAKE={explosion:20,plant:11,slam:16,bellBig:12,crackedBell:12,shatter:10,chunk:5,impactLight:8,thunder:14},CSHAKE_KEYS={'2:in':1,'2:out':1,'1:in':1,'3:p2':1};
function cineSfx(t,key){if(key==='3:in'&&!CSFX.inClank){CSFX.inClank=1;DA3().X.LISTE.forEach(l=>{if(l[0]!=='cape')CSFX['3:in'].push([l[4]+l[5],'clank'])})}  const L=CSFX[key];if(!L)return;L.forEach((c,i)=>{if(t>=c[0]&&once('fx'+i)){MUSIC.fx(c[1]);if(CSHAKE_KEYS[key]&&CSHAKE[c[1]])S.shake=Math.max(S.shake,CSHAKE[c[1]])}})}
/* the light of the Watcher against the Voice: three flat tones, and the waves of the shattered glass */
const VO_T=['rgba(78,170,214,.7)','#a5e6f7','#f6feff'],VO_L=['rgba(58,160,214,.8)','#6fcff0','#e6faff'],VO_O=['#7fcbe6','#effcff'],VO_V=['#7d5fd0','#c9b2ff'],VO_A=[0,0],VO_B=[0,0],VO_P=Array.from({length:9},()=>[0,0]),VO_C=Array.from({length:5},()=>[0,0]);
function cineBoss(){
  const t=gt-S.cine.t0,k=S.cine.k,ph=S.phase;
  cineSfx(ph===2&&k==='in'?CV.tm(t):t,ph+':'+k);   /* entrée de la Voix : les sons suivent le temps de la maquette (l'approche dans la glace s'y insère) */
  /* ===== Voice (shown as Phase I) ===== */
  if(ph===2&&k==='in'){
    // maquette A13: the hall's mirrors light up one after the other, ten fragments gather into the great mirror, violet cracks; then (lot 8) the Voice comes closer inside the glass and walks through it
    const vp=voicePos(0);CV.entree(t,vp,vp.x-684,(vp.y+VOICE_ART.oy-95*VOICE_ART.s)-122);
    return}
  if(ph===2&&k==='out'){
    const vp=voicePos(0);
    // 1. the Watcher raises his staff and charges a ball of light
    const ch=clamp((t-.3)/1.1,0,1),thr=clamp((t-1.4)/.15,0,1),fl=clamp((t-1.45)/.32,0,1);
    const ov=clamp((t-1.75)/1.35,0,1),boom=t>=3.1;
    S.heroPose=t<.3?null:t<1.4?{staffA:lerp(-1.42,-1.62,eio(clamp((t-.3)/.3,0,1))),lean:-.08*eio(ch)}:t<3.4?{staffA:lerp(-1.62,-.55,eout(thr)),lean:.12*thr+(t>1.75?Math.sin(t*40)*.01*ov:0)}:null;
    const tr=t>1.75&&!boom?ov*ov*5:0,jx=(Math.random()-.5)*tr,jy=(Math.random()-.5)*tr;
    const KF=S.koFrom,bl=KF?CV.sm(CV.sg(t,0,CINE_V.ko.blend)):1,koC=KF?KF.ko*(1-bl):0;   // from the final blow: same pose, same height, then the cinematic's keys
    const PV=CV.pose('out',Math.min(t,3.1)),fpt=CV.facePos(PV,vp),fx=fpt.x+jx,fy=fpt.y+jy;   // maquette A13: the face follows the pose
    if(!boom){if(S.trace)for(const i of[1,2])drawTrace(i);   // the pale traces of the rage echoes stay in the hall, as in the fight
      S.vPose=KF&&bl<1?CV.mix(KF.P,CV.pose('out',t),bl):CV.pose('out',t);ctx.save();ctx.translate(jx,jy);drawVoice(0,1,t>1.75?1:0,koC);ctx.restore();S.vPose=null}
    const ox=(S.orbX||HX+40)+S.heroDX,oy=(S.orbY||GY-170)+S.heroDY;
    if(t>.3&&t<1.45){const r=4+18*eio(ch);
      for(let i=0;i<7;i++){const u=(t*1.6+i/7)%1,R=(1-u)*92+10,a=i*2.4+u*3.4,e=3+3*u;ctx.globalAlpha=ch*Math.sin(Math.PI*u);LB.fx.virgule(ctx,ox,oy,R,R*.9,a,a+.9,e,VO_T[1],.7);LB.fx.virgule(ctx,ox,oy,R,R*.9,a+.1,a+.8,e*.45,VO_T[2],.72)}
      ctx.globalAlpha=1;LB.fx.lames(ctx,ox,oy,6,r*3,11,rt*.8,r*.24,VO_T);LB.fx.foyer(ctx,ox,oy,r*1.15,rt*2,VO_T);S.shake=Math.max(S.shake,ch*2)}
    // 2. the throw
    if(fl>0&&fl<1){const e=ein(fl),bx=lerp(ox,fx,e),by=lerp(oy,fy,e)-Math.sin(Math.PI*e)*40;
      for(let i=0;i<9;i++){const ee=ein(Math.max(0,fl-i*.035));VO_P[i][0]=lerp(ox,fx,ee);VO_P[i][1]=lerp(oy,fy,ee)-Math.sin(Math.PI*ee)*40}
      LB.fx.brisure(ctx,VO_P,1,22,VO_T[0],1);LB.fx.brisure(ctx,VO_P,.85,14,VO_T[1],1);LB.fx.brisure(ctx,VO_P,.6,7,VO_T[2],1);
      LB.fx.lames(ctx,bx,by,10,58,9,rt*3,7,VO_T);LB.fx.foyer(ctx,bx,by,25,rt*3,VO_T)}
    // 3. overload: the light floods the mirror, cracks spread, beams burst out
    if(t>=1.75&&!boom){
      if(once('hit')){S.flashT=gt;S.shake=10;burst(fx,fy,24,'#ffffff',6,.6)}
      S.shake=Math.max(S.shake,2+ov*9);
      // a stream of light still pouring from the staff
      {VO_A[0]=ox;VO_A[1]=oy;VO_B[0]=fx;VO_B[1]=fy;const sd=1+Math.floor(t*(LB.motion.reduced()?0:14));LB.fx.eclair(ctx,VO_A,VO_B,{w:3.4+ov*3.2,seed:sd%50+1,br:2,amp:.55,T:VO_T});LB.fx.foyer(ctx,ox,oy,11+4*ov,rt*2,VO_T)}
      // blades of light breaking out of the cracks, longer and longer
      LB.fx.lames(ctx,fx,fy,14,60+230*ov,9+2*Math.floor(ov*5),.4+rt*.12,5+6.5*ov,VO_L);
      // the cracks run across the glass
      const R=mulberry(41);
      for(let i=0;i<14;i++){const a=i/14*Math.PI*2+R()*.3,reach=clamp(ov*1.6-i*.04,0,1)*(30+R()*10);for(let s2=1;s2<=4;s2++){const d=reach*s2/4,b=a+(R()-.5)*.5;VO_C[s2][0]=fx+Math.cos(b)*d;VO_C[s2][1]=fy+Math.sin(b)*d*1.2}VO_C[0][0]=fx;VO_C[0][1]=fy;if(reach>1){LB.fx.brisure(ctx,VO_C,1,3,'#3f8fb4',1);LB.fx.brisure(ctx,VO_C,1,1.5,'#f2feff',1)}}
      glow(fx,fy,50+ov*80,'rgba(160,226,250,.9)',.3+ov*.3);LB.fx.foyer(ctx,fx,fy,14+ov*22,rt*3,VO_T);
      if(Math.random()<ov)burst(fx,fy,2,'#dff8ff',5,.5);
    }
    // 4. explosion
    if(boom){
      if(once('s')){S.flashT=gt;S.shake=24;burst(fx,fy,70,'#ffffff',12,1.1);burst(fx,fy,40,'#9fe4ff',9,1);for(let i=0;i<6;i++)burst(fx,fy,30,i%2?'#f2ecff':'#b48cff',7,2.8,.06)}
      const q=t-3.1;if(q<1){
        LB.fx.onde(ctx,fx,fy,20+q*680,20+q*680,Math.max(.01,q),34,VO_O,.5);LB.fx.onde(ctx,fx,fy,14+q*470,14+q*470,Math.max(.01,q),22,VO_V,2.4);
        if(q<.55){const u=q/.55;ctx.save();ctx.globalAlpha=1-u*u;LB.fx.lames(ctx,fx,fy,20+90*u,150+300*eout(u),15,.3,19*(1-u*.7),VO_L);LB.fx.foyer(ctx,fx,fy,70*(1-u*.6),t*3,VO_T);ctx.restore()}}
      CV.sparks(fx,fy,q,90,9,420,'235,248,255');CV.sparks(fx,fy,q,60,11,300,'180,140,255');
      const U=CINE_V.undo,e=eio(clamp((t-U.gone)/U.goneD,0,1)),PU=CV.pose('out',t);S.noFace=true;
      CV.chute(t,vp,PU);   // lot 8: the empty robe falls on the water like cloth, then sinks (no fade)
      if(e>.6)ell(vp.x,GY+2,80*e,7,`rgba(200,190,220,${.35*(1-clamp((t-5.4)/1,0,1))})`)}
    // the keeper's lantern drops from the shattered face into the water and sinks, pulsing
    if(boom){const q=lanternPos(t,fx,fy);if(q.splash&&once('splash')){burst(q.x,GY,26,'#cff7ef',5,.7,.35);S.ripT=gt;S.ripX=q.x}
      ctx.save();ctx.globalAlpha=1-.3*(q.sub||0);keeperLantern(q.x,q.y,q.a,t);ctx.restore();if(S.ripT)CV.sparks(S.ripX,GY,gt-S.ripT,24,3,120,'207,247,238')}
    if(S.ripT){const q=gt-S.ripT;if(q<1.6){ctx.strokeStyle=`rgba(200,250,240,${.6*(1-q/1.6)})`;ctx.lineWidth=2;for(let i=0;i<3;i++){const r=q*90+i*18;ctx.beginPath();ctx.ellipse(S.ripX,GY+3,r,r*.1,0,0,Math.PI*2);ctx.stroke()}}}
    return}
  /* ===== Rust King (shown as Phase II) ===== */
  if(ph===1){CA[k==='in'?'entree':'mort'](t);return}   // 86-cine-ancien.js
  /* ===== Drowned Beacon (Phase III) ===== */
  if(ph===3&&k==='in'){cineGuard(t);S.heroDY=0;pharEntree(t);return}   // maquette A16 : la Sans-Fond sort de la carcasse et bâtit le Phare (84-cine-phases.js, 42-p3-da.js) ; le geste appris reste celui du jeu
  if(ph===3&&k==='out'){pharMort(t);return}   // maquette A12 : la mort reprise après le Glas, puis le plan final (45-p3-form2-da.js)
  if(ph===3&&k==='p2'){pharNaissance(t);return}   // une seule scène : le Phare s'effondre, la Sans-Fond sort de la caisse et se bâtit (45-p3-form2-da.js)
}
function cineOverlay(){
  const t=gt-S.cine.t0,k=S.cine.k,ph=S.phase;
  /* lot 8 : plus d'éclair blanc plein écran ; la nuit se referme derrière les personnages (cineNuit, 84-cine-phases.js) */
  if(ph===2&&k==='in')title(CV.tm(t),3.1,PH[2].eye(),PH[2].boss(),CH_COL[2]);
  if(ph===2&&k==='out')fadeAll(clamp((t-6.5)/.7,0,1));
  if(ph===1)CA.voile(t,k);
  if(ph===3&&k==='in')title(t,12.3,PH[3].eye(),_('The Drowned Lighthouse','Le Phare Noyé'),CH_COL[2]);
  if(ph===3&&k==='p2'){const shat=_('The Bottomless','La Sans-Fond');title(t,CINE_PH.p2.open+.8,PH[3].eye(),shat,CH_COL[2])}
  /* bandes cinéma et fondus des cinématiques du Phare (au-dessus de tout, Veilleur compris) */
  if(ph===3&&k==='in'&&t<.8)fadeAll(1-t/.8);
  if(ph===3&&k==='p2'){const B=CINE_PH.p2.bars,L=CINE_LEN[3].p2;CFX.bandes(ctx,eio(clamp(t/B[0],0,1))*(1-eio(clamp((t-(L-B[1]))/B[1],0,1))))}
  if(ph===3&&k==='out'){const O=CINE_PH.out,L=outMortLen(),u=t-L-O.fade;if(t>=L&&u<0)fadeAll((t-L)/O.fade);if(u>=0){CFX.bandes(ctx,1);if(u<.5)fadeAll(1-u/.5)}}
}
