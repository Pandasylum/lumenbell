/* Phase III · forme I : le combat du Phare dans la direction artistique des maquettes (c2-combats « P3 · le Phare » + A18).
   Le dessin est dans 41-beacon-da.js (code des maquettes). Ici seulement la liaison avec l'état du jeu : rien n'est recalculé,
   les temps, fenêtres, rythmes, poses du Veilleur et repère d'aide restent ceux du jeu (S.threats, S.cnt, COUNTER3, R_CNT).
   Repère : la maquette a son sol en 424 et sa tour en 686 ; le jeu les pose en GY et LX (une seule translation autour du dessin). */
const P3DA=(()=>{
  const MX0=686,MG=424,NOMS=['rL0','rR0','rL1','rR1','rL2','rR2'],TX0=686,GY0=424;   // repère de la maquette : tour et sol
  const dx=()=>LX-MX0,dy=()=>GY-MG;
  const RT=g=>rt+(g-gt);                              // temps de jeu -> temps de rendu (la cadence de repos tourne sur rt)
  const nomPierre=ri=>NOMS[Math.max(0,RINGS.indexOf(ri))];
  const lampeFaisceau=th=>th.dir<0?0:1;               // la lampe dont le faisceau part (balayage vers la gauche : lampe de gauche, comme la maquette)
  const lampeEclair=th=>th.side!=null?th.side:th.seed<.5?0:1;
  /* grand final du Morse (menace `fin`) : temps depuis son début, Phare dressé, lumière revenue (à l'impact du contre ; sans contre, juste après la tenue) */
  const FIN=()=>{for(const th of S.threats)if(th.k==='fin'&&gt>th.b-.3&&gt<th.b+7.5*th.f){const D=DA3(),Z=BEACON_FX.morse.fin,m=(gt-th.b)/th.f,c=contre(),hit=c&&c.t0>=th.b-.01?c.t0+c.hitAt:th.tb+.4;
    return{th,m,Z,lum:gt>=hit?1:0,rise:D.eio(D.S01(m,Z.dark,Z.rise))*(1-D.eio(D.S01(m,Z.fall,.8)))}}return null};
  const ok=()=>S.phase===3&&S.form!==2&&!S.cine&&S.mode!=='card';
  const pts=D=>D.pts({x:HX+30-dx(),y:HY-40-dy()},{x:(S.orbX!=null?S.orbX:HX+60)-dx(),y:(S.orbY!=null?S.orbY:GY-100)-dy()});
  /* le contre en cours (ou son reste) : il garde sa propre horloge pour finir son dessin après la fin de S.cnt */
  let DAC={src:null};
  function contre(){const c=S.cnt;
    if(c&&c.k===3&&c!==DAC.src){const sp=c.rage===1?'mer':c.rage>1?'morse':c.spell;DAC={src:c,t0:c.t,hitAt:c.hitAt,sp,side:c.side||0,ri:c.ri,lo:0}}
    if(DAC.src&&(gt<DAC.t0||gt-DAC.t0>1.6))DAC={src:null};
    return DAC.src?DAC:null}
  const lampeContre=c=>c.sp==='bolt'?c.side:c.sp==='beam'?1-c.side:0;
  function decor(sansBaton){const D=DA3();D.decor(ctx,rt,GY-MG,sansBaton)}
  /* ce que la tour doit montrer à cet instant (lampes qui pivotent, tentacule du fouet, poing, pierres lancées, nuit, contre) */
  function etat(D){
    const s={cast:[],vise:[]},fouets=[],vagues=[],pierres=[];let nA=1e9,nZ=-1e9,mer=null;
    for(const th of S.threats){
      if(th.k==='beam'&&gt>th.t0-.6&&gt<th.ts+th.D+.7)s.cast.push({side:lampeFaisceau(th),dir:th.dir,ts:RT(th.ts),D:th.D,pre:Math.max(.2,th.ts-th.t0-(th.dark||0))});
      else if(th.k==='bolt'&&gt>th.t0-.6&&gt<th.ti+.8)s.vise.push({side:lampeEclair(th),a:RT(th.t0),h:RT(th.ti)});
      else if(th.k==='whip'&&gt>th.t0-1&&gt<th.ti+1.2)fouets.push(th);
      else if(th.k==='kwave'&&gt>th.ts-2&&gt<th.ts+1.2)vagues.push(th);
      else if(th.k==='chunk'&&gt>=th.t0&&(!th.done||gt<th.okT+.8))pierres.push(nomPierre(th.ri));
      else if(th.k==='mer'&&th.n===2&&gt>th.b-.3&&gt<th.b+9.4*th.f)mer=th;
      if(th.night){nA=Math.min(nA,th.t0);nZ=Math.max(nZ,th.ti)}}
    /* La mer se dresse : les lanternes se lèvent (bouche au ciel), puis le bras du harpon le lève et le plante ; temps de la maquette */
    const MK=mer&&(t=>{const m=(t-RT(mer.b))/mer.f,S01=D.S01,eio=D.eio;return{lever:eio(S01(m,1.0,1.4))*(1-eio(S01(m,3.15,.25))),arme:eio(S01(m,4.9,.8))*(1-S01(m,5.85,.15)),plante:S01(m,5.85,.15)*(1-eio(S01(m,7.9,.8)))}});
    if(mer)for(let i=0;i<2;i++)s.vise.push({side:i,a:RT(mer.b+1.0*mer.f),h:RT(mer.b+2.95*mer.f),up:1});
    const c=contre();
    s.pose3=(t,p)=>{
      if(MK){const{lever,arme,plante}=MK(t),tourne=(n,px,py,a)=>{const q=p[n];if(!q)return;const dx=q.x-px,dy=q.y-py;p[n]=Object.assign({},q,{x:px+dx*Math.cos(a)-dy*Math.sin(a),y:py+dx*Math.sin(a)+dy*Math.cos(a),r:(q.r||0)+a})};
        ['yL','brasLH','brasLB'].forEach(n=>tourne(n,TX0-48,GY0-272,lever*.85+arme*.75-plante*.3));
        ['yR','brasRH','poing'].forEach(n=>tourne(n,TX0+48,GY0-272,-lever*.85));
        if(p.harpon){const q=p.harpon;p.harpon=Object.assign({},q,{x:q.x-plante*34,y:q.y-lever*70-arme*130+plante*46,r:(q.r||0)+arme*.5-plante*.25})}}
      for(const th of fouets)p.t2.x+=D.geste(t,RT(th.ti),1)*6;
      for(const th of vagues){const g=D.geste(t,RT(th.ts),1,.8);p.poing.y-=Math.max(0,-g)*70;p.poing.r+=g*.12}
      for(const n of pierres)delete p[n];
      if(c&&c.sp==='chunk'&&gt-c.t0<.5)delete p[nomPierre(c.ri)]};
    if(fouets.length){const f=fouets[0];s.sansTour=1;s.tw=[RT(f.t0),RT(f.ti+.7)]}
    if(nZ>0)s.nuit=()=>D.S01(gt,nA-.2,.4)*(1-D.S01(gt,nZ+.1,.5));
    const F=FIN();if(F){const o=s.nuit;s.nuit=()=>Math.max(o?o():0,F.lum?0:D.S01(gt,F.th.b,.25))}   // tout s'éteint, la lumière revient d'un bloc
    if(s.cast.length)s.gueule=t=>.25*Math.max(0,...s.cast.map(B=>D.S01(t,B.ts-1,.5)*(1-D.S01(t,B.ts+B.D,.3))));
    s.eteinte=(t,i)=>{if(F&&!F.lum&&gt>=F.th.b)return true;if(S.lampOut&&gt<S.lampOut.until&&S.lampOut.i===i)return true;
      for(const th of S.threats)if(th.k==='beam'&&th.dark&&gt>=th.t0&&gt<th.t0+th.dark&&lampeFaisceau(th)===i)return true;
      return false};
    if(c)s.riposte=RT(c.t0+c.hitAt);
    return s}
  function tour(){const D=DA3();ctx.save();if(hasFilter&&gt-S.bossFlash<.15)ctx.filter='brightness(1.9)';ctx.translate(dx(),dy());pts(D);const F=FIN();if(F&&F.rise>0){ctx.translate(MX0,MG);ctx.scale(1+.06*F.rise,1+.2*F.rise);ctx.translate(-MX0,-MG)}   // le Phare se dresse hors de l'eau
    D.tour(ctx,rt,etat(D));ctx.restore()}
  /* les sorts, au temps du jeu ; tout est dessiné dans le repère de la maquette (translation unique) */
  function fx(){const D=DA3(),X=x=>x-dx();ctx.save();ctx.translate(dx(),dy());pts(D);
    for(const th of S.threats){
      if(th.k==='fin'){const F=FIN();if(F&&F.th===th){D.fin(ctx,F.m,X,F.lum,F.rise,F.Z);const ts=F.Z.dark+F.Z.rise+F.Z.open,ta=(th.ta-th.b)/th.f;
        for(const[a,v]of[[ts,12],[ta,16]]){const k='sh'+a;if(!th[k]&&F.m>=a){th[k]=1;S.shake=Math.max(S.shake,v)}}}   // secousses : la lampe s'ouvre, le faisceau passe sur le Veilleur (visuel seulement)
        continue}
      if(th.k==='mer'){if(th.n===2){const m=(gt-th.b)/th.f;D.mer(ctx,m,X);
        for(const[a,f]of[[3.2,5],[3.75,12],[6.0,18],[7.15,14]]){const k='sh'+a;if(!th[k]&&m>=a){th[k]=1;S.shake=Math.max(S.shake,f)}}}   // secousses de la maquette (visuel seulement)
        continue}
      if(gt<th.t0)continue;
      if(th.k==='bolt'){if(gt<th.ti+.2){const src=D.boucheL(lampeEclair(th));if(th.night)D.eclairNuit(ctx,gt,th.t0,th.ti,src);else D.eclair(ctx,gt,th.t0,th.ti,src)}}
      else if(th.k==='beam'){if(gt<th.ts+th.D+.1){const s=(gt-th.ts)/th.D;
        D.balai(ctx,gt,{side:lampeFaisceau(th),ts:th.ts,D:th.D,pre:Math.max(.2,th.ts-th.t0-(th.dark||0)),x0:X(th.dir<0?940:-60),bx:X(th.dir<0?940-1000*s:-60+1000*s)});
        if(S.finalDone&&S.holding&&gt>=th.ta&&gt<=th.tb)D.gl(ctx,X(S.orbX),S.orbY-dy(),90,'255,246,204',.5)}}   // la lanterne boit le faisceau (assaut final)
      else if(th.k==='spike'){if(gt<th.ti+.5)D.recifs(ctx,gt,th.t0,th.ti)}
      else if(th.k==='whip'){D.fouet(ctx,gt,th.t0,th.ti);if(!th.sf&&gt>=th.ti-.28){th.sf=1;MUSIC.fx('whoosh')}}
      else if(th.k==='chunk'){D.pierre(ctx,gt,th.t0,th.tl,th.ti,th.done?th.okT:null,nomPierre(th.ri));
        if(th.done&&gt>=th.tl&&th.res==='ok'&&!th.sf){th.sf=1;MUSIC.fx('bellHit')}}
      else if(th.k==='kwave'){if(gt<th.ts+th.D+.3){const s=(gt-th.ts)/th.D,maree=S.threats.some(o=>o.tide&&Math.abs(o.t0-(th.ts+th.D))<.01);
        D.vagueP(ctx,gt,th.ts,X(Math.min(LX-110,940-1000*s)),maree?104:96)}}}
    const c=contre();
    if(c){const tt=gt-c.t0,lamp=lampeContre(c);
      D.riposte(ctx,{sp:c.sp,tt,hitAt:c.hitAt,lamp,nom:nomPierre(c.ri)});
      if(!c.sh&&tt>=c.hitAt&&(c.sp==='mer'||c.sp==='morse'||c.sp==='dazzle')){c.sh=1;S.shake=Math.max(S.shake,c.sp==='dazzle'?34:24)}   // la foudre secoue l'écran (visuel seulement)
      if(!c.lo&&tt>=c.hitAt&&(c.sp==='bolt'||c.sp==='beam')){c.lo=1;S.lampOut={i:lamp,until:gt+COUNTER3.lampOut}}}   // la lampe touchée s'éteint 1 s (règle du jeu)
    ctx.restore()}
  return{ok,decor,tour,fx}})();
