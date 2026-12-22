/* Phase III · forme I : le combat du Phare dans la direction artistique des maquettes (c2-combats « P3 · le Phare » + A18).
   Le dessin est dans 42-p3-da.js (code des maquettes). Ici seulement la liaison avec l'état du jeu : rien n'est recalculé,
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
  function decor(){DEC.RECIFS.noircir(ok()?morseK():0);DA3().decor(ctx,rt,GY-MG)}   // Morse : la mer noircit (19-decor-recifs.js)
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
    if(c)s.riposte=RT(c.t0+c.hitAt);s.ripSp=c?c.sp:null;
    s.wounds=S.wounds||0;{const w=S.woundTs||E_noW;E_wt.length=w.length;for(let i=0;i<w.length;i++)E_wt[i]=RT(w[i]);s.woundTs=E_wt}
    return s}
  /* Nuit : la lampe rôde sous l'eau (lueur, rides), jaillit pendant `lit`, tire son éclair, retombe dans une gerbe */
  /* NUIT_T : `signe` s avant qu'elle jaillisse, la foudre court déjà sur l'eau autour d'elle (une lampe à la fois, le signe grandit jusqu'au coup) ; `fil` = part du trajet que
     l'éclair parcourt, mince, pendant que la lampe est dehors : le coup suit le même tracé. Dessin seul, instants du jeu inchangés */
  const NUIT_T={signe:.65,r:[16,120],fil:.62,T:['rgba(40,150,190,.55)','#8fefff','#f6ffff']};
  function signeNuit(px,th,k,fin){if(k<=0||fin<=0)return;const Z=NUIT_T,R=lerp(Z.r[0],Z.r[1],k*k),y=MG+4,q=Math.floor(gt*13);ctx.save();ctx.globalAlpha*=Math.min(1,k*4)*fin;
    for(const[f,col]of[[1,'#0d4a63'],[.66,'#2b9dbd'],[.32,'#d9fbff']]){ctx.fillStyle=col;ctx.beginPath();for(let i=0;i<=16;i++){const a=i/16*Math.PI*2,j=f*(i%2?.72:1)*(1+.12*Math.sin(gt*17+i*2.4)),X=px+Math.cos(a)*R*.62*j,Y=y+Math.sin(a)*R*.13*j;i?ctx.lineTo(X,Y):ctx.moveTo(X,Y)}ctx.fill()}
    for(let i=0;i<6;i++){const a=i/6*Math.PI*2+.5+.3*Math.sin(q+i*3),r=R*(.75+.4*((q*7+i*5)%4)/4);LB.fx.eclair(ctx,[px,y],[px+Math.cos(a)*r,y+Math.sin(a)*r*.2],{T:Z.T,w:1.1+1.7*k,seed:q*5+i,br:2,amp:1.3})}
    for(let i=0;i<3;i++){const h=(14+50*k*k)*(.6+.4*((q*3+i)%3)/2),x=px+(i-1)*R*.24;LB.fx.eclair(ctx,[x,y],[x+(i-1)*10+Math.sin(q+i)*6,y-h],{T:Z.T,w:.9+1.3*k,seed:q*3+i+40,br:1,amp:2})}
    ctx.restore()}
  function lampeNuit(D,th){const x=D.lp(D.IMP.x+190,D.TX-70,th.seed),h0=th.ti-th.tell;
    const x0=x+Math.sin(h0*2.3+th.seed*9)*40;if(gt<h0){signeNuit(x0,th,clamp((gt-h0+NUIT_T.signe)/NUIT_T.signe,0,1),1);return}
    signeNuit(x0,th,1,1-clamp((gt-h0)/.22,0,1));
    const up=D.eo(clamp((gt-h0)/Math.max(.1,th.tell),0,1)),dn=clamp((gt-th.ti-.1)/.35,0,1),px=x+Math.sin(h0*2.3+th.seed*9)*40,py=MG-up*130+dn*dn*150;
    if(dn<1){D.gl(ctx,px,py,70,'200,252,255',.9*(1-dn));NV.leurre(ctx,px,py);}
    if(gt<h0+.3)D.sparks(ctx,px,MG,(gt-h0)/.3,14,60,'#dffcff',th.seed*7);   // la gerbe du jaillissement
    if(dn>.7&&dn<1)D.sparks(ctx,px,MG,(dn-.7)/.3,10,40,'#cff7ef',th.seed*3);
    if(gt<th.ti)NV.foudre(ctx,[px,py],[D.IMP.x,D.IMP.y],{k:NUIT_T.fil*Math.min(1,Math.ceil(clamp((gt-h0)/Math.max(.05,th.tell-.15),0,1)*5)/5),w:2.1,al:.9,seed:th.ti*7%50|0,br:4});
    D.eclair(ctx,gt,h0,th.ti,[px,py]);D.traceEclair(ctx,D.IMP.x+6,(gt-th.ti)/.9,th.seed*10)}
  /* le mur d'eau de la Nuit : il se lève au pied de la tour pendant l'annonce, puis traverse (même course que la vague du Phare) */
  function murEau(D,th,X){if(gt>th.ts+th.D+.3)return;const s=(gt-th.ts)/th.D;
    if(gt<th.ts){const k=clamp((gt-th.t0)/(th.ts-th.t0),0,1);D.vague(ctx,X(LX-110),40+110*D.eo(k),k);return}
    if(!th.sf){th.sf=1;MUSIC.fx('whoosh')}const bx=X(Math.min(LX-110,940-1000*s)),h=150+Math.sin(gt*9)*5;D.vague(ctx,bx+40,h*.8,.6);D.vague(ctx,bx,h,1);
    for(let i=0;i<16;i++){const u=(gt*1.6+i/16)%1;D.dot(ctx,bx-h*.3+u*h*.9,MG-h*(1-u*.5)+u*u*60,1+3*(1-u),`rgba(232,255,246,${1-u})`)}}
  /* Morse : le faisceau long creuse un sillon dans la mer plate, qui se referme derrière lui */
  function sillon(D,th,X){return NV.sillon(ctx,th,X);}
  /* Morse : un coup court lève une colonne d'eau sur le Veilleur ; elle reste debout et toutes retombent ensemble à la fin */
  function colonne(D,th){if(gt<th.ti||gt>th.mEnd+.6)return;const i=S.threats.filter(o=>o.morse===th.morse&&o.k==='bolt').indexOf(th),x=D.IMP.x+52+i*34,
    up=D.eo(clamp((gt-th.ti)/.15,0,1)),fall=clamp((gt-th.mEnd)/.45,0,1),h=(150+i*20)*up*(1-fall*fall);
    D.ride(ctx,x,(gt-th.ti)/.6,52);D.ride(ctx,x,(gt-th.ti-.14)/.6,34,.8);D.ride(ctx,x,(gt-th.mEnd-.2)/.7,64);   // planche : un anneau d'eau au pied de chaque colonne (long-court-court), puis à sa chute
    NV.eau(ctx,x,h,gt,i);
    if(fall>0&&fall<1)D.sparks(ctx,x,MG,fall,12,70,'#dffcff',i+2);if(up<1)D.sparks(ctx,x,MG,up,10,50,'#dffcff',i+5)}
  /* ultime : dressé de toute sa hauteur, il verse un faisceau géant sur le Veilleur (annonce : la lampe charge, un trait fin vise) */
  function geant(D,th){if(gt>th.tb+.6)return;const top=[D.TX,MG-280*(1+.24*giantK())],k=clamp((gt-th.t0)/(th.ta-th.t0),0,1),tx=D.IMP.x+10;
    {const ab=S.holding?D.S01(gt,th.ta,.25)*(1-D.S01(gt,th.tb,.3)):0;if(ab>0)D.pleinCadre(ctx,`rgba(0,3,10,${.5*ab})`)}   // planche : le ciel s'assombrit pendant l'absorption, la lumière bue ressort
    D.gl(ctx,top[0],top[1],60+120*k,'220,252,255',.5+.5*k);
    if(gt<th.ta){D.faisceau(ctx,top,tx,false,k);return}
    const a=1-clamp((gt-th.tb)/.6,0,1),w=120;NV.cone(ctx,top,tx,24,w*(1+.03*Math.sin(gt*38)),a,rt,MG+6);
    D.gl(ctx,tx,MG-40,170,'230,252,255',.8*a);if(gt<th.tb)S.shake=Math.max(S.shake,5);
    if(S.holding&&gt<th.tb)D.gl(ctx,S.orbX-dx(),S.orbY-dy(),110,'255,246,204',.6)}   // la lanterne boit le faisceau
  function tour(){const D=DA3(),sk=sinkK(),sp=morseSpin(),gk=giantK(),e=etat(D);ctx.save();ctx.translate(dx(),dy());pts(D);
    if(nightWin())e.nuit=null;
    if(sk>0){ctx.beginPath();ctx.rect(-200,-400,1400,MG+10+400);ctx.clip();ctx.translate(0,sk*380)}   // Nuit : il plonge sous la ligne d'eau (le voile est posé après, plein cadre)
    NV.spin=sp;NV.leve=gk;   // Morse : il tourne tout entier
       // ultime : il se dresse
    D.tour(ctx,rt,e);ctx.restore();
    const nv=nightVeil();if(nv>0)D.pleinCadre(ctx,`rgba(0,4,9,${.72*nv})`)}
  /* les sorts, au temps du jeu ; tout est dessiné dans le repère de la maquette (translation unique) */
  function fx(){const D=DA3(),X=x=>x-dx();ctx.save();ctx.translate(dx(),dy());pts(D);
    {const N=nightWin();if(N){const u=(gt-N.a-.3)/.7;if(u>0&&u<1){D.sparks(ctx,D.TX,MG-10,u,30,170,'#dffcff',3);D.ring(ctx,D.TX,MG+2,60+260*u,10+30*u,`rgba(200,250,240,${1-u})`,5*(1-u)+1)}if(u>0&&!N.w.sd){N.w.sd=1;MUSIC.fx('swell');S.shake=Math.max(S.shake,10)}}}   // la gerbe de la plongée
    for(const th of S.threats){
      if(th.k==='bolt'&&th.dive!=null){lampeNuit(D,th);continue}   // la Nuit : son signe précède t0
      if(gt<th.t0)continue;
      if(th.k==='bolt'){if(gt<th.ti+.2){const src=D.boucheL(lampeEclair(th));D.eclair(ctx,gt,th.t0,th.ti,src)}if(th.morse!=null)colonne(D,th);else D.traceEclair(ctx,D.IMP.x+6,(gt-th.ti)/.9,th.seed*10)}   // planche : trace d'impact et voile d'eau au pied du Veilleur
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
  /* parade (planche C2 P3, section 3) : la garde est désormais commune aux trois phases (WX.garde, 52-fx.js : éclat bleu à la pointe de l'arc, ride au pied du Veilleur,
     cratère sur la parade parfaite, gerbe d'écume si la garde est brisée). Elle dessine dans le repère du jeu : on annule ici la translation de la maquette. */
  function garde(){ctx.save();ctx.translate(-dx(),-dy());WX.garde();ctx.restore()}
  return{ok,decor,tour,fx,garde}})();
