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
    if(DAC.src&&(gt<DAC.t0||gt-DAC.t0>(DAC.src.dur||1)+.6))DAC={src:null};   // the riposte's drawing lives as long as the riposte (R_CNT), plus its tail
    return DAC.src?DAC:null}
  /* onde sonore (aspect seul ; mêmes instants t0 / ti / okT que le jeu) : anneau au sol au départ qui s'estompe, voie claire au sol de la tour au Veilleur,
     repère ambre en pointillés qui se resserre à l'arrivée, arc de tête qui chauffe vers l'ambre, anneau d'écume plat au contact. Traits seuls. */
  function sonde(c,th){
    const hx=HX+20,gy=GY,sx=LX-60,u=clamp((gt-th.t0)/(th.ti-th.t0),0,1),X0=X(sx),X1=X(hx),Yg=gy-dy(),Yh=GY-80-dy();
    if(th.done){const q=(gt-th.okT)/.35;if(q<0||q>=1)return;
      const col=th.res==='ok'?COUNTER3.col:'234,252,255',rx=24+60*q;
      c.save();c.strokeStyle=`rgba(${col},${1-q})`;c.lineWidth=3;c.beginPath();c.ellipse(X1,Yg,rx,rx*.22,0,0,Math.PI*2);c.stroke();
      if(th.res==='ok'){c.lineWidth=2;c.beginPath();c.ellipse(X1,Yg,rx*.55,rx*.12,0,0,Math.PI*2);c.stroke()}
      c.restore();return}
    const x=X(lerp(sx,hx,eout(u))),s0=clamp((gt-th.t0)/.5,0,1);
    c.save();c.lineCap='round';
    if(s0<1){const rx=26+54*s0;c.strokeStyle=`rgba(190,240,255,${.8*(1-s0)})`;c.lineWidth=3;c.beginPath();c.ellipse(X0,Yg,rx,rx*.22,0,0,Math.PI*2);c.stroke()}   // anneau au sol, départ
    c.strokeStyle=`rgba(190,240,255,${.35*clamp((gt-th.t0)/.3,0,1)})`;c.lineWidth=2;c.beginPath();c.moveTo(X0,Yg);c.lineTo(X1,Yg);c.stroke();   // voie claire, tour -> Veilleur
    const rr=lerp(74,26,u);c.setLineDash([7,6]);c.strokeStyle=`rgba(255,190,100,${.35+.55*u})`;c.lineWidth=2.5;c.beginPath();c.ellipse(X1,Yg,rr,rr*.22,0,0,Math.PI*2);c.stroke();c.setLineDash([]);   // repère ambre, se resserre
    const R=lerp(190,255,u),G2=lerp(240,190,u),B=lerp(255,100,u);   // arc de tête : cyan -> ambre
    for(let i=0;i<3;i++){c.strokeStyle=`rgba(${R|0},${G2|0},${B|0},${.9-i*.25})`;c.lineWidth=4-i;c.beginPath();c.ellipse(x+i*14,Yh,16+i*5,70+i*6,0,Math.PI*.55,Math.PI*1.45);c.stroke()}
    c.restore()}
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
        if(S.p4glas){S.p4glas.tb=th.tb;S.p4glas.t0=th.t0;meds.push(m=>D.glasMed(tau,m))}   // glas chevauché : les pièces restent au sol (dessin plus bas)
        else{meds.push(m=>D.glasMed(tau,m));eds.push(p=>D.glasPose(tau,p));fxs.push(c=>D.glasFx(c,tau))}if(tau>4.2&&tau<5.9)s.tent=1;
        S.shake=Math.max(S.shake,calm?0:c*(1-post)*IF.rumble);
        if(post>0&&!th.bf){th.bf=1;S.shake=22;S.flashT=gt;burst(LX,MEDY(),70,'#e8fdff',11,1.1);burst(LX,MEDY(),IMPLODE_FX.sprayN,'#ffffff',IMPLODE_FX.sprayV,1.4,.1);MUSIC.fx('explosion')}
        if(post>0&&post<1){const dist=Math.hypot(HX+20-LX,GY-80-MEDY()),rw=dist*IF.reach*eout(clamp(post/IF.waveT,0,1));
          if(rw>=dist&&!th.hf){th.hf=1;S.shake=Math.max(S.shake,IF.shake2);burst(HX+20,GY-80,30,'#e8fdff',9,.8)}}}   // (the old gold burst on the bell at .45 s after the blast is gone: it only showed when the assault FAILED, since a success is a KO that clears the threats, and read as a counter)
      else if(th.k==='reform'){const d=S.threats.find(x=>x.k==='disp'&&x.t0===th.ts+th.D),end=d?d.ti:th.ts+th.D+.5;
        const k=gt<th.tr?eio(clamp((gt-th.t0)/(th.tr-th.t0),0,1)):gt<end-.3?1:1-ein(clamp((gt-(end-.3))/.3,0,1));
        if(gt<end+.05){eds.push(p=>D.recompPose(p,k));
          if(k>.95&&!th.sf){th.sf=1;MUSIC.fx('clank');MUSIC.fx('ignite')}}
        fxs.push(c=>{const src=[D.TX,D.G-280];if(gt>=th.ts-.35&&gt<th.ts)D.faisceau(c,src,X(940),false,D.S01(gt,th.ts-.35,.2));
          if(gt>=th.ts&&gt<th.ts+th.D)D.faisceau(c,src,X(940-1000*((gt-th.ts)/th.D)),true,1)})}
      else if(th.k==='disp'){
        if(gt<th.ti+.05)fxs.push(c=>D.recompFragment(c,D.ei(D.S01(gt,th.t0,Math.max(.1,th.ti-th.t0)))));
        if(th.done&&!th.sf){th.sf=1;S.shake=12;burst(LX,MEDY(),40,'#9ff2ff',8,.9);MUSIC.fx('bellCascade')}}
      else if(th.k==='gulf'){if(gt<th.tb+.6){const tau=D.warp(gt,[[th.t0,.4],[th.ta,2.0],[th.tb,5.0],[th.tb+.5,5.5]]);fxs.push(c=>D.gouffre(c,tau,RT(gt)));meds.push(m=>{m.o+=.25*D.S01(tau,.4,1)})}
        if(gt>=th.ta&&!th.s1){th.s1=1;MUSIC.fx('swell')}if(gt>=th.tb&&!th.s2){th.s2=1;S.shake=Math.max(S.shake,14);MUSIC.fx('bellBig')}}
      else if(th.k==='spit'){if(gt<th.ti+.7)fxs.push(c=>D.crache(c,gt,th.tl,th.ti,th.tl-th.t0,th.i,th.big,RT(gt)));
        if(th.done&&!th.bf){th.bf=1;burst(hit.x,hit.y,th.res==='ok'?(th.big?30:14):8,'#dff8ff',th.big?8:5,.5);MUSIC.fx(th.big?'bellBig':'bellHit');if(th.big)S.shake=Math.max(S.shake,16)}}
      else if(th.k==='sbl'&&(th.ronde||th.knell)){if(th.done&&gt>=th.tl&&!th.bf){th.bf=1;burst(hit.x,hit.y,th.res==='ok'?14:8,'#dff8ff',5,.5);MUSIC.fx(th.knell?'bellBig':'bellHit')}}   // dessinés plus bas (ronde, glas chevauché)
      else if(th.k==='sbl'){if(th.ni==null)th.ni=NB++;
        const RB=BEACON_FX.rain.back,ret=th.done?Math.max(th.ti,th.okT):th.ti,h0=3,vol=[];
        const tau=D.warp(gt,[[th.t0,h0-.8],[th.tl,h0-.55],[th.ti,h0],[ret+RB,h0+.55]]);
        eds.push(p=>D.plongeon(tau,p,h0,th.ni,vol));fxs.push(c=>{D.plongeonFx(c,tau,vol);D.plongeonImpact(c,tau,h0)});
        meds.push(m=>{m.o+=D.geste(tau,h0-.7,.2,.3)});
        if(th.done&&gt>=th.tl&&!th.bf){th.bf=1;burst(hit.x,hit.y,th.res==='ok'?14:8,'#dff8ff',5,.5);MUSIC.fx(th.knell?'bellBig':'bellHit')}}
      else if(th.k==='sring'&&th.done&&gt-th.okT<.35&&!th.bf){th.bf=1;burst(hit.x,hit.y,th.res==='ok'?16:8,'#dff8ff',5,.5)}
      else if(th.k==='sonic')fxs.push(c=>sonde(c,th))   // onde sonore : rendu seulement (traits, sans flou ni gerbe)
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
    /* Pluie de cloches (rage 2) : la ronde tourne autour d'elle, chaque cloche part à son tour, frappe, revient à sa place ; puis la ronde se resserre en roue de lumière qui roule sur le Veilleur */
    const RD=S.threats.filter(t=>t.k==='sbl'&&t.ronde),WH=S.threats.find(t=>t.k==='wheel');
    if(RD.length||WH){const n=(RD[0]||WH).rn,a0=RD.length?Math.min(...RD.map(t=>t.t0)):WH.t0,wk=WH?D.S01(gt,WH.t0,WH.ta-WH.t0):0,al=D.S01(gt,a0-.6,.5)*(1-wk),RB=BEACON_FX.rain.back,T_=RT(gt);
      fxs.push(c=>{const skip=[];
        for(const th of RD){const ret=th.done?th.okT:null;if(gt>=th.tl&&(ret==null||gt<ret+RB)){skip[th.ri]=1;const home=D.rondePos(th.ri,n,T_);let x,y,r;
          if(ret==null){const k=D.eio(D.S01(gt,th.tl,th.ti-th.tl));x=D.lp(home[0],D.IMP.x+20,k);y=D.lp(home[1],D.IMP.y-20,k)-Math.sin(Math.PI*k)*50;r=k*6}
          else{const k=D.eio(D.S01(gt,ret,RB));x=D.lp(D.IMP.x+20,home[0],k);y=D.lp(D.IMP.y-20,home[1],k)-Math.sin(Math.PI*k)*70;r=(1-k)*-5;D.gl(c,x,y,40,'255,225,150',.5)}
          D.gl(c,x,y,40,'200,250,255',.5);D.bronze(c,x,y,1.2,r,1)}
          else if(gt>th.tl-.35&&gt<th.tl){const h=D.rondePos(th.ri,n,T_);D.gl(c,h[0],h[1],60,'220,252,255',D.S01(gt,th.tl-.35,.35))}}   // la cloche qui va partir s'allume
        D.ronde(c,T_,n,al,skip,1+2*wk);
        if(WH&&gt>=WH.t0&&gt<WH.tb+.5){const fk=D.eio(wk),P0=[D.MED.x,D.MED.y+10],P1=[D.IMP.x+170,D.G-100],ro=D.S01(gt,WH.ta,WH.tb-WH.ta),
          pre=D.S01(gt,WH.t0+(WH.ta-WH.t0)*.5,(WH.ta-WH.t0)*.5),x=gt<WH.ta?D.lp(P0[0],P1[0],D.eio(pre)):D.lp(P1[0],D.IMP.x-170,ro),y=gt<WH.ta?D.lp(P0[1],P1[1],D.eio(pre)):P1[1];
          D.roue(c,T_,fk,x,y,1-D.S01(gt,WH.tb,.5));if(gt>=WH.ta&&gt<WH.tb)D.sparks(c,x,D.G,((gt-WH.ta)*3)%1,10,60,'#eafcff',3)}})}
    if(WH&&gt>=WH.ta&&!WH.s1){WH.s1=1;MUSIC.fx('whoosh');S.shake=Math.max(S.shake,8)}
    /* Glas (ultime) : elle laisse tout tomber au sol, chevauche la grande cloche et la fait sonner ; chaque glas part de la cloche vers le Veilleur.
       Fin : l'onde brise la cloche sous elle, elle tombe dans ses débris, la lumière volée revient au Veilleur (puis la fin actuelle du chapitre) */
    /* glas chevauché : les pièces tombent là où la mort A12 les laisse (D.CHUTE), elle chevauche la grande cloche debout et la fait sonner ; il tient, puis relâche :
       l'onde d'or frappe la cloche, et elle reste là (le coup de grâce et la chute sont dans la cinématique de fin, qui part de cet état, sans coupure).
       Glas raté : l'assaut repart (LB.rageState) ; pendant le rugissement, elle ramasse ses pièces et remonte à sa place (GR.back, posé par glas()), puis tout retombe : pas de saut d'image. */
    const GR=S.finalDone&&S.p4glas?S.p4glas:null;
    if(GR){const back=GR.back!=null?1-D.eio(D.S01(gt,GR.back,1.2)):0,ret=0,fall=Math.max(D.eio(D.S01(gt,GR.a,.9)),back),C=D.CHUTE,BX=D.TX+C.tete.x,BY=D.G-34,post=GR.tb!=null&&gt>GR.tb&&S.mode==='ko'?gt-GR.tb:-1,KN=S.threats.filter(t=>t.k==='sbl'&&t.knell);
      let rock=0;for(const th of KN){const u=(gt-th.t0)/(th.ti-th.t0+.3);if(u>0&&u<1)rock=Math.max(rock,Math.sin(u*Math.PI*2)*(1-u)*1.6)}   // she swings the bell from the start of the tell
      if(post>=0&&post<.6)rock=Math.max(rock,Math.sin(post/.6*Math.PI*3)*(1-post/.6));   // l'onde frappe : la cloche vacille
      eds.push(p=>{let i=0;for(const n in p){const q=p[n],Q=C[n];if(!Q||n==='cape')continue;i++;
        if(n==='tete'){q.x=D.lp(q.x,BX,fall);q.y=D.lp(q.y,BY-28,fall);q.r=D.lp(q.r||0,0,fall)+rock*.12;q.sx=D.lp(q.sx||1,Q.sx,fall);q.sy=D.lp(q.sy||1,Q.sy,fall);if(fall>.5)q.z=-2;continue}
        const k=Math.max(D.eio(D.S01(gt,GR.a+(i%7)*.06,.6)),back);q.x=D.lp(q.x,D.TX+Q.x,k);q.y=D.lp(q.y,D.G+Q.y,k*k);q.r=D.lp(q.r||0,Q.r,k);q.sx=D.lp(q.sx||1,Q.sx,k);q.sy=D.lp(q.sy||1,Q.sy,k);if(k>.5)q.z=-2}});
      meds.push(m=>{m.x=D.lp(m.x,BX,fall);m.y=D.lp(m.y,BY-150+rock*6,fall);m.r=D.lp(m.r,58,fall);if(fall>.5)m.brise=true});
      fxs.push(c=>{for(const th of KN){if(gt<th.t0||gt>th.ti+.45)continue;
          /* l'annonce (GLAS_FX) : la cloche s'embrase et se gonfle d'un anneau qui se resserre, puis l'onde part ; elle est cernée de sombre pour se lire sur tout fond */
          if(gt<th.ti){const a=D.S01(gt,th.t0,Math.max(.05,th.ti-th.t0));D.gl(c,BX,BY-40,GLAS_FX.glow*(.5+.5*a),'255,226,150',.45+.5*a);
            const rr=GLAS_FX.ring*(1-a)+40;c.strokeStyle='rgba(10,4,2,.6)';c.lineWidth=7;c.beginPath();c.ellipse(BX,BY-40,rr,rr*.7,0,0,Math.PI*2);c.stroke();c.strokeStyle=`rgba(255,240,200,${.5+.5*a})`;c.lineWidth=3.5;c.stroke()}
          if(gt<th.tl)continue;const k=D.S01(gt,th.tl,th.ti-th.tl),x=D.lp(BX+40,D.IMP.x+10,k),fa=1-D.S01(gt,th.ti,.45),sc=1+.5*k;   // le glas : l'onde, de la cloche au Veilleur
          for(let j=0;j<3;j++){const ex=x-j*18,ry=(70+j*8)*sc,rx=(20+j*6)*sc;c.strokeStyle=`rgba(10,4,2,${.55*fa})`;c.lineWidth=(GLAS_FX.w-j*1.6)+4;c.beginPath();c.ellipse(ex,D.IMP.y,rx,ry,0,Math.PI*.55,Math.PI*1.45);c.stroke();
            c.strokeStyle=`rgba(255,240,200,${(1-j*.22)*fa})`;c.lineWidth=GLAS_FX.w-j*1.6;c.stroke()}
          D.gl(c,x,D.IMP.y,70*sc,'255,226,150',.5*fa);if(gt>=th.ti)D.sparks(c,D.IMP.x+10,D.IMP.y,(gt-th.ti)/.45,16,90,'#fff3c4',th.ti*7|0)}
        if(GR.t0!=null&&gt>GR.t0&&post<0&&!ret){const k=D.S01(gt,GR.t0,GR.tb-GR.t0);D.ring(c,BX,BY-150,220*(1-k)+30,150*(1-k)+20,`rgba(220,255,255,${k})`,2+5*k)}   // il tient : elle aspire tout vers elle
        if(post>=0&&post<.45){const e=D.eo(post/.45);c.strokeStyle=`rgba(255,246,204,${1-.4*e})`;c.lineWidth=8*(1-e*.5);c.beginPath();c.ellipse(D.lp(D.IMP.x+12,BX,e),D.lp(D.IMP.y,BY-40,e),30+40*e,70+20*e,0,-Math.PI*.45,Math.PI*.45);c.stroke()}   // il relâche : l'onde d'or file vers la cloche
        if(post>=.45&&post<1.2){const u=D.S01(post,.45,.75);D.sparks(c,BX,BY-30,u,30,220,'#fff3c4',7);D.gl(c,BX,BY-40,140*(1-u)+40,'255,240,200',.8*(1-u))}});
      if(post>=.45&&!GR.bk){GR.bk=1;S.shake=Math.max(S.shake,16);MUSIC.fx('bellBig')}}
    /* blessures (un gros contre = une blessure qui reste, WOUND4) : une pièce de sa ronde tombe et reste au sol (places de la mort A12, D.CHUTE), et des fentes de lumière
       s'ouvrent sur son manteau (deux par blessure) ; à la seconde, sa lumière baisse */
    {const wn=S.wounds||0;if(wn>0){const t=RT(gt),W=(S.woundTs||[]).map(RT),Z=WOUND4;let M=null;const tombe={};
      meds.push(m=>{M={x:m.x,y:m.y,r:m.r};if(wn>=2)m.o*=Z.dim});
      eds.push(p=>{Z.chute.slice(0,wn).forEach((n,i)=>{const q=p[n];if(!q)return;tombe[n]={q:{...q},i};delete p[n]})});   // taken out of her round: drawn below, falling then lying
      fxs.push(c=>{const D3=DA3();
        for(const n in tombe){const {q,i}=tombe[n],Q=D.CHUTE[n],g={x:D.TX+Q.x,y:D.G+Q.y,r:Q.r,sx:Q.sx,sy:Q.sy},e=D.cl((t-W[i])/Z.d),b=e>=1?Math.max(0,Math.sin(Math.PI*D.cl((t-W[i]-Z.d)/.3)))*8:0;
          D.piece1(c,n,{x:D.lp(q.x,g.x,e),y:D.lp(q.y,g.y,e*e)-Math.sin(Math.PI*e)*30-b,r:D.lp(q.r||0,g.r,e)+(e<1?e*3:0),sx:D.lp(q.sx,g.sx,e),sy:D.lp(q.sy,g.sy,e)});
          const k=(t-W[i]-Z.d)/.6;if(k>0&&k<1)CFX.poussiere(c,g.x,D.G+3,k,50,90+i)}
        if(!M)return;const k=M.r/80;Z.fentes.slice(0,2*wn).forEach((f,j)=>D3.fente(c,M.x+M.r*f[0],M.y+M.r*f[1],f[2]*k,j,t,W[j>>1]??-99,undefined,f[3]))})}}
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
  /* annonce des glas : halo de la cloche (rayon px), anneau qui se resserre (rayon de départ), épaisseur de l'onde (px) */
  /* blessures de la Sans-Fond : pièces qui tombent (une par blessure ; ni anneau, ni cloche, ni ancre : celles des attaques), durée de chute, fentes [x, y en rayons depuis son centre, échelle, angle], baisse de lumière à la 2e */
  const WOUND4={chute:['brasRH','yL'],d:.8,fentes:[[-.5,-.62,1.1,-.5],[.55,-.5,1,.55],[-.12,-.82,.95,.1],[.78,-.12,.9,1.1]],dim:.8};
  const GLAS_FX={glow:150,ring:150,w:8};
  const R4=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
  return{ok,tour,fx}})();
