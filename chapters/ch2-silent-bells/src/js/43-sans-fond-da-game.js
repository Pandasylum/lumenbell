/* Phase III · forme II : le combat de la Sans-Fond dans la direction artistique des maquettes (c2-combats « P3 · la Sans-Fond » + retouches du 28/11).
   Le dessin est dans 43-sans-fond-da.js (code des maquettes). Ici seulement la liaison avec l'état du jeu : rien n'est recalculé, les temps, fenêtres,
   rythmes, poses du Veilleur et repère d'aide restent ceux du jeu (S.threats, S.cnt). Les instants du jeu sont rejoués dans le temps de la maquette
   (DA4().warp) ; les sons, secousses et gerbes de l'ancien rendu (drawEclGame, 68-form2-logic.js) sont conservés ici, aux mêmes instants et aux mêmes valeurs.
   Repère : la maquette a son sol en 424 et sa tour en 686 ; le jeu les pose en GY et LX (une seule translation autour du dessin). */
const P4DA=(()=>{
  const MX0=686,MG=424;
  const dx=()=>LX-MX0,dy=()=>GY-MG;
  const X=x=>x-dx();
  const rate=()=>S.bossHp<=S.bossMax/2?1.05:.7;                 // la cadence d'orbite du jeu (S.ecPhi) : la maquette tourne à .3 rad/s quand le jeu en fait .7
  const phase=g=>((S.ecPhi||0)+(g-gt)*rate())*(.3/.7)/.55;
  const RT=g=>rt+(g-gt);                                         // temps de jeu -> temps de rendu
  const ok=()=>S.phase===3&&S.form===2&&!S.cine&&S.mode!=='card';
  const pts=D=>D.pts({x:HX+30-dx(),y:HY-40-dy()},{x:(S.orbX!=null?S.orbX:HX+60)-dx(),y:(S.orbY!=null?S.orbY:GY-100)-dy()});
  const MEDY=()=>GY-270;                                         // le centre de la Sans-Fond dans le repère du jeu (maquette : G − 270)
  let NB=0,cur=null;                                             // NB : rang des cloches lancées (la pièce qui plonge, une par cloche)
  /* une série de sorts voisins (même écart maximal entre deux) : les projecteurs ou les cloches d'épaule restent en place entre deux tirs */
  function groupe(l,fin,ecart){l=l.slice().sort((a,b)=>a.t0-b.t0);const out=[];for(const th of l){if(fin(th)<=gt)continue;if(out.length&&th.t0-fin(out[out.length-1])>ecart)break;out.push(th)}return out}
  /* le contre en cours (ou son reste) : il garde sa propre horloge pour finir son dessin après la fin de S.cnt */
  let DAC={src:null};
  function contre(){const c=S.cnt;
    if(c&&c.k===3&&c!==DAC.src){const th=S.threats,sp=({ring:'ring',anchor:'anchor',shard:'shard',rain:'rain',glas:'glas',
        bell:th.some(t=>t.k==='sring')?'storm':'bell',cross:th.some(t=>t.k==='reform')?'recomp':th.some(t=>t.k==='bolt')?'sig':'cross'})[c.spell];
      DAC=sp?{src:c,t0:c.t,hitAt:c.hitAt,sp,rage:c.spell==='rain'||c.spell==='glas'||(c.spell==='bell'&&c.rage>1)}:{src:null}}
    if(DAC.src&&(gt<DAC.t0||gt-DAC.t0>1.6))DAC={src:null};
    return DAC.src?DAC:null}
  /* ce que la Sans-Fond doit montrer à cet instant : poses, méduse, effets des sorts ; les sons et gerbes de l'ancien rendu sont rejoués ici */
  function etat(D){
    const eds=[],meds=[],fxs=[],hit={x:HX+20,y:GY-80},s={T:phase(gt),tent:.75};
    if(!S.threats.some(t=>t.k==='sbl'))NB=0;
    for(const th of S.threats){
      if(gt<th.t0)continue;
      if(th.done&&th.res==='ok'&&!th.sfx){th.sfx=1;if(th.k==='ring')MUSIC.fx('bellHit');if(th.k==='trap')MUSIC.fx('bellBig')}
      if(th.k==='ring'){const n=th.ri%2?'rR2':'rR1',fin=th.done?th.okT+.5:th.ti+.1;
        if(gt<fin)eds.push(p=>{delete p[n]});
        fxs.push(c=>D.anneau(c,gt,{t0:th.t0,tl:th.tl,ti:th.ti,okT:th.done?th.okT:null,i:th.ri,orb:g=>D.orbAbs(n,phase(g))}));
        meds.push(m=>{m.o+=D.gestes(gt,[th.ti],.25)})}
      else if(th.k==='moon'){
        const an=S.threats.find(x=>x.k==='anch'&&Math.abs(x.t0-(th.ts+th.D))<1e-4),ti=an?an.ti:th.ts+th.D+1.3;
        const K=[[th.t0,.3],[th.ta-.45,1.5],[th.ta,1.95],[th.ta+.4,2.35],[ti-.55,3],[ti-.3,3.25],[ti,3.55],[ti+1.1,4.65],[ti+1.9,5.45]];
        for(let i=1;i<K.length;i++)if(K[i][0]<K[i-1][0]+.05)K[i][0]=K[i-1][0]+.05;
        const tau=D.warp(gt,K);
        eds.push(p=>{if(tau>.3&&tau<5.45)delete p.ancre});fxs.push(c=>D.luneFx(c,tau));meds.push(m=>{m.rot=D.gestes(tau,[1.3,3.55],.14,.8)});
        if(gt>=th.ts&&gt<=th.ts+th.D&&!th.wf){th.wf=1;MUSIC.fx('whoosh')}}
      else if(th.k==='anch'){if(gt>=th.tl&&!th.sf){th.sf=1;MUSIC.fx('chainSlip');burst(LX+60,GY-150,6,'#e8d8a8',3,.4)}}
      else if(th.k==='bolt')fxs.push(c=>D.signature(c,gt,th.t0,th.ti));
      else if(th.k==='trap'){
        const hs=[];for(let i=0;i<(th.blows||1);i++)hs.push(th.ta+i*(th.step||0));
        const tOut=Math.min(th.tb+.3,th.done?th.okT+.2:1e9);let T=null;
        eds.push(p=>{T=D.piege(gt,p,th.t0,hs,tOut);if(T)D.ST.piegeT=T});
        fxs.push(c=>{if(T)D.piegeFx(c,gt,T,th.t0,tOut);
          for(const h of hs){const u=(gt-h)/.35;if(u>0&&u<1)D.ring(c,D.HXM(),D.G-80,60+150*u,44+100*u,`rgba(200,250,255,${1-u})`,5*(1-u)+1)}});
        if(!th.done&&gt>th.ta)S.shake=Math.max(S.shake,3)}
      else if(th.k==='burst'){
        const tau=D.warp(gt,[[th.t0,.4],[th.ta,1.6],[th.ta+1.1,2.7]]),post=gt>th.ta?clamp((gt-th.ta)/1.1,0,1):0;
        meds.push(m=>D.eclatMed(tau,m));eds.push(p=>D.eclatPose(tau,p));fxs.push(c=>D.eclatFx(c,tau));
        if(post>0&&!th.bf){th.bf=1;S.shake=14;burst(LX,MEDY(),40,'#bff6ff',9,.9);MUSIC.fx('bellCascade')}}
      else if(th.k==='implode'){const IF=IMPLODE_FX,c=clamp((gt-th.t0)/(th.tb-th.t0),0,1),calm=gt>=th.tb-IF.quiet&&gt<th.tb,post=gt>th.tb?clamp((gt-th.tb)/1.1,0,1):0;
        const tau=D.warp(gt,[[th.t0,4.2],[th.tb,5.9],[th.tb+1.1,7]]);
        meds.push(m=>D.glasMed(tau,m));eds.push(p=>D.glasPose(tau,p));fxs.push(c=>D.glasFx(c,tau));if(tau>4.2&&tau<5.9)s.tent=1;
        S.shake=Math.max(S.shake,calm?0:c*(1-post)*IF.rumble);
        if(post>0&&!th.bf){th.bf=1;S.shake=22;S.flashT=gt;burst(LX,MEDY(),70,'#e8fdff',11,1.1);burst(LX,MEDY(),IMPLODE_FX.sprayN,'#ffffff',IMPLODE_FX.sprayV,1.4,.1);MUSIC.fx('explosion')}
        if(post>0&&post<1){const dist=Math.hypot(HX+20-LX,GY-80-MEDY()),rw=dist*IF.reach*eout(clamp(post/IF.waveT,0,1));
          if(rw>=dist&&!th.hf){th.hf=1;S.shake=Math.max(S.shake,IF.shake2);burst(HX+20,GY-80,30,'#e8fdff',9,.8)}}
        if(post>=.45&&!th.gf){th.gf=1;const q=D.orbAbs('tete',phase(gt));burst(q.x+dx(),q.y+dy(),26,'#fff3c4',8,.8,.3)}}
      else if(th.k==='reform'){const d=S.threats.find(x=>x.k==='disp'&&x.t0===th.ts+th.D),end=d?d.ti:th.ts+th.D+.5;
        const k=gt<th.tr?eio(clamp((gt-th.t0)/(th.tr-th.t0),0,1)):gt<end-.3?1:1-ein(clamp((gt-(end-.3))/.3,0,1));
        if(gt<end+.05){eds.push(p=>D.recompPose(p,k));
          if(k>.95&&!th.sf){th.sf=1;MUSIC.fx('clank');MUSIC.fx('ignite')}}
        fxs.push(c=>{const src=[D.TX,D.G-280];if(gt>=th.ts-.35&&gt<th.ts)D.faisceau(c,src,X(940),false,D.S01(gt,th.ts-.35,.2));
          if(gt>=th.ts&&gt<th.ts+th.D)D.faisceau(c,src,X(940-1000*((gt-th.ts)/th.D)),true,1)})}
      else if(th.k==='disp'){
        if(gt<th.ti+.05)fxs.push(c=>D.recompFragment(c,D.ei(D.S01(gt,th.t0,Math.max(.1,th.ti-th.t0)))));
        if(th.done&&!th.sf){th.sf=1;S.shake=12;burst(LX,MEDY(),40,'#9ff2ff',8,.9);MUSIC.fx('bellCascade')}}
      else if(th.k==='sbl'){if(th.ni==null)th.ni=NB++;
        const RB=BEACON_FX.rain.back,ret=th.done?Math.max(th.ti,th.okT):th.ti,h0=3,vol=[];
        const tau=D.warp(gt,[[th.t0,h0-.8],[th.tl,h0-.55],[th.ti,h0],[ret+RB,h0+.55]]);
        eds.push(p=>D.plongeon(tau,p,h0,th.ni,vol));fxs.push(c=>{D.plongeonFx(c,tau,vol);D.plongeonImpact(c,tau,h0)});
        meds.push(m=>{m.o+=D.geste(tau,h0-.7,.2,.3)});
        if(th.done&&gt>=th.tl&&!th.bf){th.bf=1;burst(hit.x,hit.y,th.res==='ok'?14:8,'#dff8ff',5,.5);MUSIC.fx(th.knell?'bellBig':'bellHit')}}
      else if(th.k==='sring'&&th.done&&gt-th.okT<.35&&!th.bf){th.bf=1;burst(hit.x,hit.y,th.res==='ok'?16:8,'#dff8ff',5,.5)}
    }
    /* faisceaux croisés : les deux cloches d'épaule en projecteurs, tant que la série dure (le noir entre deux balayages ne les rend pas) */
    const B=groupe(S.threats.filter(t=>t.k==='lbeam'),t=>t.ts+t.D+.7,1.3);
    if(B.length){const t0=Math.min(...B.map(t=>t.t0)),t1=Math.max(...B.map(t=>t.ts+t.D)),k=eio(D.S01(gt,t0-.4,.5))*(1-eio(D.S01(gt,t1+.15,.5)));
      const L=B.map(t=>({side:t.side,ts:t.ts,D:t.D,pre:Math.max(.2,t.ts-t.t0),x0:X(940),x1:X(-60)}));
      eds.push(p=>D.spotsPose(gt,p,L,k));meds.push(m=>{m.o+=.2*k});fxs.push(c=>{for(const b of L)D.balaiS(c,gt,D.ST.last,b)})}
    /* tempête de cloches : les cloches d'épaule à leur poste, un anneau par tir (temps de scène : annonce à 1,25, départ à 1,55, impact à 2) */
    const R=groupe(S.threats.filter(t=>t.k==='sring'),t=>t.ti+.5,1.5);
    if(R.length){const t0=Math.min(...R.map(t=>t.t0)),t1=Math.max(...R.map(t=>t.ti)),k=eio(D.S01(gt,t0-.2,.45))*(1-eio(D.S01(gt,t1+.1,.45)));
      const tauR=t=>D.warp(gt,[[t.t0,1.25],[t.tl,1.55],[t.ti,2]]),L=R.map(t=>({tau:tauR(t),side:t.side}));
      eds.push(p=>D.tempetePose(p,k,L));
      fxs.push(c=>{for(const t of R){if(gt<t.t0)continue;D.tempeteFx(c,tauR(t),D.ST.last,t.side);D.sparks(c,D.IMP.x+8,D.IMP.y,(gt-t.ti)/.3,10,46,'#9ff2ff',t.side+3)}})}
    s.med=m=>meds.forEach(f=>f(m));s.pose4=p=>eds.forEach(f=>f(p));
    const c=contre();if(c)s.riposte=RT(c.t0+c.hitAt);
    return{gt,s,fxs}}
  function tour(){const D=DA4();ctx.save();if(hasFilter&&gt-S.bossFlash<.15)ctx.filter='brightness(1.9)';ctx.translate(dx(),dy());pts(D);
    cur=etat(D);D.scene(ctx,rt,cur.s);ctx.restore()}
  /* les sorts et la riposte, au temps du jeu ; tout est dessiné dans le repère de la maquette (translation unique) */
  function fx(){if(!cur||cur.gt!==gt)return;const D=DA4();ctx.save();ctx.translate(dx(),dy());pts(D);
    for(const f of cur.fxs)f(ctx);
    const c=contre();
    if(c){const tt=gt-c.t0;D.riposte(ctx,{sp:c.sp,rage:c.rage,tt,hitAt:c.hitAt});
      if(!c.sh&&tt>=c.hitAt&&c.rage){c.sh=1;S.shake=Math.max(S.shake,c.sp==='glas'?34:24)}}   // la foudre secoue l'écran (visuel seulement)
    ctx.restore()}
  return{ok,tour,fx}})();
