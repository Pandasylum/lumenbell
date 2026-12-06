/* Phase III · forme I : le combat du Phare dans la direction artistique des maquettes (c2-combats « P3 · le Phare » + A18).
   Le dessin est dans 41-beacon-da.js (code des maquettes). Ici seulement la liaison avec l'état du jeu : rien n'est recalculé,
   les temps, fenêtres, rythmes, poses du Veilleur et repère d'aide restent ceux du jeu (S.threats, S.cnt, COUNTER3, R_CNT).
   Repère : la maquette a son sol en 424 et sa tour en 686 ; le jeu les pose en GY et LX (une seule translation autour du dessin). */
const P3DA=(()=>{
  const MX0=686,MG=424,NOMS=['rL0','rR0','rL1','rR1','rL2','rR2'];
  const dx=()=>LX-MX0,dy=()=>GY-MG;
  const RT=g=>rt+(g-gt);                              // temps de jeu -> temps de rendu (la cadence de repos tourne sur rt)
  const nomPierre=ri=>NOMS[Math.max(0,RINGS.indexOf(ri))];
  const lampeFaisceau=th=>th.dir<0?0:1;               // la lampe dont le faisceau part (balayage vers la gauche : lampe de gauche, comme la maquette)
  const lampeEclair=th=>th.side!=null?th.side:th.seed<.5?0:1;
  const ok=()=>S.phase===3&&S.form!==2&&!S.cine&&S.mode!=='card';
  const pts=D=>D.pts({x:HX+30-dx(),y:HY-40-dy()},{x:(S.orbX!=null?S.orbX:HX+60)-dx(),y:(S.orbY!=null?S.orbY:GY-100)-dy()});
  /* le contre en cours (ou son reste) : il garde sa propre horloge pour finir son dessin après la fin de S.cnt */
  let DAC={src:null};
  function contre(){const c=S.cnt;
    if(c&&c.k===3&&c!==DAC.src){const sp=c.rage===1?'night':c.rage>1?'morse':c.spell;DAC={src:c,t0:c.t,hitAt:c.hitAt,sp,side:c.side||0,ri:c.ri,lo:0}}
    if(DAC.src&&(gt<DAC.t0||gt-DAC.t0>(DAC.src.dur||1)+.6))DAC={src:null};   // the riposte's drawing lives as long as the riposte (R_CNT), plus its tail
    return DAC.src?DAC:null}
  const lampeContre=c=>c.sp==='bolt'?c.side:c.sp==='beam'?1-c.side:0;
  function decor(sansBaton){const D=DA3();D.decor(ctx,rt,GY-MG,sansBaton);
    const m=ok()?morseK():0;if(m>0){ctx.save();ctx.translate(0,GY-MG);ctx.fillStyle=`rgba(1,4,8,${.88*m})`;ctx.fillRect(-60,374,1080,MG+8-374);   // Morse : la mer s'aplatit et noircit
      ctx.fillStyle=`rgba(150,220,214,${.35*m})`;ctx.fillRect(-60,376,1080,1.5);ctx.restore()}}
  /* rages de la partie 1 (refonte du 1er décembre 2026) : fenêtres de temps lues sur les menaces, dessin seulement */
  const nightWin=()=>{let a=null,z=null,w=null;for(const th of S.threats){if(th.dive!=null){a=th.dive}if(th.k==='wall'&&th.night)w=th}if(a==null||!w)return null;z=w.ts+w.D;return{a,w,z}};
  function sinkK(){const N=nightWin();if(!N)return 0;const Z=BEACON_FX.night;return eio(clamp((gt-N.a)/(Z.dive*.8),0,1))*(1-eio(clamp((gt-(N.w.ts-Z.rise))/Z.rise,0,1)))}
  function nightVeil(){const N=nightWin();if(!N)return 0;const r=BEACON_FX.night.rise;return eio(clamp((gt-N.a)/.7,0,1))*(1-clamp((gt-(N.w.ts-r))/(r+.4),0,1))}
  function morseK(){let a=1e9,z=-1e9;for(const th of S.threats)if(th.morse!=null){a=Math.min(a,th.morse);z=Math.max(z,th.mEnd)}if(z<0)return 0;return clamp((gt-a)/.5,0,1)*(1-clamp((gt-z-.4)/.5,0,1))}
  function morseSpin(){for(const th of S.threats)if(th.morse!=null&&th.k==='beam'){const a=th.t0,b=th.ts+th.D;if(gt>a&&gt<b+.3)return eio(clamp((gt-a)/(b+.3-a),0,1))*Math.PI*2}return 0}
  function giantK(){for(const th of S.threats)if(th.k==='giant'){if(gt<th.t0)return 0;return eio(clamp((gt-th.t0)/(th.ta-th.t0),0,1))*(1-eio(clamp((gt-th.tb-.2)/.5,0,1)))}return 0}
  /* ce que la tour doit montrer à cet instant (lampes qui pivotent, tentacule du fouet, poing, pierres lancées, nuit, contre) */
  /* état réutilisé d'une image à l'autre : mêmes objet, tableaux et fermetures (plus d'allocation par image, sauf un objet par sort actif) */
  const E_={cast:[],vise:[]},E_wt=[],E_noW=[],E_fouets=[],E_vagues=[],E_pierres=[];let E_c=null,E_nA=1e9,E_nZ=-1e9,E_D=null;
  const E_pose3=(t,p)=>{const D=E_D;
      for(const th of E_fouets)p.t2.x+=D.geste(t,RT(th.ti),1)*6;
      for(const th of E_vagues){const g=D.geste(t,RT(th.ts),1,.8);p.poing.y-=Math.max(0,-g)*70;p.poing.r+=g*.12}
      for(const n of E_pierres)delete p[n];
      if(E_c&&E_c.sp==='chunk'){const u=gt-E_c.t0,q=p[nomPierre(E_c.ri)];if(u<.5)delete p[nomPierre(E_c.ri)];else if(q&&u<1.2){const k=1-(u-.5)/.7;q.x+=Math.sin(u*70)*4*k;q.r=(q.r||0)+Math.sin(u*55)*.06*k}}};   // planche : l'anneau touché tremble avant de se remettre
  const E_nuit=()=>E_D.S01(gt,E_nA-.2,.4)*(1-E_D.S01(gt,E_nZ+.1,.5));
  const E_gueule=t=>{const D=E_D;let m=0;for(const B of E_.cast)m=Math.max(m,D.S01(t,B.ts-1,.5)*(1-D.S01(t,B.ts+B.D,.3)));return .25*m};
  const E_eteinte=(t,i)=>{if(S.lampOut&&gt<S.lampOut.until&&S.lampOut.i===i)return true;
      for(const th of S.threats)if(th.k==='beam'&&th.dark&&gt>=th.t0&&gt<th.t0+th.dark&&lampeFaisceau(th)===i)return true;
      return false};
  /* planche : quand le contre éteint une lampe, toute la tour baisse d'un cran puis revient (1 s, celle de la lampe éteinte) */
  const E_baisse=()=>{const L=S.lampOut;if(!L||gt>=L.until)return 0;const u=1-(L.until-gt)/COUNTER3.lampOut;return u<.12?u/.12:1-eio(clamp((u-.12)/.88,0,1))};
  function etat(D){
    const s=E_;E_D=D;s.cast.length=0;s.vise.length=0;E_fouets.length=0;E_vagues.length=0;E_pierres.length=0;E_nA=1e9;E_nZ=-1e9;
    delete s.sansTour;delete s.tw;delete s.nuit;delete s.gueule;delete s.riposte;
    const fouets=E_fouets,vagues=E_vagues,pierres=E_pierres;
    for(const th of S.threats){
      if(th.k==='beam'&&th.low){}   // le balayage au ras de l'eau part de la tour plongée : les lampes ne pivotent pas
      else if(th.k==='beam'&&gt>th.t0-.6&&gt<th.ts+th.D+.7)s.cast.push({side:lampeFaisceau(th),dir:th.dir,ts:RT(th.ts),D:th.D,pre:Math.max(.2,th.ts-th.t0-(th.dark||0))});
      else if(th.k==='bolt'&&gt>th.t0-.6&&gt<th.ti+.8)s.vise.push({side:lampeEclair(th),a:RT(th.t0),h:RT(th.ti)});
      else if(th.k==='whip'&&gt>th.t0-1&&gt<th.ti+1.2)fouets.push(th);
      else if(th.k==='kwave'&&gt>th.ts-2&&gt<th.ts+1.2)vagues.push(th);
      else if(th.k==='chunk'&&gt>=th.t0&&(!th.done||gt<th.okT+.8))pierres.push(nomPierre(th.ri));
      if(th.night&&th.k==='bolt'){E_nA=Math.min(E_nA,th.t0);E_nZ=Math.max(E_nZ,th.ti)}}
    const c=E_c=contre();
    s.pose3=E_pose3;
    if(fouets.length){const f=fouets[0];s.sansTour=1;s.tw=[RT(f.t0),RT(f.ti+.7)]}
    if(E_nZ>0)s.nuit=E_nuit;
    if(s.cast.length)s.gueule=E_gueule;
    s.eteinte=E_eteinte;
    s.baisse=E_baisse;
    if(c)s.riposte=RT(c.t0+c.hitAt);
    s.wounds=S.wounds||0;{const w=S.woundTs||E_noW;E_wt.length=w.length;for(let i=0;i<w.length;i++)E_wt[i]=RT(w[i]);s.woundTs=E_wt}
    return s}
  /* Nuit : la lampe rôde sous l'eau (lueur, rides), jaillit pendant `lit`, tire son éclair, retombe dans une gerbe */
  function lampeNuit(D,th){const x=D.lp(D.IMP.x+190,D.TX-70,th.seed),w=Math.sin(gt*2.3+th.seed*9)*40,h0=th.ti-th.tell;
    if(gt<h0){const a=clamp((gt-th.dive)/.8,0,1),px=x+w;D.gl(ctx,px,MG+4,46,'110,235,255',.45*a);ctx.save();ctx.globalAlpha=a*.7;D.ring(ctx,px,MG+2,18+8*Math.sin(gt*5+th.seed),3,'rgba(190,250,255,.6)',1.5);ctx.restore();return}
    const up=D.eo(clamp((gt-h0)/Math.max(.1,th.tell),0,1)),dn=clamp((gt-th.ti-.1)/.35,0,1),px=x+Math.sin(h0*2.3+th.seed*9)*40,py=MG-up*130+dn*dn*150;
    if(dn<1){D.gl(ctx,px,py,70,'200,252,255',.9*(1-dn));D.dot(ctx,px,py,9,'#eafeff');D.ring(ctx,px,py,15,6,'rgba(120,230,255,.8)',2.5)}
    if(gt<h0+.3)D.sparks(ctx,px,MG,(gt-h0)/.3,14,60,'#dffcff',th.seed*7);   // la gerbe du jaillissement
    if(dn>.7&&dn<1)D.sparks(ctx,px,MG,(dn-.7)/.3,10,40,'#cff7ef',th.seed*3);
    D.eclairNuit(ctx,gt,h0,th.ti,[px,py]);D.traceEclair(ctx,D.IMP.x+6,(gt-th.ti)/.9,th.seed*10)}
  /* le mur d'eau de la Nuit : il se lève au pied de la tour pendant l'annonce, puis traverse (même course que la vague du Phare) */
  function murEau(D,th,X){if(gt>th.ts+th.D+.3)return;const s=(gt-th.ts)/th.D;
    if(gt<th.ts){const k=clamp((gt-th.t0)/(th.ts-th.t0),0,1);D.vague(ctx,X(LX-110),40+110*D.eo(k),k);return}
    if(!th.sf){th.sf=1;MUSIC.fx('whoosh')}const bx=X(Math.min(LX-110,940-1000*s)),h=150+Math.sin(gt*9)*5;D.vague(ctx,bx+40,h*.8,.6);D.vague(ctx,bx,h,1);
    for(let i=0;i<16;i++){const u=(gt*1.6+i/16)%1;D.dot(ctx,bx-h*.3+u*h*.9,MG-h*(1-u*.5)+u*u*60,1+3*(1-u),`rgba(232,255,246,${1-u})`)}}
  /* Morse : le faisceau long creuse un sillon dans la mer plate, qui se referme derrière lui */
  function sillon(D,th,X){const s=clamp((gt-th.ts)/th.D,0,1),x0=X(th.dir<0?940:-60),bx=X(th.dir<0?940-1000*s:-60+1000*s),a=1-clamp((gt-th.ts-th.D)/.6,0,1);
    ctx.save();ctx.globalAlpha=a;D.ln(ctx,[[x0,MG-2],[bx,MG-2]],'rgba(0,0,0,.85)',10);D.ln(ctx,[[x0,MG-8],[bx,MG-8]],'rgba(160,240,230,.6)',2);D.ln(ctx,[[x0,MG+4],[bx,MG+4]],'rgba(160,240,230,.4)',1.5);ctx.restore();
    if(s<1)for(let i=0;i<10;i++){const u=(gt*4+i/10)%1;D.dot(ctx,bx-th.dir*u*30,MG-8-Math.sin(Math.PI*u)*28,2.5*(1-u)+.5,`rgba(220,255,246,${1-u})`)}}
  /* Morse : un coup court lève une colonne d'eau sur le Veilleur ; elle reste debout et toutes retombent ensemble à la fin */
  function colonne(D,th){if(gt<th.ti||gt>th.mEnd+.6)return;const i=S.threats.filter(o=>o.morse===th.morse&&o.k==='bolt').indexOf(th),x=D.IMP.x+52+i*34,
    up=D.eo(clamp((gt-th.ti)/.15,0,1)),fall=clamp((gt-th.mEnd)/.45,0,1),h=(150+i*20)*up*(1-fall*fall);
    D.ride(ctx,x,(gt-th.ti)/.6,52);D.ride(ctx,x,(gt-th.ti-.14)/.6,34,.8);D.ride(ctx,x,(gt-th.mEnd-.2)/.7,64);   // planche : un anneau d'eau au pied de chaque colonne (long-court-court), puis à sa chute
    if(h>2){const g=ctx.createLinearGradient(0,MG-h,0,MG);g.addColorStop(0,'rgba(220,255,246,.95)');g.addColorStop(.5,'rgba(70,170,165,.8)');g.addColorStop(1,'rgba(8,50,60,.85)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x-16,MG+4);
      for(let k=0;k<=6;k++){const u=k/6;ctx.lineTo(x-14+Math.sin(gt*12+u*6+i)*3*(1-u),MG-h*u)}for(let k=6;k>=0;k--){const u=k/6;ctx.lineTo(x+14+Math.sin(gt*11+u*5+i)*3*(1-u),MG-h*u)}ctx.closePath();ctx.fill();
      for(let k=0;k<7;k++)D.dot(ctx,x+(k-3)*6,MG-h+Math.sin(gt*14+k)*4,4,'rgba(236,255,250,.9)')}
    if(fall>0&&fall<1)D.sparks(ctx,x,MG,fall,12,70,'#dffcff',i+2);if(up<1)D.sparks(ctx,x,MG,up,10,50,'#dffcff',i+5)}
  /* ultime : dressé de toute sa hauteur, il verse un faisceau géant sur le Veilleur (annonce : la lampe charge, un trait fin vise) */
  function geant(D,th){if(gt>th.tb+.6)return;const top=[D.TX,MG-280*(1+.24*giantK())],k=clamp((gt-th.t0)/(th.ta-th.t0),0,1),tx=D.IMP.x+10;
    {const ab=S.holding?D.S01(gt,th.ta,.25)*(1-D.S01(gt,th.tb,.3)):0;if(ab>0)D.pleinCadre(ctx,`rgba(0,3,10,${.5*ab})`)}   // planche : le ciel s'assombrit pendant l'absorption, la lumière bue ressort
    D.gl(ctx,top[0],top[1],60+120*k,'220,252,255',.5+.5*k);
    if(gt<th.ta){D.faisceau(ctx,top,tx,false,k);return}
    const a=1-clamp((gt-th.tb)/.6,0,1),w=120;ctx.save();ctx.globalAlpha=a;ctx.globalCompositeOperation='screen';ctx.fillStyle='rgba(150,244,255,.4)';ctx.beginPath();ctx.moveTo(top[0],top[1]-22);ctx.lineTo(tx-w,MG+6);ctx.lineTo(tx+w,MG+6);ctx.lineTo(top[0],top[1]+22);ctx.fill();
    ctx.fillStyle='rgba(240,255,255,.85)';ctx.beginPath();ctx.moveTo(top[0],top[1]-7);ctx.lineTo(tx-40,MG+6);ctx.lineTo(tx+40,MG+6);ctx.lineTo(top[0],top[1]+7);ctx.fill();ctx.restore();
    D.gl(ctx,tx,MG-40,170,'230,252,255',.8*a);if(gt<th.tb)S.shake=Math.max(S.shake,5);
    if(S.holding&&gt<th.tb)D.gl(ctx,S.orbX-dx(),S.orbY-dy(),110,'255,246,204',.6)}   // la lanterne boit le faisceau
  function tour(){const D=DA3(),sk=sinkK(),sp=morseSpin(),gk=giantK(),e=etat(D);ctx.save();if(hasFilter&&gt-S.bossFlash<.15)ctx.filter='brightness(1.9)';ctx.translate(dx(),dy());pts(D);
    if(nightWin())e.nuit=null;
    if(sk>0){ctx.beginPath();ctx.rect(-200,-400,1400,MG+10+400);ctx.clip();ctx.translate(0,sk*380)}   // Nuit : il plonge sous la ligne d'eau (le voile est posé après, plein cadre)
    if(sp){const k=Math.cos(sp);ctx.translate(D.TX,0);ctx.scale(Math.abs(k)<.06?.06*Math.sign(k||1):k,1);ctx.translate(-D.TX,0)}   // Morse : il tourne tout entier
    if(gk>0){ctx.translate(D.TX,MG);ctx.scale(1+.08*gk,1+.24*gk);ctx.translate(-D.TX,-MG)}   // ultime : il se dresse
    D.tour(ctx,rt,e);ctx.restore();
    const nv=nightVeil();if(nv>0)D.pleinCadre(ctx,`rgba(0,4,9,${.72*nv})`)}
  /* les sorts, au temps du jeu ; tout est dessiné dans le repère de la maquette (translation unique) */
  function fx(){const D=DA3(),X=x=>x-dx();ctx.save();ctx.translate(dx(),dy());pts(D);
    {const N=nightWin();if(N){const u=(gt-N.a-.3)/.7;if(u>0&&u<1){D.sparks(ctx,D.TX,MG-10,u,30,170,'#dffcff',3);D.ring(ctx,D.TX,MG+2,60+260*u,10+30*u,`rgba(200,250,240,${1-u})`,5*(1-u)+1)}if(u>0&&!N.w.sd){N.w.sd=1;MUSIC.fx('swell');S.shake=Math.max(S.shake,10)}}}   // la gerbe de la plongée
    for(const th of S.threats){
      if(gt<th.t0)continue;
      if(th.k==='bolt'&&th.dive!=null)lampeNuit(D,th);
      else if(th.k==='bolt'){if(gt<th.ti+.2){const src=D.boucheL(lampeEclair(th));if(th.night)D.eclairNuit(ctx,gt,th.t0,th.ti,src);else D.eclair(ctx,gt,th.t0,th.ti,src)}if(th.morse!=null)colonne(D,th);else D.traceEclair(ctx,D.IMP.x+6,(gt-th.ti)/.9,th.seed*10)}   // planche : trace d'impact et voile d'eau au pied du Veilleur
      else if(th.k==='beam'&&th.low){if(gt<th.ts+th.D+.1){const s=(gt-th.ts)/th.D,src=[D.TX-40,MG-12],x0=X(940),bx=X(940-1000*s);
        if(gt<th.ts)D.faisceau(ctx,src,x0,false,D.S01(gt,th.t0,.3));else{D.faisceau(ctx,src,bx,true,1);D.reflet(ctx,bx,.85,gt);for(let i=0;i<8;i++){const u=(gt*3+i/8)%1;D.dot(ctx,bx+(i-4)*12,MG-u*26,3*(1-u),`rgba(230,255,248,${1-u})`)}}
        D.gl(ctx,src[0],src[1],60,'200,250,255',.7)}}   // le balayage au ras de l'eau : la lampe sous la surface, l'écume soulevée sur le passage
      else if(th.k==='wall'){murEau(D,th,X)}
      else if(th.k==='giant'){geant(D,th)}
      else if(th.k==='beam'){if(th.morse!=null&&gt>=th.ts&&gt<th.ts+th.D+.6)sillon(D,th,X);if(gt<th.ts+th.D+.1){const s=(gt-th.ts)/th.D;
        D.balai(ctx,gt,{side:lampeFaisceau(th),ts:th.ts,D:th.D,pre:Math.max(.2,th.ts-th.t0-(th.dark||0)),x0:X(th.dir<0?940:-60),bx:X(th.dir<0?940-1000*s:-60+1000*s)});
        if(gt>=th.ts&&gt<th.ts+th.D)D.reflet(ctx,X(th.dir<0?940-1000*s:-60+1000*s),.85,gt);   // planche : un reflet glisse dans l'eau sous le faisceau
        if(S.finalDone&&S.holding&&gt>=th.ta&&gt<=th.tb)D.gl(ctx,X(S.orbX),S.orbY-dy(),90,'255,246,204',.5)}}   // la lanterne boit le faisceau (assaut final)
      else if(th.k==='spike'){if(gt<th.ti+.5)D.recifs(ctx,gt,th.t0,th.ti)}
      else if(th.k==='whip'){D.fouet(ctx,gt,th.t0,th.ti);if(!th.sf&&gt>=th.ti-.28){th.sf=1;MUSIC.fx('whoosh')}}
      else if(th.k==='chunk'){D.pierre(ctx,gt,th.t0,th.tl,th.ti,th.done?th.okT:null,nomPierre(th.ri));
        if(th.done&&gt>=th.tl&&th.res==='ok'&&!th.sf){th.sf=1;MUSIC.fx('bellHit')}}
      else if(th.k==='kwave'){const maree=S.threats.some(o=>o.tide&&Math.abs(o.t0-(th.ts+th.D))<.01);if(gt<th.ts+th.D+.3){const s=(gt-th.ts)/th.D,bx=X(Math.min(LX-110,940-1000*s));
        D.vagueP(ctx,gt,th.ts,bx,maree?104:96);
        if(maree&&gt>th.ts){const h=D.lp(30,104,D.eo(D.S01(gt,th.ts,.5)));D.gl(ctx,bx,MG-h*.92,46,'236,255,250',.75);for(let k=0;k<8;k++){const v=(gt*3+k/8)%1;D.dot(ctx,bx-10+k*4,MG-h*.95-v*14,1.8*(1-v)+.5,`rgba(244,255,252,${1-v})`)}}}   // planche : la marée, crête plus claire
        D.lisiere(ctx,X(-60),X(LX-110),(gt-(th.ts+th.D))/1,th.ts*7)}}   // planche : une lisière d'écume reste 1 s après le passage de la lame
    const c=contre();
    if(c){const tt=gt-c.t0,lamp=lampeContre(c);
      D.riposte(ctx,{sp:c.sp,tt,hitAt:c.hitAt,lamp,nom:nomPierre(c.ri)});
      if(!c.sh&&tt>=c.hitAt&&(c.sp==='night'||c.sp==='morse'||c.sp==='dazzle')){c.sh=1;S.shake=Math.max(S.shake,c.sp==='dazzle'?34:24)}   // la foudre secoue l'écran (visuel seulement)
      if(!c.lo&&tt>=c.hitAt&&(c.sp==='bolt'||c.sp==='beam')){c.lo=1;MUSIC.fx('lampOut');S.lampOut={i:lamp,until:gt+COUNTER3.lampOut}}   // la lampe touchée s'éteint 1 s (règle du jeu)
      if(c.sp==='beam'&&tt>=c.hitAt){if(!c.bm){c.bm=D.boucheL(lamp);MUSIC.fx('embers')}D.braises(ctx,c.bm[0],c.bm[1],(tt-c.hitAt)/1.4,16,lamp+1)}   // planche : des étincelles lentes retombent de la lampe touchée et flottent sur l'eau
      if(c.sp==='chunk'){if(tt>=.5&&!c.tq){c.tq=1;MUSIC.fx('ringTink')}const u=(tt-.5)/.6,q=u>0&&u<1?D.POSE0()[nomPierre(c.ri)]:null;if(q){D.ring(ctx,q.x,q.y,24+46*D.eo(u),9+16*D.eo(u),`rgba(255,246,204,${1-u})`,4*(1-u)+1);D.gl(ctx,q.x,q.y,50,'255,246,204',.6*(1-u))}}}   // planche : l'anneau revenu tinte
    garde();
    ctx.restore()}
  /* parade (planche C2 P3, section 3) : un éclat bleu bref à la pointe de l'arc, comme au C1, et une ride au pied du Veilleur ; garde brisée par la fatigue : gerbe d'écume.
     Dessin seulement, appelé par les deux formes (repère déjà translaté) ; l'arc lui-même reste celui du jeu (28-hero-draw.js). */
  function garde(){const D=DA3(),X=x=>x-dx();
    if(S.phase===3&&S.arc&&gt-S.arc.t0<.6){const u=gt-S.arc.t0,A=GUARD_FX.arc,k=u/(A.dur+.06);
      if(k<1){const a=1-k,cx=X(HX+16),cy=GY-80-dy(),px=cx+Math.cos(S.arc.a)*A.r,py=cy+Math.sin(S.arc.a)*A.r;D.gl(ctx,px,py,36,'191,240,255',.95*a);
        for(let i=0;i<4;i++){const an=i*Math.PI/2+.4,r=(8+14*D.eo(k))*a+3;D.ln(ctx,[[px-Math.cos(an)*r,py-Math.sin(an)*r],[px+Math.cos(an)*r,py+Math.sin(an)*r]],`rgba(226,248,255,${a})`,2.2)}}
      D.ride(ctx,X(HX),u/.6,42,.8)}
    if(S.phase===3&&S.domeBurst!=null&&gt-S.domeBurst<1)D.cratere(ctx,X(HX),gt-S.domeBurst,72,7)}
  return{ok,decor,tour,fx,garde}})();
