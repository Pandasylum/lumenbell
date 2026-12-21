/* ---------- LB.drawWatcher : le Veilleur dessiné, commun à toute la série (session engine/watcher, 1er novembre 2026) ----------
   Un seul Veilleur, celui du Chapitre I, redessiné le 27 novembre 2026 (maquette A9) : de trois quarts, capuche-heaume à visière
   lumineuse, mantelet, cape bleu nuit, tabard crème à l'emblème de la lanterne ; sceptre-lanterne (anneau, toit de laiton, cage
   vitrée, flamme, clochette pendue à un bras sous le socle). Repère du Veilleur : origine aux pieds, x vers l'adversaire, y vers le bas ; manteau de -94 à 0,
   épaule (23, -78), main au repos (46, -66) : garde de combat de la maquette A9, bâton planté un peu en avant (talon (34, 0),
   lanterne (60, -140)), la même dans toutes les phases sauf indication contraire.
   LB.drawWatcher(ctx, x, y, pose, t, opt) : pose = nom de LB.WATCHER_POSES ; t = horloge du chapitre (s), pour la respiration
   et la marche ; opt.k = avancement de la pose (0 à 1, 1 par défaut ; secondes écoulées pour fall).
   La pose donne la géométrie ; tout champ de opt la remplace (un chapitre qui chorégraphie lui-même une riposte ou une
   cinématique passe ses valeurs) :
     dx, dy        décalage des pieds ;  rot, rot2  rotations (rot2 après rot) ;  sx, sy  échelle (après les rotations)
     scale         échelle d'ensemble (cinématiques, silhouettes lointaines)
     body          {dy, s} : sous-repère du corps seul (le bras et le sceptre restent à l'échelle 1 : phase II du Chapitre I)
     shoulder, armR, hand   épaule, rayon de l'épaule, main
     sceptre, trois façons de le tenir :
       staff  [sb, st]  bâton tenu dans la main, du talon sb à la lanterne st (au repos, garde)
       sa, L           sceptre dans le repère de la main, angle sa, lanterne à la distance L (sceptre levé, contres)
       staffA          angle du bâton, la main suit (cinématiques du Chapitre II, ex-heroShape) ; up = levée (0 à 1)
     glow          intensité de la lanterne (0 à 1) ; lanternCol  couleur du verre (sinon : lit ? allumée : repos)
     lamp          intensité de la lanterne pour les cinématiques (0 à 1, 1 par défaut : verre et halo s'éteignent)
     aura          halo autour du Veilleur et boule au bout du sceptre (contres de la phase II du Chapitre I)
     beam          {len, w, al} : rayon court au bout du sceptre (mode sa)
     white         Veilleur blanc (vrai) ou voile blanc (0 à 1) ;  fl  pans du manteau (sinon respiration ou 0)
     breath        repos vivant (respiration, regard, cape, hampe, lanterne, flamme, visière ; décision n° 5 du 28 octobre, référence du
                   27 novembre) : vrai par défaut pour idle seulement ; false fige aussi le vent dans la cape
     staffAlpha    opacité du sceptre (0 à 1)
     far           bâton dans la main du fond (Veilleur retourné en miroir : la même main tient le bâton) ; le bras qui tient passe
                   derrière le corps, le bras libre pend devant (16 déc.)
     flat          silhouette lointaine (aplats, lanterne simple) ;  ink  contre-jour de dos, d'une seule encre
     inFrame(ctx, g)  dessin du chapitre dans le repère du Veilleur, après lui (rayon d'un contre, anneau de prise)
     anim          false : ni suivi ni retombée ; objet : remplace des valeurs des courbes du corps (x, y, sx, sy, lean, souffle, tete,
                   bras, bx, by, cape, capeUp, vent, lampe, flamme, clin)
     choc          choc reçu sur la garde (0 à 1, LB.watcherChoc aide à le calculer) : recul, cape soulevée ; non branché
     fx            false : sans les effets des gestes de lumière (orb, lunge, ring, halo)
     id            identifiant du Veilleur pour le suivi des poses, si deux Veilleurs partagent un canvas et une position
   Animation (référence validée du 27 novembre) : elle se cale sur la pose et l'horloge déjà données, sans rien changer aux états
   de LB.hero. Repos vivant ; garde (block, hold) : élan d'appui ; esquive (dodgeSide, dodgeDown) : ramassé, saut, réception ;
   retour au repos : retombée (fondu depuis la dernière image). Mouvement réduit : ni repos vivant, ni élan, ni vent, ni particules.
   Renvoie {lx, ly, shake} : centre de la lanterne dans le repère de l'appelant (départ des tirs), secousse d'écran suggérée (px). */
LB.WATCHER_T={
  walk:{bob:4,f:7.6,step:4.5,lift:2.5,swing:.07,lean:.05,lamp:.14,cape:.07,vent:1.8},
    /* marche : rebond (px), fréquence (rad/s, un pas par demi-période) ; pas des bottes (px), levée du pied (px), balancement du bras (rad),
       penché en avant (rad), balancement de la lanterne (rad), cape qui flotte, vent (16 déc. : marche vivante) */
  raise:.08,                                        /* montée du sceptre (s) au début d'une garde */
  block:{ramp:.07,fade:.45},                        /* bouclier : apparition (s), affaiblissement sur la durée de l'action */
  lantern:{idle:'#ffe066',lit:'#fffbe3',recover:'#a88f4a',dark:[58,48,34]},
  flame:{f1:31,f2:57,a1:.12,a2:.06,fs:19,sway:1.2},   /* flamme : vacillement (rad/s, amplitudes) et balancement de la pointe (px) ; fixe en mouvement réduit */
  bell:{f:12.6,a:.16},                              /* clochette : balancement (rad/s, rad) ; immobile en mouvement réduit */
  /* animation (référence validée du 27 novembre, docs/decisions/2026-11-27-veilleur-animations.md) : elle se cale sur les poses et
     l'horloge que le chapitre donne déjà, sans toucher aux états, fenêtres ni durées de LB.hero */
  /* appuis (refonte du 21 déc.) : baton = longueur du bâton, du talon à la lanterne (px) ; pied = [arrière, avant] écart des bottes par pose (px) ;
     leve = levée d'une botte qui se replace (px) ; bal = balancement du poids au repos (cisaillement, rad/s) ; prise = distance entre les deux mains (px) */
  bras:{ressort:[12,.4],
    /* main libre par pose (repère du buste, bassin en 0) */
    main:{idle:[25,2],block:[26,-6],hold:[26,-6],cast:[26,-6],raise:[30,-15],victory:[33,-22],hurt:[36,-24],down:[24,0],dodgeSide:[33,-22],orb:[31,-18],ring:[28,-10],halo:[34,-26],lunge:[34,-20],walk:[20,2]}},
  appui:{baton:142.4,leve:3.5,bal:[.02,.9],prise:23,reprise:3,
    pied:{idle:[0,0],block:[-13,3],hold:[-15,3],cast:[-11,3],raise:[-6,1],victory:[-10,2],hurt:[-17,0],down:[-22,4],counter:[-24,10],orb:[-10,3],ring:[-9,3],halo:[-10,3]}},
  idle:{loop:9},                                    /* repos vivant : boucle du regard et de l'éclat de visière (s) */
  wind:{f:5.2,ph:1.9},                              /* vent dans la cape : fréquence (rad/s), déphasage des deux pans */
  arm:{len:34,pivot:[12,-76],sh:[-34,2],far:{S:[17,-84],E:[29,-63],H:[28,-45],w:7.5},free:{S:[-12,-80],E:[-16,-59],H:[-5,-48],w:10},hold:{S:[17,-84],len:22}},           /* bras : deux segments fixes (px, à l'échelle de armR), pivot du geste près de l'épaule ;
                                                       sh = naissance du bras depuis l'épaule donnée (au bord du mantelet, côté spectateur : 16 déc.) */
  anim:{rise:.1,crouch:.08,land:.26,dust:.8,guard:{block:1,hold:.5},
    /* élan d'une garde (rise), ramassé d'une esquive (crouch), tassement de réception (land), poussière (dust) ; guard = force de l'élan par pose de garde (s) */
    to:{idle:.3,block:.06,hold:.08,dodgeSide:.06,dodgeDown:.06,hurt:.07,counter:.07,cast:.1,raise:.12,victory:.3,down:.25,walk:.2,def:.12},
    /* glissé d'une pose à l'autre (lot 4 VFX, 18 déc.) : à chaque changement de pose, le Veilleur part de sa dernière image et rejoint la
       nouvelle en to[pose] s (def sinon). Court vers ce que le geste du joueur déclenche (garde, esquive, riposte), plus long vers le repos. */
    cut:60,
    /* saut des pieds (px, à l'échelle 1) au-delà duquel un changement de pose est une coupe de plan : pas de glissé */
    hurt:{x:-10,lean:-.13,tete:-.16,sy:0,cape:.2,capeUp:.18,vent:2.5,lampe:.34,hold:.06,d:.34,f:21,damp:11},
    /* coup reçu : recul (px), penché et tête en arrière (rad), tassement, cape soulevée, vent ; la lanterne bat (lampe, rad) à f rad/s,
       amortie en damp /s ; le choc monte en 80 ms, tient hold, retombe en d (s) */
    swing:{k:.0032,max:.32,w:13,z:.32}},
    /* inertie de la lanterne : quand la main va vite, la lanterne penche à l'opposé (k rad par px/s, max rad), puis revient comme un
       ressort (pulsation w rad/s, amortissement z) ; rien en mouvement réduit */
  moves:{orb:{T:1.1,dur:2.4},lunge:{T:.68,dur:2.2},ring:{T:.85,dur:2.2},halo:{T:.9,dur:2.6}}
    /* poses orbe, élan, bague, halo : T = instant où la lumière part ou frappe, dur = durée totale (s, depuis le début de la pose) */
};
/* garde de combat (maquette A9), la même dans toutes les phases sauf indication contraire : main, bâton planté (talon, lanterne)
   et angle du sceptre tenu en main (sa) qui place la lanterne au même endroit. Les chapitres qui chorégraphient eux-mêmes partent d'ici. */
LB.WATCHER_REST={hand:[40,-62],staff:[[29,0],[54,-140]],sa:-1.394};
(function(){
  const W=LB.WATCHER_T,PI=Math.PI,cl=v=>v<0?0:v>1?1:v;
  const es=t=>t*t*(3-2*t);   /* lissage du Chapitre I */
  /* géométries du Chapitre I (repère du Veilleur) ; k = avancement de la pose, o = options */
  const RS=LB.WATCHER_REST,staffIdle=()=>({staff:[RS.staff[0].slice(),RS.staff[1].slice()],hand:RS.hand.slice()});
  const staffUp=r=>({staff:[[29,-58*r],[54+2*r,-140-26*r]],hand:[40-3*r,-62-14*r]});
  LB.WATCHER_POSES={
    /* debout, lanterne au bout du bâton planté (phase I du Chapitre I) ; respire */
    idle:k=>Object.assign(staffIdle(),{glow:.25}),
    /* garde : la lanterne monte et s'embrase (blocage de la phase I) ; k = montée (0 à 1) */
    block:k=>Object.assign(staffUp(k),{glow:1,lit:1}),
    /* pas de côté (esquive de la phase I du Chapitre II) : recul et inclinaison ; k = amplitude */
    dodgeSide:k=>Object.assign(staffIdle(),{dx:-48*k,rot:-.18*k,glow:.25}),
    /* plongée d'esquive (phase II du Chapitre I) : chute, recul, tour complet ; k = avancement de l'action, o.drop = profondeur */
    dodgeDown:(k,o)=>{const off=k<.27?es(k/.27):k<.73?1:1-es((k-.73)/.27);
      return{hand:[34,-8],sa:-.12,L:80,body:{dy:44,s:.8},shoulder:[18.5,-18.5],armR:5.2,dy:(o.drop||0)*off,dx:-20*off,rot:-6.283*es(k),glow:.35}},
    /* garde tenue (phase III du Chapitre II) : sceptre levé, lanterne allumée */
    hold:k=>({hand:[36,-92],sa:-1.5,L:76,glow:1,lit:1}),
    /* sceptre levé (garde de la phase III du Chapitre I, appel de la cloche, cinématiques) ; k = levée */
    raise:k=>({hand:[RS.hand[0]-5*k,RS.hand[1]-32*k],sa:RS.sa-.11*k,L:76,glow:k>0?1:.3,lit:k>0?1:0}),
    /* coup reçu : plié, sceptre baissé ; k = intensité */
    hurt:k=>Object.assign(staffIdle(),{glow:.3}),
    /* à terre (défaite, prise relâchée) */
    down:k=>Object.assign(staffIdle(),{glow:.25}),
    /* appel de la lumière (orbe, cloche) : comme la garde, lanterne allumée */
    cast:k=>Object.assign(staffUp(1),{glow:1,lit:1}),
    /* riposte : estoc du sceptre, lanterne en avant ; k = poussée */
    counter:k=>{const hand=[40+16*k,-62];return{hand,staff:[[hand[0]-34,hand[1]+6],[hand[0]+34,hand[1]-6]],glow:.6+.4*k,lit:1}},
    /* victoire : sceptre brandi au-dessus de la tête */
    victory:k=>({hand:[36,-101],sa:-1.45,L:76,glow:1,lit:1}),
    /* chute (fin de la phase II du Chapitre I) ; k = secondes écoulées */
    fall:k=>({hand:[34,-8],sa:-.12,L:80,body:{dy:44,s:.8},shoulder:[18.5,-18.5],armR:5.2,dx:-k*40,dy:k*140,rot:-k*5,glow:.35}),
    /* marche (arrivée sur le Clocher, prologue) : sceptre tenu devant, rebond des pas */
    /* marche : le bâton reste droit, il s'en sert pour marcher (talon au sol devant lui, lanterne en haut ; 16 déc.) */
    walk:(k,o,t)=>({hand:[40,-64],staff:[[37,0],[43,-140]],dy:-Math.abs(Math.sin(t*W.walk.f))*W.walk.bob,glow:.25}),
    /* gestes de lumière de la référence (exposés, branchés par les chapitres) ; k = secondes écoulées depuis le début du geste,
       W.moves donne l'instant d'effet T et la durée. Le corps suit les courbes de MOVES, les effets sont dessinés sauf opt.fx === false. */
    orb:k=>Object.assign(staffIdle(),{glow:.25}),     /* orbe : lève la lanterne, rassemble la lumière, la lance */
    lunge:k=>Object.assign(staffIdle(),{glow:.25}),   /* élan : fonce lanterne en avant, revient d'un bond */
    ring:k=>Object.assign(staffIdle(),{glow:.25}),    /* bague : lève la hampe et la frappe au sol (onde) */
    halo:k=>Object.assign(staffIdle(),{glow:.25})     /* halo : se dresse, toute la lumière s'ouvre */
  };
  /* ---- courbes du corps (référence validée, tableau V) : décalage x, y ; échelles sx, sy ; penché lean (depuis les pieds) ;
     souffle (haut du corps) ; tete (inclinaison) ; bras (rotation du geste autour du pivot), bx, by (déplacement de la main et du bâton) ;
     cape (ampleur), capeUp (soulèvement), vent (force du vent) ; lampe (balancement de la lanterne) ; flamme (éclat) ; clin (éclat de visière) */
  const Z0={cnt:0,an:0,av:0,mx:0,my:0,mf:.45,q:0,ix:1,iy:1,by0:0,pr:0,pv:0,lr:0,lv:0,til:0,gl:0,deux:0,x:0,y:0,sx:1,sy:1,lean:0,souffle:0,tete:0,bras:0,bx:0,by:0,cape:0,capeUp:0,vent:1,lampe:0,flamme:1,clin:0};
  const ez=u=>es(cl(u)),arc=u=>Math.sin(cl(u)*PI);
  /* réaction : monte en 80 ms, tient (hold), revient en d */
  const choc=(t,t0,d,hold)=>{const u=t-t0,h=hold==null?.2:hold;if(u<0)return 0;if(u<.08)return u/.08;if(u<.08+h)return 1;return Math.pow(1-cl((u-.08-h)/d),2)};
  LB.watcherChoc=choc;
  const A0=()=>Object.assign({},Z0);
  /* repos vivant : respiration, regard, cape, hampe, lanterne, flamme, éclat de visière */
  function idleA(t){const o=A0(),r=Math.sin(t*2.9),L=W.idle.loop,tt=((t%L)+L)%L;
    const ps=Math.sin(t*W.appui.bal[1]);o.souffle=r*1.5;o.q=W.appui.bal[0]*ps;o.iy=1-.012*(1-ps*ps)+.004*r;o.til=.010*ps+.004*r;const gb=ez((tt-5.6)/.7)-ez((tt-7.6)/.8);o.mx=-2.6*Math.sin(t*.9-.7)+1.2*Math.sin(t*2.9-1.4);o.my=1.2*r;o.deux=gb;o.mf=.42+.14*Math.sin(t*1.45-.6);o.gl=W.appui.reprise*(ez((tt-5.2)/.25)-ez((tt-6.1)/.5));o.tete=.07*(ez((tt-1.2)/.4)-ez((tt-2.6)/.4))+.012*Math.sin(t*2.9-.8);
    o.vent=1.5+.8*Math.sin(t*1.1);o.cape=.04*Math.sin(t*2.2);o.lampe=.09*Math.sin(t*2.9-1.2);o.flamme=1+.07*Math.sin(t*11)+.05*Math.sin(t*23);o.clin=arc((tt-3.1)/.35);return o}
  /* garde : appui planté (a = élan, 0 à 1), choc reçu (h, 0 à 1, passé par le chapitre dans opt.choc) */
  /* marche (16 déc.) : pas alternés des bottes, haut du corps qui roule, bras et lanterne qui se balancent, cape qui flotte */
  /* marche : deux pas égaux, décalés d'un demi-cycle, sous le bassin. Talon, plat, poussée de la pointe, passage : la vitesse au sol est continue ; bassin en sinusoïde,
     au plus haut quand une jambe porte seule ; bras et bâton en opposition. p = place de la botte, h = levée, a = angle (talon négatif, pointe positif) */
  function walkA(t,v){const o=A0(),M=W.walk,T=6.2832/M.f,D=.6,ph=t/T,pas=Math.max(6,Math.min(15,(v||0)*D*T/2)),fr=x=>x-Math.floor(x),
      her=(u,p0,m0,p1,m1)=>{const a=u*u,b=a*u;return(2*b-3*a+1)*p0+(b-2*a+u)*m0+(-2*b+3*a)*p1+(b-a)*m1},pte=2*pas/D,
      pied=u=>{if(u<D)return[pas-pte*u,0,-.24*(1-ez(u/.12))+.5*ez((u-.4)/.2)];const w=(u-D)/(1-D),m=-pte*(1-D);return[her(w,-pas,m,pas,m),4.5*Math.pow(Math.sin(PI*w),2),mx(.5,-.24,ez(w/.85))]},
      un=fr(ph),a=pied(un),f=pied(fr(ph+.5)),C=k=>Math.cos(6.2832*(k*(un-D/2)));
    o.pr=a[0]+11;o.lr=a[1];o.an=a[2];o.pv=f[0]-12;o.lv=f[1];o.av=f[2];
    /* bâton : un appui par cycle, avec la botte du fond */
    const cu=fr(ph+.5),cs=cu<D?pas-pte*cu:her((cu-D)/(1-D),-pas,-pte*(1-D),pas,-pte*(1-D));o.talon=[cs*.8,cu<D?0:-5*Math.pow(Math.sin(PI*(cu-D)/(1-D)),2)];
    o.by0=-.4+1.5*C(2)*-1;o.q=M.lean+.012*C(2);o.tete=-.012*C(2);o.souffle=0;
    o.mx=-f[0]*.6;o.my=-Math.abs(f[0])*.18;o.mf=.45;
    o.lampe=.10*Math.sin(6.2832*un+.7);o.cape=.03;o.capeUp=.03;o.vent=M.vent*.75;o.flamme=1.08;return o}
  /* garde : genoux qui plient, appui élargi, deux mains sur le bâton ; tenue vivante (respiration courte) */
  function guardA(a,h,t){const o=A0(),r=Math.sin(t*4.2);
    o.mx=1.4*r-6*h;o.my=1.2*r;o.mf=.85;o.iy=1-.075*a+.008*r-.05*h;o.ix=1+.02*a;o.q=.10*a+.006*r-.2*h;o.bx=4*a-7*h;o.by=1.5*a+.9*r+3*h;o.bras=.05*a+.012*r-.1*h;o.tete=.09*a-.14*h;o.deux=a;
    o.capeUp=.1*h;o.cape=.06*a+.12*h;o.vent=1.4+2.5*h;o.flamme=1+.5*a+.8*h+.06*Math.sin(t*13);o.lampe=.05*Math.sin(t*4.2-1)-.2*h;return o}
  /* coup reçu : le buste part en arrière, la botte arrière rattrape le poids, il se retient au bâton planté */
  function hurtA(u,t){const o=A0(),H=W.anim.hurt,h=choc(u,0,H.d,H.hold),g=choc(u,.05,.5,.16);
    o.q=-.25*h+.03*Math.sin(cl((u-.45)/.5)*PI);o.iy=1-.07*g;o.tete=H.tete*h;o.til=-.15*h;o.mf=.05+.4*(1-h);o.deux=ez((u-.22)/.16)*(1-ez((u-.62)/.2));o.cape=H.cape*h;o.capeUp=H.capeUp*h;o.vent=1+H.vent*h;
    o.lampe=H.lampe*Math.sin(u*H.f)*Math.exp(-u*H.damp);o.flamme=1+.4*h;o.souffle=1.2*Math.sin(t*5);return o}
  /* à terre : appuyé des deux mains sur le bâton planté, souffle lourd */
  function downA(t){const o=A0(),r=Math.sin(t*3.6);o.iy=.8+.012*r;o.ix=1.03;o.q=.17+.012*r;o.tete=.2+.03*r;o.souffle=2.2*r;o.til=.05+.006*r;o.gl=2;o.deux=1;o.vent=1;o.cape=-.05;o.lampe=.05*Math.sin(t*3.6-1);return o}
  /* bâton levé (appel, cloche, victoire) : le corps se dresse sur ses appuis, le bras vit, la lanterne oscille */
  function leveA(a,t,p){const o=A0(),r=Math.sin(t*2.9),v=p==='victory'?1:0;
    o.iy=1+.02*a+.006*r;o.q=-.05*a+.012*Math.sin(t*1.1);o.tete=-(.08+.06*v)*a+.015*r;o.souffle=1.4*r;o.bras=.03*Math.sin(t*1.45);o.by=.9*r-3*v*arc(a);o.vent=1.6+.8*Math.sin(t*1.1);o.cape=.05*a;o.capeUp=.04*a;
    o.mx=1.6*Math.sin(t*1.1);o.my=1.6*r;o.mf=v?.95:.12+.08*r;o.lampe=.09*Math.sin(t*2.9-1.2);o.flamme=1+.07*Math.sin(t*11);return o}
  /* riposte : fente, deux mains, tout le poids dans la botte avant */
  function estocA(k,t){const o=A0();o.q=-.06+.24*k;o.iy=1-.09*k;o.tete=.07*k;o.deux=1;o.cnt=1;o.cape=.3*k;o.capeUp=.06*k;o.vent=1+2.5*k;o.lampe=-.18*k;o.by=2*k;return o}
  /* esquive de côté : ramassé, bond, la botte arrière cherche le sol */
  function dodgeA(acc,air){const o=A0();
    o.y=-20*air;o.iy=1-.16*acc+.05*air;o.ix=1+.06*acc-.03*air;o.q=.05*acc;o.cape=-.22*air;o.capeUp=-.22*air;o.vent=1+2*air;o.lampe=.35*air;o.bras=.14*air;o.tete=.1*acc+.08*air;
    o.pr=-12*air;o.lr=-3*air;o.pv=9*air;o.lv=5*air;return o}
  const MOVES={
    orb:t=>{const o=A0(),T=W.moves.orb.T,arm=ez(t/.55)*(1-ez((t-.9)/.14)),jet=ez((t-.95)/.16)*(1-ez((t-1.6)/.55)),rec=choc(t,T,.45,0);
      o.bras=-.34*arm+.46*jet;o.by=-9*arm;o.bx=-4*arm+9*jet;o.lean=-.09*arm+.13*jet-.05*rec;o.sy=1+.04*arm-.06*jet;o.tete=-.12*arm+.08*jet;o.x=-5*rec;
      o.capeUp=.14*arm-.08*jet;o.cape=.14*jet;o.vent=1+1.8*(arm+jet);o.flamme=1+.9*arm+.5*jet;o.lampe=.2*jet-.1*arm;o.arm=arm;return o},
    lunge:t=>{const o=A0(),acc=ez(t/.35)*(1-ez((t-.45)/.1)),go=ez((t-.45)/.2),ret=ez((t-1.15)/.55),vit=go*(1-ez((t-.8)/.2)),b=arc((t-1.15)/.55);
      o.sy=1-.16*acc-.06*vit;o.sx=1+.08*acc+.06*vit;o.lean=-.08*acc+.26*vit;o.x=-8*acc+150*go*(1-ret);o.y=-22*b;o.bras=-.2*acc+.62*vit;o.bx=-4*acc+8*vit;
      o.cape=.42*vit-.14*b;o.capeUp=.12*vit;o.vent=1+3*vit;o.flamme=1+vit;o.lampe=-.15*vit;o.tete=.06*vit;o.vit=vit;return o},
    ring:t=>{const o=A0(),T=W.moves.ring.T,leve=ez(t/.55)*(1-ez((t-.74)/.11)),bas=ez((t-.74)/.11)*(1-ez((t-1.5)/.5)),h=choc(t,T,.4,0);
      o.by=-22*leve+3*bas;o.bras=-.14*leve+.04*bas;o.sy=1+.05*leve-.11*bas;o.sx=1+.06*bas;o.tete=-.1*leve+.14*bas;o.lean=-.04*leve+.06*bas;
      o.capeUp=-.05*leve+.28*h;o.cape=.2*h;o.vent=1+3*h;o.flamme=1+.4*leve+1.2*h;o.lampe=.18*Math.sin((t-T)*26)*h;o.shake=8*choc(t,T,.2,0);o.leveD=Math.max(leve,bas);return o},
    halo:t=>{const o=A0(),T=W.moves.halo.T,m=ez(t/.7),p=ez((t-.85)/.15),fin=1-ez((t-1.9)/.55);
      o.by=-24*m*fin;o.bx=-5*m*fin;o.bras=-.2*m*fin;o.sy=1+.07*m*fin;o.lean=-.1*m*fin-.06*choc(t,T,.6,.2);o.tete=-.18*m*fin;o.capeUp=(.12*m+.18*p)*fin;
      o.cape=.18*p*fin;o.vent=1+3*p*fin;o.flamme=1+(m+p)*fin;o.x=-6*choc(t,T,.7,.3);o.clin=p*fin;o.shake=6*choc(t,T,.4,0);o.r0=ez((t-.2)/.8)*fin;o.p=p;return o}
  };
  /* ---- DA « maquette A9 » (docs/decisions/da/maquette-a9.html) : de trois quarts, tourné vers l'adversaire ; aplats mats,
     quelques plans nets, aucun contour noir, un seul liseré de lumière du côté de la lanterne (en haut à droite).
     Téléphone : aucun filter ni shadowBlur, aucun canvas créé ; chemins (Path2D) et dégradés fixes mis en cache. */
  const PC=new Map(),Pd=d=>{let p=PC.get(d);if(!p){if(PC.size>400)PC.clear();p=new Path2D(d);PC.set(d,p)}return p};
  const GC=new WeakMap(),grad=(c,k,f)=>{let m=GC.get(c);if(!m){m={};GC.set(c,m)}return m[k]||(m[k]=f())};
  const lin=(c,x0,y0,x1,y1,st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(s=>g.addColorStop(s[0],s[1]));return g};
  /* mouvement réduit (préférence du système, lue une fois puis suivie) : flamme fixe, clochette immobile */
  let RM=null;const still=()=>{if(RM===null){RM=false;try{const q=matchMedia('(prefers-reduced-motion: reduce)');RM=q.matches;const f=()=>{RM=q.matches};
    if(q.addEventListener)q.addEventListener('change',f);else if(q.addListener)q.addListener(f)}catch(e){}}return RM};
  let clk=0;   /* horloge du dernier Veilleur dessiné (s) : flamme et clochette */
  /* couleurs : #rgb, #rrggbb ou rgb()/rgba() -> [r, g, b] */
  const RGB=new Map(),rgbOf=col=>{let v=RGB.get(col);if(v)return v;const s=String(col).trim();
    if(s[0]==='#'){const h=s.slice(1),n=parseInt(h.length<6?h.slice(0,3).replace(/./g,'$&$&'):h.slice(0,6),16);v=[n>>16&255,n>>8&255,n&255]}
    else{const m=s.match(/[\d.]+/g);v=m&&m.length>2?[+m[0],+m[1],+m[2]]:rgbOf(W.lantern.idle)}
    if(RGB.size>200)RGB.clear();RGB.set(col,v);return v};
  const mixA=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k],css=a=>'rgb('+Math.round(a[0])+','+Math.round(a[1])+','+Math.round(a[2])+')';
  /* palettes : nuit (habituelle ; habit validé le 18 déc., docs/decisions/2026-12-18-hub-revu-vfx.md) et blanche (Veilleur blanc, voile blanc) */
  const PAL={
    n:{c0:'#283170',c1:'#0f1234',robe:'#1e2552',far:'#171c42',boot:'#171a38',lit:'rgba(116,132,208,.36)',sh:'rgba(5,4,24,.55)',
       t0:'#f8ecd2',t1:'#b79d88',tsh:'rgba(120,80,90,.24)',fold:'rgba(140,102,72,.5)',emb:'#7a4f2a',belt:'#40261f',beltHi:'rgba(255,196,130,.55)',
       buckle:'#e6bd6a',pouch:'#33201f',mant:'#28306a',hem:'rgba(226,190,120,.85)',hood:'#1d2146',hoodSh:'rgba(4,3,18,.6)',trim:'#343b78',
       visor:'#ffedae',vg:'255,229,138',arm:'#242b58',armLit:'rgba(130,142,215,.6)',cuff:'#5a3a22',rim:'255,227,160',
       orn:'rgba(226,190,120,.7)',ornLo:'rgba(226,190,120,.55)',ornHem:'rgba(226,190,120,.4)',glint:'#fff3c8'},
    w:{c0:'#ffffff',c1:'#cfd7f2',robe:'#e9edfa',far:'#c6cfec',boot:'#b9c2e0',lit:'rgba(255,255,255,.55)',sh:'rgba(120,132,186,.3)',
       t0:'#ffffff',t1:'#dfe3f2',tsh:'rgba(150,160,200,.22)',fold:'rgba(160,170,210,.5)',emb:'#9aa6cc',belt:'#d6dcef',beltHi:'rgba(255,255,255,.7)',
       buckle:'#f4ecd0',pouch:'#c3cbe6',mant:'#f2f5ff',hem:'rgba(170,180,220,.6)',hood:'#e6ebfa',hoodSh:'rgba(130,140,190,.35)',trim:'#ffffff',
       visor:'#ffffff',vg:'255,255,255',arm:'#dfe5fa',armLit:'rgba(255,255,255,.7)',cuff:'#c3cbe6',rim:'255,255,255'}};
  PAL.f=Object.assign({},PAL.n,{arm:PAL.n.far,armLit:'rgba(116,132,208,.3)'});   /* bras du fond qui tient le bâton (miroir) : dans l'ombre */
  /* tracés du corps (repère du Veilleur, pieds en 0) ; la cape seule bouge avec les pans (f) */
  const B9={
    robe:'M-14 -90Q2 -96 16 -90C19 -64 23 -38 30 -13Q20 -8 12 -9Q0 -4 -17 -7C-13 -34 -15 -62 -14 -90Z',
    robeSh:'M-14 -90L-3 -90C-2 -58 -4 -30 -8 -6L-17 -7C-13 -34 -15 -62 -14 -90Z',robeLit:'M15 -90C19 -64 23 -38 30 -13L23 -11C18 -36 13 -62 9 -90Z',
    farBoot:'M7 -22L9 -9Q8 -4 14 -4L28 -4Q28 -10 18 -11L17 -22Z',
    boot:'M-14 -19L-14 -6Q-23 -4 -21 1L-2 1L-1 -18Z',bootLit:'M-14 -6Q-23 -4 -21 1L-12 1Q-12 -4 -4 -6Z',
    tab:'M0 -89Q8 -86 15 -89C17 -64 20 -40 28 -9L20 -15L12 -5C11 -34 7 -62 0 -89Z',tabSh:'M0 -89Q2.5 -88 5 -88C8 -62 10 -34 12 -5C11 -34 7 -62 0 -89Z',
    fold:'M7 -85C11 -60 13 -36 18 -15',emb:'M9.6 -70.5a3.8 3.8 0 1 0 .1 0M10 -70.5V-76',
    belt:'M-14 -57Q3 -47 19 -55L20 -49Q3 -40 -13 -50Z',beltHi:'M-14 -57Q3 -47 19 -55L19 -53Q3 -45 -14 -55Z',
    buckle:'M6.5 -51L11 -55L15.5 -51.5L11 -44Z',pouch:'M-9 -50Q-12 -40 -16 -34Q-11 -31 -6 -35Q-4 -43 -3 -49Z',
    mant:'M-18 -91C-4 -100 15 -99 24 -87C24 -80 20 -75 14 -77Q8 -66 2 -68Q-6 -64 -16 -72C-24 -76 -24 -86 -18 -91Z',
    mantLit:'M-18 -91C-4 -100 15 -99 24 -87Q4 -94 -19 -84Z',mantSh:'M8 -94L24 -86L14 -79L6 -80Z',hem:'M-16 -72.5Q-6 -65 2 -68.5Q8 -66.5 14 -77.5',
    /* ornements de laiton (palette nuit seule) : bords du tabard, chevron de sa pointe, ourlet de robe, fermail au col */
    tabEdge:'M2.6 -86C9 -62 12.6 -36 14 -9M13.6 -87C16 -64 19 -40 26 -12',tabChev:'M13.2 -17L20 -24L26.6 -19',robeHem:'M-16 -11Q-3 -8 9 -12',
    clasp:'M12 -84.5L15 -88L18 -84.5L15 -80Z',
    hood:'M-11 -92C-15 -119 -3 -130 8 -130C23 -128 29 -113 25 -93Q15 -84 4 -85Q-7 -86 -11 -92Z',
    hoodLit:'M-9 -96C-12 -116 -3 -126 8 -127Q-2 -113 -1 -96Q-3 -90 -7 -91Z',hoodSh:'M7 -125C20 -123 26 -112 23 -94Q14 -87 5 -88C1 -103 1 -115 7 -125Z',
    trim:'M-10 -94Q-16 -126 7 -130.5Q23 -130 27.5 -113',visor:'M9 -112L23 -110.5L22 -106.5L10 -107.5Z',
    back:'M-14 -94C-16 -120 -6 -131 1 -131C8 -131 18 -120 15 -94C22 -92 27 -86 26 -80C30 -50 33 -24 36 0L-34 0C-30 -24 -27 -50 -25 -80C-26 -86 -21 -92 -14 -94Z'};
  /* cape large de la maquette (pointe vers x = -110) ; w, v = les deux pans du vent. Chemins neufs à chaque image quand le vent souffle
     (Path2D seulement, aucun canvas), mis en cache au repos */
  const q8=n=>Math.round(n*8)/8,
    capeD=(w,v)=>'M6 -102C-16 -100 -29 -84 -40 -65C-56 -46 '+(-80+v*6)+' '+(-45+w*5)+' '+(-110+w*8)+' '+(-52+v*8)+'C'+(-96+w*4)+' '+(-33+v*3)+' '+(-81+v*4)+' -25 '+(-94+v*6)+' '+(-12+w*3)+'C-66 -14 -46 -7 -30 -3L8 -6C13 -34 18 -68 15 -95Z',
    capeLit=(w,v)=>'M-4 -94C-28 -68 -54 -50 '+(-104+w*8)+' '+(-52+v*8)+'C-72 -40 -36 -52 -8 -76Z',
    capeSh=(w,v)=>'M-4 -72C-20 -44 -42 -25 '+(-88+v*6)+' '+(-15+w*4)+'C-62 -11 -38 -15 -30 -19C-17 -31 -6 -48 1 -61Z',
    capeLit2='M-2 -58C-8 -34 -18 -14 -32 -3L-17 -3C-8 -21 -1 -38 3 -52Z';
  function capeP(w,v){w=q8(w);v=q8(v);const mk=!w&&!v?Pd:d=>new Path2D(d);return[mk(capeD(w,v)),mk(capeLit(w,v)),mk(capeSh(w,v))]}
  /* repère de la cape (ampleur, soulèvement, souffle) et du haut du corps (souffle, inclinaison de la tête) */
  function capeT(c,A){c.translate(6,-96+(A.souffle||0));if(A.capeUp)c.rotate(A.capeUp);if(A.cape)c.scale(1+A.cape,1);c.translate(-6,96)}
  function hautT(c,A){if(A.souffle)c.translate(0,A.souffle);if(A.tete){c.translate(5,-90);c.rotate(A.tete);c.translate(-5,90)}}
  /* mantelet (aussi redessiné sur la naissance du bras, qui sort dessous) */
  function mantle(c,P){pc(c,B9.mant,P.mant,[B9.mantLit,P.lit,B9.mantSh,P.sh]);tr(c,B9.hem,P.hem,1);
    if(P.orn){pc(c,B9.clasp,P.buckle);c.fillStyle=P.glint;c.fillRect(14.3,-85.4,1.4,1.4)}}
  /* pièce : aplat, puis ses plans nets dans sa forme */
  function pc(c,d,fill,planes){const p=Pd(d);c.fillStyle=fill;c.fill(p);if(planes){c.save();c.clip(p);for(let i=0;i<planes.length;i+=2){c.fillStyle=planes[i+1];c.fill(Pd(planes[i]))}c.restore()}}
  function tr(c,d,col,w){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke(Pd(d))}
  /* ---- matière du Veilleur (refonte du 21 déc. 2026, planche docs/planches/c1-p1-da-plus.html) : touches et plis de la cape, lumière de la lanterne sur la robe, la capuche et la manche.
     Palette de nuit seulement ; tracés fixes créés une fois (TV), les plis suivent les pans du vent. rim : force de la lanterne (0 à 1). */
  const BR=(n,s,x,y,w,h,a,l)=>{let z=s;const r=()=>(z=(z*16807)%2147483647)/2147483647;let d='';for(let i=0;i<n;i++){const X=x+r()*w,Y=y+r()*h,L=l*(.5+r()),A=a+(r()-.5)*.4;d+='M'+X.toFixed(1)+' '+Y.toFixed(1)+'q'+(Math.cos(A)*L*.5+(r()-.5)*3).toFixed(1)+' '+(Math.sin(A)*L*.5).toFixed(1)+' '+(Math.cos(A)*L).toFixed(1)+' '+(Math.sin(A)*L).toFixed(1)}return new Path2D(d)};
  const TV={cl:BR(9,31,-84,-66,70,34,2.62,20),cs:BR(9,47,-88,-40,76,34,2.85,22),ro:BR(12,53,-14,-84,24,70,1.45,14),ho:BR(5,71,-10,-124,14,32,1.3,9)};
  function capePlis(c,w,v,rim){c.lineCap='round';
    c.strokeStyle='rgba(134,150,226,.17)';c.lineWidth=4;c.stroke(TV.cl);c.strokeStyle='rgba(6,5,30,.22)';c.lineWidth=5;c.stroke(TV.cs);
    /* plis : trois vallées sombres et leur arête, qui suivent les deux pans du vent */
    for(let i=0;i<3;i++){const ex=-98+i*20+w*(6-i),ey=-40+i*12+v*(6-i*1.5),mx=-46+i*9+w*2,my=-52+i*13+v*2;
      c.fillStyle='rgba(6,5,30,.42)';c.beginPath();c.moveTo(-4+i*2,-84+i*9);c.quadraticCurveTo(mx,my-3,ex,ey);c.quadraticCurveTo(mx+5,my+6,-3+i*2,-74+i*9);c.fill();
      c.strokeStyle='rgba(150,166,238,.42)';c.lineWidth=1.1;c.beginPath();c.moveTo(-4+i*2,-85+i*9);c.quadraticCurveTo(mx,my-4,ex,ey-1);c.stroke()}
    /* lumière de la lanterne sur le pan intérieur */
    c.fillStyle='rgba(255,196,112,'+(.10+.2*rim)+')';c.fill(Pd('M4 -70C-4 -44 -10 -22 -22 -2L10 -2L16 -80Z'));
    /* galon de laiton au bas de la cape */
    c.strokeStyle='rgba(226,190,120,.62)';c.lineWidth=1.5;c.beginPath();c.moveTo(-94+v*6+3,-15+w*3);c.bezierCurveTo(-66,-17,-46,-10.5,-28,-6.5);c.stroke()}
  function robeLum(c,rim){const k=.12+.32*rim;c.save();c.clip(Pd(B9.robe));c.strokeStyle='rgba(6,5,30,.32)';c.lineWidth=2.2;c.lineCap='round';c.stroke(TV.ro);c.restore();
    c.save();c.clip(Pd(B9.tab));c.fillStyle='rgba(150,84,72,.26)';c.fill(Pd('M4 -88C8 -62 12 -34 14 -6L18 -13C16 -38 13 -62 9 -88Z'));c.fill(Pd('M0 -48L28 -46L24 -36L4 -38Z'));c.fillStyle='rgba(255,226,150,'+k+')';c.fill(Pd('M11 -89L16 -89C18 -64 21 -40 29 -9L23 -13C18 -40 15 -64 11 -89Z'));c.restore();
    c.fillStyle='rgba(255,196,112,'+k*.7+')';c.fill(Pd('M17 -88C20 -64 24 -38 30 -13L26 -12C22 -38 18 -62 15 -88Z'))}
  function capuche(c){c.save();c.clip(Pd(B9.hood));c.lineCap='round';c.strokeStyle='rgba(134,150,226,.18)';c.lineWidth=3;c.stroke(TV.ho);
    c.strokeStyle='rgba(6,5,30,.4)';c.lineWidth=1.6;c.stroke(Pd('M-6 -90C-10 -104 -6 -118 3 -127M-1 -90C-4 -102 -1 -112 3 -119'));
    c.fillStyle='rgba(2,2,16,.62)';c.fill(Pd('M7 -120C19 -119 25 -110 22 -95Q14 -89 6 -90C2 -103 3 -112 7 -120Z'));c.restore()}
  function capucheBord(c){tr(c,'M8 -131.2Q23 -130.6 28 -113','rgba(255,214,140,.8)',1.3);tr(c,'M-10.5 -98Q-14 -124 5 -130.8','rgba(150,166,238,.6)',1)}
  const RIM=[1.3,-.9];   /* décalage du liseré : vers la lanterne */
  /* corps : cape, bottes, robe, tabard, ceinture, mantelet, capuche-heaume et visière. o.fl = pans (sans vent), o.white = palette blanche,
     o.rim = force du liseré (0 à 1), o.flat = silhouette lointaine (aplats seuls). Animation (LB.drawWatcher) : o.cw, o.cv = pans du vent,
     o.cape, o.capeUp, o.souffle, o.tete, o.clin (voir les courbes du corps) */
  LB.drawWatcherBody=(c,o)=>{
    const Wh=!!o.white,P=Wh?PAL.w:PAL.n,fla=!!o.flat,rim=Wh||fla?0:(o.rim||0),f=Math.max(-12,Math.min(12,o.fl||0))/5,
      CP=capeP(o.cw!=null?o.cw:f,o.cv!=null?o.cv:f),A={souffle:o.souffle||0,tete:o.tete||0,cape:o.cape||0,capeUp:o.capeUp||0};
    const cg=grad(c,Wh?'cw':'cn',()=>lin(c,8,-96,-100,-20,[[0,P.c0],[1,P.c1]])),tg=grad(c,Wh?'tw':'tn',()=>lin(c,24,-89,2,-10,[[0,P.t0],[1,P.t1]]));
    if(rim>0){c.save();c.translate(RIM[0],RIM[1]);c.fillStyle='rgba('+P.rim+','+Math.min(1,rim)+')';
      c.save();capeT(c,A);c.fill(CP[0]);c.restore();
      c.fill(Pd(B9.robe));foot(B9.farBoot,null,c.fillStyle,o.ap?o.ap.pv:0,o.ap?o.ap.lv:0);foot(B9.boot,null,c.fillStyle,o.ap?o.ap.pr:0,o.ap?o.ap.lr:0);
      c.save();hautT(c,A);c.fill(Pd(B9.mant));c.fill(Pd(B9.hood));c.restore();c.restore()}
    c.save();capeT(c,A);c.fillStyle=cg;c.fill(CP[0]);
    if(!fla){c.save();c.clip(CP[0]);c.fillStyle=P.lit;c.fill(CP[1]);c.fillStyle=P.sh;c.fill(CP[2]);c.fillStyle=P.lit;c.fill(Pd(capeLit2));if(!Wh)capePlis(c,q8(o.cw!=null?o.cw:f),q8(o.cv!=null?o.cv:f),rim);c.restore()}
    c.restore();
    if(fla){for(const [d,col] of[[B9.farBoot,P.far],[B9.robe,P.robe],[B9.boot,P.boot],[B9.tab,tg],[B9.belt,P.belt]])pc(c,d,col);
      c.save();hautT(c,A);for(const [d,col] of[[B9.mant,P.mant],[B9.hood,P.hood],[B9.visor,P.visor]])pc(c,d,col);c.restore();return}
    /* bottes : posées au sol (o.ap : penché et plié du corps défaits), écart et levée de chaque pied */
    const Q=o.ap;function foot(d,planes,col,dx,up){const Q=o.ap;if(!Q){pc(c,d,col,planes);return}c.save();c.transform(1/Q.ix,0,Q.q/Q.ix,1/Q.iy,-Q.q*Q.by0/Q.ix,-Q.by0/Q.iy);c.transform(1,0,dx/24,1,dx,-up);pc(c,d,col,planes);c.restore()}
    foot(B9.farBoot,null,P.far,Q?Q.pv:0,Q?Q.lv:0);
    pc(c,B9.robe,P.robe,[B9.robeSh,P.sh,B9.robeLit,P.lit]);
    foot(B9.boot,[B9.bootLit,P.lit],P.boot,Q?Q.pr:0,Q?Q.lr:0);
    pc(c,B9.tab,tg,[B9.tabSh,P.tsh]);tr(c,B9.fold,P.fold,.9);tr(c,B9.emb,P.emb,1.1);
    if(P.orn){tr(c,B9.tabEdge,P.orn,.8);tr(c,B9.tabChev,P.ornLo,.8);tr(c,B9.robeHem,P.ornHem,.9)}
    if(!Wh)robeLum(c,rim);
    pc(c,B9.belt,P.belt,[B9.beltHi,P.beltHi]);pc(c,B9.buckle,P.buckle);pc(c,B9.pouch,P.pouch);
    if(o.far)farArm(c,P,W.arm.free,P.arm,P.armLit);else if(o.m2)o.H2=bras2(c,P,o.m2,o.deux,o);else farArm(c,P,W.arm.far,P.far,P.sh);
    c.save();hautT(c,A);mantle(c,P);hood(c,P,o.clin||0);c.restore();
  };
  /* bras du fond (16 déc.) : discret, dans l'ombre, il sort de sous le mantelet et pend le long du flanc, main au bord de la ceinture
     (W.arm.far : épaule, coude, main, largeur) ; seulement pour qu'il ne paraisse pas manchot */
  function farArm(c,P,F,col,pl){const S=F.S,E=F.E,H=F.H;c.lineCap='round';c.lineJoin='round';
    c.strokeStyle=col;c.lineWidth=F.w;c.beginPath();c.moveTo(S[0],S[1]);c.lineTo(E[0],E[1]);c.lineTo(H[0],H[1]);c.stroke();
    c.strokeStyle=pl;c.lineWidth=F.w*.3;c.beginPath();c.moveTo(E[0]-1.5,E[1]);c.lineTo(H[0]-1.5,H[1]);c.stroke();
    const l=Math.hypot(H[0]-E[0],H[1]-E[1])||1,ux=(H[0]-E[0])/l,uy=(H[1]-E[1])/l,cx=H[0]-5*ux,cy=H[1]-5*uy,n=F.w*.43;
    c.strokeStyle=P.cuff;c.lineWidth=F.w*.45;c.beginPath();c.moveTo(cx+uy*n,cy-ux*n);c.lineTo(cx-uy*n,cy+ux*n);c.stroke();
    c.fillStyle=col===P.far?(P===PAL.w?P.cuff:'#8a6650'):'#d4ac86';c.beginPath();c.ellipse(H[0]+ux*2.2,H[1]+uy*2.2,F.w*.38,F.w*.45,Math.atan2(uy,ux),0,6.283);c.fill()}
  /* bras du fond qui rejoint le bâton (m = point visé, k = avancement) ; renvoie la main */
  function bras2(c,P,m,k,o){const F=W.arm.far,S=F.S,L=W.arm.hold.len;k*=cl(1-(Math.hypot(m[0]-S[0],m[1]-S[1])-2*L+.5)/7);o.tenu=k>.92;const H0=F.H,H=[H0[0]+(m[0]-H0[0])*k,H0[1]+(m[1]-H0[1])*k],dx=H[0]-S[0],dy=H[1]-S[1],a=Math.atan2(dy,dx),d=Math.min(2*L-.1,Math.hypot(dx,dy)),
      b=Math.acos(d/(2*L)),E=[S[0]+L*Math.cos(a-b),S[1]+L*Math.sin(a-b)],h=[S[0]+d*Math.cos(a),S[1]+d*Math.sin(a)];
    farArm(c,P,{S,E,H:h,w:8.5},P.far,P.sh);return h}
  /* doigts de la seconde main, repliés devant la hampe */
  function doigts(c,h,a,al){c.save();c.translate(h[0],h[1]);c.rotate(a);c.fillStyle='#a87f62';c.beginPath();c.ellipse(0,0,4.6,4.6,0,0,6.283);c.fill();
    c.strokeStyle='rgba(70,38,36,.7)';c.lineWidth=.9;c.beginPath();for(const x of[-1.7,1.2]){c.moveTo(x,-3.6);c.lineTo(x,3.4)}c.stroke();
    c.fillStyle='rgba(255,220,170,.4)';c.beginPath();c.ellipse(1,-2.4,2.4,1.2,0,0,6.283);c.fill();c.restore()}
  /* capuche-heaume et visière (lueur douce en dégradé fixe, plus faible que la lanterne) ; cl = éclat de visière (0 à 1, sans flou) */
  function hood(c,P,cl){
    pc(c,B9.hood,P.hood,[B9.hoodLit,P.lit,B9.hoodSh,P.hoodSh]);if(P===PAL.n)capuche(c);tr(c,B9.trim,P.trim,3);if(P===PAL.n)capucheBord(c);
    const vg=grad(c,P===PAL.w?'vw':'vn',()=>{const g=c.createRadialGradient(16,-107,1,16,-107,11);g.addColorStop(0,'rgba('+P.vg+',.42)');g.addColorStop(1,'rgba('+P.vg+',0)');return g});
    c.fillStyle=vg;c.fillRect(5,-118,22,22);
    c.fillStyle=P.visor;c.fill(Pd(B9.visor));c.fillRect(14.6,-108,2.5,13);
    if(cl>.01){c.save();c.globalAlpha*=Math.min(1,cl);c.fillStyle=vg;c.fillRect(5,-118,22,22);c.fillStyle='#fffbea';c.fill(Pd('M8 -113L26 -111L23 -106L9 -107Z'));c.fillRect(14.2,-109,3.4,15);c.restore()}
  }
  /* bras proche, de l'épaule S à la main h : deux segments de longueur fixe (W.arm.len, à l'échelle de r = rayon de l'épaule), l'épaule ne
     bouge pas, le coude plie (sous la ligne épaule-main quand la main est devant). Il sort de sous le mantelet, en arrière sur le flanc, et
     passe devant le torse. Main hors d'atteinte : elle s'arrête au bout du bras tendu. Renvoie l'épaule S, le coude E et la main H. */
  function sleeve(c,S,h,r,P,rim,len){
    const k=r/6.5,L=(len||W.arm.len)*k,dx=h[0]-S[0],dy=h[1]-S[1],a=Math.atan2(dy,dx),d=Math.min(2*L-.1,Math.max(.5,Math.hypot(dx,dy))),b=Math.acos(d/(2*L)),
      E=[S[0]+L*Math.cos(a+b),S[1]+L*Math.sin(a+b)],H=[S[0]+d*Math.cos(a),S[1]+d*Math.sin(a)],w=10*k;
    const path=(ox,oy)=>{c.beginPath();c.moveTo(S[0]+ox,S[1]+oy);c.lineTo(E[0]+ox,E[1]+oy);c.lineTo(H[0]+ox,H[1]+oy)};
    c.lineCap='round';c.lineJoin='round';
    if(rim>0){c.strokeStyle='rgba('+P.rim+','+Math.min(1,rim)+')';c.lineWidth=w;path(RIM[0],RIM[1]);c.stroke()}
    c.strokeStyle=P.arm;c.lineWidth=w;path(0,0);c.stroke();
    c.strokeStyle=P.armLit;c.lineWidth=1.6*k;path(0,-3.4*k);c.stroke();
    if(P===PAL.n){c.strokeStyle='rgba(8,6,30,.4)';c.lineWidth=2.6*k;path(-.4*k,3*k);c.stroke();c.strokeStyle='rgba(255,206,130,'+(.3+.5*rim)+')';c.lineWidth=1.5*k;path(.6*k,-4.2*k);c.stroke()}
    /* poignet : bande en travers de l'avant-bras, près de la main */
    const fl=Math.hypot(H[0]-E[0],H[1]-E[1])||1,ux=(H[0]-E[0])/fl,uy=(H[1]-E[1])/fl,cx=H[0]-7*k*ux,cy=H[1]-7*k*uy,n=4.3*k;
    c.strokeStyle=P.cuff;c.lineWidth=5*k;c.beginPath();c.moveTo(cx+uy*n,cy-ux*n);c.lineTo(cx-uy*n,cy+ux*n);c.stroke();
    return{S,E,H};
  }
  /* main fermée sur le sceptre ; a = direction du sceptre */
  /* main fermée sur le sceptre, vue de dos : a = direction du sceptre (vers la lanterne), E = coude (l'avant-bras arrive de là).
     Poignet du côté de l'avant-bras, doigts qui font le tour du bâton de l'autre côté, pouce replié vers la lanterne. */
  function fist(c,h,a,E){const n=[-Math.sin(a),Math.cos(a)],e=E?[h[0]-E[0],h[1]-E[1]]:n,sd=(e[0]*n[0]+e[1]*n[1])>0?-1:1;
    c.save();c.translate(h[0],h[1]);c.rotate(a);
    c.fillStyle='#d4ac86';c.beginPath();c.ellipse(0,sd*.6,4.4,5.4,0,0,6.283);c.fill();
    c.fillStyle='#b88e6c';c.beginPath();c.ellipse(-.4,-sd*3.2,4,1.9,0,0,6.283);c.fill();   /* doigts repliés derrière le bâton */
    c.strokeStyle='rgba(90,48,40,.6)';c.lineWidth=.8;c.beginPath();
    for(const x of[-1.5,1.3]){c.moveTo(x,-sd*1.4);c.lineTo(x,-sd*4.6)}c.stroke();
    c.fillStyle='rgba(255,226,180,.55)';c.beginPath();c.ellipse(1.2,sd*2,2.2,1.5,0,0,6.283);c.fill();
    c.fillStyle='#e2bf98';c.beginPath();c.ellipse(3.4,sd*.9,2.5,1.5,sd*.5,0,6.283);c.fill();   /* pouce, vers la lanterne */
    c.restore()}
  /* hampe : bois sombre, liseré chaud côté lanterne, talon de laiton (de a à b) */
  function pole(c,ax,ay,bx,by){const dx=bx-ax,dy=by-ay,l=Math.hypot(dx,dy)||1,nx=-dy/l*1.1,ny=dx/l*1.1;
    c.lineCap='round';c.strokeStyle='#4a2f2a';c.lineWidth=4.4;c.beginPath();c.moveTo(ax,ay);c.lineTo(bx,by);c.stroke();
    c.strokeStyle='rgba(255,214,150,.7)';c.lineWidth=1.1;c.beginPath();c.moveTo(ax+nx+dx*.04,ay+ny+dy*.04);c.lineTo(bx+nx,by+ny);c.stroke();
    c.fillStyle='#c79a55';c.beginPath();c.arc(ax,ay,2.5,0,6.283);c.fill()}
  /* lanterne : x, y = centre de la lumière ; ang oriente le haut ; g = intensité du halo (0 à 1) ; lamp = intensité de cinématique.
     Anneau, toit de laiton, cage vitrée de trois quarts, flamme vacillante, clochette pendue (par gravité) à un bras sous le socle. */
  LB.drawLantern=(c,x,y,g,col,ang,lamp)=>{
    const lp=lamp==null?1:lamp,l1=lp<1?Math.max(0,lp):1,gl=Math.max(0,g)*l1,A=rgbOf(col||W.lantern.idle),D=W.lantern.dark,rm=still(),F=W.flame;
    const tone=a=>css(l1<1?mixA(D,a,l1):a);
    c.save();c.translate(x,y);c.rotate(ang||0);
    if(lp>0){const rr=16+30*gl,R=rr*1.7,rg=c.createRadialGradient(0,0,2,0,0,R);
      rg.addColorStop(0,'rgba(255,245,215,'+(.35+.5*gl)*l1+')');rg.addColorStop(.3,'rgba(255,226,140,'+(.12+.25*gl)*l1+')');
      rg.addColorStop(.6,'rgba(255,217,102,'+(.07*gl)*l1+')');rg.addColorStop(1,'rgba(255,217,102,0)');
      c.fillStyle=rg;c.beginPath();c.arc(0,0,R,0,6.283);c.fill()}
    c.scale(.82,.82);
    const laiton=grad(c,'laiton',()=>lin(c,-14,-22,14,16,[[0,'#d9a55a'],[.5,'#7a5230'],[1,'#3a2420']]));
    /* verre : cœur clair, couleur d'état, bord plus sombre */
    const v=c.createRadialGradient(0,2,1,0,1,17);v.addColorStop(0,tone(mixA(A,[255,255,240],.7)));v.addColorStop(.45,tone(A));v.addColorStop(1,tone(mixA(A,[110,46,22],.42)));
    c.fillStyle=v;c.fill(Pd('M-11.5 -12Q0 -8 11.5 -12L8.5 12Q0 15.5 -8.5 12Z'));
    c.fillStyle='rgba(150,70,30,.26)';c.fill(Pd('M5 -10L11.5 -12L8.5 12L4 13.5Z'));
    /* flamme */
    if(l1>.05){const h=rm?1:1+F.a1*Math.sin(clk*F.f1)+F.a2*Math.sin(clk*F.f2),q=rm?0:Math.round(Math.sin(clk*F.fs)*F.sway*10)/10,
        fp=Pd('M'+q+' -17C'+(3+q*.5)+' -11 5.5 -6 4.5 -2.5C3 2 -3 2 -4.5 -2.5C-5.5 -6 -2 -10 '+q+' -17Z');
      c.save();c.translate(-.5,7);c.scale(.6+.4*l1,h*(.4+.6*l1));
      c.save();c.scale(1.45,1.25);c.fillStyle='rgba('+css(mixA(A,[255,255,255],.5)).slice(4,-1)+',.45)';c.fill(fp);c.restore();
      c.fillStyle=css(mixA(A,[255,253,235],.85));c.fill(fp);c.restore()}
    /* montants de la cage */
    const la=.3+.7*l1;
    tr(c,'M-11.5 -12L-8.5 12M11.5 -12L8.5 12','#4a2f22',2.2);tr(c,'M-5 -10.4L-3.8 13.8M5 -10.4L4 13.6','#5a3a24',1.3);
    c.globalAlpha*=la;tr(c,'M-12 -11L-9.2 11','rgba(255,224,150,.8)',.8);c.globalAlpha/=la;
    /* toit, bouton, anneau */
    c.fillStyle=laiton;c.fill(Pd('M-15 -12Q-8 -15 -4.5 -22L4.5 -22Q8 -15 15 -12Q0 -6.5 -15 -12Z'));
    c.globalAlpha*=la;tr(c,'M-15 -12Q0 -6.5 15 -12','#ffe9ae',1.2);tr(c,'M-14 -12.8Q-7.5 -15.5 -4.3 -21.5','rgba(255,232,170,.85)',1);c.globalAlpha/=la;
    tr(c,'M1 -22Q3 -15 5 -9.6','rgba(40,20,24,.45)',1.4);
    c.fillStyle=laiton;c.fill(Pd('M-4.5 -22Q0 -27 4.5 -22Z'));c.strokeStyle='#c79a55';c.lineWidth=1.8;c.beginPath();c.arc(0,-28.5,3.8,0,6.283);c.stroke();
    /* socle */
    c.fillStyle=laiton;c.fill(Pd('M-11 11Q0 16 11 11L8 16.5Q0 20 -8 16.5Z'));c.globalAlpha*=la;tr(c,'M-11 11Q0 16 11 11','#ffe9ae',1);c.globalAlpha/=la;
    c.fillStyle=laiton;c.fill(Pd('M-3.5 17.5H3.5L2 22H-2Z'));
    /* bras et clochette : elle pend vers le bas de l'écran quel que soit l'angle, et se balance (immobile en mouvement réduit) */
    tr(c,'M7 16Q15 20 19 14','#8a6236',1.8);c.translate(19,14.5);
    let hang=0;if(c.getTransform){const m=c.getTransform(),dt=m.a*m.d-m.b*m.c;if(dt)hang=Math.atan2(m.c/dt,m.a/dt)}
    c.rotate(hang+(rm?0:Math.sin(clk*W.bell.f)*W.bell.a));tr(c,'M0 0V4','#c79a55',1.2);
    c.fillStyle=grad(c,'cloche',()=>lin(c,-6,0,6,0,[[0,'#ffe9ae'],[.45,'#dcae5c'],[1,'#7a5230']]));c.fill(Pd('M-4.5 12C-4 2 4 2 4.5 12L6.5 14.5H-6.5Z'));
    tr(c,'M-6.5 14.5H6.5','#6a4426',1);c.fillStyle='#4a2f22';c.beginPath();c.arc(0,16,1.4,0,6.283);c.fill();
    c.restore();
  };
  /* sceptre dans le repère de la main (axe x = direction du sceptre), lanterne au bout, à la distance L ; sw = balancement de la lanterne (rad) */
  LB.drawScepter=(c,L,g,col,lamp,sw)=>{
    c.save();pole(c,-18,0,L-17,0);c.restore();
    LB.drawLantern(c,L,0,g,col,PI/2+(sw||0),lamp);
  };
  /* éclat de lanterne : rayon court entre deux points (halo en traits larges et pâles, sans shadowBlur) */
  LB.lanternBeam=(c,A,B,w,al)=>{
    const ln=(col,lw)=>{c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.stroke()};
    c.save();c.lineCap='round';
    ln('rgba(255,200,110,'+(.14*al)+')',w*4.4);ln('rgba(255,217,102,'+(.5*al)+')',w*1.8);ln('rgba(255,251,227,'+al+')',w*.55);
    c.fillStyle='rgba(255,226,140,'+(.25*al)+')';c.beginPath();c.arc(B[0],B[1],w*2,0,6.283);c.fill();
    c.fillStyle='rgba(255,250,238,'+(.8*al)+')';c.beginPath();c.arc(B[0],B[1],w*.9,0,6.283);c.fill();
    c.restore();
  };
  /* bouclier de lumière (ellipse bleue du Chapitre I) devant le Veilleur : x, y = ses pieds ; t = temps écoulé dans l'action,
     act = durée de l'action (il s'affaiblit sur toute l'action) ; o.plain : sans liseré ni plans (garde de la phase III).
     Halo en dégradé (plus de shadowBlur), plans nets et liseré sur la face tournée vers l'adversaire. */
  LB.drawBlock=(c,x,y,t,act,o)=>{
    const B=W.block,ramp=cl(t/B.ramp),a=(1-B.fade*t/act)*ramp,cx=x+82,cy=y-76,rx=34*(.6+.4*ramp),ry=92*(.8+.2*ramp);
    c.save();c.globalAlpha=a;
    c.save();c.translate(cx,cy);c.scale((rx+14)/(ry+14),1);
    const hg=c.createRadialGradient(0,0,ry*.6,0,0,ry+14);hg.addColorStop(0,'rgba(111,211,255,.22)');hg.addColorStop(1,'rgba(111,211,255,0)');
    c.fillStyle=hg;c.beginPath();c.arc(0,0,ry+14,0,6.283);c.fill();c.restore();
    const g=c.createRadialGradient(cx-18,cy,6,cx,cy,ry);
    g.addColorStop(0,'rgba(111,211,255,.06)');g.addColorStop(.7,'rgba(111,211,255,.2)');g.addColorStop(1,'rgba(191,234,255,.5)');
    c.fillStyle=g;c.beginPath();c.ellipse(cx,cy,rx,ry,0,0,6.283);c.fill();
    if(!(o&&o.plain)){
      c.fillStyle='rgba(205,238,255,.22)';c.beginPath();c.ellipse(cx,cy,rx,ry,0,-PI/2,PI/2);c.ellipse(cx,cy,rx*.55,ry,0,PI/2,-PI/2,true);c.fill();
      c.strokeStyle='#cdeeff';c.lineWidth=2.6;c.beginPath();c.ellipse(cx,cy,rx,ry,0,-PI/2,PI/2);c.stroke();
      c.strokeStyle='rgba(205,238,255,.55)';c.lineWidth=1.2;c.beginPath();c.ellipse(cx,cy,rx,ry,0,PI/2,PI*1.5);c.stroke();
      c.strokeStyle='rgba(205,238,255,.45)';c.lineWidth=1;c.beginPath();c.ellipse(cx,cy,rx*.33,ry,0,-PI/2,PI/2);c.stroke();
    }
    c.restore();
  };
  /* incitation du premier bloquer (planche docs/planches/tuto-bloquer.html) : l'ellipse du bouclier en pointillés devant le Veilleur, qui bat doucement ; aucun texte.
     x, y = ses pieds ; time = horloge en s. Même gabarit que LB.drawBlock, aplat et liseré (aucun halo). */
  LB.drawBlockHint=(c,x,y,time)=>{
    const k=.5+.5*Math.sin(time*5.2),cx=x+82,cy=y-76,rx=34,ry=92;
    c.save();c.globalAlpha=.55+.35*k;c.fillStyle='rgba(111,211,255,'+(.07+.07*k)+')';c.beginPath();c.ellipse(cx,cy,rx,ry,0,0,6.283);c.fill();
    c.strokeStyle='#cdeeff';c.lineWidth=2;c.setLineDash([7,6]);c.beginPath();c.ellipse(cx,cy,rx,ry,0,0,6.283);c.stroke();c.restore();
  };
  /* couleur du verre selon l'état du Veilleur (LB.hero) : rouge pendant un appui refusé, allumée, en récupération, au repos */
  LB.watcherLanternCol=(p,lit)=>p&&p.deny>0?LB.DENY_COL:lit?W.lantern.lit:p&&p.s==='recover'?W.lantern.recover:W.lantern.idle;
  /* lanterne simple des cinématiques lointaines : x, y = centre, s = échelle, g = intensité du halo (même forme, aplats) */
  function flatLant(c,x,y,s,g){
    c.save();c.translate(x,y);c.scale(s,s);const rg=c.createRadialGradient(0,0,1,0,0,42);rg.addColorStop(0,'rgba(255,236,180,'+(.55*g)+')');rg.addColorStop(1,'rgba(255,200,110,0)');
    c.fillStyle=rg;c.beginPath();c.arc(0,0,42,0,6.283);c.fill();c.scale(.82,.82);
    c.fillStyle='#ffd27a';c.fill(Pd('M-11.5 -12Q0 -8 11.5 -12L8.5 12Q0 15.5 -8.5 12Z'));
    tr(c,'M-11.5 -12L-8.5 12M11.5 -12L8.5 12M-4.5 -10.4L-3.5 13.8M4.5 -10.4L3.5 13.6','#5a3a24',1.6);
    c.fillStyle='#9a6e3a';c.fill(Pd('M-15 -12Q-8 -15 -4.5 -22L4.5 -22Q8 -15 15 -12Q0 -6.5 -15 -12Z'));c.fill(Pd('M-11 11Q0 16 11 11L8 16.5Q0 20 -8 16.5Z'));
    c.strokeStyle='#9a6e3a';c.lineWidth=1.8;c.beginPath();c.arc(0,-26,3.4,0,6.283);c.stroke();c.restore()}
  /* silhouette lointaine des cinématiques (outro du Chapitre I) : aplats sans contour, lanterne simple */
  function flat(c,x,y,s,lamp){
    c.save();c.translate(x,y);c.scale(s,s);LB.drawWatcherBody(c,{flat:true});
    c.lineCap='round';c.strokeStyle='#4a2f2a';c.lineWidth=4;c.beginPath();c.moveTo(26,-2);c.lineTo(30,-140);c.stroke();c.restore();flatLant(c,x+30*s,y+(-152)*s,s,lamp);
    return{lx:x+30*s,ly:y+(-152)*s};
  }
  /* contre-jour, de dos (outro du Chapitre I : le Veilleur regarde le phare) : capuche, mantelet et cape d'une seule encre, lanterne simple */
  function back(c,x,y,ink,lamp){
    c.save();c.translate(x,y);c.fillStyle=ink;c.fill(Pd(B9.back));c.restore();
    c.lineCap='round';c.strokeStyle=ink;c.lineWidth=4;c.beginPath();c.moveTo(x+24,y-2);c.lineTo(x+30,y-132);c.stroke();flatLant(c,x+31,y-146,.85,lamp);
    return{lx:x+31,ly:y-146};
  }
  /* ---- effets de la référence (étoiles, éclats, onde, halo, traits de vitesse) : aplats sans flou ni canvas, mesurés à l'échelle 2,65
     de la référence et ramenés au Veilleur (ZR) ; dessinés dans le repère des pieds de départ (x, y de l'appel, échelle scale), sol en y = 0 */
  const ZR=1/2.65;
  function star(c,x,y,r,n,rot,col,k){if(!(r>0))return;k=k==null?.42:k;c.fillStyle=col;c.beginPath();
    for(let i=0;i<n*2;i++){const a=rot+i*PI/n,d=i%2?r*k:r*(i%4?1:.72),px=x+Math.cos(a)*d,py=y+Math.sin(a)*d;if(i)c.lineTo(px,py);else c.moveTo(px,py)}c.closePath();c.fill()}
  /* éclats projetés : t = secondes depuis le choc (vie W.anim.dust), v = vitesse, gv = gravité */
  function shards(c,x,y,t,n,cols,v,seed,gv){const D=W.anim.dust;if(t<0||t>D)return;let s=seed;const r=()=>(s=(s*16807)%2147483647)/2147483647;
    for(let i=0;i<n;i++){const a=-PI*.5+(r()-.5)*4,sp=v*(.4+r()),px=x+Math.cos(a)*sp*t,py=Math.min(1.5,y+Math.sin(a)*sp*t+gv*t*t),d=(3+r()*7)*ZR*(1-t/D),q=r()*6+t*9;
      c.fillStyle=cols[i%cols.length];c.beginPath();c.moveTo(px+Math.cos(q)*d,py+Math.sin(q)*d);c.lineTo(px+Math.cos(q+2.2)*d,py+Math.sin(q+2.2)*d);
      c.lineTo(px+Math.cos(q+4)*d*.7,py+Math.sin(q+4)*d*.7);c.closePath();c.fill()}}
  /* derrière le Veilleur : anneaux du halo autour de la lanterne (Lx, Ly) */
  function fxBack(c,pose,A,t,Lx,Ly){
    if(pose!=='halo'||!(A.r0>0))return;const R=[[162,.16],[113,.24],[72,.4],[38,.8]];
    for(let i=0;i<4;i++){const rr=R[i][0]*A.r0*(1+.5*A.p);if(rr<=2)continue;c.fillStyle='rgba(255,226,130,'+R[i][1]+')';c.beginPath();
      for(let j=0;j<20;j++){const q=j*PI/10+t*(i%2?.5:-.5),px=Lx+Math.cos(q)*rr,py=Ly+Math.sin(q)*rr;if(j)c.lineTo(px,py);else c.moveTo(px,py)}c.closePath();c.fill()}}
  /* devant le Veilleur : lumière rassemblée puis lancée (orbe), traits de vitesse et éclair (élan), onde au sol et éclats (bague) ;
     fx = pieds du Veilleur ; rm = mouvement réduit (ni particules ni éclats) */
  function fxFront(c,pose,A,t,Lx,Ly,fx,rm){
    if(pose==='orb'){const arm=A.arm;
      if(t<.98){if(!rm){let s=4;const r=()=>(s=(s*16807)%2147483647)/2147483647;
          for(let i=0;i<16;i++){const a=r()*2*PI,ph=(t*1.6+r())%1,d=(1-ph)*190*ZR;star(c,Lx+Math.cos(a)*d,Ly+Math.sin(a)*d,(9*ph+2)*ZR,4,a,'rgba(255,230,140,'+arm*ph+')',.35)}}
        if(arm>.05){star(c,Lx,Ly,76*ZR*arm,6,t*5,'rgba(255,214,110,.5)',.55);star(c,Lx,Ly,44*ZR*arm,6,-t*4,'#ffe58a',.62)}}
      else{const u=cl((t-.98)/.4);if(u<1){const px=Lx+u*u*800*ZR;
        for(let i=1;i<6;i++)star(c,px-i*34*ZR,Ly,(26-i*4)*ZR,4,i+t*9,'rgba(255,224,130,'+(.85-i*.14)+')',.35);
        star(c,px,Ly,70*ZR,6,t*8,'#f2b640',.58);star(c,px,Ly,36*ZR,6,-t*8,'#fffbea',.7)}}}
    else if(pose==='lunge'){const vit=A.vit;
      if(vit>.05){c.fillStyle='rgba(255,232,150,.7)';for(let i=0;i<7;i++){const yy=(-330+i*46)*ZR,x0=fx-170*ZR;
        c.beginPath();c.moveTo(x0,yy);c.lineTo(x0-(180+(i%3)*90)*ZR*vit,yy+5*ZR);c.lineTo(x0,yy+11*ZR);c.closePath();c.fill()}}
      const u=t-W.moves.lunge.T;if(u>0&&u<.22){star(c,Lx+40*ZR,Ly,120*ZR*(1-u*3),10,.2,'#ffe58a',.4);star(c,Lx+40*ZR,Ly,60*ZR*(1-u*3),10,.5,'#fffbea')}}
    else if(pose==='ring'){const T=W.moves.ring.T,u=cl((t-T)/.7),x0=fx+34;
      if(t>T&&u<1){const S=[['#ffe9a0',18],['#fffbea',6],['#d9a23c',3]];c.save();c.globalAlpha*=1-u*u;
        for(let i=0;i<3;i++){const rx=(40+u*700-i*12)*ZR;c.strokeStyle=S[i][0];c.lineWidth=S[i][1]*ZR;c.beginPath();c.ellipse(x0,4*ZR,rx,rx*.12,0,0,2*PI);c.stroke()}c.restore()}
      if(!rm)shards(c,x0,0,t-T,18,['#ffe58a','#654055'],340*ZR,17,800*ZR)}
  }
  /* ---- mémoire d'animation par Veilleur dessiné (canvas, puis opt.id ou position x) : pose en cours et son début, dernière image (pour
     la retombée, seulement entre repos, garde et esquive), sens de l'esquive, poussières. Elle ne lit que pose, k et l'horloge t ; rien n'est lu par la logique du jeu. */
  /* ANC : poses à appuis ancrés (bottes et talon au sol, le corps seul bouge) */
  const ANC={idle:1,block:1,hold:1,cast:1,raise:1,victory:1,hurt:1,down:1,counter:1,orb:1,ring:1,halo:1,walk:1};
  const MEM=new WeakMap(),AUTO={idle:1,block:1,hold:1,dodgeSide:1,dodgeDown:1,hurt:1,cast:1,raise:1,victory:1,down:1,counter:1,walk:1},DODGE={dodgeSide:1,dodgeDown:1};
  function slot(c,id){let m=MEM.get(c);if(!m){m=new Map();MEM.set(c,m)}let s=m.get(id);
    if(!s){if(m.size>8)m.clear();s={pose:'',t0:0,lt:-1e9,lk:0,dir:0,fin:null,bl:null,ev:[],sw:0,sv:0,px:null};m.set(id,s)}return s}
  const nr=a=>a-2*PI*Math.round(a/(2*PI)),mx=(a,b,e)=>a+(b-a)*e,mx2=(a,b,e)=>[a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e],
    MIXN=['souffle','tete','cape','capeUp','vent','lampe','flamme','clin','X','Y','SX','SY','ar','bs','bdy','q','ix','iy','by0','pr','pv','lr','lv','deux','mf','cnt','an','av'],MIX2=['S','h','sb','st'];
  /* courbes du corps de la pose (repos, garde, esquive, geste de lumière) ; s = mémoire (poses suivies) */
  function curves(pose,k,t,o,s,rm,u){
    const mv=MOVES[pose];if(mv){const m=mv(k);if(ANC[pose]){m.q=m.lean+m.x/90;m.iy=m.sy;m.ix=m.sx;m.lean=m.x=0;m.sy=m.sx=1;m.mf=.3}return m}
    const br=o.breath!=null?o.breath:pose==='idle';
    if(rm)return Object.assign(A0(),{vent:0});
    if(pose==='walk'&&o.anim!==false)return walkA(t,s?s.vx:0);
    if(!s)return br?idleA(t):Object.assign(A0(),{vent:br===false?0:1});
    if(pose==='block'||pose==='hold')return guardA(ez(u/W.anim.rise)*(W.anim.guard[pose]||1),+o.choc||0,t);
    if(pose==='cast')return guardA(.55*ez(u/W.anim.rise),0,t);
    if(pose==='raise'||pose==='victory')return leveA(ez(u/.35),t,pose);
    if(pose==='down')return downA(t);
    if(pose==='counter')return estocA(k,t);
    const acc=arc(u/(2*W.anim.crouch));
    if(pose==='dodgeSide')return dodgeA(acc,arc(k)*(s.dir<0?.35:1));
    if(pose==='hurt')return hurtA(u,t);
    if(pose==='dodgeDown'){const A=dodgeA(acc,0),f=arc(k);A.cape=-.22*f;A.capeUp=-.22*f;A.vent=1+2*f;return A}
    return br===false?Object.assign(A0(),{vent:0}):idleA(t);
  }
  /* ombre du Veilleur au sol (menus et cinématiques), commune à tous les chapitres : x, y = ses pieds ; a = opacité */
  LB.watcherShadow=(c,x,y,a)=>{c.save();c.fillStyle='rgba(0,0,0,'+(a==null?.38:a)+')';c.beginPath();c.ellipse(x,y+1,30,5,0,0,6.283);c.fill();c.restore()};
  /* ==== Veilleur articulé (refonte du 21 déc. 2026) : bassin, jambes à genoux, buste, tête, deux bras, cape de tissu ====
     Repère : pieds en 0, x vers l'adversaire. Les pieds sont posés ; le bassin et le buste bougent au-dessus d'eux. */
  const KP={cape0:'#2b3780',cape1:'#0b0e2c',capeIn:'#090b22',capeL:'#5f70c8',rob:'#26317a',acier:'#38436f',acierS:'#171d40',acierL:'#8f9ddb',
    laiton:'#c99a52',laitonL:'#ffe3a4',laitonS:'#7a5230',cuir:'#54352b',cuirS:'#2c1b1e',cuirL:'#9a6a4a',braie:'#14183c',cr0:'#fbf0d8',cr1:'#c5a98f',crS:'rgba(126,82,92,.38)',encre:'#7a4a2c',peau:'#d9b08a',peauS:'#a87a5c',nuit:'#05061a'};
  const RG={hip:-45.5,cu:20,ti:20.6,pied:[-10,13],sN:[-9,-36],sF:[15,-36],bN:[27,25.5],bF:[20,20]};
  const ik=(p,q,a,b,z)=>{const dx=q[0]-p[0],dy=q[1]-p[1],d=Math.min(a+b-.2,Math.max(Math.abs(a-b)+1,Math.hypot(dx,dy)||1)),g=Math.atan2(dy,dx),k=Math.acos((a*a+d*d-b*b)/(2*a*d));
    return[[p[0]+a*Math.cos(g+z*k),p[1]+a*Math.sin(g+z*k)],[p[0]+d*Math.cos(g),p[1]+d*Math.sin(g)]]};
  /* membre en une seule forme : p, coude ou genou m, bout q ; largeurs w */
  function membre(c,p,m,q,w,fill,omb,lum,cote){
    const nn=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[-(b[1]-a[1])/l,(b[0]-a[0])/l]},a=nn(p,m),b=nn(m,q),n=nn([0,0],[ -(a[1]+b[1]),a[0]+b[0]].map((v,i)=>i?-(-v):v));
    let N=[a[0]+b[0],a[1]+b[1]];const l=Math.hypot(N[0],N[1])||1;N=[N[0]/l,N[1]/l];
    const bd=z=>[p[0]+z*a[0]*w[0],p[1]+z*a[1]*w[0],m[0]+z*N[0]*w[1],m[1]+z*N[1]*w[1],q[0]+z*b[0]*w[2],q[1]+z*b[1]*w[2]],A=bd(1),B=bd(-1);
    /* passe par le coude : point de contrôle déduit */
    const ct=(P)=>[2*P[2]-(P[0]+P[4])/2,2*P[3]-(P[1]+P[5])/2],ca=ct(A),cb=ct(B),mix=(u,P)=>[u[0]*.62+P[2]*.38,u[1]*.62+P[3]*.38],ka=mix(ca,A),kb=mix(cb,B);
    c.beginPath();c.moveTo(A[0],A[1]);c.quadraticCurveTo(ka[0],ka[1],A[4],A[5]);c.lineTo(B[4],B[5]);c.quadraticCurveTo(kb[0],kb[1],B[0],B[1]);c.closePath();c.fillStyle=fill;c.fill();
    c.save();c.clip();c.lineCap='round';
    const L=cote>0?A:B,kl=cote>0?ka:kb,O=cote>0?B:A,ko=cote>0?kb:ka;
    c.strokeStyle=omb;c.lineWidth=w[1]*1.15;c.beginPath();c.moveTo(O[0],O[1]);c.quadraticCurveTo(ko[0],ko[1],O[4],O[5]);c.stroke();
    c.strokeStyle=lum;c.lineWidth=w[1]*.5;c.beginPath();c.moveTo(L[0],L[1]);c.quadraticCurveTo(kl[0],kl[1],L[4],L[5]);c.stroke();c.restore();
    return b}
  /* jambe : braie, botte haute à revers, pied posé (up = levée, la pointe tombe) */
  function jambe(c,h,f,up,loin,rim,an){
    const F=[f[0]+(an>0?Math.sin(an)*4:0),f[1]-7.5-up-(an>0?Math.sin(an)*11:-Math.sin(an)*6)],K=ik(h,F,RG.cu,RG.ti,-1),k=K[0],e=K[1];
    membre(c,h,[(h[0]+k[0])/2,(h[1]+k[1])/2],k,[7,6.4,5.4],loin?'#0f1230':KP.braie,'rgba(3,3,18,.5)','rgba(96,112,190,.25)',-1);
    const u=[(e[0]-k[0])/RG.ti,(e[1]-k[1])/RG.ti],n=[-u[1],u[0]],at=(d,w)=>[k[0]+u[0]*d+n[0]*w,k[1]+u[1]*d+n[1]*w];
    const cu=loin?'#3d2829':KP.cuir,a=at(2,6.2),b=at(2,-6.2),g=at(12,5.4),d=at(12,-4.6);
    c.save();c.translate(e[0],e[1]);c.rotate(an);
    c.fillStyle=cu;c.fill(Pd('M-5 -6L-6.2 3Q-7 6 -6 7.6L13.6 7.6Q15 3.4 8.6 1.6Q4.6 .4 4.4 -6Z'));
    c.fillStyle='rgba(255,206,150,'+(loin?.2:.3+.2*rim)+')';c.fill(Pd('M4 -2Q5 .8 8.6 1.8Q14.2 3.6 13.8 5.4Q8 3 3.2 2.6Z'));
    c.fillStyle='#150d18';c.fill(Pd('M-6.7 5.7H14.3L13.7 8H-6.2Z'));c.fillStyle=KP.laiton;c.globalAlpha*=loin?.55:.9;c.fill(Pd('M-6 1.4L-1 -.6L-.6 1.2L-6.3 3.4Z'));c.globalAlpha/=loin?.55:.9;c.restore();
    /* tige */
    c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo(g[0],g[1],e[0]-5,e[1]+1);c.lineTo(e[0]+4.6,e[1]-1);c.quadraticCurveTo(d[0],d[1],b[0],b[1]);c.closePath();c.fillStyle=cu;c.fill();
    c.save();c.clip();c.strokeStyle='rgba(14,6,18,.5)';c.lineWidth=5.4;c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo(g[0],g[1],e[0]-5,e[1]);c.stroke();
    c.strokeStyle='rgba(255,206,150,'+(loin?.18:.26+.24*rim)+')';c.lineWidth=2.4;c.beginPath();c.moveTo(b[0],b[1]);c.quadraticCurveTo(d[0],d[1],e[0]+4.6,e[1]);c.stroke();
    c.strokeStyle='rgba(20,8,16,.5)';c.lineWidth=1.1;c.beginPath();for(const v of[9,13,17]){const p=at(v,4),q=at(v+1.6,-3.5);c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1])}c.stroke();c.restore();
    /* genouillère d'acier */
    c.save();c.translate(k[0],k[1]);c.rotate(Math.atan2(u[1],u[0])-PI/2);c.fillStyle=loin?'#262e56':KP.acier;c.fill(Pd('M-6.4 -4Q0 -8 6.8 -4.4Q8 1 4.6 5Q0 7.6 -4.8 5Q-7.8 1 -6.4 -4Z'));
    c.fillStyle=loin?'rgba(143,157,219,.22)':'rgba(160,176,240,.5)';c.fill(Pd('M.6 -6Q5 -6 6.8 -4.4Q8 1 4.6 5Q4 0 .6 -6Z'));tr(c,'M-5.4 4.4Q0 7.4 5 4.6',KP.laiton,1);c.restore();
    return k}
  /* ---- cape : tissu de 3 chaînes de 7 points (verlet), accroché aux épaules, poussé par le vent, posé au sol ---- */
  const CN=7,CL=[17.5,17,14.5];
  function capeInit(A,sc){const p=[];for(let j=0;j<3;j++)for(let i=0;i<CN;i++){const x=A[j][0]-i*CL[j]*(.86-.2*j),y=A[j][1]+i*CL[j]*(.45+.3*j);p.push([x,Math.min(-1,y),x,Math.min(-1,y)])}return p}
  function capePas(p,A,t,v,fx,up){const h=1/60,h2=h*h;
    for(let j=0;j<3;j++)for(let i=1;i<CN;i++){const q=p[j*CN+i],r=i/(CN-1),
        raf=Math.sin(t*2.1-r*3.1+j*.9)*.5+Math.sin(t*3.7-r*5.2+j*1.7)*.32,
        ax=-(390-j*110)*(.72+.28*v)+raf*230*v+fx,ay=470+j*70-(250-j*85)*r*(.8+.2*v)-up+Math.sin(t*2.9-r*4.4+j*.7)*330*r*(.6+.4*v),
        vx=(q[0]-q[2])*.955,vy=(q[1]-q[3])*.955;q[2]=q[0];q[3]=q[1];q[0]+=vx+ax*h2;q[1]+=vy+ay*h2}
    for(let n=0;n<4;n++){for(let j=0;j<3;j++){const a=p[j*CN];a[0]=A[j][0];a[1]=A[j][1];
        for(let i=1;i<CN;i++){const u=p[j*CN+i-1],q=p[j*CN+i],dx=q[0]-u[0],dy=q[1]-u[1],d=Math.hypot(dx,dy)||1,e=(d-CL[j])/d;
          if(i===1){q[0]-=dx*e;q[1]-=dy*e}else{u[0]+=dx*e*.5;u[1]+=dy*e*.5;q[0]-=dx*e*.5;q[1]-=dy*e*.5}}}
      for(let j=0;j<2;j++)for(let i=1;i<CN;i++){const u=p[j*CN+i],q=p[j*CN+CN+i],dx=q[0]-u[0],dy=q[1]-u[1],d=Math.hypot(dx,dy)||1,M=9+i*4.6,m=M*.62,e=d>M?(d-M)/d:d<m?(d-m)/d:0;
        if(e){u[0]+=dx*e*.5;u[1]+=dy*e*.5;q[0]-=dx*e*.5;q[1]-=dy*e*.5}}
      for(let k=0;k<p.length;k++)if(p[k][1]>-1.5){p[k][1]=-1.5;p[k][2]=p[k][0]-(p[k][0]-p[k][2])*.5}}}
  /* courbe lissée par les points (Catmull-Rom) ; f(i) = point */
  const crb=(c,P,first)=>{if(first)c.moveTo(P[0][0],P[0][1]);else c.lineTo(P[0][0],P[0][1]);for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],d=P[i+1],e=P[i+2]||d;c.bezierCurveTo(b[0]+(d[0]-a[0])/6,b[1]+(d[1]-a[1])/6,d[0]-(e[0]-b[0])/6,d[1]-(e[1]-b[1])/6,d[0],d[1])}};
  function cape(c,p,rim){
    const R=j=>p.slice(j*CN,j*CN+CN),K0=R(0),K1=R(1),K2=R(2),mi=(A,B,k)=>A.map((a,i)=>[a[0]+(B[i][0]-a[0])*k,a[1]+(B[i][1]-a[1])*k]),z=CN-1,
      hem=()=>{const a=K0[z],b=K1[z],d=K2[z];c.quadraticCurveTo((a[0]+b[0])/2+5,(a[1]+b[1])/2+2,b[0],b[1]);c.quadraticCurveTo((d[0]+b[0])/2+6,(d[1]+b[1])/2+1,d[0],d[1])},
      form=()=>{c.beginPath();crb(c,K0,1);hem();crb(c,K2.slice().reverse(),0);c.closePath()};
    form();c.fillStyle=grad(c,'cape3',()=>lin(c,6,-90,-96,-14,[[0,KP.cape0],[.55,'#1a2156'],[1,KP.cape1]]));c.fill();
    c.save();c.clip();
    /* pan du dessous, dans l'ombre */
    c.fillStyle='rgba(5,6,26,.55)';c.beginPath();const lo=mi(K1,K2,.35);crb(c,lo,1);crb(c,K2.slice().reverse(),0);c.closePath();c.fill();
    /* pan du dessus, à la lune : large touche */
    c.fillStyle='rgba(104,124,216,.26)';c.beginPath();crb(c,K0,1);crb(c,mi(K0,K1,.42).reverse(),0);c.closePath();c.fill();
    c.lineCap='round';
    /* plis : vallée sombre puis arête claire */
    const pl=[[0,.36,3.6,1.1],[0,.78,5,1.3],[1,.22,4,1.1],[1,.72,3.4,.9]];
    for(const [j,k,w,l] of pl){const A=mi(j?K1:K0,j?K2:K1,k),q=A.slice(1);c.strokeStyle='rgba(4,5,24,.5)';c.lineWidth=w;c.beginPath();crb(c,q,1);c.stroke();
      c.strokeStyle=j?'rgba(92,110,196,.32)':'rgba(140,158,240,.5)';c.lineWidth=l;c.beginPath();crb(c,q.map(v=>[v[0],v[1]-w*.55]),1);c.stroke()}
    /* touches de pinceau couchées dans le sens du tissu */
    c.strokeStyle='rgba(120,138,226,.13)';c.lineWidth=5;for(const [j,k,a,b] of[[0,.2,2,4],[0,.6,3,6],[1,.45,2,4]]){const A=mi(j?K1:K0,j?K2:K1,k).slice(a,b);c.beginPath();crb(c,A,1);c.stroke()}
    /* galon de laiton au bord */
    const G0=mi(K0,K0,0);c.strokeStyle='rgba(214,172,96,.85)';c.lineWidth=2;c.beginPath();const u=(K,q)=>{const a=K[z],b=K[z-1],l=Math.hypot(a[0]-b[0],a[1]-b[1])||1;return[a[0]-(a[0]-b[0])/l*q,a[1]-(a[1]-b[1])/l*q]},a=u(K0,4.5),b=u(K1,4.5),d=u(K2,4.5);
    c.moveTo(a[0],a[1]);c.quadraticCurveTo((a[0]+b[0])/2+5,(a[1]+b[1])/2+2,b[0],b[1]);c.quadraticCurveTo((d[0]+b[0])/2+6,(d[1]+b[1])/2+1,d[0],d[1]);c.stroke();c.restore();
    c.strokeStyle='rgba(168,184,255,.75)';c.lineWidth=1.3;c.lineCap='round';c.beginPath();crb(c,K0,1);c.stroke()}
  /* ---- lanterne : cage de laiton à trois vitres en ogive, toit à deux pentes, clochette sous le socle ; x, y = centre de la lumière ---- */
  const LANT=(c,x,y,g,col,ang,lamp)=>{
    const lp=lamp==null?1:lamp,l1=lp<1?Math.max(0,lp):1,gl=Math.max(0,g)*l1,A=rgbOf(col||W.lantern.idle),D=W.lantern.dark,rm=still(),tone=a=>css(l1<1?mixA(D,a,l1):a),t=rm?0:clk;
    c.save();c.translate(x,y);c.rotate(ang||0);
    if(lp>0){const R=(16+30*gl)*1.8,rg=c.createRadialGradient(0,0,2,0,0,R);rg.addColorStop(0,'rgba(255,245,215,'+(.35+.5*gl)*l1+')');rg.addColorStop(.3,'rgba(255,222,134,'+(.13+.25*gl)*l1+')');rg.addColorStop(.6,'rgba(255,206,96,'+(.07*gl)*l1+')');rg.addColorStop(1,'rgba(255,200,90,0)');c.fillStyle=rg;c.beginPath();c.arc(0,0,R,0,6.283);c.fill()}
    c.scale(.95,.95);
    const br=grad(c,'laiton3',()=>lin(c,-13,0,13,0,[[0,'#5d3a22'],[.38,'#b07c3e'],[.7,'#e8b866'],[1,'#a06c34']]));
    /* vitres */
    const v=c.createRadialGradient(0,3,1,0,1,16);v.addColorStop(0,tone(mixA(A,[255,255,240],.75)));v.addColorStop(.45,tone(A));v.addColorStop(1,tone(mixA(A,[140,58,20],.5)));
    c.fillStyle=v;c.fill(Pd('M-10.6 -9H10.6L8.8 12H-8.8Z'));c.fillStyle='rgba(120,48,20,.3)';c.fill(Pd('M-10.6 -9H-5.4L-4.6 12H-8.8Z'));c.fillStyle='rgba(120,48,20,.14)';c.fill(Pd('M10.6 -9H5.4L4.6 12H8.8Z'));
    /* flamme à trois langues */
    if(l1>.05){const q=Math.sin(t*9)*1.1+Math.sin(t*15.7)*.5,h=1+.1*Math.sin(t*23)+.06*Math.sin(t*37),fl=(w,z,cc)=>{c.fillStyle=cc;c.beginPath();c.moveTo(q*z,11-19*h*z);c.bezierCurveTo(q*.4+2*w,11-12*z,5.4*w,11-7*z,4.4*w,11-2.4*z);c.quadraticCurveTo(0,13,-4.4*w,11-2.4*z);c.bezierCurveTo(-5.6*w,11-6.4*z,-1.6*w+q*.3,11-10*z,q*z,11-19*h*z);c.fill()};
      c.save();c.globalAlpha*=.4+.6*l1;fl(1.25,1.02,'rgba('+css(mixA(A,[255,150,50],.45)).slice(4,-1)+',.55)');fl(.92,.8,css(mixA(A,[255,248,214],.7)));fl(.5,.48,'#fffef4');
      if(!rm){const u=(t*.9)%1;c.globalAlpha*=1-u;c.fillStyle='#fff0b8';c.fillRect(2.2+Math.sin(t*5)*1.4,2-u*11,1.3,1.3)}c.restore()}
    /* reflets du verre */
    c.save();c.globalAlpha*=.35+.45*l1;c.fillStyle='rgba(255,255,240,.55)';c.fill(Pd('M-3.2 -7.4L-1.4 -7.4L-3 9L-4 9Z'));c.fill(Pd('M8.8 -7L9.6 -7L8.4 5L7.8 5Z'));c.restore();
    /* montants et ogives */
    c.lineCap='round';c.lineJoin='round';tr(c,'M-10.6 -9L-8.8 12M10.6 -9L8.8 12','#4b2c1b',2.3);tr(c,'M-4.9 -9L-4.2 12.4M4.9 -9L4.2 12.4','#5c381f',1.7);
    tr(c,'M-10 -4.4Q-8.8 -8 -7.8 -8.6Q-6 -7.4 -5 -4M-4.6 -3.4Q-2.6 -7.6 0 -8.8Q2.6 -7.6 4.6 -3.4M5 -4Q6 -7.4 7.8 -8.6Q8.8 -8 10 -4.4','#5c381f',1.2);
    tr(c,'M-9.9 -8L-8.2 11.6M5.6 -8L4.9 12','rgba(255,226,154,.8)',.7);
    /* toit : pente basse évasée, pente haute, faîte */
    c.fillStyle=br;c.fill(Pd('M-14 -8.6Q-8.6 -11.6 -6.2 -17.4H6.2Q8.6 -11.6 14 -8.6Q0 -5.6 -14 -8.6Z'));c.fill(Pd('M-6.8 -17Q-3 -20.6 -1.6 -26H1.6Q3 -20.6 6.8 -17Q0 -15.4 -6.8 -17Z'));
    c.fillStyle='rgba(40,16,18,.42)';c.fill(Pd('M-14 -8.6Q-8.6 -11.6 -6.2 -17.4H-2.4Q-3.4 -11 -5 -7Q-10 -7.4 -14 -8.6Z'));c.fill(Pd('M-6.8 -17Q-3 -20.6 -1.6 -26H-.4Q-1 -20 -2.6 -16.2Z'));
    tr(c,'M-14 -8.6Q0 -5.4 14 -8.6','#ffe7a8',1.3);tr(c,'M-6.6 -17Q0 -15.2 6.6 -17','#ffe7a8',1);tr(c,'M5 -7.2Q3.6 -12 2.6 -16.6M1 -25Q1.4 -20 2.4 -17','rgba(60,26,20,.55)',1);
    c.fillStyle=br;c.beginPath();c.arc(0,-26.6,2.2,0,6.283);c.fill();c.strokeStyle='#d9a656';c.lineWidth=1.6;c.beginPath();c.arc(0,-30.6,2.8,0,6.283);c.stroke();
    /* socle et clochette, qui pend toujours vers le bas */
    c.fillStyle=br;c.fill(Pd('M-10.6 11.4Q0 14.4 10.6 11.4L8 16.4Q0 18.8 -8 16.4Z'));tr(c,'M-10.6 11.4Q0 14.4 10.6 11.4','#ffe7a8',1.1);c.fillStyle='#7a4d2a';c.fill(Pd('M-3 17.4H3L1.4 20.4H-1.4Z'));
    c.translate(0,20);let hang=0;if(c.getTransform){const m=c.getTransform(),dt=m.a*m.d-m.b*m.c;if(dt)hang=Math.atan2(m.c/dt,m.a/dt)}
    c.rotate(hang+(rm?0:Math.sin(clk*W.bell.f*.62)*W.bell.a*1.3));tr(c,'M0 0V3.4','#c79a55',1.1);
    c.fillStyle=grad(c,'cloche3',()=>lin(c,-6,0,6,0,[[0,'#8a5a2c'],[.4,'#e2b05c'],[.65,'#ffe7a8'],[1,'#b07c3e']]));c.fill(Pd('M-3.8 10C-3.6 1.6 3.6 1.6 3.8 10L6 12.8H-6Z'));tr(c,'M-6 12.8H6','#5c381f',1);tr(c,'M-3.9 9.2H3.9','rgba(92,56,31,.7)',.7);
    c.fillStyle='#4a2f22';c.beginPath();c.arc(Math.sin(clk*W.bell.f*.62-.9)*(rm?0:1.6),14,1.5,0,6.283);c.fill();c.restore()};
  /* bâton : bois torsadé, talon ferré, prise de cuir croisé, crosse de laiton qui porte la lanterne ; sb = talon, st = centre de la lumière */
  function hampe(c,sb,st,gl,col,sw,lamp){
    const a=Math.atan2(st[1]-sb[1],st[0]-sb[0]),L=Math.hypot(st[0]-sb[0],st[1]-sb[1]),lp=lamp==null?1:Math.min(1,lamp);
    c.save();c.translate(st[0],st[1]);c.rotate(a+PI/2);c.lineCap='round';c.lineJoin='round';
    const cr='M0 50C0 37 -20 34 -20.6 10C-21 -14 -15 -33 -2.4 -35.4C3 -36 4.4 -32 1.4 -30.6';
    /* bois : fût qui s'affine, veine claire, torsade */
    c.fillStyle=grad(c,'bois3',()=>lin(c,-3,0,3,0,[[0,'#2a1716'],[.45,'#6d4027'],[.8,'#9a6440'],[1,'#5a3422']]));c.beginPath();c.moveTo(-2.7,L-6);c.lineTo(-2.1,46);c.lineTo(2.1,46);c.lineTo(2.7,L-6);c.closePath();c.fill();
    c.strokeStyle='rgba(28,12,12,.55)';c.lineWidth=.9;c.beginPath();for(let y=L-14;y>L-44;y-=5){c.moveTo(-2.6,y);c.quadraticCurveTo(0,y-1,2.5,y-4)}for(let y=60;y>50;y-=4){c.moveTo(-2,y);c.lineTo(2,y-2.4)}c.stroke();
    /* prise de cuir */
    const g0=L-46,g1=L-104;c.fillStyle=grad(c,'cuir3',()=>lin(c,-3.4,0,3.4,0,[[0,'#2f1a18'],[.5,'#7a4530'],[.85,'#a8694a'],[1,'#5a3022']]));c.fillRect(-3.2,g1,6.4,g0-g1);
    c.strokeStyle='rgba(30,12,14,.6)';c.lineWidth=1;c.beginPath();for(let y=g0-2;y>g1+5;y-=6){c.moveTo(-3,y);c.lineTo(3,y-5);c.moveTo(3,y);c.lineTo(-3,y-5)}c.stroke();
    /* bagues, talon */
    const bg=(y,h,w)=>{c.fillStyle='#7a4d2a';c.fillRect(-w,y,2*w,h);c.fillStyle='#d9a656';c.fillRect(-w*.2,y,w*1.1,h);c.fillStyle='#ffe7a8';c.fillRect(w*.3,y,w*.35,h)};bg(g0-1,3,4);bg(g1-2,3,4);bg(48,5,3.6);bg(L-12,3,3.8);
    c.fillStyle='#b98542';c.fill(new Path2D('M-3.4 '+(L-9)+'H3.4L2.4 '+(L-3)+'L0 '+(L+1.6)+'L-2.4 '+(L-3)+'Z'));c.fillStyle='rgba(255,231,168,.8)';c.fillRect(.6,L-9,1.2,6.4);
    /* crosse : son dos est du côté de l'adversaire, le visage reste dégagé ; bâton couché, elle tourne et passe au-dessus de la lanterne */
    c.save();c.scale(-1+2*ez((Math.abs(nr(a+PI/2))-.55)/.6),1);
    tr(c,cr,'#4b2c1b',5);tr(c,cr,'#b98542',3.4);c.save();c.translate(.8,.5);tr(c,cr,'rgba(255,231,168,'+(.45+.45*lp)+')',1.1);c.restore();
    /* feuilles de laiton sur la crosse */
    for(const [d,f] of[['M-19.6 22Q-28 18 -27.4 7Q-21.6 11 -20.6 18Z','#a06c34'],['M-20.8 -4Q-29 -10 -26 -20Q-20.4 -15 -20 -8Z','#c79350'],['M-9 38Q-20 41 -25 33Q-17 29.6 -11.6 34Z','#c79350'],['M-13.6 -28.6Q-17 -37.4 -9 -42.6Q-7 -36.4 -9.6 -31.6Z','#d9a656']]){c.fillStyle=f;c.fill(Pd(d));tr(c,d,'rgba(75,44,27,.7)',.7)}
    c.restore();c.restore();
    /* la lanterne pend au crochet : elle garde un peu l'aplomb tant que le bâton est presque droit */
    const ti=nr(a+PI/2),k=.45+.55*ez((Math.abs(ti)-.4)/.6),an=ti*k+sw,H=[st[0]+Math.sin(ti)*31,st[1]-Math.cos(ti)*31];
    LANT(c,H[0]-Math.sin(an)*31,H[1]+Math.cos(an)*31,gl,col,an,lamp)}
  /* ---- tête : heaume d'acier sous une capuche ajustée ; fente en T allumée ---- */
  function tete(c,rim,cl,fl){
    c.fillStyle=KP.cape1;c.fill(Pd('M-13 6C-19 -10 -18 -29 -6 -38C2 -43.5 13 -43 20.5 -35.5C19 -34 18.6 -32 19 -29C21 -20 20 -8 15 2C7 8 -6 9 -13 6Z'));
    c.save();c.clip(Pd('M-13 6C-19 -10 -18 -29 -6 -38C2 -43.5 13 -43 20.5 -35.5C19 -34 18.6 -32 19 -29C21 -20 20 -8 15 2C7 8 -6 9 -13 6Z'));
    c.fillStyle='#232c68';c.fill(Pd('M-14 7C-20 -10 -18 -30 -6 -39C2 -44 13 -43.5 21 -36C12 -39 4 -37 0 -30C-5 -20 -4 -6 2 6Z'));
    c.fillStyle='rgba(118,136,224,.42)';c.fill(Pd('M-15 -8C-17 -26 -9 -37 0 -41C8 -43 14 -42 19 -37C10 -40 1 -37 -4 -29C-8 -21 -9 -12 -8 -2Z'));
    c.lineCap='round';c.strokeStyle='rgba(5,6,26,.6)';c.lineWidth=2.4;c.stroke(Pd('M-3 -37C-10 -28 -11 -14 -7 4M3 -38C-4 -30 -5 -20 -3 -9'));
    c.strokeStyle='rgba(150,168,246,.45)';c.lineWidth=1;c.stroke(Pd('M-4.6 -37C-11.6 -28 -12.6 -14 -8.6 4M1.6 -38.4C-5.6 -30 -6.6 -20 -4.6 -9'));c.restore();
    /* creux de la capuche */
    c.fillStyle=KP.nuit;c.fill(Pd('M3 -33C9 -37 16 -36.6 19.4 -33.4C22 -24 20.4 -9 14.6 .4C7 3 .6 -1 -.6 -9C-2.4 -19 -1 -28 3 -33Z'));
    /* heaume : deux plaques, arête au milieu */
    const hm=Pd('M5.4 -30.6C10.6 -33.6 16 -33 18.6 -30C20.8 -21.6 19.4 -10 13.8 -1.6C8.4 -.6 3.8 -3.4 2.6 -9.6C1 -18 2 -26 5.4 -30.6Z');
    c.fillStyle=grad(c,'heaume',()=>lin(c,1,-30,19,-6,[[0,'#10153a'],[.55,'#26305f'],[1,'#3d4a80']]));c.fill(hm);
    c.save();c.clip(hm);c.fillStyle='rgba(6,7,28,.6)';c.fill(Pd('M0 -17L6 -17C6 -9 8 -4 11 0L0 2Z'));
    c.fillStyle='#56659f';c.fill(Pd('M13.4 -34L21 -31C22 -28 22 -26 21.6 -24.2L14 -25.4Z'));c.fillStyle='#465390';c.fill(Pd('M15.6 -16L21.4 -16C20 -8 17 -3 13.6 -.8L14.6 -5Z'));c.fillStyle='#2f3a70';c.fill(Pd('M4 -30L13.4 -34L14 -25.4L2 -24.6Z'));
    c.fillStyle='rgba(6,7,28,.75)';c.fill(Pd('M1 -25Q11 -26.6 22 -24.4L21.6 -22Q11 -24 1 -22.4Z'));
    c.fillStyle='rgba(8,9,32,.7)';for(const [x,y] of[[7,-10],[7.8,-6.6],[16.8,-10.4],[16,-7]]){c.beginPath();c.ellipse(x,y,.9,1.3,0,0,6.283);c.fill()}
    /* lueur de la fente sur l'acier */
    c.globalAlpha*=.75+.25*fl;const lg=grad(c,'lueurT',()=>{const g=c.createRadialGradient(12,-18,1,12,-17,14);g.addColorStop(0,'rgba(255,206,110,.62)');g.addColorStop(.5,'rgba(255,180,90,.2)');g.addColorStop(1,'rgba(255,170,80,0)');return g});c.fillStyle=lg;c.fillRect(-2,-34,26,36);c.restore();
    c.fillStyle='#f6b64e';c.fill(Pd('M3 -22.8L20.6 -21.4L20 -16.6L15.6 -16.9L14.6 -4.8L12 -4.8L11.2 -17.2L4 -17.6Z'));
    c.fillStyle='#fff4c6';c.fill(Pd('M4.4 -21.4L19.6 -20.2L19.2 -18L14.4 -18.2L13.6 -6.4L12.8 -6.4L12.2 -18.4L5 -18.8Z'));
    if(cl>.01){c.save();c.globalAlpha*=cl;c.fillStyle='#fffef0';c.fill(Pd('M3 -22.8L20.6 -21.4L20 -16.6L15.6 -16.9L14.6 -4.8L12 -4.8L11.2 -17.2L4 -17.6Z'));c.restore()}
    /* bord de la capuche : ourlet de laiton, lumière de la lanterne */
    tr(c,'M2.6 -33C-1.4 -28 -3 -19 -1.2 -9C.4 -1.4 6.6 3.2 14.6 .9',KP.laitonS,2.6);tr(c,'M2.4 -33.4C-1.8 -28 -3.4 -19 -1.6 -9.2C0 -2 5.6 2.8 12 2',KP.laiton,1.3);
    tr(c,'M2.6 -33.6C8.6 -38 15.6 -37.8 19.8 -34.4',KP.laiton,2);tr(c,'M6 -36.4C11 -38.4 16 -37.6 19.6 -34.8',KP.laitonL,1);
    c.strokeStyle='rgba(255,222,150,'+(.5+.5*rim)+')';c.lineWidth=1.5;c.lineCap='round';c.stroke(Pd('M6 -41.4Q14.6 -41.4 20 -35.8'));
    tr(c,'M-15.4 -12C-16.6 -26 -9 -37 -1 -40.6','rgba(172,188,255,.85)',1.3)}
  /* main fermée sur le bâton : dos, quatre phalanges qui l'entourent, pouce ; a = angle du bâton */
  function poing(c,h,a,z){c.save();c.translate(h[0],h[1]);c.rotate(a);c.scale(1,z);
    c.fillStyle=KP.peauS;c.beginPath();c.ellipse(-.4,-2.6,5.6,4,0,0,6.283);c.fill();c.fillStyle=KP.peau;c.beginPath();c.ellipse(0,-3.4,5,3.2,0,0,6.283);c.fill();
    for(let i=0;i<4;i++){const x=-4.2+i*2.7;c.fillStyle=KP.peauS;c.beginPath();c.ellipse(x+.25,.7,1.7,3.7,0,0,6.283);c.fill();c.fillStyle=i>1?'#ecc79e':KP.peau;c.beginPath();c.ellipse(x,.2,1.35,3.3,0,0,6.283);c.fill()}
    c.strokeStyle='#e8c299';c.lineWidth=2.5;c.lineCap='round';c.beginPath();c.moveTo(2.6,-4);c.quadraticCurveTo(6.4,-3.4,7.2,-.4);c.stroke();c.restore()}
  /* main libre : paume et doigts qui se plient (f : 0 ouverte, 1 fermée) */
  function mainL(c,H,u,f){c.save();c.translate(H[0],H[1]);c.rotate(Math.atan2(u[1],u[0]));c.lineCap='round';c.lineJoin='round';
    for(let i=0;i<4;i++){const y=-2.9+i*1.95,L=(i===0||i===3?3.6:4.4),a=.2+f*1.25,b=a+.3+f*1.1;c.strokeStyle=i%2?KP.peauS:KP.peau;c.lineWidth=2.2;c.beginPath();c.moveTo(3,y);c.lineTo(3.6+L*.55*Math.cos(a),y+L*.55*Math.sin(a));c.lineTo(3.6+L*.55*Math.cos(a)+L*.6*Math.cos(b),y+L*.55*Math.sin(a)+L*.6*Math.sin(b));c.stroke()}
    c.fillStyle=KP.peau;c.beginPath();c.ellipse(1.4,0,4,4.1,0,0,6.283);c.fill();c.strokeStyle='#ecc79e';c.lineWidth=2.3;c.beginPath();c.moveTo(.8,-2.8);c.quadraticCurveTo(3.4,-5.4+f*2.4,6,-4+f*2.8);c.stroke();c.restore()}
  /* manche et canon d'avant-bras */
  function bras(c,S,H,l,z,loin,rim,cote){const K=ik(S,H,l[0],l[1],z),E=K[0],Q=K[1],r=Math.hypot(Q[0]-E[0],Q[1]-E[1])||1,u=[(Q[0]-E[0])/r,(Q[1]-E[1])/r],n=[-u[1],u[0]],P=[Q[0]-u[0]*4,Q[1]-u[1]*4];
    membre(c,S,E,P,[6.6,6,4.6],loin?'#1a2254':'#27317199'.slice(0,7),'rgba(5,6,28,.5)','rgba(124,142,228,'+(loin?.35:.5)+')',cote);
    /* canon de cuir à deux liens de laiton, évasé vers le coude */
    const at=(d,w)=>[E[0]+u[0]*d+n[0]*w,E[1]+u[1]*d+n[1]*w],L=r-4,a=at(L*.3,6.4),b=at(L*.3,-6.4),d=at(L,-4.4),e=at(L,4.4);
    c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(d[0],d[1]);c.lineTo(e[0],e[1]);c.closePath();c.fillStyle=KP.cuir;c.fill();c.save();c.clip();
    const lo=cote>0?[b,d]:[a,e],hi=cote>0?[a,e]:[b,d];c.strokeStyle='rgba(16,6,18,.5)';c.lineWidth=5;c.beginPath();c.moveTo(lo[0][0],lo[0][1]);c.lineTo(lo[1][0],lo[1][1]);c.stroke();
    c.strokeStyle='rgba(255,210,150,'+(.3+.35*rim)+')';c.lineWidth=2.4;c.beginPath();c.moveTo(hi[0][0],hi[0][1]);c.lineTo(hi[1][0],hi[1][1]);c.stroke();
    c.strokeStyle=KP.laiton;c.lineWidth=1.5;c.lineCap='butt';c.beginPath();for(const v of[.42,.9]){const p=at(L*v,7),q=at(L*v,-7);c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1])}c.stroke();c.restore();
    return{E,H:Q,u}}
  /* ---- le Veilleur entier ; G = image de la pose (repère du sol), m = mémoire (cape, ressorts) ; baton(fn) dessine la hampe et la lanterne ---- */
  function veilleur(c,G,m,t,dt,wx,rim,mL,baton){
    const HP=[2+G.q*26,RG.hip+(1-G.iy)*105+G.by0+G.souffle*-.25],ta=G.q*.95+m.tw,ca=Math.cos(ta),sa=Math.sin(ta),br=1+G.souffle*.006,
      T=p=>[HP[0]+p[0]*ca-p[1]*br*sa,HP[1]+p[0]*sa+p[1]*br*ca],loc=(f)=>{c.save();c.translate(HP[0],HP[1]);c.rotate(ta);c.scale(1,br);f();c.restore()};
    const fN=[RG.pied[0]+G.pr,1.6],fF=[RG.pied[1]+G.pv,0],hN=[HP[0]-5,HP[1]+3],hF=[HP[0]+7,HP[1]+2];
    /* cape */
    const A=[T([-15,-40]),T([-10,-36]),T([-5,-30])];
    if(!m.cp||Math.abs(wx-m.wx)>60||dt<0||dt>.25){m.cp=capeInit(A);for(let i=0;i<150;i++)capePas(m.cp,A,t-2.5+i/60,1,0,0);m.wx=wx;m.ac=0}
    else if(dt>0){const sh=wx-m.wx;if(sh)for(const p of m.cp){p[0]-=sh*.8;p[2]-=sh*.8}m.wx=wx;m.ac=Math.min(.05,m.ac+dt);while(m.ac>=1/60-1e-6){capePas(m.cp,A,t,Math.min(2,G.vent),-G.cape*900,G.capeUp*1500);m.ac-=1/60}}
    for(let j=0;j<3;j++){m.cp[j*CN][0]=A[j][0];m.cp[j*CN][1]=A[j][1]}
    /* ombres de contact */
    for(const [f,u] of[[fF,G.lv],[fN,G.lr]]){c.fillStyle='rgba(0,0,0,'+.5*Math.max(0,1-(u+(m.air||0))/8)+')';c.beginPath();c.ellipse(f[0]+4,f[1]+.6,13,2.3,0,0,6.283);c.fill()}
    cape(c,m.cp,rim);
    const kF=jambe(c,hF,fF,G.lv,true,rim,G.av),kN=jambe(c,hN,fN,G.lr,false,rim,G.an);
    /* prise : la main de devant glisse sur la hampe si le bras est trop court ; en riposte elle recule vers le talon (cnt) */
    const an=Math.atan2(G.st[1]-G.sb[1],G.st[0]-G.sb[0]),ux=Math.cos(an),uy=Math.sin(an),SN=T(RG.sN),SF=T(RG.sF),long=(q,d)=>[q[0]+ux*d,q[1]+uy*d],
      tient=(S,q,R0)=>{const fx=S[0]-q[0],fy=S[1]-q[1];if(Math.hypot(fx,fy)<=R0)return q;const p=fx*ux+fy*uy,d2=fx*fx+fy*fy-p*p,k=d2<R0*R0?p-Math.sign(p)*Math.sqrt(R0*R0-d2):p;return long(q,k)};
    /* geste trop loin pour le bras : c'est le bâton qui vient à la main, jamais la main qui le quitte */
    let hN2=tient(SN,long(G.h,-68*G.cnt),RG.bN[0]+RG.bN[1]-1.5);{const ex=SN[0]-hN2[0],ey=SN[1]-hN2[1],d=Math.hypot(ex,ey),k=(d-RG.bN[0]-RG.bN[1]+1.5)/d;if(k>.001){const mv=p=>[p[0]+ex*k,p[1]+ey*k];hN2=mv(hN2);G=Object.assign({},G,{h:mv(G.h),sb:mv(G.sb),st:mv(G.st)})}}
    const pF=tient(SF,long(G.h,-21*(1-G.cnt)-27*G.cnt),38.5),fr=T(mL),k2=G.deux,hF2=[fr[0]+(pF[0]-fr[0])*k2,fr[1]+(pF[1]-fr[1])*k2];
    const BF=bras(c,SF,hF2,RG.bF,1,true,rim,-1);if(k2<.9)mainL(c,[BF.H[0]-BF.u[0]*2,BF.H[1]-BF.u[1]*2],BF.u,G.mf+(1-G.mf)*k2);
    /* jupe de la tunique : suit les genoux */
    const w0=T([-12,-5]),w1=T([15,-5]),bas=Math.min(-5.5,Math.max(kN[1],kF[1])+1.5),xa=Math.min(kN[0]-10,HP[0]-14),xb=Math.max(kF[0]+7,HP[0]+15),sw=m.jx,gx=Math.max(w1[0]+3+sw*.2,kF[0]+13),gy=Math.min((w1[1]+bas)/2,kF[1]-4);
    const jup=()=>{c.beginPath();c.moveTo(w0[0],w0[1]);c.quadraticCurveTo(w0[0]-3+sw*.2,(w0[1]+bas)/2,xa+sw*.6,bas+1);c.quadraticCurveTo((xa*2+xb)/3+sw,bas+4.6,(xa+xb)/2+sw,bas+1);c.quadraticCurveTo((xa+xb*2)/3+sw,bas+4,xb+sw*.8,bas-2);c.quadraticCurveTo(gx,gy,w1[0],w1[1]);c.closePath()};
    jup();c.fillStyle=KP.rob;c.fill();c.save();c.clip();const jx=(k,y)=>[w0[0]+(w1[0]-w0[0])*k+((xa+(xb-xa)*k+sw)-(w0[0]+(w1[0]-w0[0])*k))*y,w0[1]+(bas+4-w0[1])*y],pan=(a,b,col)=>{const p=jx(a,0),q=jx(a,1),r=jx(b,1),s=jx(b,0);c.fillStyle=col;c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.lineTo(r[0],r[1]);c.lineTo(s[0],s[1]);c.fill()};
    pan(-.2,.2,'rgba(5,6,28,.6)');pan(.27,.36,'rgba(112,130,216,.26)');pan(.36,.46,'rgba(5,6,28,.5)');pan(.6,1.4,'rgba(5,6,28,.34)');c.restore();
    /* bord avant de la jupe, à la lumière de la lanterne */
    c.strokeStyle='rgba(255,214,150,'+(.4+.45*rim)+')';c.lineWidth=1.3;c.lineCap='round';c.beginPath();c.moveTo(w1[0],w1[1]+3);c.quadraticCurveTo(gx-.6,gy,xb+sw*.8-.6,bas-2.6);c.stroke();
    c.strokeStyle='rgba(214,172,96,.75)';c.lineWidth=1.3;c.lineCap='round';c.beginPath();c.moveTo(xa+sw*.6+1.5,bas-1.4);c.quadraticCurveTo((xa*2+xb)/3+sw,bas+2.2,(xa+xb)/2+sw,bas-1.4);c.quadraticCurveTo((xa+xb*2)/3+sw,bas+1.6,xb+sw*.8-1,bas-4.4);c.stroke();
    /* buste */
    loc(()=>{pc(c,'M-13 -38Q-16 -20 -12.6 -3Q2 1 15.4 -3Q18.6 -20 17 -38Z',KP.rob,['M-16 -40H-5Q-8 -20 -5 0H-16Z','rgba(5,6,28,.55)','M14 -40H20V0H13Q16.6 -20 14 -40Z','rgba(5,6,28,.3)'])});
    /* tabard : haut sur le buste, bas qui pend et suit avec retard */
    const p0=T([1,-34]),p1=T([15,-34]),q0=T([1.4,-2]),q1=T([15.6,-2]),tb=m.tx,yb=Math.min(-5.5,bas+4),b0=[q0[0]+tb*.9+(kF[0]-hF[0])*.45-1,yb-4],b1=[q1[0]+tb*.9+(kF[0]-hF[0])*.6+2,yb-6.5],bm=[(b0[0]+b1[0])/2+tb*.25,yb+4.5];
    const tab=()=>{c.beginPath();c.moveTo(p0[0],p0[1]);c.lineTo(q0[0],q0[1]);c.quadraticCurveTo(q0[0]+tb*.15,(q0[1]+b0[1])/2,b0[0],b0[1]);c.lineTo(bm[0],bm[1]);c.lineTo(b1[0],b1[1]);c.quadraticCurveTo(q1[0]+tb*.15+1,(q1[1]+b1[1])/2,q1[0],q1[1]);c.lineTo(p1[0],p1[1]);c.closePath()};
    tab();c.fillStyle=grad(c,'tab3',()=>lin(c,20,-84,4,-14,[[0,KP.cr0],[.5,'#e9d3b2'],[1,KP.cr1]]));c.fill();c.save();c.clip();
    c.fillStyle=KP.crS;c.beginPath();c.moveTo(p0[0]-2,p0[1]);c.lineTo(p0[0]+3.6,p0[1]);c.lineTo(q0[0]+3,q0[1]);c.lineTo(b0[0]+5,b0[1]+3);c.lineTo(b0[0]-3,b0[1]);c.lineTo(q0[0]-2,q0[1]);c.fill();
    c.beginPath();c.moveTo(q0[0]-2,q0[1]);c.lineTo(q1[0]+2,q1[1]);c.lineTo(q1[0]+2,q1[1]+5);c.lineTo(q0[0]-2,q0[1]+8);c.fill();
    if(0)c.strokeStyle='rgba(126,82,72,.45)';c.lineWidth=.01;c.beginPath();c.moveTo(q0[0]+8.6,q0[1]+5);c.quadraticCurveTo(q0[0]+8.4+tb*.2,(q0[1]+bm[1])/2,bm[0]+1.6,bm[1]-9);c.stroke();
    c.strokeStyle='rgba(255,250,226,.75)';c.lineWidth=2.2;c.beginPath();c.moveTo(p1[0]-1.4,p1[1]);c.lineTo(q1[0]-1.4,q1[1]);c.quadraticCurveTo(q1[0]+tb*.15-.4,(q1[1]+b1[1])/2,b1[0]-1.4,b1[1]);c.stroke();c.restore();
    c.strokeStyle='rgba(201,154,82,.95)';c.lineWidth=1.3;c.lineJoin='miter';c.beginPath();c.moveTo(b0[0]+.8,b0[1]-2.4);c.lineTo(bm[0],bm[1]-2.6);c.lineTo(b1[0]-.6,b1[1]-2.4);c.stroke();
    /* emblème sur le pan, sous la ceinture : il suit le tissu */
    {const m0=[(q0[0]+q1[0])/2,(q0[1]+q1[1])/2],k=.56,ex=m0[0]+(bm[0]-m0[0])*k*.82,ey=m0[1]+(bm[1]-m0[1])*k,h=Math.max(.5,Math.min(1,(bm[1]-m0[1])/33));c.save();c.translate(ex,ey);c.rotate(Math.atan2(-(bm[0]-m0[0])*.8,bm[1]-m0[1]));c.scale(.92*h,.92*h);c.translate(-8.3,18.4);
      c.lineCap='round';c.lineJoin='round';c.strokeStyle=KP.encre;c.lineWidth=1.4;c.stroke(Pd('M5.2 -20.4H11.4L12.4 -13.6H4.4ZM4 -20.4L8.3 -24.6L12.6 -20.4'));c.beginPath();c.arc(8.3,-26,1.4,0,6.283);c.stroke();c.fillStyle='#e0913a';c.fill(Pd('M8.3 -19.4Q10.4 -16.6 8.3 -14.6Q6.2 -16.6 8.3 -19.4Z'));c.restore()}
    loc(()=>{
      /* ceinture et boucle */
      pc(c,'M-13.4 -8Q2 -3.6 16.4 -8L16 -2.4Q2 2.2 -13 -2.4Z',KP.cuir,['M-14 -8Q2 -3.6 17 -8L17 -6.4Q2 -2 -14 -6.4Z','rgba(255,206,150,.45)','M-14 -10H-6L-5 3H-14Z','rgba(14,5,16,.5)']);
      pc(c,'M4.6 -8.2H12V.6H4.6Z',KP.laiton,['M4.6 -8.2H12V-6.4H4.6Z',KP.laitonL]);c.fillStyle=KP.cuirS;c.fillRect(6.5,-5.6,3.6,4)});
    /* col et mantelet */
    const mant=()=>loc(()=>{pc(c,'M-19.6 -30C-20.6 -42 -9 -48.6 4 -48.4C15 -48.8 22.6 -42 23 -33C19 -28.4 14.6 -29 11.4 -31.6C7 -24.6 -1 -21 -8 -22.6C-14.6 -23.6 -19 -26 -19.6 -30Z','#26307a',
        ['M-20 -30C-20 -42 -9 -49 4 -49L6 -44C-6 -44 -13 -38 -14 -28Z','rgba(126,144,232,.4)','M11 -49L25 -48V-30L11.4 -31C13 -36 13 -43 11 -49Z','rgba(6,7,30,.42)','M-8 -21C-4 -28 -3 -34 -4 -40L2 -40C3 -32 1 -26 -2 -21Z','rgba(6,7,30,.4)']);
      tr(c,'M-18.6 -28.4C-15 -24.6 -9 -23.4 -5 -23.8C2 -24.4 7.4 -27.6 10.6 -32.6L12 -33C15 -30.6 19 -30.4 22 -33.6',KP.laiton,1.4);
      c.strokeStyle='rgba(255,222,150,'+(.35+.5*rim)+')';c.lineWidth=1.3;c.stroke(Pd('M15 -46.4C20 -43.6 22.8 -39 23 -34'))});
    mant();
    loc(()=>{c.fillStyle=KP.laitonS;c.beginPath();c.arc(9.6,-36,4,0,6.283);c.fill();c.fillStyle=KP.laiton;c.beginPath();c.arc(9.6,-36.3,3.2,0,6.283);c.fill();c.fillStyle='#ffce6a';c.beginPath();c.arc(9.9,-36.6,1.6,0,6.283);c.fill()});
    /* tête */
    const N=T([4,-42]);c.save();c.translate(N[0],N[1]);c.rotate(ta*.35+G.tete+m.hd);tete(c,rim,G.clin,G.flamme);c.restore();
    /* bâton ; doigts de la main du fond quand elle le tient ; bras de devant, qui passe devant tout */
    baton(G);if(k2>=.9)poing(c,BF.H,an,1);
    const B=bras(c,SN,hN2,RG.bN,1,false,rim*.8,-1);poing(c,B.H,an,1);
    const ea=Math.atan2(B.E[1]-SN[1],B.E[0]-SN[0])-PI/2;c.save();c.translate(SN[0],SN[1]);c.rotate(ta+(ea-ta)*.24);
    pc(c,'M-9.4 1C-9.6 9 -4 12.6 1 12.4C6 12 9 8 8.6 1Z',KP.acierS,['M-9.4 6C-6 12 4 13 9 5L9 14H-10Z','rgba(143,157,219,.25)']);tr(c,'M-8.4 7.4C-5 12.4 4.6 12.8 8 6.4',KP.laiton,1.2);
    pc(c,'M-10.6 2.6C-12 -7 -5 -11.4 1 -11C8 -10.6 11.4 -4.6 10 2.4C6 7.6 -6 8 -10.6 2.6Z',KP.acier,['M-11 0C-12 -8 -5 -12 1 -11.6C4 -11.4 6 -10 7.6 -8C0 -9 -6 -6 -7.4 3Z','rgba(178,194,255,.55)','M-9 3C-3 5 5 4 10 -2L11 9H-9Z','rgba(6,7,30,.42)']);
    tr(c,'M-9.8 3C-5.4 7 5.4 6.8 9.4 2.4',KP.laiton,1.5);tr(c,'M-10 -2C-9.6 -8 -4 -10.8 1 -10.4','rgba(200,212,255,.9)',1);tr(c,'M.6 -10.6C2.6 -6 2.4 -1 .4 5.6','rgba(6,7,30,.5)',1.1);tr(c,'M1.8 -10.4C3.8 -6 3.6 -1 1.6 5.4','rgba(200,212,255,.4)',.8);c.restore();
  }

  LB.drawWatcher=(c,x,y,pose,t,opt)=>{
    const o=opt||{},k=o.k==null?1:o.k,P=LB.WATCHER_POSES[pose]||LB.WATCHER_POSES.idle,g=Object.assign({},P(k,o,t||0));
    t=t||0;clk=t;
    for(const n in o)if(o[n]!==undefined&&n!=='k')g[n]=o[n];
    if(o.sa!=null||o.staffA!=null)g.staff=undefined;if(o.staff)g.sa=undefined;   /* la façon de tenir le sceptre donnée par le chapitre l'emporte */
    if(o.flat)return flat(c,x+(g.dx||0),y+(g.dy||0),g.scale||1,g.lamp==null?1:g.lamp);
    if(o.ink)return back(c,x+(g.dx||0),y+(g.dy||0),o.ink,g.lamp==null?1:g.lamp);
    /* sceptre tenu par son angle (Chapitre II) : la main suit, le bâton passe dans la main */
    if(g.staffA!=null&&!o.staff&&o.sa==null){const A=g.staffA,up=cl((-1.42-A)/.45),dx=Math.cos(A),dy=Math.sin(A),h=[RS.hand[0]-1+dx*4,RS.hand[1]-8*up];
      g.hand=o.hand||h;g.staff=[[g.hand[0]-dx*60,g.hand[1]-dy*60],[g.hand[0]+dx*80,g.hand[1]+dy*80]];g.sa=undefined;
      if(o.glow==null)g.glow=up>.3?1:.25;if(o.lit==null)g.lit=up>.3?1:0}
    /* suivi de la pose : changement (fondu, retombée, poussière), sens d'une esquive de côté */
    const rm=still();let s=null;
    if(o.anim!==false){s=slot(c,o.id!=null?o.id:Math.round(x/64));const nf=t>s.lt+1e-6;
      if(t<s.lt-1e-6||t-s.lt>.25){s.pose=pose;s.t0=t;s.bl=null;s.ev.length=0;s.dir=0;s.lk=k;s.sw=s.sv=0;s.px=null}
      else if(nf&&pose!==s.pose){
        if(s.fin&&!rm){const TO=W.anim.to;s.bl={f:s.fin,t0:t,d:TO[pose]!=null?TO[pose]:TO.def,cut:1,land:!!DODGE[s.pose]&&pose==='idle'}}
        if(DODGE[pose]&&!rm)s.ev.push([t,s.fin?s.fin.fx:0]);
        s.pose=pose;s.t0=t;s.dir=0;s.lk=k}
      else if(nf&&pose==='dodgeSide'){const dk=k-s.lk;if(dk>1e-4)s.dir=1;else if(dk<-1e-4){if(s.dir===1&&s.fin&&!rm)s.ev.push([t,s.fin.fx]);s.dir=-1}s.lk=k}
      s.lt=Math.max(s.lt,t);while(s.ev.length&&t-s.ev[0][0]>W.anim.dust)s.ev.shift()}
    const A=curves(pose,k,t,o,s&&AUTO[pose]?s:null,rm,s?t-s.t0:0);
    if(o.anim&&typeof o.anim==='object')Object.assign(A,o.anim);
    /* géométrie finale : le geste (bras, bx, by) tourne la main et le bâton autour du pivot, le souffle lève le haut du corps ;
       l'épaule reste fixe (bord du mantelet), le bras s'y accroche */
    const sc=g.scale||1,bd=g.body,bs=bd?(bd.s||1):1,bdy=bd?(bd.dy||0):0,ar=g.armR||6.5,ka=ar/6.5,pv=[W.arm.pivot[0]*bs,W.arm.pivot[1]*bs+bdy],
      cb=Math.cos(A.bras),sn=Math.sin(A.bras),M=p=>{const dx=p[0]-pv[0],dy=p[1]-pv[1];return[pv[0]+dx*cb-dy*sn+A.bx,pv[1]+dx*sn+dy*cb+A.by+A.souffle]},sh=g.shoulder||[23,-78];
    /* appuis : ancré, le corps seul se penche (cisaillement q depuis les bottes) et plie (ix, iy) ; bottes et talon du bâton restent au sol */
    const AP=W.appui,anc=!!ANC[pose]&&o.breath!==false||(pose==='walk'||pose==='dodgeSide')&&o.anim!==false,rg=(g.rot||0)+(g.rot2||0),pd=anc&&AP.pied[pose];
    if(pd&&!MOVES[pose]){A.pr+=pd[0]*(pose==='counter'?k:1);A.pv+=pd[1]*(pose==='counter'?k:1)}
    if(anc&&!rm){A.q+=rg;if(pose==='dodgeSide')A.bras+=rg*.7}
    const F={X:x+(g.dx||0)+A.x*sc,Y:y+(pose==='walk'&&anc?0:(g.dy||0))+A.y*sc,R:nr((anc&&!rm?0:rg)+A.lean),SX:(g.sx==null?1:g.sx)*sc*A.sx,SY:(g.sy==null?1:g.sy)*sc*A.sy,
      S:[sh[0]+W.arm.sh[0]*ka,sh[1]+W.arm.sh[1]*ka+A.souffle],ar,bs,bdy,h:M(g.hand||[26,-62])};
    for(const n of MIXN.slice(0,8))F[n]=A[n];for(const n of['q','ix','iy','by0','pr','pv','lr','lv','deux','mf','cnt','an','av'])F[n]=A[n];
    if(g.staff&&anc&&!MOVES[pose]&&g.staff[0][1]>-5){
      /* bâton planté : le talon ne bouge pas, la hampe penche autour de lui, la main est sur la hampe */
      const tl=A.talon||[0,0],b0=[g.staff[0][0]+tl[0],g.staff[0][1]+tl[1]],a=Math.atan2(g.staff[1][1]-g.staff[0][1],g.staff[1][0]-g.staff[0][0]-tl[0]*.8)+A.til,ux=Math.cos(a),uy=Math.sin(a),
        d=Math.hypot((g.hand||[46,-66])[0]-g.staff[0][0],(g.hand||[46,-66])[1]-g.staff[0][1])+A.gl;
      F.sb=b0;F.st=[b0[0]+ux*AP.baton,b0[1]+uy*AP.baton];F.h=[b0[0]+ux*d,b0[1]+uy*d]}
    else if(g.staff){F.sb=M(g.staff[0]);F.st=M(g.staff[1])}
    else{const a=(g.sa==null?-.45:g.sa)+A.bras,Ln=g.L||76,ux=Math.cos(a),uy=Math.sin(a);F.sa=a;F.Ln=Ln;F.sb=[F.h[0]-ux*18,F.h[1]-uy*18];F.st=[F.h[0]+ux*Ln,F.h[1]+uy*Ln]}
    /* le bâton a toujours sa vraie longueur : la lanterne reste où la pose la met, le talon est à AP.baton d'elle */
    if(!g.beam&&pose!=='dodgeDown'&&pose!=='fall'){const a=Math.atan2(F.st[1]-F.sb[1],F.st[0]-F.sb[0]);F.sb=[F.st[0]-Math.cos(a)*AP.baton,F.st[1]-Math.sin(a)*AP.baton]}
    /* retombée : fondu depuis la dernière image de la pose précédente (bâton tenu), tassement à la réception d'une esquive */
    let G=F;
    /* coupe de plan (pieds qui sautent de plus de W.anim.cut) : pas de glissé ; sinon poussière à la réception d'une esquive */
    if(s&&s.bl&&s.bl.cut){const b=s.bl;b.cut=0;if(Math.abs(F.X-b.f.X)>W.anim.cut*sc||Math.abs(F.Y-b.f.Y)>W.anim.cut*sc)s.bl=null;else if(b.land)s.ev.push([t,b.f.fx])}
    if(s&&s.bl){const b=s.bl,f=b.f,e=ez((t-b.t0)/b.d);
      if(e<1){G={R:f.R+nr(F.R-f.R)*e};for(const n of MIXN)G[n]=mx(f[n],F[n],e);G.S=mx2(f.S,F.S,e);G.h=mx2(f.h,F.h,e);
        /* le bâton tourne autour de la main (angle et longueurs), il ne se raccourcit pas en coupant au plus court ; la main reste dessus */
        const pa=q=>Math.atan2(q.st[1]-q.h[1],q.st[0]-q.h[0]),ln=(q,p)=>Math.hypot(q[p][0]-q.h[0],q[p][1]-q.h[1]),
          a=pa(f)+nr(pa(F)-pa(f))*e,lt=mx(ln(f,'st'),ln(F,'st'),e),lb=mx(ln(f,'sb'),ln(F,'sb'),e),ux=Math.cos(a),uy=Math.sin(a);
        G.st=[G.h[0]+ux*lt,G.h[1]+uy*lt];G.sb=[G.h[0]-ux*lb,G.h[1]-uy*lb];
        /* une botte qui change de place se lève */
        for(const [p,l] of[['pr','lr']])G[l]+=Math.min(1,Math.abs(F[p]-f[p])/6)*AP.leve*arc(e)}
      const r=b.land?arc((t-b.t0)/W.anim.land):0;
      if(r>0){if(G===F)G=Object.assign({},F);G.iy*=1-.13*r;G.ix*=1+.06*r;G.cape+=.2*r;G.capeUp+=.1*r;G.lampe-=.22*r}
      if(e>=1&&(!b.land||t-b.t0>=W.anim.land))s.bl=null}
    G.fx=(G.X-x)/sc;
    if(s){const dt=t-(s.vt==null?t:s.vt);if(dt>1e-4){if(dt<.1&&s.vX!=null){const v=Math.abs(G.X-s.vX)/dt/sc;s.vx=s.vx==null?v:s.vx+(v-s.vx)*Math.min(1,dt*8)}s.vX=G.X;s.vt=t}else if(s.vt==null){s.vX=G.X;s.vt=t}}if(s)s.fin=G;
    const col=g.lanternCol||(g.lit?W.lantern.lit:W.lantern.idle),glow=g.glow==null?.25:g.glow,lamp=g.lamp==null?1:g.lamp,gl=glow*Math.max(0,Math.min(2,G.flamme));
    /* liseré : suit la lanterne (plus vif quand elle s'embrase, absent quand elle s'éteint) */
    const rim=(.35+.65*cl(glow))*cl(lamp)*(g.staffAlpha==null?1:cl(g.staffAlpha));
    const L=G.st,u0=L[0]*G.SX,v0=L[1]*G.SY,cr=Math.cos(G.R),sr=Math.sin(G.R),lx=G.X+u0*cr-v0*sr,ly=G.Y+u0*sr+v0*cr;
    /* inertie de la lanterne (W.anim.swing) : ressort entraîné par la vitesse de la lanterne par rapport aux pieds (le Veilleur qui avance
       ne la penche pas, le geste du bras oui), une fois par image */
    if(s&&!rm){const Q=W.anim.swing,dt=t-(s.pt==null?t:s.pt);
      if(dt>1e-4&&dt<.1&&s.px!=null){const v=(lx-G.X-s.px)/dt/sc,tg=Math.max(-Q.max,Math.min(Q.max,-v*Q.k));
        s.sv+=((tg-s.sw)*Q.w*Q.w-2*Q.z*Q.w*s.sv)*dt;s.sw+=s.sv*dt;if(Math.abs(s.sw)>Q.max)s.sw=Math.sign(s.sw)*Q.max}
      if(dt>1e-4||s.px==null){s.px=lx-G.X;s.pt=t}
      if(s.sw){if(G===F)G=Object.assign({},F);G.lampe+=s.sw}}
    const fxOn=MOVES[pose]&&o.fx!==false,fxF=fn=>{c.save();c.translate(x,y);if(sc!==1)c.scale(sc,sc);fn((lx-x)/sc,(ly-y)/sc);c.restore()};
    if(fxOn)fxF((Lx,Ly)=>fxBack(c,pose,A,k,Lx,Ly));
    /* pans de la cape : vent (fréquence W.wind) ou pans donnés par le chapitre (opt.fl) */
    const vt=G.vent,cw=o.fl!=null?undefined:Math.sin(t*W.wind.f)*vt,cv=o.fl!=null?undefined:Math.sin(t*W.wind.f+W.wind.ph)*vt;
    c.save();c.translate(G.X,G.Y);if(G.R)c.rotate(G.R);if(G.SX!==1||G.SY!==1)c.scale(G.SX,G.SY);
    const au=g.aura||0;
    if(au>0){const r=70+60*au,gr=c.createRadialGradient(0,-10,6,0,-10,r);
      gr.addColorStop(0,'rgba(255,255,255,'+(.7*au)+')');gr.addColorStop(.5,'rgba(255,226,140,'+(.3*au)+')');gr.addColorStop(1,'rgba(255,217,102,0)');
      c.fillStyle=gr;c.beginPath();c.arc(0,-10,r,0,6.283);c.fill()}
    const m=s||{},dt=s?(m.mt==null?0:t-m.mt):0,h1=Math.max(0,Math.min(.034,dt)),fa0=Math.atan2(G.st[1]-G.sb[1],G.st[0]-G.sb[0]);
    /* ressorts : main libre, pan du tabard, jupe, tête et buste arrivent avec un temps de retard et un léger dépassement */
    const vX=m.ox==null||Math.abs(G.X-m.ox)>40?0:(G.X-m.ox)/(dt||1)/sc;m.ox=G.X;
    const res=(k,tg,w,z)=>{if(m[k]==null||!s||rm||dt<0||dt>.25){m[k]=tg;m['v'+k]=0}else for(let n=0;n<2;n++){m['v'+k]+=((tg-m[k])*w*w-2*z*w*m['v'+k])*h1/2;m[k]+=m['v'+k]*h1/2}return m[k]};
    const wd=rm?0:Math.sin(t*2.3)*.9+Math.sin(t*3.9)*.4;
    res('tx',-G.q*34-vX*.05+wd*(.6+.5*G.vent)-1,9,.28);res('jx',-G.q*14-vX*.03+wd*.5*G.vent,11,.35);
    const qv=(G.q-(m.pq==null?G.q:m.pq))/(h1||1);m.pq=G.q;res('hd',-Math.max(-.22,Math.min(.22,qv*.09)),13,.4);res('tw',0,10,.5);
    m.air=Math.max(0,(y-G.Y)/sc);const b=W.bras.main[pose]||W.bras.main.idle,Q=W.bras.ressort,mL=[res('lx',b[0]+A.mx,Q[0],Q[1]),res('ly',b[1]+A.my,Q[0],Q[1])];
    m.mt=t;
    veilleur(c,G,m,t,dt,G.X/sc,rim,mL,G=>hampe(c,G.sb,G.st,gl,col,G.lampe,lamp));
    if(o.inFrame)o.inFrame(c,g);
    c.restore();
    if(fxOn)fxF((Lx,Ly)=>fxFront(c,pose,A,k,Lx,Ly,(G.X-x)/sc,rm));
    if(s&&s.ev.length&&!rm)fxF(()=>{for(const e of s.ev)shards(c,e[1],0,t-e[0],12,['#a57d94','#654055'],240*ZR,7,700*ZR)});
    /* centre de la lanterne dans le repère de l'appelant ; shake = secousse d'écran suggérée (px, bague et halo ; 0 en mouvement réduit) */
    return{lx,ly,shake:rm?0:(A.shake||0)*ZR*sc};
  };
})();
/* Orbe du Chapitre II (déplacée du Chapitre II, tracé inchangé) : halo, étincelles de charge, corps, contour pointillé. x, y = centre, r = rayon.
   o.real  orbe réelle (disque et cœur clair) ou illusoire (anneau creux, halo plus pâle) ;  o.ch  en charge devant le visage (halo o.halo,
   couleur o.col, étincelles o.spark du type), sinon en vol : violet habituel ;  o.t  horloge du chapitre (s) ;  o.dash  opacité du contour
   pointillé (0 = aucun). L'alpha global d'origine est conservé : le halo le remet à 1. */
LB.drawOrb=(c,x,y,r,o)=>{
  const R=r*50/17*(o.ch?o.halo:1),g=c.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,o.ch?o.col:'rgba(176,124,255,.95)');g.addColorStop(1,'rgba(0,0,0,0)');
  c.globalAlpha=o.real?.85:.45;c.fillStyle=g;c.fillRect(x-R,y-R,R*2,R*2);c.globalAlpha=1;
  if(o.ch&&o.spark){c.save();c.globalCompositeOperation='lighter';c.strokeStyle=o.col;c.lineWidth=1.4;c.beginPath();
    for(let k=0;k<o.spark;k++){const a=o.t*(9+k)+k*2.4,l0=r+3,l1=r+5+7*Math.abs(Math.sin(o.t*23+k*5));c.moveTo(x+Math.cos(a)*l0,y+Math.sin(a)*l0);c.lineTo(x+Math.cos(a)*l1,y+Math.sin(a)*l1)}c.stroke();c.restore()}
  const disc=(q,f)=>{c.beginPath();c.ellipse(x,y,Math.abs(q),Math.abs(q),0,0,Math.PI*2);c.fillStyle=f;c.fill()};
  if(o.real){disc(r,'#c9a8ff');disc(r*.5,'#fbf6ff')}
  else{c.save();c.strokeStyle='#c9a8ff';c.lineWidth=3;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.stroke();c.restore()}
  if(o.dash>0){c.save();c.globalAlpha*=o.dash;c.setLineDash([6,5]);c.lineDashOffset=-o.t*12;c.strokeStyle='#f4ecff';c.lineWidth=3;c.beginPath();c.arc(x,y,r+3,0,Math.PI*2);c.stroke();c.restore()}
};
/* Dôme de la garde tenue (déplacé du Chapitre II, phase III ; rayon 136 depuis le 8 novembre pour envelopper la tête du Veilleur (92 avant : la tête, à ~130 px, dépassait) ; utilisé aussi par l'onglet Tuto). LB.DOME_FX : rayon r, délai puis
   fondu d'apparition (delay, fade, en s depuis le début du maintien), remplissage fill, trait line / lineA, couleur d'alerte de fatigue amber. LB.domeAlpha(t)
   donne l'opacité t secondes après le début du maintien. LB.drawDome(c, x, y, o) : (x, y) = pieds du Veilleur ; o.a  opacité (0..1) ; o.warn  fatigue
   (tremblement et contour ambré, o.t = horloge du chapitre) ; o.r rayon de remplacement, o.jx/jy tremblement fourni. */
LB.DOME_FX={r:136,delay:.12,fade:.15,fill:.12,line:1.6,lineA:.85,amber:'255,190,90'};
LB.domeAlpha=t=>Math.max(0,Math.min(1,(t-LB.DOME_FX.delay)/LB.DOME_FX.fade));
LB.drawDome=(c,x,y,o)=>{
  const Z=LB.DOME_FX,warn=!!o.warn,jx=warn?Math.sin(o.t*70)*2.2:0,jy=warn?Math.cos(o.t*83)*1.4:0;
  c.save();c.globalAlpha=o.a;
  c.fillStyle=`rgba(127,214,255,${Z.fill})`;c.beginPath();c.arc(x+jx,y+jy,Z.r,Math.PI,0);c.fill();
  c.strokeStyle=warn?`rgba(${Z.amber},${Z.lineA})`:`rgba(191,240,255,${Z.lineA})`;c.lineWidth=Z.line;c.stroke();c.restore();
};
/* Dôme brisé (tenir raté ou fatigue) : l'arc se fend en 9 morceaux qui retombent sur le Veilleur, avec des éclats ; sans halo ni flash.
   LB.domeCrush(c, x, y, r, u, o) : (x, y) = pieds du Veilleur, r rayon, u avancement 0..1 (durée LB.DOME_CRUSH s) ; o.col couleur de l'arc "r,g,b" (défaut ambre), o.seed. */
LB.DOME_CRUSH=.8;
LB.domeCrush=(c,x,y,r,u,o)=>{if(u<=0||u>=1)return;o=o||{};const col=o.col||'255,214,120',al=1-u;c.save();c.lineCap='round';
  /* le dôme lui-même (trait fin doré et voile léger, comme LB.drawDome / le dôme du C3) se fend en 9 morceaux qui retombent */
  for(let i=0;i<9;i++){const a0=Math.PI+i*Math.PI/9+.015,a1=a0+Math.PI/9-.03,w=.6+(i*37%10)/14,off=Math.max(0,u-.06)**2*190*w,dx=(i-4)*u*10,rr=r*(1-.08*u);
    c.fillStyle=`rgba(${col},${.1*al})`;c.beginPath();c.arc(x+dx,y+off,rr,a0,a1);c.lineTo(x+dx+Math.cos((a0+a1)/2)*rr*.9,y+off+Math.sin((a0+a1)/2)*rr*.9);c.closePath();c.fill();
    c.strokeStyle=`rgba(${col},${.9*al})`;c.lineWidth=2.2;c.beginPath();c.arc(x+dx,y+off,rr,a0,a1);c.stroke()}
  let sd=(o.seed||5)*9301+49297;const rn=()=>(sd=(sd*9301+49297)%233280)/233280;
  for(let i=0;i<12;i++){const a=Math.PI+rn()*Math.PI,v=40+rn()*100,px=x+Math.cos(a)*r*.92+Math.cos(a)*v*u*.3,py=Math.min(y+4,y+Math.sin(a)*r*.92+(u*u)*240*(.6+rn()*.6)),s=1.6+rn()*1.8;
    c.fillStyle=`rgba(${col},${al})`;c.beginPath();c.moveTo(px,py-s);c.lineTo(px+s*.7,py);c.lineTo(px,py+s);c.lineTo(px-s*.7,py);c.closePath();c.fill()}
  c.restore()};
/* Silhouette du Veilleur des menus et des cinématiques (même tracé dans tous les chapitres) : le corps (chemin SVG, repère
   de l'écran 960 × 540, pieds en y = 455), repris par le fragment shared/svg/watcher-menu.svg des menus. drawWatcherSil la
   dessine sur un canvas : corps (sway = balancement, cisaillement depuis les pieds), bâton, halo (k, r, s = second arrêt), toit,
   socle et verre de la lanterne, dans l'encre ink. */
LB.WATCHER_SIL={body:'M205 455 L215 392 Q205 380 213 366 Q222 354 234 366 Q242 380 232 392 L242 455Z'};
LB.drawWatcherSil=(c,ink,o)=>{
  if(!LB.WATCHER_SIL.path)LB.WATCHER_SIL.path=new Path2D(LB.WATCHER_SIL.body);
  c.fillStyle=ink;
  if(o.sway!=null){c.save();c.translate(225,455);c.transform(1,0,o.sway,1,0,0);c.translate(-225,-455);c.fill(LB.WATCHER_SIL.path);c.restore()}
  else c.fill(LB.WATCHER_SIL.path);
  c.strokeStyle=ink;c.lineWidth=4;c.beginPath();c.moveTo(250,455);c.lineTo(250,334);c.stroke();
  const k=o.k,g=c.createRadialGradient(250,323,0,250,323,o.r*k);g.addColorStop(0,'rgba(255,240,200,.95)');g.addColorStop(o.s,'rgba(255,200,110,.45)');g.addColorStop(1,'rgba(255,190,90,0)');c.fillStyle=g;c.fillRect(190,263,120,120);
  c.fillStyle=ink;c.beginPath();c.moveTo(242,314);c.lineTo(250,306);c.lineTo(258,314);c.closePath();c.fill();c.fillRect(241,331,18,4);
  c.fillStyle='#ffd27a';c.fillRect(243,314,14,17);c.fillStyle=ink;c.fillRect(247,314,1.5,17);c.fillRect(251.5,314,1.5,17);
};
