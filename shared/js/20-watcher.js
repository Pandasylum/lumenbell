/* ---------- LB.drawWatcher : le Veilleur dessiné, commun à toute la série (session engine/watcher, 1er novembre 2026) ----------
   Un seul Veilleur, redessiné en entier le 21 décembre 2026 (planche docs/planches/veilleur.html) : de trois quarts, heaume d'acier sous une capuche ajustée,
   visière en T allumée, épaulière, mantelet, cape de tissu, tabard crème à l'emblème de la lanterne, bottes ; bâton à crosse de laiton qui porte la lanterne, clochette dessous.
   Corps articulé : pieds posés au sol, jambes à genoux, buste, tête, bras de devant au bâton, bras du fond libre. Repère du Veilleur : origine aux pieds, x vers
   l'adversaire, y vers le bas ; garde de repos LB.WATCHER_REST, la même dans toutes les phases sauf indication contraire.
   LB.drawWatcher(ctx, x, y, pose, t, opt) : pose = nom de LB.WATCHER_POSES ; t = horloge du chapitre (s), pour la respiration
   et la marche ; opt.k = avancement de la pose (0 à 1, 1 par défaut ; secondes écoulées pour fall).
   La pose donne la géométrie ; tout champ de opt la remplace (un chapitre qui chorégraphie lui-même une riposte ou une
   cinématique passe ses valeurs) :
     dx, dy        décalage des pieds ;  rot, rot2  rotations (rot2 après rot) ;  sx, sy  échelle (après les rotations)
     scale         échelle d'ensemble (cinématiques, silhouettes lointaines)
     body          {dy, s} : repère réduit du Veilleur entier (phase II du Chapitre I) ; main et lanterne restent données dans le grand repère
     hand          main qui tient le bâton
     vit           vitesse au sol pendant la marche (px/s), si l'appelant déplace lui-même le repère
     sceptre, trois façons de le tenir :
       staff  [sb, st]  bâton tenu dans la main, du talon sb à la lanterne st (au repos, garde)
       sa, L           sceptre dans le repère de la main, angle sa, lanterne à la distance L (sceptre levé, contres)
       staffA          angle du bâton, la main suit (cinématiques du Chapitre II, ex-heroShape) ; up = levée (0 à 1)
     glow          intensité de la lanterne (0 à 1) ; lanternCol  couleur du verre (sinon : lit ? allumée : repos)
     lamp          intensité de la lanterne pour les cinématiques (0 à 1, 1 par défaut : verre et halo s'éteignent)
     aura          halo autour du Veilleur et boule au bout du sceptre (contres de la phase II du Chapitre I)
     beam          {len, w, al} : rayon court au bout du sceptre (mode sa)
     fl            compatibilité, sans effet : la cape est un tissu simulé
     breath        repos vivant (respiration, regard, cape, hampe, lanterne, flamme, visière ; décision n° 5 du 28 octobre, référence du
                   27 novembre) : vrai par défaut pour idle seulement ; false fige aussi le vent dans la cape
     far           Veilleur retourné en miroir (hub) : le bâton passe au bras du fond, donc à la même main
     ink           contre-jour de dos, d'une seule encre
     dos           vue de dos en couleurs (carton titre du Chapitre II), même bâton et même lanterne ;  scale vaut aussi pour ink et dos
     visage        rien ne barre sa visière : le bras et le bâton passent par-dessus le capuchon (il guide son esprit, 28-esprit.js)
                   'main' : le bâton reste devant, seule la prise glisse sous la visière (l'esprit lui-même)
     sansBaton     0 à 1 : son bâton s'efface, il prend à deux mains une pierre ou une lame (28-esprit.js)
     Rend {lx, ly : la lanterne, shake, prise : [x, y] de la main telle qu'elle est dessinée, puis le repère du corps}.
     inFrame(ctx, g)  dessin du chapitre dans le repère du Veilleur, après lui (rayon d'un contre, anneau de prise)
     anim          false : ni suivi ni retombée ; objet : remplace des valeurs des courbes du corps (x, y, sx, sy, lean, souffle, tete,
                   bras, bx, by, cape, capeUp, vent, lampe, flamme, clin)
     choc          choc reçu sur la garde (0 à 1, LB.watcherChoc aide à le calculer) : recul, cape soulevée ; non branché
     fx            false : sans les effets des gestes de lumière (orb, lunge, ring, halo)
     tour          demi-tour en cours (LB.watcherTour), passé par LB.drawWatcherTour
     id            identifiant du Veilleur pour le suivi des poses, si deux Veilleurs partagent un canvas et une position
   Animation (référence validée du 27 novembre) : elle se cale sur la pose et l'horloge déjà données, sans rien changer aux états
   de LB.hero. Repos vivant ; garde (block, hold) : élan d'appui ; esquive (dodgeSide, dodgeDown) : ramassé, saut, réception ;
   retour au repos : retombée (fondu depuis la dernière image). Mouvement réduit : ni repos vivant, ni élan, ni vent, ni particules.
   Renvoie {lx, ly, shake} : centre de la lanterne dans le repère de l'appelant (départ des tirs), secousse d'écran suggérée (px). */
LB.WATCHER_T={
  walk:{f:7.6,tmin:.5,pas:17,vit:48,lean:.05,vent:1.8},
    /* marche : cadence de base (rad/s, un cycle de deux pas), cycle le plus court (s), demi-pas le plus long (px), vitesse supposée si elle est inconnue (px/s) ;
       penché (rad), vent dans la cape */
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
  arm:{pivot:[12,-76]},                             /* pivot du geste, près de l'épaule (px) */
  anim:{rise:.1,crouch:.08,land:.26,dust:.8,guard:{block:1,hold:.5},
    /* élan d'une garde (rise), ramassé d'une esquive (crouch), tassement de réception (land), poussière (dust) ; guard = force de l'élan par pose de garde (s) */
    to:{idle:.3,block:.06,hold:.08,dodgeSide:.06,dodgeDown:.06,hurt:.07,counter:.07,cast:.1,raise:.12,victory:.3,down:.25,chute:.12,walk:.2,def:.12},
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
  /* pas de l'esquive de côté : temps de l'aller (0 à 1) puis du retour (1 à 2) ; ar, av = [levée, posé] de la botte arrière et de la botte avant,
     baton = le talon du bâton ; pose = où la botte se pose (px, autour de sa place), au recul puis au retour ; leve = hauteur des pas (px) ;
     cale = petits appuis après le retour (s depuis la retombée), h = leur levée (px) ; recul = distance par défaut (px) */
  pas:{recul:48,ar:[[0,.55],[1.38,2]],av:[[.2,.88],[1,1.74]],baton:[[.06,.7],[1.12,1.86]],pose:{ar:[-6,-9],av:[5,3]},leve:{ar:[5,6],av:[4,7],baton:5},
    cale:{av:[.02,.13],ar:[.1,.23],h:4.5,fin:.32}},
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
      return{hand:[34,-8],sa:-.12,L:80,body:{dy:44,s:.8},dy:(o.drop||0)*off,dx:-20*off,rot:-6.283*es(k),glow:.35}},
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
    fall:k=>({hand:[34,-8],sa:-.12,L:80,body:{dy:44,s:.8},dx:-k*40,dy:k*140,rot:-k*5,glow:.35}),
    /* défaite, commune : 20-chute.js */
    chute:k=>Object.assign(staffIdle(),{glow:.3}),
    /* marche (arrivée sur le Clocher, prologue) : sceptre tenu devant, rebond des pas */
    /* marche : le bâton reste droit, il s'en sert pour marcher (talon au sol devant lui, lanterne en haut ; 16 déc.) */
    walk:(k,o,t)=>({hand:[40,-64],staff:[[37,0],[43,-140]],glow:.25}),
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
  const Z0={hx:0,bu:0,feu:1,msol:0,mxs:0,mys:0,sol:0,vi:0,cnt:0,an:0,av:0,mx:0,my:0,mf:.45,q:0,ix:1,iy:1,by0:0,pr:0,pv:0,lr:0,lv:0,til:0,gl:0,deux:0,x:0,y:0,sx:1,sy:1,lean:0,souffle:0,tete:0,bras:0,bx:0,by:0,cape:0,capeUp:0,vent:1,lampe:0,flamme:1,clin:0};
  const ez=u=>es(cl(u)),arc=u=>Math.sin(cl(u)*PI);
  /* réaction : monte en 80 ms, tient (hold), revient en d */
  const choc=(t,t0,d,hold)=>{const u=t-t0,h=hold==null?.2:hold;if(u<0)return 0;if(u<.08)return u/.08;if(u<.08+h)return 1;return Math.pow(1-cl((u-.08-h)/d),2)};
  LB.watcherChoc=choc;
  /* son bâton seul, sans lui (Hub, fin « Porter ») : sb le talon, st le haut du fût ; o.lamp 0 = éteinte, false = décrochée, o.sw balancement. Rend le centre de la lanterne */
  LB.watcherBaton=(c,sb,st,t,o)=>{clk=t;return hampe(c,sb,st,o.glow||0,o.lanternCol||W.lantern.idle,o.sw||0,o.lamp==null?1:o.lamp,/* de 1 à -1 : la crosse tourne sur elle-même */o.vir)};
  const A0=()=>Object.assign({},Z0);
  /* repos vivant : respiration, regard, cape, hampe, lanterne, flamme, éclat de visière */
  function idleA(t){const o=A0(),r=Math.sin(t*2.9),L=W.idle.loop,tt=((t%L)+L)%L;
    const ps=Math.sin(t*W.appui.bal[1]);o.souffle=r*1.5;o.q=W.appui.bal[0]*ps;o.iy=1-.012*(1-ps*ps)+.004*r;o.til=.010*ps+.004*r;const gb=ez((tt-5.6)/.7)-ez((tt-7.6)/.8);o.mx=-2.6*Math.sin(t*.9-.7)+1.2*Math.sin(t*2.9-1.4);o.my=1.2*r;o.deux=1;o.mf=.42+.14*Math.sin(t*1.45-.6);o.gl=W.appui.reprise*(ez((tt-5.2)/.25)-ez((tt-6.1)/.5));o.tete=.07*(ez((tt-1.2)/.4)-ez((tt-2.6)/.4))+.012*Math.sin(t*2.9-.8);
    o.vent=1.5+.8*Math.sin(t*1.1);o.cape=.04*Math.sin(t*2.2);o.lampe=.09*Math.sin(t*2.9-1.2);o.flamme=1+.07*Math.sin(t*11)+.05*Math.sin(t*23);o.clin=arc((tt-3.1)/.35);return o}
  /* garde : appui planté (a = élan, 0 à 1), choc reçu (h, 0 à 1, passé par le chapitre dans opt.choc) */
  /* marche : deux pas égaux, décalés d'un demi-cycle, sous le bassin. Talon, plat, poussée de la pointe, passage : la vitesse au sol est continue ; bassin en sinusoïde,
     au plus haut quand une jambe porte seule ; bras et bâton en opposition. p = place de la botte, h = levée, a = angle (talon négatif, pointe positif) */
  function walkA(t,v,s){const o=A0(),M=W.walk,D=.6,V=v||M.vit,T=Math.max(M.tmin,Math.min(6.2832/M.f,2*M.pas/(V*D)));
    /* cadence : elle suit la vitesse au sol au-delà du pas le plus long ; la phase s'accumule, sans saut */
    if(s){const d=s.wt==null||t<s.wt||t-s.wt>.25?0:t-s.wt;s.wp=(s.wp==null||!d&&s.wt!==t?0:s.wp)+d/T;s.wt=t}
    /* LB._mo : un escalier sous ses pieds (Chapitre VII) : la phase et l'ampleur de ses pas, la hauteur de chaque botte */const MO=LB._mo,ph=MO?MO.ph:s?s.wp:t/T,pas=MO?MO.pas:Math.max(6,Math.min(M.pas,V*D*T/2)),fr=x=>x-Math.floor(x),
      her=(u,p0,m0,p1,m1)=>{const a=u*u,b=a*u;return(2*b-3*a+1)*p0+(b-2*a+u)*m0+(-2*b+3*a)*p1+(b-a)*m1},pte=2*pas/D,
      pied=u=>{if(u<D)return[pas-pte*u,0,-.24*(1-ez(u/.12))+.5*ez((u-.4)/.2)];const w=(u-D)/(1-D),m=-pte*(1-D);return[her(w,-pas,m,pas,m),4.5*Math.pow(Math.sin(PI*w),2),mx(.5,-.24,ez(w/.85))]},
      un=fr(ph),a=pied(un),f=pied(fr(ph+.5)),C=k=>Math.cos(6.2832*(k*(un-D/2)));
    o.pr=a[0]+11;o.lr=a[1];o.an=a[2];o.pv=f[0]-12;o.lv=f[1];o.av=f[2];
    /* bâton : un appui par cycle, avec la botte du fond */
    const cu=fr(ph+.5),cs=cu<D?pas-pte*cu:her((cu-D)/(1-D),-pas,-pte*(1-D),pas,-pte*(1-D));o.talon=[cs*.8,cu<D?0:-5*Math.pow(Math.sin(PI*(cu-D)/(1-D)),2)];
    o.by0=-.4+1.5*C(2)*-1;o.q=M.lean+.012*C(2);o.tete=-.012*C(2);o.souffle=0;
    o.mx=-f[0]*.6;o.my=-Math.abs(f[0])*.18;o.mf=.45;
    o.lampe=.10*Math.sin(6.2832*un+.7);o.cape=.03;o.capeUp=.03;o.vent=M.vent*.75;o.flamme=1.08;if(MO){o.yr=MO.yr;o.yv=MO.yv;/* la botte entre deux marches ne pose pas d'ombre */o.or=MO.or||0;o.ov=MO.ov||0;o.talon=[cs,o.talon[1]+MO.yv-MO.h];if(MO.h)o.q+=.035}return o}
  /* garde : genoux qui plient, appui élargi, deux mains sur le bâton ; tenue vivante (respiration courte) */
  function guardA(a,h,t){const o=A0(),r=Math.sin(t*4.2);
    o.mx=1.4*r-6*h;o.my=1.2*r;o.mf=.85;o.iy=1-.075*a+.008*r-.05*h;o.ix=1+.02*a;o.q=.10*a+.006*r-.2*h;o.bx=4*a-7*h;o.by=1.5*a+.9*r+3*h;o.bras=.05*a+.012*r-.1*h;o.tete=.09*a-.14*h;o.deux=cl(a*2);
    o.capeUp=.1*h;o.cape=.06*a+.12*h;o.vent=1.4+2.5*h;o.flamme=1+.5*a+.8*h+.06*Math.sin(t*13);o.lampe=.05*Math.sin(t*4.2-1)-.2*h;return o}
  /* coup reçu : le buste part en arrière, la botte arrière rattrape le poids, il se retient des deux mains au bâton planté */
  function hurtA(u,t){const o=A0(),H=W.anim.hurt,h=choc(u,0,H.d,H.hold),g=choc(u,.05,.5,.16);
    o.q=-.25*h+.03*Math.sin(cl((u-.45)/.5)*PI);o.iy=1-.07*g;o.tete=H.tete*h;o.til=-.15*h;o.mf=.05+.4*(1-h);o.deux=1;o.cape=H.cape*h;o.capeUp=H.capeUp*h;o.vent=1+H.vent*h;
    o.lampe=H.lampe*Math.sin(u*H.f)*Math.exp(-u*H.damp);o.flamme=1+.4*h;o.souffle=1.2*Math.sin(t*5);return o}
  /* à terre : appuyé des deux mains sur le bâton planté, souffle lourd */
  function downA(t){const o=A0(),r=Math.sin(t*3.6);o.iy=.8+.012*r;o.ix=1.03;o.q=.17+.012*r;o.tete=.2+.03*r;o.souffle=2.2*r;o.til=.05+.006*r;o.gl=2;o.deux=1;o.vent=1;o.cape=-.05;o.lampe=.05*Math.sin(t*3.6-1);return o}
  /* bâton levé (appel, cloche, victoire) : le corps se dresse sur ses appuis, le bras vit, la lanterne oscille */
  function leveA(a,t,p){const o=A0(),r=Math.sin(t*2.9),v=p==='victory'?1:0;
    o.iy=1+.02*a+.006*r;o.q=-.05*a+.012*Math.sin(t*1.1);o.tete=-(.08+.06*v)*a+.015*r;o.souffle=1.4*r;o.bras=.03*Math.sin(t*1.45);o.by=.9*r-3*v*arc(a);o.vent=1.6+.8*Math.sin(t*1.1);o.cape=.05*a;o.capeUp=.04*a;
    o.mx=1.6*Math.sin(t*1.1);o.my=1.6*r;o.mf=v?.95:.12+.08*r;/* un bâton levé à moitié est déjà tenu à deux mains */o.deux=cl(a*2);o.lampe=.09*Math.sin(t*2.9-1.2);o.flamme=1+.07*Math.sin(t*11);return o}
  /* riposte : fente, deux mains, tout le poids dans la botte avant */
  function estocA(k,t){const o=A0();o.q=-.06+.24*k;o.iy=1-.09*k;o.tete=.07*k;o.deux=1;o.cnt=1;o.cape=.3*k;o.capeUp=.06*k;o.vent=1+2.5*k;o.lampe=-.18*k;o.by=2*k;return o}
  /* plongée d'esquive : ramassé */
  function dodgeA(acc){const o=A0();o.iy=1-.16*acc;o.ix=1+.06*acc;o.q=.05*acc;o.tete=.1*acc;return o}
  /* esquive de côté, en quatre appuis : la botte arrière va chercher le sol, l'autre pousse puis la rejoint ; au retour, l'avant part et l'arrière suit.
     Une botte posée ne glisse pas : sa place est calculée au sol, le corps passe au-dessus. k = recul du corps (0 à 1), sens = -1 au retour, R = recul (px, repère du Veilleur) */
  function pasA(k,sens,R){const o=A0(),P=W.pas,a=2*Math.asin(cl(k))/PI,w=sens<0?2-a:a,D=R*cl(k),
      pied=(n,l)=>{const s=P[n],i=w<s[1][0]?0:1,u=(w-s[i][0])/(s[i][1]-s[i][0]),p=l?P.pose[n]:[0,0],A=i?-R+p[0]:0,B=i?p[1]:-R+p[0],v=cl(u);return{x:A+(B-A)*ez(v)+D,h:arc(v),v,i}},
      r=pied('ar',1),f=pied('av',1),b=pied('baton',0),air=Math.min(r.h,f.h),recoit=arc((w-.5)/.95),part=arc(w/.4),retour=arc((w-1.05)/.95);
    o.pr=r.x;o.lr=P.leve.ar[r.i]*r.h;o.pv=f.x;o.lv=P.leve.av[f.i]*f.h;
    /* bottes : la pointe pousse et cherche le sol en reculant ; au retour, l'avant se pose par le talon et l'arrière pousse */
    o.an=r.i?.55*arc(cl((w-1.2)/.6)):.3*r.h;o.av=f.i?-.3*arc(cl(f.v*.5+.5*f.v*f.v)):.5*arc(cl((w-.05)/.6));
    o.talon=[b.x,-P.leve.baton*b.h];o.til=.05*b.h*(b.i?1:-1);
    o.iy=1-.07*part-.12*recoit-.045*retour;o.ix=1+.03*recoit;o.by0=-2.5*air;
    o.q=.06*part+.07*recoit+.13*retour;o.tete=.06*recoit+.05*retour-.04*part;
    o.cape=-.18*(sens<0?.4:1)*arc(cl(w/1.1));o.capeUp=-.1*air;o.vent=1+1.6*k;o.lampe=.25*Math.sin(PI*w);o.deux=1;return o}
  const MOVES={
    orb:t=>{const o=A0(),T=W.moves.orb.T,arm=ez(t/.55)*(1-ez((t-.9)/.14)),jet=ez((t-.95)/.16)*(1-ez((t-1.6)/.55)),rec=choc(t,T,.45,0);
      o.bras=-.34*arm+.46*jet;o.by=-9*arm;o.bx=-4*arm+9*jet;o.lean=-.09*arm+.13*jet-.05*rec;o.sy=1+.04*arm-.06*jet;o.tete=-.12*arm+.08*jet;o.x=-5*rec;
      o.capeUp=.14*arm-.08*jet;o.cape=.14*jet;o.vent=1+1.8*(arm+jet);o.flamme=1+.9*arm+.5*jet;o.lampe=.2*jet-.1*arm;o.arm=arm;return o},
    lunge:t=>{const o=A0(),acc=ez(t/.35)*(1-ez((t-.45)/.1)),go=ez((t-.45)/.2),ret=ez((t-1.15)/.55),vit=go*(1-ez((t-.8)/.2)),b=arc((t-1.15)/.55);
      o.sy=1-.16*acc-.06*vit;o.sx=1+.08*acc+.06*vit;o.lean=-.08*acc+.26*vit;o.x=-8*acc+150*go*(1-ret);o.y=-22*b;o.bras=-.2*acc+.62*vit;o.bx=-4*acc+8*vit;
      o.cape=.42*vit-.14*b;o.capeUp=.12*vit;o.vent=1+3*vit;o.flamme=1+vit;o.lampe=-.15*vit;o.tete=.06*vit;o.vit=vit;return o},
    ring:t=>{const o=A0(),T=W.moves.ring.T,leve=ez(t/.55)*(1-ez((t-.74)/.11)),bas=ez((t-.74)/.11)*(1-ez((t-1.5)/.5)),h=choc(t,T,.4,0);
      o.by=-22*leve+3*bas;o.bras=-.14*leve+.04*bas;o.sy=1+.05*leve-.11*bas;o.sx=1+.06*bas;o.tete=-.1*leve+.14*bas;o.lean=-.04*leve+.06*bas;
      o.capeUp=-.05*leve+.28*h;o.cape=.2*h;o.vent=1+3*h;o.flamme=1+.4*leve+1.2*h;o.lampe=.18*Math.sin((t-T)*26)*h;o.shake=8*choc(t,T,.2,0);return o},
    halo:t=>{const o=A0(),T=W.moves.halo.T,m=ez(t/.7),p=ez((t-.85)/.15),fin=1-ez((t-1.9)/.55);
      o.by=-24*m*fin;o.bx=-5*m*fin;o.bras=-.2*m*fin;o.sy=1+.07*m*fin;o.lean=-.1*m*fin-.06*choc(t,T,.6,.2);o.tete=-.18*m*fin;o.capeUp=(.12*m+.18*p)*fin;
      o.cape=.18*p*fin;o.vent=1+3*p*fin;o.flamme=1+(m+p)*fin;o.x=-6*choc(t,T,.7,.3);o.clin=p*fin;o.shake=6*choc(t,T,.4,0);o.r0=ez((t-.2)/.8)*fin;o.p=p;return o}
  };
  /* ---- dessin (refonte du 21 déc. 2026, docs/decisions/2026-12-21-veilleur.md) : aplats mats, plans nets, une lune froide à gauche, la lanterne chaude à droite.
     Téléphone : aucun filter ni shadowBlur, aucun canvas créé ; chemins (Path2D) et dégradés fixes mis en cache. */
  const PC=new Map(),Pd=d=>{let p=PC.get(d);if(!p){if(PC.size>400)PC.clear();p=new Path2D(d);PC.set(d,p)}return p};
  const GC=new WeakMap(),grad=(c,k,f)=>{if(JN)k+='J';let m=GC.get(c);if(!m){m={};GC.set(c,m)}return m[k]||(m[k]=f())};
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
  /* pièce : aplat, puis ses plans nets dans sa forme */
  function pc(c,d,fill,planes,fin){const p=Pd(d);c.fillStyle=fill;c.fill(p);if(planes){c.save();c.clip(p);for(let i=0;i<planes.length;i+=2){c.fillStyle=planes[i+1];c.fill(Pd(planes[i]))}if(fin)fin();c.restore()}}
  function tr(c,d,col,w){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke(Pd(d))}
  /* OR PEINT DANS LE DRAP : jamais de contour ni de reflet posé. L'or est un aplat mis AVANT les ombres et les lumières du tissu, qui passent dessus ; il s'amincit et file derrière le bord. */
  const OL='#ecc987',OM='#c9994f',OD='#8a6135',
    orTete=c=>grad(c,'orT',()=>lin(c,17,-37,-1,3,[[0,OL],[.3,OM],[.62,'#a87a40'],[.86,OD],[1,'#6d4a30']])),
    or=(c,ton,w)=>{c.strokeStyle=ton;c.lineWidth=w;c.lineCap='butt';c.lineJoin='miter';c.stroke();c.lineCap='round'},
    CROI="M20.6 -34.9C15.8 -38.6 8 -38.9 1.7 -34C-2.8 -28.2 -4.4 -19 -2.5 -8.8C-.9 -1.6 5.2 3.5 14.6 .4C7 -2 4 -5 3 -10C2 -19 3 -26 6 -30C10 -32 15 -32 19.4 -33.4Z",
    MANT='M-19.4 -29.4C-15 -23.7 -9 -22.6 -5 -23.1C2 -23.7 7.4 -26.8 10.9 -31.9L12 -32.3C15 -29.9 19 -29.6 22.8 -33.4C19 -31.4 15 -31.7 12 -34L10.4 -33.6C7 -28.6 2 -25.4 -5 -24.8C-9 -24.4 -15 -25.6 -19.4 -29.4Z',
    orDos=c=>grad(c,'orB',()=>lin(c,-14,0,14,0,[[0,OD],[.45,'#a87a40'],[1,OL]])),
    /* bas du tabard : l'or fait le tour du bord */
    orTab=(c,b0,bm,b1)=>{c.beginPath();c.moveTo(b0[0]*1.25-bm[0]*.25,b0[1]*1.25-bm[1]*.25-2.4);c.lineTo(bm[0],bm[1]-2.4);c.lineTo(b1[0]*1.25-bm[0]*.25,b1[1]*1.25-bm[1]*.25-2.4);or(c,lin(c,b0[0],0,b1[0],0,[[0,'#9a6b40'],[.38,'#b58248'],[.5,'#c9994f'],[1,'#dcae64']]),1.4);},
    orCapeDos=c=>grad(c,'orC',()=>lin(c,-42,0,22,0,[[0,OD],[.45,'#c2924e'],[1,OL]])),
    PLAT='M-8.8 6.6C-5 11 4.4 11.4 8.4 5.6C5 13.2 -5.4 13.2 -8.8 6.6Z',DOME='M-10.4 2C-5.4 6 5.4 5.8 10 1.2C5.6 8 -6 8.2 -10.4 2Z',orDome=c=>grad(c,'orD',()=>lin(c,-10,0,10,0,[[0,OL],[.4,OM],[1,OD]])),orPlat=c=>grad(c,'orP',()=>lin(c,-9,0,9,0,[[0,OM],[1,'#7d5835']])),
    /* boucle : un cadre simple ; la ceinture passe dedans, l'ardillon la traverse */
    boucle=(c,x,y,kx)=>{c.save();c.translate(x,y);if(kx!=null)c.scale(kx,1);c.fillStyle='rgba(30,12,20,.4)';c.fill(Pd('M-3.6 -6.4H-1.9V-5.2H1.9V-6.4H3.9V1.1H-3.3V.4H-3.6Z'));
      c.fillStyle=OM;c.fill(Pd('M-3.5 -8.1H3.5V.4H-3.5ZM-2 -6.2V-1.6H2V-6.2Z'));c.fillStyle=OD;c.fill(Pd('M-3.5 .4L-2 -1.6H2V-6.2L3.5 -8.1V.4Z'));c.fillStyle=OL;c.fill(Pd('M-3.5 -8.1H3.5L2 -6.2H-2Z'));c.fillStyle='#b5843f';c.fill(Pd('M-2.8 -4.3H2.9V-3.3H-2.8Z'));c.restore()},
    agrafe=(c,x,y,kx)=>{c.save();c.translate(x,y);if(kx!=null)c.scale(kx,1);c.fillStyle='rgba(6,7,30,.45)';c.fill(Pd('M-3.8 .8A4 4 0 1 0 4.2 .8A4 4 0 1 0 -3.8 .8Z'));c.fillStyle=OM;c.fill(Pd('M-3.6 0A3.6 3.6 0 1 0 3.6 0A3.6 3.6 0 1 0 -3.6 0Z'));
      c.fillStyle=OD;c.fill(Pd('M-3.6 0A3.6 3.6 0 0 0 2.6 2.5Q-1.4 2.6 -3.6 0ZM-1.7 0A1.7 1.7 0 1 0 1.7 0A1.7 1.7 0 1 0 -1.7 0Z'));c.fillStyle=OL;c.fill(Pd('M-1.4 -3.3A3.6 3.6 0 0 1 3.5 -.8Q1.8 -2.8 -1.4 -3.3Z'));c.restore()};
  const HOOD='M-13 6C-19 -10 -18 -29 -6 -38C2 -43.5 13 -43 20.5 -35.5C19 -34 18.6 -32 19 -29C21 -20 20 -8 15 2C7 8 -6 9 -13 6Z';
  /* incitation du premier bloquer (planche docs/planches/tuto-bloquer.html) : l'ellipse du bouclier en pointillés devant le Veilleur, qui bat doucement ; aucun texte.
     x, y = ses pieds ; time = horloge en s. Même gabarit que LB.drawBlock, aplat et liseré (aucun halo). */
  LB.drawBlockHint=(c,x,y,time)=>{
    const k=.5+.5*Math.sin(time*5.2),cx=x+82,cy=y-76,rx=34,ry=92;
    c.save();c.globalAlpha=.55+.35*k;c.fillStyle='rgba(111,211,255,'+(.07+.07*k)+')';c.beginPath();c.ellipse(cx,cy,rx,ry,0,0,6.283);c.fill();
    c.strokeStyle='#cdeeff';c.lineWidth=2;c.setLineDash([7,6]);c.beginPath();c.ellipse(cx,cy,rx,ry,0,0,6.283);c.stroke();c.restore();
  };
  /* leçon du tenir et du relâcher : l'ombre du dôme en pointillés, qui bat comme le bouclier de la leçon du bloquer. x, y = ses pieds ; r = rayon du dôme du chapitre */
  LB.drawDomeHint=(c,x,y,time,r)=>{
    const k=.5+.5*Math.sin(time*5.2);
    c.save();c.globalAlpha=.55+.35*k;c.fillStyle='rgba(127,214,255,'+(.07+.05*k)+')';c.beginPath();c.arc(x,y,r||LB.DOME_FX.r,Math.PI,0);c.fill();
    c.strokeStyle='#bff0ff';c.lineWidth=2;c.setLineDash([10,8]);c.stroke();c.restore();
  };
  /* couleur du verre selon l'état du Veilleur (LB.hero) : rouge pendant un appui refusé, allumée, en récupération, au repos */
  LB.watcherLanternCol=(p,lit)=>p&&p.deny>0?(LB.access.get('dalton')?LB.access.T.violet:LB.DENY_COL):lit?W.lantern.lit:p&&p.s==='recover'?W.lantern.recover:W.lantern.idle;
  /* ---- effets de la référence (étoiles, éclats, onde, halo, traits de vitesse) : aplats sans flou ni canvas, mesurés à l'échelle 2,65
     de la référence et ramenés au Veilleur (ZR) ; dessinés dans le repère des pieds de départ (x, y de l'appel, échelle scale), sol en y = 0 */
  const ZR=1/2.65;
  function star(c,x,y,r,n,rot,col,k){if(!(r>0))return;k=k==null?.42:k;let qx=0,qy=0;c.fillStyle=col;c.beginPath();
    for(let i=0;i<n*2;i++){const a=rot+i*PI/n,d=i%2?r*k*.62:r*(i%4?1:.72),px=x+Math.cos(a)*d,py=y+Math.sin(a)*d;if(!i)c.moveTo(px,py);else if(i%2)qx=px,qy=py;else c.quadraticCurveTo(qx,qy,px,py)}c.quadraticCurveTo(qx,qy,x+Math.cos(rot)*r*.72,y+Math.sin(rot)*r*.72);c.closePath();c.fill()}
  /* éclats projetés : t = secondes depuis le choc (vie W.anim.dust), v = vitesse, gv = gravité */
  function shards(c,x,y,t,n,cols,v,seed,gv){const D=W.anim.dust;if(t<0||t>D)return;let s=seed;const r=()=>(s=(s*16807)%2147483647)/2147483647;
    for(let i=0;i<n;i++){const a=-PI*.5+(r()-.5)*4,sp=v*(.4+r()),px=x+Math.cos(a)*sp*t,py=Math.min(y+1.5,y+Math.sin(a)*sp*t+gv*t*t),d=(3+r()*7)*ZR*(1-t/D),q=r()*6+t*9;
      c.fillStyle=cols[i%cols.length];c.beginPath();c.moveTo(px+Math.cos(q)*d,py+Math.sin(q)*d);c.lineTo(px+Math.cos(q+2.2)*d,py+Math.sin(q+2.2)*d);
      c.lineTo(px+Math.cos(q+4)*d*.7,py+Math.sin(q+4)*d*.7);c.closePath();c.fill()}}
  /* derrière le Veilleur : la lanterne s'ouvre en gerbe (Lx, Ly) : longues lames de lumière effilées, puis un foyer peint au cœur */
  const HA=['rgba(255,206,104,.3)','rgba(255,226,140,.5)','#fff3c4'],HB=['rgba(255,206,104,.55)','#ffe58a','#fffbea'];
  const HO=['#ffd977','#fffbea'];
  function fxBack(c,pose,A,t,Lx,Ly){if(pose!=='halo'||!(A.r0>0))return;const r=162*A.r0*(1+.5*A.p);LB.fx.lames(c,Lx,Ly,r*.12,r*1.05,15,t*.3,r*.055,HA);LB.fx.foyer(c,Lx,Ly,r*.27,t,HB)}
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
      if(t>T&&u<1){const rx=(40+u*700)*ZR;LB.fx.onde(c,x0,4*ZR,rx,rx*.12,Math.max(.01,u),17*ZR,HO)}
      if(!rm)shards(c,x0,0,t-T,18,['#ffe58a','#654055'],340*ZR,17,800*ZR)}
  }
  /* ---- mémoire d'animation par Veilleur dessiné (canvas, puis opt.id ou position x) : pose en cours et son début, dernière image (pour
     la retombée, seulement entre repos, garde et esquive), sens de l'esquive, poussières. Elle ne lit que pose, k et l'horloge t ; rien n'est lu par la logique du jeu. */
  /* ANC : poses à appuis ancrés (bottes et talon au sol, le corps seul bouge) */
  const ANC={idle:1,block:1,hold:1,cast:1,raise:1,victory:1,hurt:1,down:1,counter:1,orb:1,ring:1,halo:1,walk:1,chute:1};
  let CHU=null;const MEM=new WeakMap(),AUTO={idle:1,block:1,hold:1,dodgeSide:1,dodgeDown:1,hurt:1,cast:1,raise:1,victory:1,down:1,counter:1,walk:1,chute:1},DODGE={dodgeSide:1,dodgeDown:1};
  function slot(c,id){if(LB.prep&&LB.prep.actif())id='blanc'+id;/* un dessin à blanc garde sa mémoire à part */let m=MEM.get(c);if(!m){m=new Map();MEM.set(c,m)}let s=m.get(id);
    if(!s){if(m.size>8)m.clear();s={pose:'',t0:0,lt:-1e9,lk:0,dir:0,fin:null,bl:null,ev:[],sw:0,sv:0,px:null};m.set(id,s)}return s}
  const nr=a=>a-2*PI*Math.round(a/(2*PI)),mx=(a,b,e)=>a+(b-a)*e,mx2=(a,b,e)=>[a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e],
    MIXN=['souffle','tete','cape','capeUp','vent','lampe','flamme','clin','X','Y','SX','SY','bs','bdy','q','ix','iy','by0','pr','pv','lr','lv','deux','mf','cnt','an','av','hx','bu','msol','mxs','mys','sol','vi'];
  /* courbes du corps de la pose (repos, garde, esquive, geste de lumière) ; s = mémoire (poses suivies) */
  function curves(pose,k,t,o,s,rm,u){
    const mv=MOVES[pose];if(mv){const m=mv(k);if(ANC[pose]){m.q=m.lean+m.x/90;m.iy=m.sy;m.ix=m.sx;m.lean=m.x=0;m.sy=m.sx=1;m.mf=.3;m.deux=1}return m}
    if(pose==='chute')return LB.chute.corps(A0(),s&&!rm?Math.max(0,u-(s.tb||0)*.85):9,rm?0:t);
    const br=o.breath!=null?o.breath:pose==='idle';
    if(rm)return Object.assign(A0(),{vent:0});
    if(pose==='walk'&&o.anim!==false)return walkA(t,o.vit!=null?o.vit:s?s.vx:0,s);
    if(!s)return br?idleA(t):Object.assign(A0(),{vent:br===false?0:1});
    if(pose==='block'||pose==='hold')return guardA(ez(u/W.anim.rise)*(W.anim.guard[pose]||1),+o.choc||0,t);
    if(pose==='cast')return guardA(.55*ez(u/W.anim.rise),0,t);
    if(pose==='raise'||pose==='victory')return leveA(ez(u/.35),t,pose);
    if(pose==='down')return downA(t);
    if(pose==='counter')return estocA(k,t);
    const acc=arc(u/(2*W.anim.crouch));
    if(pose==='dodgeSide')return pasA(k,s.dir,(o.recul||W.pas.recul)/((o.scale||1)*(o.body&&o.body.s||1)));
    if(pose==='hurt')return hurtA(u,t);
    if(pose==='dodgeDown'){const A=dodgeA(acc),f=arc(k);A.cape=-.22*f;A.capeUp=-.22*f;A.vent=1+2*f;return A}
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
    const nn=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[-(b[1]-a[1])/l,(b[0]-a[0])/l]},a=nn(p,m),b=nn(m,q);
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
  function jambe(c,h,f,up,loin,rim,an,ras){
    const F=[f[0]+(an>0?Math.sin(an)*4:0),f[1]-7.5-up-(an>0?Math.sin(an)*11:-Math.sin(an)*6)],K=ik(h,F,RG.cu,RG.ti,-1),k=K[0],e=K[1];if(ras&&k[1]>f[1]-9)k[1]=f[1]-9;   /* ramassé : le genou ne passe pas sous le sol */
    membre(c,h,[(h[0]+k[0])/2,(h[1]+k[1])/2],k,[7,6.4,5.4],loin?'#0f1230':KP.braie,'rgba(3,3,18,.5)','rgba(96,112,190,.25)',-1);
    const u=[(e[0]-k[0])/RG.ti,(e[1]-k[1])/RG.ti],n=[-u[1],u[0]],at=(d,w)=>[k[0]+u[0]*d+n[0]*w,k[1]+u[1]*d+n[1]*w];
    const cu=loin?'#3d2829':KP.cuir,a=at(2,6.2),b=at(2,-6.2),g=at(12,5.4),d=at(12,-4.6);
    c.save();c.translate(e[0],e[1]);c.rotate(an);
    c.fillStyle=cu;c.fill(Pd(JN?JN.botte:'M-5 -6L-6.2 3Q-7 6 -6 7.6L13.6 7.6Q15 3.4 8.6 1.6Q4.6 .4 4.4 -6Z'));
    c.fillStyle='rgba(255,206,150,'+(loin?.2:.3+.2*rim)+')';c.fill(Pd('M4 -2Q5 .8 8.6 1.8Q14.2 3.6 13.8 5.4Q8 3 3.2 2.6Z'));
    c.fillStyle='#150d18';c.fill(Pd('M-6.7 5.7H14.3L13.7 8H-6.2Z'));c.fillStyle=JN?cu:'#a5742f';c.globalAlpha*=loin?.55:.9;c.fill(Pd('M-6 1.4L-1 -.6L-.6 1.2L-6.3 3.4Z'));c.globalAlpha/=loin?.55:.9;c.restore();
    /* tige */
    c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo(g[0],g[1],e[0]-5,e[1]+1);c.lineTo(e[0]+4.6,e[1]-1);c.quadraticCurveTo(d[0],d[1],b[0],b[1]);c.closePath();c.fillStyle=JN?(loin?JN.linL:JN.lin):cu;c.fill();
    c.save();c.clip();c.strokeStyle='rgba(14,6,18,.5)';c.lineWidth=5.4;c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo(g[0],g[1],e[0]-5,e[1]);c.stroke();
    c.strokeStyle='rgba(255,206,150,'+(loin?.18:.26+.24*rim)+')';c.lineWidth=2.4;c.beginPath();c.moveTo(b[0],b[1]);c.quadraticCurveTo(d[0],d[1],e[0]+4.6,e[1]);c.stroke();
    c.strokeStyle='rgba(20,8,16,.5)';c.lineWidth=1.1;c.beginPath();for(const v of[9,13,17]){const p=at(v,4),q=at(v+1.6,-3.5);c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1])}c.stroke();c.restore();
    /* genouillère d'acier */
    if(!JN){c.save();c.translate(k[0],k[1]);c.rotate(Math.atan2(u[1],u[0])-PI/2);c.fillStyle=loin?'#262e56':KP.acier;c.fill(Pd('M-6.4 -4Q0 -8 6.8 -4.4Q8 1 4.6 5Q0 7.6 -4.8 5Q-7.8 1 -6.4 -4Z'));
    c.fillStyle=loin?'rgba(143,157,219,.22)':'rgba(160,176,240,.5)';c.fill(Pd('M.6 -6Q5 -6 6.8 -4.4Q8 1 4.6 5Q4 0 .6 -6Z'));c.fillStyle=loin?OD:OM;c.fill(Pd('M-5.6 4Q0 6.8 5.2 4.2Q0 8.8 -5.6 4Z'));c.restore()}
    return k}
  /* ---- cape : tissu de 3 chaînes de 7 points (verlet), accroché aux épaules, poussé par le vent, posé au sol ---- */
  let CBORD=-1e9;   /* bord du sol derrière lui (opt.bord) : au-delà, la cape pend */
  let CSOL=-1.5;   /* le sol sous la cape ; plus bas que ses pieds quand il saute */
  const CN=7,CL=[17.5,17,14.5];
  function capeInit(A,sc){const p=[];for(let j=0;j<3;j++)for(let i=0;i<CN;i++){const x=A[j][0]-i*CL[j]*(.86-.2*j),y=A[j][1]+i*CL[j]*(.45+.3*j);p.push([x,Math.min(-1,y),x,Math.min(-1,y)])}return p}
  /* l'air : il vient de face, par bouffées, et ses remous descendent de l'épaule à l'ourlet (r, 0 à 1) ; la tresse prend le même. Rend [vers l'arrière, vers le haut] (px/s) */
  const TISSU={g:980,air:3.5,file:.35,geste:2.9,creux:7,vague:8.5};   /* poids ; prise de l'air en travers du drap, et le long ; part des gestes (cape, capeUp) */
  const air=(t,r,j,v)=>{const b=.92+.2*Math.sin(t*.83+.4)+.15*Math.sin(t*1.57-1.1)+.12*Math.sin(t*2.9);return[(112+72*v)*Math.max(.35,b)*(.72+.72*r)*(1+.6*r*Math.sin(t*2.7-r*3.9+j*.7)),(38+34*v)*r*(1.25+Math.sin(t*3.1-r*4.6+j*.8)+.5*Math.sin(t*5.3-r*6.4+j*1.9))]};
  let CDOS=1e9;   /* son dos, en px devant l'attache de la cape : le drap ne passe pas au travers (de profil seulement) */
  function capePas(p,A,t,v,fx,up){const h=1/60,h2=h*h,D=TISSU;
    for(let j=0;j<3;j++)for(let i=1;i<CN;i++){const q=p[j*CN+i],/* l'air ne le soulève ni couché au sol, ni déjà levé : il est lourd */bas=Math.min(1,Math.max(.15,(CSOL-q[1])/14),Math.max(-.7,(q[1]-A[j][1])/(i*CL[j]*.62)-.3)),u=p[j*CN+i-1],w=i<CN-1?p[j*CN+i+1]:q,r=i/(CN-1),l=Math.hypot(w[0]-u[0],w[1]-u[1])||1,tx=(w[0]-u[0])/l,ty=(w[1]-u[1])/l,V=air(t,r,j,v),
        /* l'air ne pousse que ce qui lui fait face : le drap se gonfle, passe, retombe ; un pan abrite l'autre */rx=-V[0]*(1-.24*j)-(q[0]-q[2])/h,ry=-V[1]*bas-(q[1]-q[3])/h,n=(rx*ty-ry*tx)*D.air,f=(rx*tx+ry*ty)*D.file,
        ax=ty*n+tx*f+fx*D.geste,ay=D.g-tx*n+ty*f-up*D.geste,vx=q[0]-q[2],vy=q[1]-q[3];q[2]=q[0];q[3]=q[1];q[0]+=vx+ax*h2;q[1]+=vy+ay*h2}
    for(let n=0;n<4;n++){for(let j=0;j<3;j++){const a=p[j*CN];a[0]=A[j][0];a[1]=A[j][1];
        for(let i=1;i<CN;i++){const u=p[j*CN+i-1],q=p[j*CN+i],dx=q[0]-u[0],dy=q[1]-u[1],d=Math.hypot(dx,dy)||1,e=(d-CL[j])/d;
          if(i===1){q[0]-=dx*e;q[1]-=dy*e}else{u[0]+=dx*e*.5;u[1]+=dy*e*.5;q[0]-=dx*e*.5;q[1]-=dy*e*.5}}}
      for(let j=0;j<2;j++)for(let i=1;i<CN;i++){const u=p[j*CN+i],q=p[j*CN+CN+i],dx=q[0]-u[0],dy=q[1]-u[1],d=Math.hypot(dx,dy)||1,/* couché au sol, il ne s'étire pas en pointe */M=(9+i*4.8)*(Math.max(u[1],q[1])>CSOL-3?.78:1),m=Math.min(M,(9+i*4.8)*.66),e=d>M?(d-M)/d:d<m?(d-m)/d:0;
        if(e){u[0]+=dx*e*.5;u[1]+=dy*e*.5;q[0]-=dx*e*.5;q[1]-=dy*e*.5}}
      /* un drap épais : il s'arrondit, il ne casse pas */for(let j=0;j<3;j++)for(let i=2;i<CN;i++){const u=p[j*CN+i-2],q=p[j*CN+i],dx=q[0]-u[0],dy=q[1]-u[1],d=Math.hypot(dx,dy)||1,m=CL[j]*1.72;if(d<m){const e=(m-d)/d*(i===2?1:.5);if(i>2){u[0]-=dx*e;u[1]-=dy*e}q[0]+=dx*e;q[1]+=dy*e}}
      if(CDOS<1e9)for(let j=0;j<3;j++)for(let i=1;i<CN;i++){const q=p[j*CN+i],m=A[0][0]+CDOS+j*7;if(q[0]>m){q[0]=m;if(q[2]>m)q[2]=m}}
      for(let k=0;k<p.length;k++)if(p[k][1]>CSOL+5&&p[k][2]<=CBORD+.01&&p[k][0]>CBORD)p[k][0]=p[k][2]=CBORD;else if(p[k][1]>CSOL&&p[k][0]>CBORD){p[k][1]=CSOL;p[k][2]=p[k][0]-(p[k][0]-p[k][2])*.5}}}
  /* courbe lissée par les points (Catmull-Rom) ; f(i) = point */
  const crb=LB.crb=(c,P,first)=>{if(first)c.moveTo(P[0][0],P[0][1]);else c.lineTo(P[0][0],P[0][1]);for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],d=P[i+1],e=P[i+2]||d;c.bezierCurveTo(b[0]+(d[0]-a[0])/6,b[1]+(d[1]-a[1])/6,d[0]-(e[0]-b[0])/6,d[1]-(e[1]-b[1])/6,d[0],d[1])}};
  /* un pan (j) tel qu'on le voit. Tendu, il n'est jamais une règle : il se creuse sous l'épaule, puis une vague le descend et le bout retombe ; déjà plié par un geste, on n'y ajoute rien */
  const pan3=(p,j)=>{const z=CN-1,T=still()?0:clk,O=TISSU,K=p.slice(j*CN,j*CN+CN),L=CL[j]*z,k=Math.min(1,Math.max(.25,(Math.hypot(K[z][0]-K[0][0],K[z][1]-K[0][1])/L-.72)/.2)),S=1-.22*j;return K.map((q,i)=>{if(!i)return q;const u=i/z,a=K[i-1],b=K[Math.min(z,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,
        e=k*S*(O.creux*Math.sin(Math.PI*Math.min(1,u*1.12))+O.vague*Math.min(1,u*1.5)*Math.sin(u*8.8-T*3.1+j*.55));return[q[0]+dy/l*e,Math.min(q[1]-dx/l*e,Math.max(q[1],CSOL))]})};
  function cape(c,p,rim,dbl){
    const z=CN-1,T=still()?0:clk,R=j=>pan3(p,j),K0=R(0),K1=R(1),K2=R(2),
      /* un pli entre deux pans : il s'ouvre et se referme en descendant */mi=(A,B,k0,k1=k0)=>A.map((a,i)=>{const k=k0+(k1-k0)*i/z,q=k+(k>.05&&k<.95?.1*i/z*Math.sin(T*1.9-i*.85+k*5+(A===K0?0:2)):0);return[a[0]+(B[i][0]-a[0])*q,a[1]+(B[i][1]-a[1])*q]}),
      /* l'ourlet, à q px du bord : il rentre à chaque pli et ressort entre deux */bas=q=>{const o=[];for(let i=0;i<=10;i++){const u=i/5,A=u<1?K0:K1,B=u<1?K1:K2,k=u<1?u:u-1,a=A[z],b=B[z],a1=A[z-1],b1=B[z-1],dx=a[0]-a1[0]+(b[0]-b1[0]-a[0]+a1[0])*k,dy=a[1]-a1[1]+(b[1]-b1[1]-a[1]+a1[1])*k,l=Math.hypot(dx,dy)||1,
        e=i%10?2.2*Math.sin(u*Math.PI*.5)+2.3*Math.sin(u*Math.PI*2.5+.9+.5*Math.sin(T*1.7+u*2)):0,m=e-(q?q*(i%10?1:.92):0);o.push([a[0]+(b[0]-a[0])*k+dx/l*m,Math.min(Math.max(a[1],b[1],CSOL),a[1]+(b[1]-a[1])*k+dy/l*m)])}return o},H0=bas(0),
      form=()=>{c.beginPath();crb(c,K0,1);crb(c,H0,0);crb(c,K2.slice().reverse(),0);c.closePath()};
    form();c.fillStyle=grad(c,'cape3',()=>lin(c,6,-90,-96,-14,[[0,KP.cape0],[.55,JN?JN.doublure:'#1a2156'],[1,KP.cape1]]));c.fill();
    c.save();c.clip();
    /* pan du dessous, dans l'ombre */
    c.fillStyle='rgba(5,6,26,.55)';c.beginPath();const lo=mi(K1,K2,.35);crb(c,lo,1);crb(c,K2.slice().reverse(),0);c.closePath();c.fill();
    /* pan du dessus, à la lune : large touche */
    c.fillStyle='rgba(104,124,216,.26)';c.beginPath();crb(c,K0,1);crb(c,mi(K0,K1,.42).reverse(),0);c.closePath();c.fill();
    c.lineCap='round';
    /* l'or de l'ourlet, sous les plis, qui passent dessus ; il s'amincit aux deux bouts */
    {const a=H0[0],d=H0[10];c.fillStyle=lin(c,a[0],a[1],d[0],d[1],JN?JN.ourlet:[[0,OL],[.45,'#d2a259'],[1,'#a97a41']]);c.beginPath();crb(c,bas(3.2),1);crb(c,bas(5.6).map((p,i,L)=>{const k=Math.abs(i-5)/5,b=H0[i],f=(3.2+2.4*(1-k*k*.7))/5.6;return[b[0]+(p[0]-b[0])*f,b[1]+(p[1]-b[1])*f]}).reverse(),0);c.closePath();c.fill()}
    /* plis : vallée sombre puis arête claire */
    /* pan, place en haut, place à l'ourlet, premier et dernier point, largeurs : aucun pareil ; le deuxième naît du premier, le troisième se perd en route */
    const pl=[[0,.46,.24,1,7,3.6,1.1],[0,.4,.98,2,7,5,1.3],[1,.3,.42,1,5,3.6,1],[1,.5,.8,2,7,3.4,.9]];
    for(const [j,k,k1,a,b,w,l] of pl){const A=mi(j?K1:K0,j?K2:K1,k,k1),q=A.slice(a,b);c.strokeStyle='rgba(4,5,24,.5)';c.lineWidth=w;c.beginPath();crb(c,q,1);c.stroke();
      c.strokeStyle=j?'rgba(92,110,196,.32)':'rgba(140,158,240,.5)';c.lineWidth=l;c.beginPath();crb(c,q.map(v=>[v[0],v[1]-w*.55]),1);c.stroke()}
    /* touches de pinceau couchées dans le sens du tissu */
    c.strokeStyle='rgba(120,138,226,.13)';c.lineWidth=5;c.beginPath();for(const [j,k,a,b] of[[0,.2,2,4],[0,.6,3,6],[1,.45,2,4]])crb(c,mi(j?K1:K0,j?K2:K1,k).slice(a,b),1);c.stroke();
    /* de face (demi-tour) : on voit la doublure, dans l'ombre */
    if(dbl>.01){c.fillStyle='rgba(6,7,30,'+.5*dbl+')';c.fillRect(-150,-120,300,130)}
    c.restore();
    c.strokeStyle='rgba(168,184,255,.75)';c.lineWidth=1.3;c.lineCap='round';c.beginPath();crb(c,K0,1);c.stroke()}
  /* ---- lanterne : cage de laiton à trois vitres en ogive, toit à deux pentes, clochette sous le socle ; x, y = centre de la lumière ---- */
  let COUCH=0;
  const LANT=LB.drawLantern=(c,x,y,g,col,ang,lamp)=>{
    const lp=lamp==null?1:lamp,l1=lp<1?Math.max(0,lp):1,gl=Math.max(0,g)*l1,A=rgbOf(col||W.lantern.idle),D=W.lantern.dark,/* lumière blanche (toutes les couleurs prises) : son halo, son verre et sa flamme le sont aussi */BL=A[0]>232&&A[2]>240,HA=BL?['240,245,255','214,226,255','196,212,255']:['255,245,215','255,222,134','255,206,96'],rm=still(),tone=a=>css(l1<1?mixA(D,a,l1):a),t=rm?0:clk;
    c.save();c.translate(x,y);c.rotate(ang||0);
    if(lp>0){const R=(16+30*gl)*1.8,rg=c.createRadialGradient(0,0,2,0,0,R);rg.addColorStop(0,'rgba('+HA[0]+','+(.35+.5*gl)*l1+')');rg.addColorStop(.3,'rgba('+HA[1]+','+(.13+.25*gl)*l1+')');rg.addColorStop(.6,'rgba('+HA[2]+','+(.07*gl)*l1+')');rg.addColorStop(1,BL?'rgba(190,206,255,0)':'rgba(255,200,90,0)');c.fillStyle=rg;c.beginPath();c.arc(0,0,R,0,6.283);c.fill()}
    c.scale(.95,.95);
    /* vitres */
    const v=c.createRadialGradient(0,3,1,0,1,16);v.addColorStop(0,tone(mixA(A,[255,255,240],.75)));v.addColorStop(.45,tone(A));v.addColorStop(1,tone(mixA(A,BL?[112,120,190]:[140,58,20],.5)));
    c.fillStyle=v;c.fill(Pd('M-10.6 -9H10.6L8.8 12H-8.8Z'));c.fillStyle='rgba(120,48,20,.3)';c.fill(Pd('M-10.6 -9H-5.4L-4.6 12H-8.8Z'));c.fillStyle='rgba(120,48,20,.14)';c.fill(Pd('M10.6 -9H5.4L4.6 12H8.8Z'));
    /* flamme à trois langues */
    if(l1>.05){const q=Math.sin(t*9)*1.1+Math.sin(t*15.7)*.5,h=1+.1*Math.sin(t*23)+.06*Math.sin(t*37),fl=(w,z,cc)=>{c.fillStyle=cc;c.beginPath();c.moveTo(q*z,11-19*h*z);c.bezierCurveTo(q*.4+2*w,11-12*z,5.4*w,11-7*z,4.4*w,11-2.4*z);c.quadraticCurveTo(0,13,-4.4*w,11-2.4*z);c.bezierCurveTo(-5.6*w,11-6.4*z,-1.6*w+q*.3,11-10*z,q*z,11-19*h*z);c.fill()};
      c.save();c.globalAlpha*=.4+.6*l1;if(COUCH&&ang){c.translate(0,2);c.rotate(-ang*ez((Math.abs(ang)-.5)/.7));c.scale(.95,.95);c.translate(0,-2)}   /* lanterne tombée : la flamme monte toujours */
      fl(1.25,1.02,'rgba('+css(mixA(A,BL?[176,196,255]:[255,150,50],.45)).slice(4,-1)+',.55)');fl(.92,.8,css(mixA(A,BL?[250,252,255]:[255,248,214],.7)));fl(.5,.48,'#fffef4');
      if(!rm){const u=(t*.9)%1;c.globalAlpha*=1-u;c.fillStyle='#fff0b8';c.fillRect(2.2+Math.sin(t*5)*1.4,2-u*11,1.3,1.3)}c.restore()}
    /* reflets du verre */
    c.save();c.globalAlpha*=.35+.45*l1;c.fillStyle='rgba(255,255,240,.55)';c.fill(Pd('M-3.2 -7.4L-1.4 -7.4L-3 9L-4 9Z'));c.fill(Pd('M8.8 -7L9.6 -7L8.4 5L7.8 5Z'));c.restore();
    /* montants et ogives */
    c.lineCap='round';c.lineJoin='round';tr(c,'M-10.6 -9L-8.8 12M10.6 -9L8.8 12','#4b2c1b',2.3);tr(c,'M-4.9 -9L-4.2 12.4M4.9 -9L4.2 12.4','#5c381f',1.7);
    tr(c,'M-10 -4.4Q-8.8 -8 -7.8 -8.6Q-6 -7.4 -5 -4M-4.6 -3.4Q-2.6 -7.6 0 -8.8Q2.6 -7.6 4.6 -3.4M5 -4Q6 -7.4 7.8 -8.6Q8.8 -8 10 -4.4','#5c381f',1.2);
    tr(c,'M-9.9 -8L-8.2 11.6M5.6 -8L4.9 12','rgba(255,226,154,.8)',.7);
    /* monture forgée (20-baton.js), puis la clochette, qui pend toujours vers le bas */
    LB.baton.toit(c);
    c.translate(0,20);let hang=0;if(c.getTransform){const m=c.getTransform(),dt=m.a*m.d-m.b*m.c;if(dt)hang=Math.atan2(m.c/dt,m.a/dt)}
    c.rotate(hang+(rm?0:Math.sin(clk*W.bell.f*.62)*W.bell.a*1.3));tr(c,'M0 0V3.4','#865a2d',1.1);LB.baton.cloche(c);
    c.fillStyle='#4a2f22';c.beginPath();c.arc(Math.sin(clk*W.bell.f*.62-.9)*(rm?0:1.6),14,1.5,0,6.283);c.fill();c.restore()};
  /* bâton : bois torsadé, talon ferré, prise de cuir croisé, crosse de laiton qui porte la lanterne ; sb = talon, st = centre de la lumière */
  function hampe(c,sb,st,gl,col,sw,lamp,vir){
    const a=Math.atan2(st[1]-sb[1],st[0]-sb[0]),L=Math.hypot(st[0]-sb[0],st[1]-sb[1]),lp=lamp==null?1:Math.min(1,lamp);
    c.save();c.translate(st[0],st[1]);c.rotate(a+PI/2);c.lineCap='round';c.lineJoin='round';
    /* bois : fût qui s'affine, veine claire, torsade */
    c.fillStyle=grad(c,'bois3',()=>lin(c,-3,0,3,0,[[0,'#2a1716'],[.45,'#6d4027'],[.8,'#9a6440'],[1,'#5a3422']]));c.beginPath();c.moveTo(-2.7,L-6);c.lineTo(-2.1,46);c.lineTo(2.1,46);c.lineTo(2.7,L-6);c.closePath();c.fill();
    c.strokeStyle='rgba(28,12,12,.55)';c.lineWidth=.9;c.beginPath();for(let y=L-14;y>L-44;y-=5){c.moveTo(-2.6,y);c.quadraticCurveTo(0,y-1,2.5,y-4)}for(let y=60;y>50;y-=4){c.moveTo(-2,y);c.lineTo(2,y-2.4)}c.stroke();
    /* prise de cuir */
    const g0=L-46,g1=Math.max(55,L-104);c.fillStyle=grad(c,'cuir3',()=>lin(c,-3.4,0,3.4,0,[[0,'#2f1a18'],[.5,'#7a4530'],[.85,'#a8694a'],[1,'#5a3022']]));if(g0>g1)c.fillRect(-3.2,g1,6.4,g0-g1);
    c.strokeStyle='rgba(30,12,14,.6)';c.lineWidth=1;c.beginPath();for(let y=g0-2;y>g1+5;y-=6){c.moveTo(-3,y);c.lineTo(3,y-5);c.moveTo(3,y);c.lineTo(-3,y-5)}c.stroke();
    LB.baton.fut(c,L);   /* bagues, talon */
    /* crosse : son dos est du côté de l'adversaire, le visage reste dégagé ; bâton couché, elle tourne et passe au-dessus de la lanterne */
    c.save();c.scale((-1+2*ez((Math.abs(nr(a+PI/2))-.55)/.6))*(vir==null?1:vir),1);
    LB.baton.crosse(c,lp);
    c.restore();c.restore();
    /* la lanterne pend au crochet : elle garde un peu l'aplomb tant que le bâton est presque droit */
    if(lamp===false)return null;const ti=nr(a+PI/2),k=.45+.55*ez((Math.abs(ti)-.4)/.6),an=ti*k+sw,H=[st[0]+Math.sin(ti)*31,st[1]-Math.cos(ti)*31];
    const C=[H[0]-Math.sin(an)*31,H[1]+Math.cos(an)*31];LANT(c,C[0],C[1],gl,col,an,lamp);return C}
  /* ---- tête : heaume d'acier sous une capuche ajustée ; fente en T allumée ---- */
  function tete(c,rim,cl,fl){
    c.fillStyle=KP.cape1;c.fill(Pd('M-13 6C-19 -10 -18 -29 -6 -38C2 -43.5 13 -43 20.5 -35.5C19 -34 18.6 -32 19 -29C21 -20 20 -8 15 2C7 8 -6 9 -13 6Z'));
    c.save();c.clip(Pd(HOOD));
    c.fillStyle='#232c68';c.fill(Pd('M-14 7C-20 -10 -18 -30 -6 -39C2 -44 13 -43.5 21 -36C12 -39 4 -37 0 -30C-5 -20 -4 -6 2 6Z'));
    c.fillStyle='rgba(118,136,224,.42)';c.fill(Pd('M-15 -8C-17 -26 -9 -37 0 -41C8 -43 14 -42 19 -37C10 -40 1 -37 -4 -29C-8 -21 -9 -12 -8 -2Z'));
    c.lineCap='round';c.strokeStyle='rgba(5,6,26,.6)';c.lineWidth=2.4;c.stroke(Pd('M-3 -37C-10 -28 -11 -14 -7 4M3 -38C-4 -30 -5 -20 -3 -9'));
    c.strokeStyle='rgba(150,168,246,.45)';c.lineWidth=1;c.stroke(Pd('M-4.6 -37C-11.6 -28 -12.6 -14 -8.6 4M1.6 -38.4C-5.6 -30 -6.6 -20 -4.6 -9'));c.restore();
    /* l'or du bord : un croissant pris entre le drap et le creux */
    c.fillStyle=orTete(c);c.fill(Pd(CROI));
    /* creux de la capuche */
    c.fillStyle=KP.nuit;c.fill(Pd('M3 -33C9 -37 16 -36.6 19.4 -33.4C22 -24 20.4 -9 14.6 .4C7 3 .6 -1 -.6 -9C-2.4 -19 -1 -28 3 -33Z'));
    /* heaume : deux plaques, arête au milieu */
    const hm=Pd('M5.4 -30.6C10.6 -33.6 16 -33 18.6 -30C20.8 -21.6 19.4 -10 13.8 -1.6C8.4 -.6 3.8 -3.4 2.6 -9.6C1 -18 2 -26 5.4 -30.6Z');
    c.fillStyle=grad(c,'heaume',()=>lin(c,1,-30,19,-6,[[0,'#10153a'],[.55,'#26305f'],[1,'#3d4a80']]));c.fill(hm);
    c.save();c.clip(hm);c.fillStyle='rgba(6,7,28,.6)';c.fill(Pd('M0 -17L6 -17C6 -9 8 -4 11 0L0 2Z'));
    c.fillStyle='#56659f';c.fill(Pd('M13.4 -34L21 -31C22 -28 22 -26 21.6 -24.2L14 -25.4Z'));c.fillStyle='#465390';c.fill(Pd('M15.6 -16L21.4 -16C20 -8 17 -3 13.6 -.8L14.6 -5Z'));c.fillStyle='#2f3a70';c.fill(Pd('M4 -30L13.4 -34L14 -25.4L2 -24.6Z'));
    c.fillStyle='rgba(6,7,28,.75)';c.fill(Pd('M1 -25Q11 -26.6 22 -24.4L21.6 -22Q11 -24 1 -22.4Z'));
    c.fillStyle='rgba(8,9,32,.7)';c.beginPath();for(const [x,y] of[[7,-10],[7.8,-6.6],[16.8,-10.4],[16,-7]]){c.moveTo(x+.9,y);c.ellipse(x,y,.9,1.3,0,0,6.283)}c.fill();
    /* lueur de la fente sur l'acier */
    c.globalAlpha*=.75+.25*fl;const lg=grad(c,'lueurT',()=>{const g=c.createRadialGradient(12,-18,1,12,-17,14);g.addColorStop(0,'rgba(255,206,110,.62)');g.addColorStop(.5,'rgba(255,180,90,.2)');g.addColorStop(1,'rgba(255,170,80,0)');return g});c.fillStyle=lg;c.fillRect(-2,-34,26,36);c.restore();
    c.fillStyle='#f6b64e';c.fill(Pd('M3 -22.8L20.6 -21.4L20 -16.6L15.6 -16.9L14.6 -4.8L12 -4.8L11.2 -17.2L4 -17.6Z'));
    c.fillStyle='#fff4c6';c.fill(Pd('M4.4 -21.4L19.6 -20.2L19.2 -18L14.4 -18.2L13.6 -6.4L12.8 -6.4L12.2 -18.4L5 -18.8Z'));
    if(cl>.01){c.save();c.globalAlpha*=cl;c.fillStyle='#fffef0';c.fill(Pd('M3 -22.8L20.6 -21.4L20 -16.6L15.6 -16.9L14.6 -4.8L12 -4.8L11.2 -17.2L4 -17.6Z'));c.restore()}
    /* lisière de lumière de la lanterne : elle naît et meurt en pointe */
    c.fillStyle='rgba(255,222,150,'+(.5+.5*rim)+')';c.fill(Pd(HT.chaud[0]));
    tr(c,'M-15.4 -12C-16.6 -26 -9 -37 -1 -40.6','rgba(172,188,255,.85)',1.3)}
  /* mains : LB.mains (19-mains.js), prise fermée sur la hampe ou main libre */
  /* manche et canon d'avant-bras */
  /* poing fermé sur la hampe, d'angle an : l'avant-bras vise le talon de la main, pas la hampe ; k : part de la prise */
  const talon=(E,Q,an,k)=>{const r=Math.hypot(Q[0]-E[0],Q[1]-E[1])||1;return[Q[0]+8*k*((Q[0]-E[0])/r+Math.sin(an)),Q[1]+8*k*((Q[1]-E[1])/r-Math.cos(an))]};
  function bras(c,S,H,l,z,loin,rim,cote,an,k){const K=ik(S,H,l[0],l[1],z),E=K[0],Q=k?talon(E,K[1],an,k):K[1],r=Math.hypot(Q[0]-E[0],Q[1]-E[1])||1,u=[(Q[0]-E[0])/r,(Q[1]-E[1])/r],n=[-u[1],u[0]],P=[Q[0]-u[0]*7,Q[1]-u[1]*7];
    membre(c,S,E,P,FM?[5.8,5.3,4.2]:[6.6,6,4.6],loin?'#1a2254':'#273171','rgba(5,6,28,.5)','rgba(124,142,228,'+(loin?.35:.5)+')',cote);
    /* canon de cuir à deux liens de laiton, évasé vers le coude */
    const at=(d,w)=>[E[0]+u[0]*d+n[0]*w,E[1]+u[1]*d+n[1]*w],L=r-7,z_=FM?FT.bras:1,a=at(L*.3,6.4*z_),b=at(L*.3,-6.4*z_),d=at(L,-4.4*z_),e=at(L,4.4*z_);
    c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(d[0],d[1]);c.lineTo(e[0],e[1]);c.closePath();c.fillStyle=JN?JN.lin:KP.cuir;c.fill();c.save();c.clip();
    if(!JN){c.beginPath();for(const v of[.42,.9]){const p=at(L*v,7),q=at(L*v,-7);c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1])}or(c,OM,1.5);c.lineCap='butt'}
    const lo=cote>0?[b,d]:[a,e],hi=cote>0?[a,e]:[b,d];c.strokeStyle='rgba(16,6,18,.5)';c.lineWidth=5;c.beginPath();c.moveTo(lo[0][0],lo[0][1]);c.lineTo(lo[1][0],lo[1][1]);c.stroke();
    c.strokeStyle='rgba(255,210,150,'+(.3+.35*rim)+')';c.lineWidth=2.4;c.beginPath();c.moveTo(hi[0][0],hi[0][1]);c.lineTo(hi[1][0],hi[1][1]);c.stroke();
    if(JN){c.lineCap='butt';c.beginPath();for(const v of JN.tours){const p=at(L*v,7),q=at(L*v,-7);c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1])}c.strokeStyle=JN.linS;c.lineWidth=1.1;c.stroke()}c.restore();
    return{E,H:K[1],u}}
  /* contre-jour, de dos (outro du Chapitre I : le Veilleur regarde le phare) : une seule encre, cape au vent, lanterne allumée dans sa crosse */
  /* facultatif, il marche dans l'image : pas [levée du pied gauche, du droit] (0 à 1), houle et pench (corps qui monte, qui penche), bat (hauteur du bâton), vent (cape rabattue vers la gauche) */
  function back(c,x,y,o,lamp,t){const ink=o.ink,k=o.scale||1,vn=o.vent||0,w=still()?0:Math.sin(t*1.9)*2.4-vn*(9+5*Math.sin(t*5.3)),v=still()?0:Math.sin(t*1.9-1.1)*3-vn*(9+6*Math.sin(t*5.3-1.3)),r=still()?0:Math.sin(t*1.9+.8)*.5,
      F=(p,col)=>{c.fillStyle=ink||col;c.fill(typeof p==='string'?Pd(p):p)},
      cp=new Path2D(`M-9 -90C-20 -88 -23 -80 -24 -70C-28 -48 ${-34+w} -28 ${-42+w} ${-8+v*.4}Q${-26+w} -2 ${-12+w*.5} -6Q4 -1 20 -7C23 -32 25 -52 24 -70C24 -80 20 -88 9 -90Z`),
      hood='M-14 -84C-18.4 -102 -16 -120 -5 -128Q1 -133 8 -127C17 -119 18.4 -102 14 -84Q0 -78 -14 -84Z';
    c.save();c.translate(x,y);if(k!==1)c.scale(k,k);c.lineCap='round';c.lineJoin='round';
    if(o.pas&&!ink){[['M-13 -20H-3V1H-15Q-15 -3 -12 -5Z','M-15 -1.4H-3V1.4H-15Z','M-12.4 -15.4H-3.4'],['M4 -20H14V-5Q17 -3 17 1H4Z','M4 -1.4H17V1.4H4Z','M4.4 -15.4H13.6']].forEach((q,i)=>{c.save();c.translate(0,-7*o.pas[i]);F(q[0],KP.cuir);F(q[1],'#150d18');tr(c,q[2],'#a87a40',1.4);c.restore()});c.translate(0,o.houle||0);c.rotate(o.pench||0)}
    else{F('M-13 -20H-3V1H-15Q-15 -3 -12 -5ZM4 -20H14V-5Q17 -3 17 1H4Z',KP.cuir);
      if(!ink){F('M-15 -1.4H-3V1.4H-15ZM4 -1.4H17V1.4H4Z','#150d18');tr(c,'M-12.4 -15.4H-3.4M4.4 -15.4H13.6','#a87a40',1.4)}}
    /* bras du bâton (derrière la cape), hampe, main */
    c.translate(0,r*.6);
    if(!ink){const sb=[31,0-r*.6+(o.bat||0)],st=[44,-139+(o.bat||0)];hampe(c,sb,st,o.glow==null?.5:o.glow,o.lanternCol||W.lantern.idle,-.06+w*.02,lamp)}
    c.strokeStyle=ink||KP.rob;c.lineWidth=9;c.beginPath();c.moveTo(18,-78);c.quadraticCurveTo(26,-66,33,-68);c.stroke();
    if(!ink){tr(c,'M19 -81Q27 -70 33 -71.6','rgba(150,166,240,.55)',1.4);tr(c,'M30.4 -72.6L31.6 -63.6',OM,1.8);
      MN.prise(c,[36.6,-67.6],-1.477,[.96,.28])}
    if(FM){c.save();c.scale(.92,1)}
    F(cp,ink||grad(c,'dos3',()=>lin(c,14,-90,-20,-4,[[0,'#33408e'],[.55,'#1d2560'],[1,KP.cape1]])));
    if(!ink){c.save();c.clip(cp);
      /* plis : vallée sombre, arête claire, puis le côté lanterne réchauffé */
      const pli=(a,b,d,l)=>{c.strokeStyle='rgba(4,5,24,.5)';c.lineWidth=l;c.beginPath();c.moveTo(a,-84);c.quadraticCurveTo(a+(b-a)*.35,-44,b+w*d,-4);c.stroke();c.strokeStyle='rgba(140,158,240,.4)';c.lineWidth=1.2;c.beginPath();c.moveTo(a+l*.6,-84);c.quadraticCurveTo(a+(b-a)*.35+l*.6,-44,b+w*d+l*.62,-4);c.stroke()};
      /* l'or de l'ourlet, sous les plis */c.fillStyle=orCapeDos(c);c.beginPath();c.moveTo(-43+w,-10.6+v*.4);c.quadraticCurveTo(-26+w,-4.2,-12+w*.5,-8);c.quadraticCurveTo(4,-3,22.4,-9.4);c.lineTo(22.4,-10.6);c.quadraticCurveTo(4,-5.6,-12+w*.5,-10.4);c.quadraticCurveTo(-26+w,-6.6,-43+w,-11.8+v*.4);c.closePath();c.fill();
      pli(-12,-31,.9,5);pli(-5,-17,.7,4);pli(3,-3,.5,4.6);pli(11,10,.3,3.6);
      c.fillStyle='rgba(5,6,26,.4)';c.fill(Pd('M-24 -90H-14C-20 -60 -30 -30 -44 0H-60Z'));c.fillStyle='rgba(255,206,130,.16)';c.fill(Pd('M12 -90H28V0H15C18 -30 18 -60 12 -90Z'));
      c.restore();
      tr(c,'M10 -89.6C20 -88 23.6 -80 23.8 -70C24.6 -52 22.8 -32 19.8 -8','rgba(255,222,160,.7)',1);
      /* épaulières d'acier */
      F('M-9 -91C-20 -91 -27 -84 -26 -73Q-18 -70 -11 -75Q-7 -83 -9 -91Z',KP.acier);F('M9 -91C20 -91 27 -84 26 -73Q18 -70 11 -75Q7 -83 9 -91Z',KP.acier);
      F('M-26 -73Q-18 -70 -11 -75L-9.6 -79Q-18 -75 -25.6 -78Z','rgba(6,7,30,.45)');F('M-26.4 -74Q-18 -71 -10.8 -75.8Q-17.4 -67.8 -26.4 -74Z','#a87a40');F('M26.4 -74Q18 -71 10.8 -75.8Q17.4 -67.8 26.4 -74Z',OM);tr(c,'M10 -90.4C19 -90 25.6 -84 25.6 -75','rgba(255,226,168,.8)',1.1);tr(c,'M-10 -90.4C-19 -90 -25.6 -84 -25.6 -76','rgba(178,194,255,.6)',1)}
    if(FM){c.restore();if(!ink){/* de dos, elle tombe droit entre les épaules et suit la cape avec un temps de retard */natDessin(c,natDos(t,vn,7),.5,1)}}
    F(hood,ink||grad(c,'dosC3',()=>lin(c,14,-120,-14,-90,[[0,'#3a4796'],[.5,'#232c6a'],[1,'#12173f']])));
    if(!ink){c.save();c.clip(Pd(hood));tr(c,'M1 -132C3 -116 2 -100 0 -80','rgba(4,5,24,.5)',2.4);tr(c,'M2.6 -132C4.6 -116 3.6 -100 1.6 -80','rgba(150,166,240,.45)',1);tr(c,'M-12 -94Q-4 -89 2 -89M13 -96Q8 -91 3 -90','rgba(4,5,24,.4)',2);c.restore();
      c.fillStyle=orDos(c);c.fill(Pd('M-14.4 -84.6Q0 -78.4 14.4 -84.6Q0 -75.6 -14.4 -84.6Z'));tr(c,'M8 -127C17 -119 18.4 -102 14 -85','rgba(255,222,160,.75)',1)}
    else{c.lineWidth=4.6;c.beginPath();c.moveTo(29,0);c.lineTo(35,-96);c.stroke();
      c.translate(38,-146);c.rotate(.06);c.save();c.scale(-1,1);tr(c,'M0 50C0 37 -20 34 -20.6 10C-21 -14 -15 -33 -2.4 -35.4C3 -36 4.4 -32 1.4 -30.6',ink,4);c.restore();LANT(c,0,0,o.glow==null?.7:o.glow,W.lantern.idle,-.06+w*.02,lamp)}
    c.restore();const L=ink?[38,-146]:[44,-139];return{lx:x+L[0]*k,ly:y+L[1]*k,shake:0}}
  /* ---- le pan du tabard sous la ceinture : ses deux lisières, ses deux plis, et l'emblème tissé dedans ; partagé par la pose et le demi-tour ----
     u : d'une lisière à l'autre, v : de la ceinture à la pointe ; g sens du dessin, q part de la face */
  const EMB=(()=>{const m=(a,b)=>l=>css(mixA(rgbOf(l<0?'#573229':'#a8713f'),rgbOf(b),1-Math.min(1,Math.abs(l)*a)));
    return{l:LB.signe.de(.82,.2).l,w:1.5,pas:2.4,cran:.11,ton:m(1.9,KP.encre)}})();
  const PLT=[[.33,.1],[.68,.085]];                        /* les plis : place, demi-largeur (part du pan) */
  function panTab(q0,q1,b0,b1,bm,tb,g,q){const H=bm[1]-(q0[1]+q1[1])/2,dv=Math.max(-.09,Math.min(.09,tb*.012*g)),
      bord=(a,b,x,v)=>{const h=b[1]-a[1],s=h>1?v*H/h:v,k=Math.min(1,s),r=1-k,cx=a[0]+x,cy=(a[1]+b[1])/2;return[r*r*a[0]+2*r*k*cx+k*k*b[0]+(s-k)*(b[0]-cx)*.6,r*r*a[1]+2*r*k*cy+k*k*b[1]+(s-k)*h]},
      N=9,K=N/1.08,Z=[];for(let i=0;i<=N+1;i++){const A=bord(q0,b0,tb*.15,i/K),B=bord(q1,b1,tb*.15+g,i/K);Z.push([A[0],A[1],B[0]-A[0],B[1]-A[1]])}
    /* lisière gauche et travers, à la hauteur v */const li=(v,j)=>{const z=v*K,i=Math.max(0,Math.min(N,z|0)),a=Z[i][j];return a+(Z[i+1][j]-a)*(z-i)},at=(u,v)=>[li(v,0)+li(v,2)*u,li(v,1)+li(v,3)*u],
      /* axe du pan : sa direction à chaque hauteur, et sa longueur vers le milieu */AX=Z.map((_,i)=>{const a=at(.5,Math.max(0,i-1)/K),b=at(.5,Math.min(N+1,i+1)/K);return[b[0]-a[0],b[1]-a[1]]}),m0=at(.5,.3),m1=at(.5,.7),lg=Math.max(12,Math.hypot(m1[0]-m0[0],m1[1]-m0[1])/.4);
    return{plis(c){for(const [d0,d1,col] of[[-1,.5,'rgba(112,70,84,.26)'],[.5,1.35,'rgba(255,249,228,.34)']]){c.fillStyle=col;c.beginPath();for(const [x,w] of PLT){const a=at(x+d0*w*.12,.1);c.moveTo(a[0],a[1]);for(const [z,V] of[[d0,[.4,.72,1.06]],[d1,[1.06,.72,.4]]])for(const v of V){const p=at(x+dv*v+z*w*(.25+.75*v),v);c.lineTo(p[0],p[1])}}c.fill()}},
      /* l'emblème se mesure le long de l'axe du pan et en travers de lui : pan levé par un saut, il tourne avec lui et garde sa largeur */
      f(x,y){const v=.5+y*.92/lg,p=at(.5,v),z=Math.max(0,Math.min(N,v*K)),i=z|0,k=z-i,ex=AX[i][0]+(AX[i+1][0]-AX[i][0])*k,ey=AX[i][1]+(AX[i+1][1]-AX[i][1])*k,e=Math.sqrt(ex*ex+ey*ey)||1,tx=ex/e,ty=ey/e,
          W=li(v,2)*ty-li(v,3)*tx,d=x*.92*W/Math.max(10.5,Math.abs(W)),du=W?d/W:0,u=.5+du,h=v-du*(li(v,2)*tx+li(v,3)*ty)/lg;let l=0,r=0;for(const [X,w] of PLT){const d=(u-X-dv*h)/(w*(.25+.75*h));l+=d>-1&&d<.5?-.32:d>=.5&&d<1.35?.24:0;r+=1/(1+d*d*2.2)}
        if(u<.17+.2*h)l-=.34*(1-.3*q);if(q>0&&u>.83-.2*h)l-=.24*q;const m=(r-.55)*.9*v;return[p[0]+ty*d+tx*m,p[1]-tx*d+ty*m,l]}}}
  /* ---- le Veilleur entier ; G = image de la pose (repère du sol), m = mémoire (cape, ressorts) ; baton(fn) dessine la hampe et la lanterne ---- */
  /* autre tenue, même squelette, mêmes poses, mêmes temps (cour d'entraînement du hub, site/src/js/09-cour-jeune.js) : opt.jeune, et LB.JEUNE(outils) -> les pièces redessinées. Absent d'un chapitre : rien ne change */
  let JN=null,JF=null;const KPA=Object.assign({},KP),CLA=CL.slice();
  const jeune=o=>{const j=o&&o.jeune&&LB.JEUNE?JF||(JF=LB.JEUNE({KP,Pd,pc,tr,lin,grad,ez,nr,mixA,rgbOf,still,W,PI,clk:()=>clk})):null;if(j===JN)return;JN=j;Object.assign(KP,KPA,j?j.KP:null);(j?j.CL:CLA).forEach((v,i)=>{CL[i]=v})};
  const MN=LB.mains;
  /* ---- la Veilleuse (LB.heroine() ; opt.femme 0 ou 1 l'impose, pour quelqu'un d'autre que le joueur) : le même Veilleur, mêmes poses, mêmes temps, mêmes mains ; le buste un peu plus fin et une tresse qui sort de la capuche ---- */
  let FM=false,/* corps de lumière (l'esprit) : sa tresse est peinte plus claire, sinon l'or l'efface */FL=false;const FT={haut:.88,bas:.93,ep:.9,bras:.9,n:8,l:7.2,w:[4.3,3],cou:-1.2},FJ={n:6,l:6.8,w:[4,2.9]},LIEN=['#6b4527',OM],LIENJ=['#94735c','#ead7b4'];
  const natL=()=>JN?FJ:FT;
  function natInit(R){const F=natL(),p=[];for(let i=0;i<F.n;i++){const x=R[0]-i*2,y=R[1]+i*F.l;p.push([x,y,x,y])}return p}
  /* plus lourde que le drap : même vent, moins de prise ; elle repose sur le dos (dos : le repère du buste) */
  function natPas(p,R,t,v,fx,up,dos){const F=natL(),h1=1/60,h2=1/3600,n=p.length;
    for(let i=1;i<n;i++){const q=p[i],r=i/(n-1),e=p[i-1],w=i<n-1?p[i+1]:q,l=Math.hypot(w[0]-e[0],w[1]-e[1])||1,tx=(w[0]-e[0])/l,ty=(w[1]-e[1])/l,V=air(t-.16,r*.9,0,v),
        /* l'air de la cape, un temps après ; ronde et lourde, elle en prend moins, et le drap qui bouge sous elle l'entraîne */x=i/(n-1)*3,b=Math.min(2,x|0),K=dos.cp&&dos.cp[b],M=dos.cp&&dos.cp[b+1],cx=K?(K[0]-K[2])*(1-x+b)+(M[0]-M[2])*(x-b):0,cy=K?(K[1]-K[3])*(1-x+b)+(M[1]-M[3])*(x-b):0,
        rx=-V[0]*1.25-(q[0]-q[2])/h1,ry=-V[1]-(q[1]-q[3])/h1,z=(rx*ty-ry*tx)*2.6,vx=(q[0]-q[2])*dos.a,vy=(q[1]-q[3])*dos.a,ax=ty*z+fx*1.6+cx/h1*5*r,ay=980-tx*z-up*1.6+cy/h1*5*r;q[2]=q[0];q[3]=q[1];q[0]+=vx+ax*h2;q[1]+=vy+ay*h2}
    for(let k=0;k<5;k++){p[0][0]=R[0];p[0][1]=R[1];for(let i=1;i<n;i++){const u=p[i-1],q=p[i],dx=q[0]-u[0],dy=q[1]-u[1],d=Math.hypot(dx,dy)||1,e=(d-F.l)/d;if(i===1){q[0]-=dx*e;q[1]-=dy*e}else{u[0]+=dx*e*.5;u[1]+=dy*e*.5;q[0]-=dx*e*.5;q[1]-=dy*e*.5}}
      /* elle ne se plie pas en deux, et sort toujours de la capuche vers le bas */for(let i=2;i<n;i++){const u=p[i-2],q=p[i],dx=q[0]-u[0],dy=q[1]-u[1],d=Math.hypot(dx,dy)||1,m=F.l*1.93;if(d<m){const e=(m-d)/d*.5;u[0]-=dx*e;u[1]-=dy*e;q[0]+=dx*e;q[1]+=dy*e}}for(let i=4;i<n;i++){const u=p[i-4],q=p[i],dx=q[0]-u[0],dy=q[1]-u[1],d=Math.hypot(dx,dy)||1,m=F.l*3.6;if(d<m){const e=(m-d)/d*.5;u[0]-=dx*e;u[1]-=dy*e;q[0]+=dx*e;q[1]+=dy*e}}
      for(let i=1;i<4;i++){const a=dos.l(p[0]),b=dos.l(p[i]),y=a[1]+F.l*[0,.72,1,.9][i];if(b[1]<y){const w=dos.w([b[0],y]);p[i][0]=w[0];p[i][1]=w[1]}}
      for(let i=1;i<n;i++){const q=p[i],l=dos.l(q),m=(-16.5-Math.min(5,i*2.4))*dos.k;if(l[1]<-4&&l[0]>m){const w=dos.w([m,l[1]]);q[2]+=w[0]-q[0];q[3]+=w[1]-q[1];q[0]=w[0];q[1]=w[1]}if(q[1]>CSOL-2)q[1]=CSOL-2}}}
  /* sa racine suit la nuque (N, le cou ; rt, la tête ; k, part du profil), son dos est celui du buste (HP, ta) */
  function natVie(m,G,t,dt,wx,N,rt,HP,ta,k){const z=JN?1.13:1,rx=(JN?-14.6:-13.4)*z*k,ry=(JN?-3:-3.6)*z,R=[N[0]+rx*Math.cos(rt)-ry*Math.sin(rt),N[1]+rx*Math.sin(rt)+ry*Math.cos(rt)],ca=Math.cos(ta),sa=Math.sin(ta),
      dos={k,a:m.pan?.88:.985,cp:m.pan?null:m.cp,l:q=>{const x=q[0]-HP[0],y=q[1]-HP[1];return[x*ca+y*sa,-x*sa+y*ca]},w:q=>[HP[0]+q[0]*ca-q[1]*sa,HP[1]+q[0]*sa+q[1]*ca]};
    if(!m.nt||m.nt.length!==natL().n||(dt!==0&&Math.abs(wx-m.nx)>60)||dt<0||dt>.25){m.nt=natInit(R);for(let i=0;i<120;i++)natPas(m.nt,R,t-2+i/60,Math.min(2,G.vent),0,0,dos);m.na=0;m.nx=wx;m.ns=m.saut||0}
    else if(dt>0){const sh=wx-m.nx,av=(m.saut||0)-(m.ns||0);for(const p of m.nt){p[0]-=sh*.8;p[2]-=sh*.8;p[1]+=av*.16;p[3]+=av*.16}m.nx=wx;m.ns=m.saut||0;m.na=Math.min(.05,m.na+dt);while(m.na>=1/60-1e-6){natPas(m.nt,R,t,Math.min(2,G.vent),-G.cape*700,G.capeUp*700,dos);m.na-=1/60}}
    m.nt[0][0]=R[0];m.nt[0][1]=R[1]}
  const natDos=(t,vn,n)=>{const w=still()?0:Math.sin(t*1.9-.8)*2.4-vn*(7+4*Math.sin(t*5.3-.7)),P=[];for(let i=0;i<n;i++){const u=i/(n-1);P.push([.4+(w*1.5-3.5)*u*u,-85+u*53-Math.abs(vn)*5*u*u])}return P};
  /* la tresse, puis l'ombre que la capuche fait sur sa racine */
  const natDessin=(c,p,rim,dos)=>{const F=natL();if(dos){c.strokeStyle='rgba(4,5,24,.42)';c.lineWidth=8;c.lineCap='round';c.beginPath();crb(c,p.slice(0,-1).map(q=>[q[0]-2.6,q[1]]),1);c.stroke()}LB.natte(c,p,F.w[0],F.w[1],{n:F.n-1,pas:F.l*.98,lien:JN?LIENJ:LIEN,rim,clair:FL});const a=p[0],b=p[2],g=lin(c,a[0],a[1],b[0],b[1],[[0,'rgba(5,6,28,.8)'],[1,'rgba(5,6,28,0)']]);c.strokeStyle=g;c.lineWidth=F.w[0]*2.1;c.lineCap='butt';c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(p[1][0],p[1][1]);c.lineTo(b[0],b[1]);c.stroke()};
  function veilleur(c,G,m,t,dt,wx,rim,mL,far,baton){
    const HP=[2+G.q*26+G.hx,RG.hip+(1-G.iy)*105+G.by0+G.souffle*-.25],ta=G.q*.95+G.bu+m.tw,ca=Math.cos(ta),sa=Math.sin(ta),br=1+G.souffle*.006,
      /* la Veilleuse : épaules, puis taille ; tout ce qui s'y accroche suit */fx=y=>FM?FT.bas+(FT.haut-FT.bas)*cl(-y/40):1,
      T=q=>{const p=FM?[1.5+(q[0]-1.5)*fx(q[1]),q[1]]:q;return[HP[0]+p[0]*ca-p[1]*br*sa,HP[1]+p[0]*sa+p[1]*br*ca]},loc=(f,y)=>{c.save();c.translate(HP[0],HP[1]);c.rotate(ta);c.scale(1,br);if(FM){const k=fx(y||0);c.translate(1.5-1.5*k,0);c.scale(k,1)}f();c.restore()};
    const fN=[RG.pied[0]+G.pr,1.6+(G.yr||0)],fF=[RG.pied[1]+G.pv,G.yv||0],hN=[HP[0]-5,HP[1]+3],hF=[HP[0]+7,HP[1]+2];
    /* cape */
    const A=[T([-15,-40]),T([-10,-36]),T([-5,-30])];
    if(!m.cp||(dt!==0&&Math.abs(wx-m.wx)>60)||dt<0||dt>.25){m.cp=capeInit(A);for(let i=0;i<150;i++)capePas(m.cp,A,t-2.5+i/60,1,0,0);m.wx=wx;m.ac=0}
    else if(dt>0){const sh=wx-m.wx;if(sh)for(const p of m.cp){p[0]-=sh*.8;p[2]-=sh*.8}const av=(m.saut||0)-(m.sautA||0);if(av)for(const p of m.cp){p[1]+=av*.2;p[3]+=av*.2}CSOL=-1.5+(m.saut||0);CBORD=m.bord;CDOS=3;m.wx=wx;m.ac=Math.min(.05,m.ac+dt);while(m.ac>=1/60-1e-6){capePas(m.cp,A,t,Math.min(2,G.vent),-G.cape*900,G.capeUp*1500);if(m.sautS)LB.saut.cape(m.cp,A,m.sautS,CN,CL,CSOL);m.ac-=1/60}}
    if(FM)natVie(m,G,t,dt,wx,T([4,-42+FT.cou]),ta*.35+G.tete+m.hd,HP,ta,1);
    CSOL=-1.5;CBORD=-1e9;CDOS=1e9;m.sautA=m.saut;for(let j=0;j<3;j++){m.cp[j*CN][0]=A[j][0];m.cp[j*CN][1]=A[j][1]}
    /* ombres de contact */
    for(const [f,u] of[[fF,G.lv+(G.ov||0)],[fN,G.lr+(G.or||0)]]){c.fillStyle='rgba(0,0,0,'+.5*Math.max(0,1-(u+(m.air||0))/8)+')';c.beginPath();c.ellipse(f[0]+4,f[1]+.6,13,2.3,0,0,6.283);c.fill()}
    /* à terre : l'ombre s'étend sous le corps et la hampe */
    if(G.sol>0){const k=cl((RG.hip-HP[1])/-28),z=(x,rx,ry,a)=>{c.fillStyle='rgba(0,0,0,'+a*k+')';c.beginPath();c.ellipse(x,1.4,rx,ry,0,0,6.283);c.fill()};z(HP[0]+8,44,4.6,.26);z(HP[0]+10,30,3,.24);const b=cl(1+G.st[1]/60);z(G.st[0]+2,20,3.4,.42*b)}
    cape(c,m.cp,rim);
    const kF=jambe(c,hF,fF,G.lv,true,rim,G.av,m.sautS||G.sol>.5),kN=jambe(c,hN,fN,G.lr,false,rim,G.an,m.sautS||G.sol>.5);
    /* prise : la main de devant glisse sur la hampe si le bras est trop court ; en riposte elle recule vers le talon (cnt) */
    const an=Math.atan2(G.st[1]-G.sb[1],G.st[0]-G.sb[0]),ux=Math.cos(an),uy=Math.sin(an),SN=T(RG.sN),SF=T(RG.sF),long=(q,d)=>[q[0]+ux*d,q[1]+uy*d],
      tient=(S,q,R0)=>{const fx=S[0]-q[0],fy=S[1]-q[1];if(Math.hypot(fx,fy)<=R0)return q;const p=fx*ux+fy*uy,d2=fx*fx+fy*fy-p*p,k=d2<R0*R0?p-Math.sign(p)*Math.sqrt(R0*R0-d2):p;return long(q,k)};
    /* geste trop loin pour le bras : c'est le bâton qui vient à la main, jamais la main qui le quitte */
    let hN2=(far?SN:tient(SN,long(G.h,-68*G.cnt),RG.bN[0]+RG.bN[1]-1.5)).slice();{const ex=SN[0]-hN2[0],ey=SN[1]-hN2[1],d=Math.hypot(ex,ey),k=(d-RG.bN[0]-RG.bN[1]+1.5)/d;if(k>.001){const mv=p=>[p[0]+ex*k,p[1]+ey*k];hN2=mv(hN2);G=Object.assign({},G,{h:mv(G.h),sb:mv(G.sb),st:mv(G.st)})}}
    const pF=tient(SF,long(G.h,far?0:-21*(1-G.cnt)-27*G.cnt),38.5),fr=T(mL),k2=far?1:G.deux,hF2=[fr[0]+(pF[0]-fr[0])*k2,fr[1]+(pF[1]-fr[1])*k2];if(G.msol>0){hF2[0]+=(G.mxs-hF2[0])*G.msol;hF2[1]+=(G.mys-hF2[1])*G.msol}
    /* opt.libres : une main (n celle de devant, f celle du fond) quitte la hampe et va où on la pose ; kn, kf de 0 à 1 le chemin fait, pn, pf ses doigts, 0 ouverts à 1 fermés ; tient(c, main, avant-bras) ce que porte celle du fond */
    const ML=m.libres||{},Ln=ML.n&&ML.kn>0,Lf=ML.f&&ML.kf>0;for(const [h,v,k] of[[hN2,ML.n,ML.kn],[hF2,ML.f,ML.kf]])if(v&&k>0)for(const i of[0,1])h[i]+=(v[i]-h[i])*k;
    const BF=bras(c,SF,hF2,RG.bF,1,true,rim,-1,an,Lf?0:k2);m.mains=[null,BF.H];
    /* main du fond : la paume derrière la hampe, les doigts devant (plus bas) ; libre et presque toute sous la jupe, elle s'y fond, jamais un bout de doigt qui dépasse */
    if(Lf){if(ML.tient)ML.tient(c,BF.H,BF.u);MN.libre(c,BF.H,BF.u,ML.pf,{loin:1})}else if(k2>=.9)MN.prise(c,BF.H,an,BF.u,{loin:1,part:1});else{const v=cl((BF.H[0]-T([16,-5])[0]-3.5)/2.5);if(v>0){c.save();c.globalAlpha*=v;MN.libre(c,BF.H,BF.u,G.mf+(1-G.mf)*k2,{loin:1,sol:G.msol});c.restore()}}
    if(JN&&JN.main)JN.main(c,BF.H,BF.u);
    /* jupe de la tunique : suit les genoux */
    const w0=T([-12,-5]),w1=T([15,-5]),bas=Math.min(-5.5,Math.max(kN[1],kF[1])+1.5),xa=Math.min(kN[0]-10,HP[0]-14),xb=Math.max(kF[0]+7,HP[0]+15),sw=m.jx,gx=Math.max(w1[0]+3+sw*.2,kF[0]+13),gy=Math.min((w1[1]+bas)/2,kF[1]-4);
    const jup=()=>{c.beginPath();c.moveTo(w0[0],w0[1]);c.quadraticCurveTo(w0[0]-3+sw*.2,(w0[1]+bas)/2,xa+sw*.6,bas+1);c.quadraticCurveTo((xa*2+xb)/3+sw,bas+4.6,(xa+xb)/2+sw,bas+1);c.quadraticCurveTo((xa+xb*2)/3+sw,bas+4,xb+sw*.8,bas-2);c.quadraticCurveTo(gx,gy,w1[0],w1[1]);c.closePath()};
    jup();c.fillStyle=KP.rob;c.fill();c.save();c.clip();const jx=(k,y)=>[w0[0]+(w1[0]-w0[0])*k+((xa+(xb-xa)*k+sw)-(w0[0]+(w1[0]-w0[0])*k))*y,w0[1]+(bas+4-w0[1])*y],pan=(a,b,col)=>{const p=jx(a,0),q=jx(a,1),r=jx(b,1),s=jx(b,0);c.fillStyle=col;c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.lineTo(r[0],r[1]);c.lineTo(s[0],s[1]);c.fill()};
    c.beginPath();c.moveTo(xa+sw*.6-3,bas-1.4);c.quadraticCurveTo((xa*2+xb)/3+sw,bas+2.2,(xa+xb)/2+sw,bas-1.4);c.quadraticCurveTo((xa+xb*2)/3+sw,bas+1.6,xb+sw*.8+2,bas-4.4);or(c,JN?JN.jupe:'#dfb061',1.4);
    pan(-.2,.2,'rgba(5,6,28,.6)');pan(.27,.36,'rgba(112,130,216,.26)');pan(.36,.46,'rgba(5,6,28,.5)');pan(.6,1.4,'rgba(5,6,28,.34)');c.restore();
    /* bord avant de la jupe, à la lumière de la lanterne : une lisière qui naît et meurt en pointe */
    c.fillStyle='rgba(255,214,150,'+(.4+.45*rim)+')';c.beginPath();c.moveTo(w1[0],w1[1]+2);c.quadraticCurveTo(gx,gy,xb+sw*.8-.2,bas-2.4);c.quadraticCurveTo(gx-2.6,gy+.6,w1[0],w1[1]+2);c.fill();
    /* buste */
    loc(()=>{pc(c,FM?'M-13 -38Q-12.4 -18 -12.6 -3Q2 1 15.4 -3Q15.4 -18 17 -38Z':'M-13 -38Q-16 -20 -12.6 -3Q2 1 15.4 -3Q18.6 -20 17 -38Z',KP.rob,['M-16 -40H-5Q-8 -20 -5 0H-16Z','rgba(5,6,28,.55)','M14 -40H20V0H13Q16.6 -20 14 -40Z','rgba(5,6,28,.3)'])},-20);
    /* tabard : haut sur le buste, bas qui pend et suit avec retard */
    const p0=T([1,-34]),p1=T([15,-34]),q0=T([1.4,-2]),q1=T([15.6,-2]),tb=m.tx,yb=Math.min(-5.5,bas+4),b0=[q0[0]+tb*.9+(kF[0]-hF[0])*.45-1,yb-4],b1=[q1[0]+tb*.9+(kF[0]-hF[0])*.6+2,yb-6.5],bm=[(b0[0]+b1[0])/2+tb*.25,yb+4.5];
    const tab=()=>{c.beginPath();c.moveTo(p0[0],p0[1]);c.lineTo(q0[0],q0[1]);c.quadraticCurveTo(q0[0]+tb*.15,(q0[1]+b0[1])/2,b0[0],b0[1]);c.lineTo(bm[0],bm[1]);c.lineTo(b1[0],b1[1]);c.quadraticCurveTo(q1[0]+tb*.15+1,(q1[1]+b1[1])/2,q1[0],q1[1]);c.lineTo(p1[0],p1[1]);c.closePath()};
    tab();c.fillStyle=grad(c,'tab3',()=>lin(c,20,-84,4,-14,[[0,KP.cr0],[.5,'#e9d3b2'],[1,KP.cr1]]));c.fill();c.save();c.clip();
    c.fillStyle=KP.crS;c.beginPath();c.moveTo(p0[0]-2,p0[1]);c.lineTo(p0[0]+3.6,p0[1]);c.lineTo(q0[0]+3,q0[1]);c.lineTo(b0[0]+5,b0[1]+3);c.lineTo(b0[0]-3,b0[1]);c.lineTo(q0[0]-2,q0[1]);c.fill();
    c.beginPath();c.moveTo(q0[0]-2,q0[1]);c.lineTo(q1[0]+2,q1[1]);c.lineTo(q1[0]+2,q1[1]+5);c.lineTo(q0[0]-2,q0[1]+8);c.fill();
    c.strokeStyle='rgba(255,250,226,.75)';c.lineWidth=2.2;c.beginPath();c.moveTo(p1[0]-1.4,p1[1]);c.lineTo(q1[0]-1.4,q1[1]);c.quadraticCurveTo(q1[0]+tb*.15-.4,(q1[1]+b1[1])/2,b1[0]-1.4,b1[1]);c.stroke();const pt=panTab(q0,q1,b0,b1,bm,tb,1,0);orTab(c,b0,bm,b1);if(!JN)pt.plis(c);c.restore();
    /* l'emblème, tissé dans le pan */
    if(!JN)LB.tisse(c,EMB,pt.f,EMB);
    loc(()=>{if(JN)return JN.corde(c);
      /* ceinture et boucle */
      pc(c,'M-13.4 -8Q2 -3.6 16.4 -8L16 -2.4Q2 2.2 -13 -2.4Z',KP.cuir,['M-14 -8Q2 -3.6 17 -8L17 -6.4Q2 -2 -14 -6.4Z','rgba(255,206,150,.45)','M-14 -10H-6L-5 3H-14Z','rgba(14,5,16,.5)']);
      boucle(c,8.3,0)});
    /* col et mantelet */
    const mant=()=>loc(()=>{pc(c,'M-19.6 -30C-20.6 -42 -9 -48.6 4 -48.4C15 -48.8 22.6 -42 23 -33C19 -28.4 14.6 -29 11.4 -31.6C7 -24.6 -1 -21 -8 -22.6C-14.6 -23.6 -19 -26 -19.6 -30Z','#26307a',
        [MANT,'#dfb061','M-20 -30C-20 -42 -9 -49 4 -49L6 -44C-6 -44 -13 -38 -14 -28Z','rgba(126,144,232,.4)','M11 -49L25 -48V-30L11.4 -31C13 -36 13 -43 11 -49Z','rgba(6,7,30,.42)','M-8 -21C-4 -28 -3 -34 -4 -40L2 -40C3 -32 1 -26 -2 -21Z','rgba(6,7,30,.4)']);
      c.fillStyle='rgba(255,222,150,'+(.35+.5*rim)+')';c.fill(Pd('M13 -47.4C20.4 -44.4 23.4 -39.4 23 -33C21.9 -39 19.2 -43 13 -47.4Z'))},-40);
    if(JN)loc(()=>JN.mant(c,rim),-40);else mant();
    if(!JN)loc(()=>{agrafe(c,9.6,-36)},-40);
    if(FM)natDessin(c,m.nt,rim);
    /* tête */
    const N=T([4,-42+(FM?FT.cou:0)]),rt=ta*.35+G.tete+m.hd,capuchon=()=>{c.save();c.translate(N[0],N[1]);c.rotate(rt);(JN?JN.tete:tete)(c,rim,G.clin,G.flamme);if(G.vi>.01){c.globalAlpha*=G.vi;c.fillStyle='#7a3f1c';c.fill(Pd('M3 -22.8L20.6 -21.4L20 -16.6L15.6 -16.9L14.6 -4.8L12 -4.8L11.2 -17.2L4 -17.6Z'))}c.restore()};
    /* opt.visage 'main' (l'esprit) : le bâton ne bouge pas, seule la prise glisse vers son talon quand elle passerait devant la visière */
    if(m.sous&&!far){const V=[N[0]+12*Math.cos(rt)+15*Math.sin(rt),N[1]+12*Math.sin(rt)-15*Math.cos(rt)],x=G.sb[0]-G.st[0],y=G.sb[1]-G.st[1],n=Math.hypot(x,y)||1,w=1-ez(cl((Math.hypot(hN2[0]-V[0],hN2[1]-V[1])-6)/26));hN2=[hN2[0]+x/n*30*w,hN2[1]+y/n*30*w]}
    /* visage dégagé (opt.visage, quand il guide son esprit) : dès que l'avant-bras ou le bâton toucherait le capuchon, il passe par-dessus eux ; rien ne barre sa visière */
    const der=m.vis&&!far&&(()=>{const C=Math.cos(rt),S=Math.sin(rt),E=ik(SN,hN2,RG.bN[0],RG.bN[1],1),l=p=>{const x=p[0]-N[0],y=p[1]-N[1];return[(x*C+y*S-2)/19,(-x*S+y*C+19)/21]},touche=(a,b)=>{a=l(a);b=l(b);const dx=b[0]-a[0],dy=b[1]-a[1],k=Math.max(0,Math.min(1,-(a[0]*dx+a[1]*dy)/(dx*dx+dy*dy||1)));return Math.hypot(a[0]+dx*k,a[1]+dy*k)<1};return touche(E[0],E[1])||touche(G.sb,G.st)})();if(!der)capuchon();
    /* bâton ; doigts de la main du fond quand elle le tient ; bras de devant, qui passe devant tout */
    baton(G);if(k2>=.9&&!Lf)MN.prise(c,BF.H,an,BF.u,{loin:1,part:2});
    const B=bras(c,SN,far?T([-9+mL[0]*.2,8+mL[1]*.4]):hN2,RG.bN,1,false,rim*.8,far||Ln?1:-1);m.mains=[B.H,BF.H,[B.H[0]-B.u[0]*21,B.H[1]-B.u[1]*21]];if(far||Ln)MN.libre(c,B.H,B.u,Ln?ML.pn:G.mf);else MN.prise(c,B.H,an,B.u);if(der)capuchon();
    const ea=Math.atan2(B.E[1]-SN[1],B.E[0]-SN[0])-PI/2;c.save();c.translate(SN[0],SN[1]);c.rotate(ta+(ea-ta)*.24);if(FM)c.scale(FT.ep,FT.ep);if(JN){JN.ep(c,rim);c.restore();return}
    pc(c,'M-9.4 1C-9.6 9 -4 12.6 1 12.4C6 12 9 8 8.6 1Z',KP.acierS,['M-9.4 6C-6 12 4 13 9 5L9 14H-10Z','rgba(143,157,219,.25)',PLAT,orPlat(c)]);
    pc(c,'M-10.6 2.6C-12 -7 -5 -11.4 1 -11C8 -10.6 11.4 -4.6 10 2.4C6 7.6 -6 8 -10.6 2.6Z',KP.acier,['M-11 0C-12 -8 -5 -12 1 -11.6C4 -11.4 6 -10 7.6 -8C0 -9 -6 -6 -7.4 3Z','rgba(178,194,255,.55)','M-9 3C-3 5 5 4 10 -2L11 9H-9Z','rgba(6,7,30,.42)',DOME,orDome(c)]);
    tr(c,'M-10 -2C-9.6 -8 -4 -10.8 1 -10.4','rgba(200,212,255,.9)',1);tr(c,'M.6 -10.6C2.6 -6 2.4 -1 .4 5.6','rgba(6,7,30,.5)',1.1);tr(c,'M1.8 -10.4C3.8 -6 3.6 -1 1.6 5.4','rgba(200,212,255,.4)',.8);c.restore();
  }

  /* ==== demi-tour du Veilleur, 2.5D dessinée : trois dessins de chaque pièce (trois quarts, face, trois quarts opposé) et leurs poses intermédiaires ====
     La tête part d'abord, le bâton se lève et passe devant lui dans la même main, le buste puis le bassin suivent, les bottes se replacent une à une,
     la cape passe derrière lui et retombe. LB.watcherTour() : état du demi-tour d'un Veilleur ; LB.drawWatcherTour le dessine, face = 1 (droite) ou -1 (gauche). */
  const TV={a0:32,                             /* trois quarts de départ (degrés) ; l'arrivée est son symétrique */
    /* pièce : [retard, durée] (s) */
    tete:[0,.5],baton:[.04,.62],buste:[.08,.62],bassin:[.13,.6],pied1:[.1,.32],pied2:[.4,.32],cape:[.16,.78],
    fin:.94,leve:6,pas:5,                                          /* durée totale (s) ; levée du bâton, d'une botte (px) */
    pan:[1.15,9,.32],lampe:[.002,.25,11,.32],elan:38};            /* pans : retard, pulsation, amortissement ; lanterne : retard, maximum, pulsation, amortissement ; cape : élan */
  const TA0=TV.a0*PI/180,TC=Math.cos(TA0),TS=Math.sin(TA0);
  /* v (0 droite, 1 gauche) -> p = côté (1 à -1), q = part de la face, k = part du trois quarts, g = sens du dessin */
  const TT=v=>{const a=TA0+v*(PI-2*TA0),p=Math.cos(a)/TC,f=(Math.sin(a)-TS)/(1-TS),q=f/(Math.abs(p)+f);return{v,p,q,k:1-q,g:p<0?-1:1,s:Math.sin(a),c:Math.cos(a)}};
  const PZ=new Map(),lit=d=>{let a=PZ.get(d);if(!a){a=d.match(/[A-Za-z]|-?\d*\.?\d+/g).map(s=>/[A-Za-z]/.test(s)?s:+s);PZ.set(d,a)}return a};
  /* dessin intermédiaire entre deux tracés de même construction */
  const mf=(A,F,q)=>{if(q<=0)return Pd(A);const a=lit(A),f=lit(F),p=new Path2D();let i=0,y=0;const n=()=>{const v=a[i]+(f[i]-a[i])*q;i++;return v};
    while(i<a.length){const o=a[i];if(o!==f[i])throw Error('tracés différents : '+A+' / '+F);i++;
      if(o==='M'){const x=n();p.moveTo(x,y=n())}else if(o==='L'){const x=n();p.lineTo(x,y=n())}else if(o==='H')p.lineTo(n(),y);
      else if(o==='Q'){const b=[n(),n(),n()];p.quadraticCurveTo(b[0],b[1],b[2],y=n())}else if(o==='C'){const b=[n(),n(),n(),n(),n()];p.bezierCurveTo(b[0],b[1],b[2],b[3],b[4],y=n())}else p.closePath()}return p};
  const mc=(a,b,q)=>css(mixA(rgbOf(a),rgbOf(b),q));
  const fa=(c,p,col,al)=>{if(al<=.01)return;const g=c.globalAlpha;c.globalAlpha=g*Math.min(1,al);c.fillStyle=col;c.fill(p);c.globalAlpha=g};
  const sa_=(c,p,col,w,al)=>{if(al<=.01)return;const g=c.globalAlpha;c.globalAlpha=g*Math.min(1,al);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke(p);c.globalAlpha=g};
  /* pièce dessinée aussi de l'autre côté, d'autant plus qu'il est de face */
  const deux=(c,q,f)=>{f(1);if(q>.01){c.save();c.scale(-1,1);f(q);c.restore()}};
  /* ---- tête ---- */
  const HT={
    hood:[HOOD,'M-13 5C-19 -8 -19 -27 -11 -36C-5 -43 5 -43 11 -36C13.4 -33.3 15.1 -29.7 16.1 -25.6C18.5 -16.1 17.2 -4.1 13 5C7 8.6 -7 8.6 -13 5Z'],
    clair:['M-14 7C-20 -10 -18 -30 -6 -39C2 -44 13 -43.5 21 -36C12 -39 4 -37 0 -30C-5 -20 -4 -6 2 6Z','M-14 7C-20 -8 -20 -28 -11.5 -37C-5 -44.5 5 -44.5 11.5 -37C20 -28 20 -8 14 7C5 9 -5 9 -14 7Z'],
    lune:['M-15 -8C-17 -26 -9 -37 0 -41C8 -43 14 -42 19 -37C10 -40 1 -37 -4 -29C-8 -21 -9 -12 -8 -2Z','M-15 -14C-15 -28 -9 -38 0 -41C9 -38 15 -28 15 -14C13 -26 8 -34 0 -37C-8 -34 -13 -26 -15 -14Z'],
    pli:['M-3 -37C-10 -28 -11 -14 -7 4M3 -38C-4 -30 -5 -20 -3 -9','M-7 -38C-13.5 -29 -15 -14 -12 3M7 -38C13.5 -29 15 -14 12 3'],
    pliL:['M-4.6 -37C-11.6 -28 -12.6 -14 -8.6 4M1.6 -38.4C-5.6 -30 -6.6 -20 -4.6 -9','M-8.4 -37.6C-14.6 -29 -16.2 -14 -13.2 3M8.4 -37.6C14.6 -29 16.2 -14 13.2 3'],
    creux:['M3 -33C9 -37 16 -36.6 19.4 -33.4C22 -24 20.4 -9 14.6 .4C7 3 .6 -1 -.6 -9C-2.4 -19 -1 -28 3 -33Z','M-8 -33.4C-3 -37.6 3 -37.6 8 -33.4C13.2 -26 13 -9 6.8 .8C3 3.4 -3 3.4 -6.8 .8C-13 -9 -13.2 -26 -8 -33.4Z'],
    heaume:['M5.4 -30.6C10.6 -33.6 16 -33 18.6 -30C20.8 -21.6 19.4 -10 13.8 -1.6C8.4 -.6 3.8 -3.4 2.6 -9.6C1 -18 2 -26 5.4 -30.6Z','M-7.4 -30.8C-3 -33.8 3 -33.8 7.4 -30.8C11.8 -24 11.2 -9.6 5.8 -1.6C2.6 .2 -2.6 .2 -5.8 -1.6C-11.2 -9.6 -11.8 -24 -7.4 -30.8Z'],
    hd:['M13.4 -34L21 -31C22 -28 22 -26 21.6 -24.2L14 -25.4Z','M0 -35L11 -32C12 -29 12 -27 12 -24.4L0 -25.6Z'],
    hg:['M4 -30L13.4 -34L14 -25.4L2 -24.6Z','M-11 -32L0 -35L0 -25.6L-12 -24.4Z'],
    joue:['M15.6 -16L21.4 -16C20 -8 17 -3 13.6 -.8L14.6 -5Z','M4 -16L12 -16C11 -8 7 -2 2.4 .4L2.4 -5Z'],
    front:['M1 -25Q11 -26.6 22 -24.4L21.6 -22Q11 -24 1 -22.4Z','M-12 -24.6Q0 -26.6 12 -24.6L12 -22.4Q0 -24.2 -12 -22.4Z'],
    visT:['M3 -22.8L20.6 -21.4L20 -16.6L15.6 -16.9L14.6 -4.8L12 -4.8L11.2 -17.2L4 -17.6Z','M-9.4 -22.4L9.4 -22.4L8.7 -17L2 -17.1L1.4 -4.8L-1.4 -4.8L-2 -17.1L-8.7 -17Z'],
    visC:['M4.4 -21.4L19.6 -20.2L19.2 -18L14.4 -18.2L13.6 -6.4L12.8 -6.4L12.2 -18.4L5 -18.8Z','M-8 -21L8 -21L7.6 -18.5L1 -18.5L.45 -6.4L-.45 -6.4L-1 -18.5L-7.6 -18.5Z'],
    /* l'or du bord : un croissant sous le creux ; de face, son pendant arrive de l'autre côté */
    croi:[CROI,'M9.4 -34.2C3.6 -39.4 -3.6 -39.4 -9.4 -34.2C-15 -26 -14.6 -9 -7.6 1.6C-4 4.6 0 4.6 3 3.4C0 0 -4 -2 -7 -8C-9 -16 -9 -26 -6 -30C-3 -33 3 -33 9.4 -34.2Z'],
    croiD:['M19.6 -33C21.8 -25 20.4 -9 14.6 .9C14 1.2 13.4 1.6 12 2C13 0 15 -4 16 -10C18 -18 18 -26 19.6 -33Z','M9.4 -34.2C15 -26 14.6 -9 7.6 1.6C4 4.6 0 4.6 -3 3.4C0 0 4 -2 7 -8C9 -16 9 -26 9.4 -34.2Z'],
    chaud:['M4 -41.8Q14.8 -42.4 20.6 -35.4Q14 -40 4 -41.8Z','M-8 -39Q0 -43.2 8 -39Q0 -41.4 -8 -39Z'],
    bord:['M-15.4 -12C-16.6 -26 -9 -37 -1 -40.6','M-16.4 -12C-17 -26 -11 -36.4 -3 -40.6']};
  function teteT(c,rim,cl_,fl,q){const k=1-q,m=n=>mf(HT[n][0],HT[n][1],q),hood=m('hood');
    c.fillStyle=KP.cape1;c.fill(hood);c.save();c.clip(hood);fa(c,m('clair'),mc('#232c68','#1f2760',q),1);fa(c,m('lune'),'rgba(118,136,224,.42)',1);sa_(c,m('pli'),'rgba(5,6,26,.6)',2.4,1);sa_(c,m('pliL'),'rgba(150,168,246,.45)',1,1);c.restore();
    fa(c,m('croiD'),orTete(c),q*2.2);fa(c,m('croi'),orTete(c),1);
    fa(c,m('creux'),KP.nuit,1);
    const hm=m('heaume');c.fillStyle=lin(c,mx(1,0,q),-30,mx(19,0,q),mx(-6,-1,q),[[0,mc('#10153a','#2c376a',q)],[.55,'#26305f'],[1,mc('#3d4a80','#2c376a',q)]]);c.fill(hm);
    c.save();c.clip(hm);fa(c,Pd('M0 -17L6 -17C6 -9 8 -4 11 0L0 2Z'),'rgba(6,7,28,.6)',k*k);
    fa(c,m('hd'),mc('#56659f','#46548e',q),1);fa(c,m('hg'),mc('#2f3a70','#46548e',q),1);deux(c,q,a=>fa(c,m('joue'),mc('#465390','#3a4680',q),a));
    sa_(c,mf('M13.7 -34L14 -25.4','M0 -35L0 -25.6',q),'rgba(178,194,255,.55)',1,q);
    fa(c,m('front'),'rgba(6,7,28,.75)',1);c.fillStyle='rgba(8,9,32,.7)';for(const [a,b] of[[[7,-10],[-5.6,-10.4]],[[7.8,-6.6],[-4.6,-7]],[[16.8,-10.4],[5.6,-10.4]],[[16,-7],[4.6,-7]]]){c.beginPath();c.ellipse(mx(a[0],b[0],q),mx(a[1],b[1],q),.9,1.3,0,0,6.283);c.fill()}
    const g0=c.globalAlpha,vx=mx(12,0,q);c.globalAlpha=g0*(.75+.25*fl);c.translate(vx-12,0);c.fillStyle=grad(c,'lueurT',()=>{const g=c.createRadialGradient(12,-18,1,12,-17,14);g.addColorStop(0,'rgba(255,206,110,.62)');g.addColorStop(.5,'rgba(255,180,90,.2)');g.addColorStop(1,'rgba(255,170,80,0)');return g});c.fillRect(-4,-34,32,36);c.restore();
    const vt=m('visT');fa(c,vt,'#f6b64e',1);fa(c,m('visC'),'#fff4c6',1);if(cl_>.01)fa(c,vt,'#fffef0',cl_);
    fa(c,m('chaud'),'rgba(255,222,150,'+(.5+.5*rim)+')',mx(1,.55,q));
    deux(c,q,a=>sa_(c,m('bord'),'rgba(172,188,255,.85)',1.3,a*mx(1,.75,q)))}
  /* ---- jambe : la botte tourne par sa pointe, le genou vient vers nous ---- */
  function jambeT(c,h,f,up,lo,rim,P){const q=P.q,k=1-q,al=c.globalAlpha,g=P.g;c.save();c.scale(g,1);h=[h[0]*g,h[1]];f=[f[0]*g,f[1]];
    const F=[f[0],f[1]-7.5-up],a0=ik(h,F,RG.cu,RG.ti,-1),b0=ik(h,F,RG.cu,RG.ti,1)[0],e=a0[1],kn=[mx(a0[0][0],(a0[0][0]+b0[0])/2,q),mx(a0[0][1],(a0[0][1]+b0[1])/2,q)];
    membre(c,h,[(h[0]+kn[0])/2,(h[1]+kn[1])/2],kn,[7,6.4,5.4],mc(KP.braie,'#0f1230',lo),'rgba(3,3,18,'+.5*k+')','rgba(96,112,190,'+.25*k+')',-1);
    const ul=Math.hypot(e[0]-kn[0],e[1]-kn[1])||1,u=[(e[0]-kn[0])/ul,(e[1]-kn[1])/ul],n=[-u[1],u[0]],at=(d,w)=>[kn[0]+u[0]*d+n[0]*w,kn[1]+u[1]*d+n[1]*w],cu=mc(KP.cuir,'#3d2829',lo),a=at(2,6.2),b=at(2,-6.2),gg=at(12,mx(5.4,5,q)),d=at(12,mx(-4.6,-5,q)),w1=mx(-5,-4.8,q),y1=mx(1,0,q),w2=mx(4.6,4.8,q),y2=mx(-1,0,q);
    c.save();c.translate(e[0],e[1]);if(up>.1)c.rotate(.05*up*k);
    fa(c,mf('M-5 -6L-6.2 3Q-7 6 -6 7.6L13.6 7.6Q15 3.4 8.6 1.6Q4.6 .4 4.4 -6Z','M-4.9 -6L-5.6 0Q-7.8 5.4 -5.6 9.4L5.6 9.4Q7.8 5.4 5.6 0Q5.3 -3 4.9 -6Z',q),cu,1);
    fa(c,Pd('M4 -2Q5 .8 8.6 1.8Q14.2 3.6 13.8 5.4Q8 3 3.2 2.6Z'),'rgba(255,206,150,'+mx(.3+.2*rim,.2,lo)+')',k*k);
    fa(c,Pd('M-4.4 3Q-2.6 .4 0 .4Q2.6 .4 4.4 3Q0 5.6 -4.4 3Z'),'rgba(255,206,150,'+mx(.3+.2*rim,.2,lo)+')',q*q);
    fa(c,mf('M-6.7 5.7H14.3L13.7 8H-6.2Z','M-6.9 7.5H6.9L6 9.9H-6Z',q),'#150d18',1);fa(c,mf('M-6 1.4L-1 -.6L-.6 1.2L-6.3 3.4Z','M-5.7 -1.6L5.7 -1.6L5.8 .3L-5.8 .3Z',q),'#a5742f',mx(.9,.55,lo));c.restore();
    c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo(gg[0],gg[1],e[0]+w1,e[1]+y1);c.lineTo(e[0]+w2,e[1]+y2);c.quadraticCurveTo(d[0],d[1],b[0],b[1]);c.closePath();c.fillStyle=cu;c.fill();
    c.save();c.clip();const L=(s,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();if(s<0){c.moveTo(a[0],a[1]);c.quadraticCurveTo(gg[0],gg[1],e[0]+w1,e[1])}else{c.moveTo(b[0],b[1]);c.quadraticCurveTo(d[0],d[1],e[0]+w2,e[1])}c.stroke()};
    L(-1,'rgba(14,6,18,'+mx(.5,.3,q)+')',5.4);L(1,'rgba(14,6,18,'+.3*q+')',5.4);L(1,'rgba(255,206,150,'+mx(.26+.24*rim,.18,lo)*k+')',2.4);
    c.strokeStyle='rgba(20,8,16,.5)';c.lineWidth=1.1;c.beginPath();for(const v of[9,13,17]){const p=at(v,4),r=at(v+mx(1.6,0,q),mx(-3.5,-4,q));c.moveTo(p[0],p[1]);c.lineTo(r[0],r[1])}c.stroke();c.restore();
    c.save();c.translate(kn[0],kn[1]);c.rotate(Math.atan2(u[1],u[0])-PI/2);fa(c,mf('M-6.4 -4Q0 -8 6.8 -4.4Q8 1 4.6 5Q0 7.6 -4.8 5Q-7.8 1 -6.4 -4Z','M-6.6 -4.2Q0 -8 6.6 -4.2Q7.9 1 4.7 5Q0 7.6 -4.7 5Q-7.9 1 -6.6 -4.2Z',q),mc(KP.acier,'#262e56',lo),1);
    fa(c,mf('M.6 -6Q5 -6 6.8 -4.4Q8 1 4.6 5Q4 0 .6 -6Z','M-2.6 -5.4Q0 -6.6 2.6 -5.4Q3 1 0 4.4Q-3 1 -2.6 -5.4Z',q),'rgba(158,174,238,'+mx(.5,.22,lo)+')',1);fa(c,mf('M-5.6 4Q0 6.8 5.2 4.2Q0 8.8 -5.6 4Z','M-5.4 4.1Q0 6.8 5.4 4.1Q0 8.8 -5.4 4.1Z',q),lo>.5?OD:OM,1);c.restore();c.restore();c.globalAlpha=al;
    return[kn[0]*g,kn[1]]}
  /* ---- bras : coude trouvé dans la profondeur, puis ramené au dessin des deux trois quarts ---- */
  const v3=(S,H,la,lb,po)=>{const n=[H[0]-S[0],H[1]-S[1],H[2]-S[2]],d0=Math.hypot(n[0],n[1],n[2])||1,d=Math.min(d0,la+lb-.2);for(let i=0;i<3;i++)n[i]/=d0;const a=(la*la+d*d-lb*lb)/(2*d),h=Math.sqrt(Math.max(0,la*la-a*a)),z=po[0]*n[0]+po[1]*n[1]+po[2]*n[2],r=[po[0]-z*n[0],po[1]-z*n[1],po[2]-z*n[2]],l=Math.hypot(r[0],r[1],r[2])||1;return[S[0]+n[0]*a+r[0]/l*h,S[1]+n[1]*a+r[1]/l*h]};
  function brasT(c,S,E,Q,lo,rim,cote,k,an,kp){if(kp)Q=talon(E,Q,an,kp);const r=Math.hypot(Q[0]-E[0],Q[1]-E[1])||1,u=[(Q[0]-E[0])/r,(Q[1]-E[1])/r],n=[-u[1],u[0]],P=[Q[0]-u[0]*Math.min(7,r*.3),Q[1]-u[1]*Math.min(7,r*.3)];
    membre(c,S,E,P,FM?[5.8,5.3,4.2]:[6.6,6,4.6],mc('#273171','#1a2254',lo),'rgba(5,6,28,'+.5*k+')','rgba(124,142,228,'+mx(.5,.35,lo)*k+')',cote);
    const at=(d,w)=>[E[0]+u[0]*d+n[0]*w,E[1]+u[1]*d+n[1]*w],L=Math.max(5,r-7),a=at(L*.3,6.4),b=at(L*.3,-6.4),d=at(L,-4.4),e=at(L,4.4);
    c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(d[0],d[1]);c.lineTo(e[0],e[1]);c.closePath();c.fillStyle=KP.cuir;c.fill();c.save();c.clip();c.beginPath();for(const v of[.42,.9]){const p=at(L*v,7),q=at(L*v,-7);c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1])}or(c,OM,1.5);c.lineCap='butt';
    const o=cote>0?[b,d]:[a,e],hi=cote>0?[a,e]:[b,d];c.strokeStyle='rgba(16,6,18,'+.5*k+')';c.lineWidth=5;c.beginPath();c.moveTo(o[0][0],o[0][1]);c.lineTo(o[1][0],o[1][1]);c.stroke();c.strokeStyle='rgba(255,210,150,'+(.3+.35*rim)*k+')';c.lineWidth=2.4;c.beginPath();c.moveTo(hi[0][0],hi[0][1]);c.lineTo(hi[1][0],hi[1][1]);c.stroke();
    c.restore();return u}
  /* épaulière : z = 1 bras du bâton, -1 bras libre */
  function epaule(c,S,E,ta,z,sc,al){if(al<=.01)return;if(FM)sc*=FT.ep;const ea=Math.max(-1.3,Math.min(1.3,nr(Math.atan2(E[1]-S[1],(E[0]-S[0])*z)-PI/2)));c.save();c.globalAlpha*=al;c.translate(S[0],S[1]);c.scale(z*sc,sc);c.rotate(ta*z+(ea-ta*z)*.24);
    pc(c,'M-9.4 1C-9.6 9 -4 12.6 1 12.4C6 12 9 8 8.6 1Z',KP.acierS,['M-9.4 6C-6 12 4 13 9 5L9 14H-10Z','rgba(143,157,219,.25)',PLAT,orPlat(c)]);
    pc(c,'M-10.6 2.6C-12 -7 -5 -11.4 1 -11C8 -10.6 11.4 -4.6 10 2.4C6 7.6 -6 8 -10.6 2.6Z',KP.acier,['M-11 0C-12 -8 -5 -12 1 -11.6C4 -11.4 6 -10 7.6 -8C0 -9 -6 -6 -7.4 3Z','rgba(178,194,255,.55)','M-9 3C-3 5 5 4 10 -2L11 9H-9Z','rgba(6,7,30,.42)',DOME,orDome(c)]);
    tr(c,'M-10 -2C-9.6 -8 -4 -10.8 1 -10.4','rgba(200,212,255,.9)',1);tr(c,'M.6 -10.6C2.6 -6 2.4 -1 .4 5.6','rgba(6,7,30,.5)',1.1);tr(c,'M1.8 -10.4C3.8 -6 3.6 -1 1.6 5.4','rgba(200,212,255,.4)',.8);c.restore()}
  /* ---- lanterne qui tourne : les montants de la cage défilent, l'éclat du laiton glisse ; à l'arrivée elle retombe sur le dessin du jeu ---- */
  const lai=(c,x0,x1,A,q)=>{const n=A.length-1,g=c.createLinearGradient(x0,0,x1,0);for(let i=0;i<=n;i++){const a=A[i],b=A[n-i];g.addColorStop(a[0]+(1-b[0]-a[0])*q,mc(a[1],b[1],q))}return g};
  function lanterneT(c,x,y,g,col,ang,lamp,S){const l1=Math.max(0,Math.min(1,lamp)),gl=Math.max(0,g)*l1,A=rgbOf(col),D=W.lantern.dark,tone=a=>css(l1<1?mixA(D,a,l1):a),t=clk,w=(1-S.p)/2;c.save();c.translate(x,y);c.rotate(ang);
    {const R=(16+30*gl)*1.8,rg=c.createRadialGradient(0,0,2,0,0,R);rg.addColorStop(0,'rgba(255,245,215,'+(.35+.5*gl)*l1+')');rg.addColorStop(.3,'rgba(255,222,134,'+(.13+.25*gl)*l1+')');rg.addColorStop(.6,'rgba(255,206,96,'+(.07*gl)*l1+')');rg.addColorStop(1,'rgba(255,200,90,0)');c.fillStyle=rg;c.beginPath();c.arc(0,0,R,0,6.283);c.fill()}
    c.scale(.95,.95);const bi=f=>{f(1-w);c.save();c.scale(-1,1);f(w);c.restore()};
    const v=c.createRadialGradient(0,3,1,0,1,16);v.addColorStop(0,tone(mixA(A,[255,255,240],.75)));v.addColorStop(.45,tone(A));v.addColorStop(1,tone(mixA(A,[140,58,20],.5)));c.fillStyle=v;c.fill(Pd('M-10.6 -9H10.6L8.8 12H-8.8Z'));
    bi(a=>{fa(c,Pd('M-10.6 -9H-5.4L-4.6 12H-8.8Z'),'rgba(120,48,20,.3)',a);fa(c,Pd('M10.6 -9H5.4L4.6 12H8.8Z'),'rgba(120,48,20,.14)',a)});
    {const q=Math.sin(t*9)*1.1+Math.sin(t*15.7)*.5,h=1+.1*Math.sin(t*23)+.06*Math.sin(t*37),fl=(w,z,cc)=>{c.fillStyle=cc;c.beginPath();c.moveTo(q*z,11-19*h*z);c.bezierCurveTo(q*.4+2*w,11-12*z,5.4*w,11-7*z,4.4*w,11-2.4*z);c.quadraticCurveTo(0,13,-4.4*w,11-2.4*z);c.bezierCurveTo(-5.6*w,11-6.4*z,-1.6*w+q*.3,11-10*z,q*z,11-19*h*z);c.fill()};
      c.save();c.globalAlpha*=.4+.6*l1;fl(1.25,1.02,'rgba('+css(mixA(A,[255,150,50],.45)).slice(4,-1)+',.55)');fl(.92,.8,css(mixA(A,[255,248,214],.7)));fl(.5,.48,'#fffef4');const u=(t*.9)%1;c.globalAlpha*=1-u;c.fillStyle='#fff0b8';c.fillRect(2.2+Math.sin(t*5)*1.4,2-u*11,1.3,1.3);c.restore()}
    bi(a=>{fa(c,Pd('M-3.2 -7.4L-1.4 -7.4L-3 9L-4 9Z'),'rgba(255,255,240,.55)',a*(.35+.45*l1));fa(c,Pd('M8.8 -7L9.6 -7L8.4 5L7.8 5Z'),'rgba(255,255,240,.55)',a*(.35+.45*l1))});
    tr(c,'M-10.6 -9L-8.8 12M10.6 -9L8.8 12','#4b2c1b',2.3);
    /* cage à six pans : deux crans entre le départ et l'arrivée */
    {const po=[];for(let i=-3;i<=3;i++){const a=-S.v*2*PI/3+i*PI/3+PI/6;if(a>-PI/2-1e-6&&a<PI/2+1e-6)po.push(Math.sin(a))}po.sort((a,b)=>a-b);c.lineCap='round';c.strokeStyle='#5c381f';c.lineWidth=1.7;c.beginPath();for(const s of po){c.moveTo(s*9.8,-9);c.lineTo(s*8.4,12.4)}c.stroke();
      const e=[-1.03,...po.filter(s=>Math.abs(s)<.97),1.03];c.lineWidth=1.2;c.beginPath();for(let i=0;i<e.length-1;i++){const a=e[i]*9.8,b=e[i+1]*9.8,m=(a+b)/2;if(b-a<2)continue;c.moveTo(a,-3.8);c.quadraticCurveTo((a+m)/2-.3,-7.6,m,-8.7);c.quadraticCurveTo((b+m)/2+.3,-7.6,b,-3.8)}c.stroke();
      c.strokeStyle='rgba(255,226,154,.8)';c.lineWidth=.7;c.beginPath();for(const s of po){c.moveTo(s*9.8+.7,-8);c.lineTo(s*8.4+.7,12)}c.stroke()}
    LB.baton.tour(c,()=>LB.baton.toit(c),w);
    c.translate(0,20);c.rotate(-ang*1.5+Math.sin(clk*W.bell.f*.62)*W.bell.a*1.3*S.p);tr(c,'M0 0V3.4','#865a2d',1.1);LB.baton.tour(c,()=>LB.baton.cloche(c),w);
    c.fillStyle='#4a2f22';c.beginPath();c.arc(Math.sin(clk*W.bell.f*.62-.9)*1.6*S.p,14,1.5,0,6.283);c.fill();c.restore()}
  /* bâton : la crosse tourne sur elle-même (vue par la tranche au milieu, son trait garde son épaisseur) */
  function hampeT(c,sb,st,gl,col,sw,lamp,S){const a=Math.atan2(st[1]-sb[1],st[0]-sb[0]),L=Math.hypot(st[0]-sb[0],st[1]-sb[1]),lp=Math.min(1,lamp),w=(1-S.p)/2,X=-S.p,pz=d=>{const p=new Path2D();p.addPath(Pd(d),{a:X,b:0,c:0,d:1,e:0,f:0});return p};
    c.save();c.translate(st[0],st[1]);c.rotate(a+PI/2);c.lineCap='round';c.lineJoin='round';const cr=pz('M0 50C0 37 -20 34 -20.6 10C-21 -14 -15 -33 -2.4 -35.4C3 -36 4.4 -32 1.4 -30.6');
    c.fillStyle=lai(c,-3,3,[[0,'#2a1716'],[.45,'#6d4027'],[.8,'#9a6440'],[1,'#5a3422']],w);c.beginPath();c.moveTo(-2.7,L-6);c.lineTo(-2.1,46);c.lineTo(2.1,46);c.lineTo(2.7,L-6);c.closePath();c.fill();
    const g=S.g,g0=L-46,g1=Math.max(55,L-104);c.strokeStyle='rgba(28,12,12,.55)';c.lineWidth=.9;c.beginPath();for(let y=L-14;y>L-44;y-=5){c.moveTo(-2.6*g,y);c.quadraticCurveTo(0,y-1,2.5*g,y-4)}for(let y=60;y>50;y-=4){c.moveTo(-2*g,y);c.lineTo(2*g,y-2.4)}c.stroke();
    c.fillStyle=lai(c,-3.4,3.4,[[0,'#2f1a18'],[.5,'#7a4530'],[.85,'#a8694a'],[1,'#5a3022']],w);if(g0>g1)c.fillRect(-3.2,g1,6.4,g0-g1);c.strokeStyle='rgba(30,12,14,.6)';c.lineWidth=1;c.beginPath();for(let y=g0-2;y>g1+5;y-=6){c.moveTo(-3,y);c.lineTo(3,y-5);c.moveTo(3,y);c.lineTo(-3,y-5)}c.stroke();
    LB.baton.tour(c,()=>LB.baton.fut(c,L),w);
    /* de profil, la barre garde son épaisseur */sa_(c,cr,'#24130f',5,1);sa_(c,cr,'#9a6c36',4,1);c.save();c.scale(X,1);LB.baton.crosse(c,lp);c.restore();
    c.restore();const ti=nr(a+PI/2),k=.45+.55*ez((Math.abs(ti)-.4)/.6),an=ti*k+sw,H=[st[0]+Math.sin(ti)*31,st[1]-Math.cos(ti)*31],C=[H[0]-Math.sin(an)*31,H[1]+Math.cos(an)*31];lanterneT(c,C[0],C[1],gl,col,an,lamp,S);return C}
  /* ---- le Veilleur pendant le demi-tour : repère de l'écran, pieds en 0 ---- */
  const BU={buste:['M-13 -38Q-16 -20 -12.6 -3Q2 1 15.4 -3Q18.6 -20 17 -38Z','M-16.5 -38Q-17.5 -20 -14.2 -3Q0 1 14.2 -3Q17.5 -20 16.5 -38Z'],
    cein:['M-13.4 -8Q2 -3.6 16.4 -8L16 -2.4Q2 2.2 -13 -2.4Z','M-15.4 -8Q0 -3.6 15.4 -8L15 -2.4Q0 2.2 -15 -2.4Z'],ceinL:['M-14 -8Q2 -3.6 17 -8L17 -6.4Q2 -2 -14 -6.4Z','M-16 -8Q0 -3.6 16 -8L16 -6.4Q0 -2 -16 -6.4Z'],
    mant:['M-19.6 -30C-20.6 -42 -9 -48.6 4 -48.4C15 -48.8 22.6 -42 23 -33C19 -28.4 14.6 -29 11.4 -31.6C7 -24.6 -1 -21 -8 -22.6C-14.6 -23.6 -19 -26 -19.6 -30Z','M-22.4 -31C-22.4 -42 -12 -48.5 0 -48.5C12 -48.5 22.4 -42 22.4 -31C19 -25.4 14 -22.6 8 -23.2C4 -20.4 -4 -20.4 -8 -23.2C-14 -22.6 -19 -25.4 -22.4 -31Z'],
    gal:[MANT,'M-22.2 -32C-19 -25.6 -14 -23.4 -8 -23.9C-4 -21 4 -21 8 -23.9L8 -23.9C14 -23.4 19 -25.6 22.2 -32C19 -27.2 14 -25 8 -25.4L8 -25.4C4 -22.9 -4 -22.9 -8 -25.4C-14 -25 -19 -27.2 -22.2 -32Z']};
  function veilleurT(c,G,m,t,dt,rim,mL,tu,lum){
    const B=TT(tu.v.bassin),U=TT(tu.v.buste),H=TT(tu.v.tete),S=TT(tu.v.baton),C=TT(tu.v.cape),R=TT(tu.v.pD),L=TT(tu.v.pG),h1=Math.max(0,Math.min(.034,dt));
    /* retards : pans de tissu et lanterne, dans le repère de l'écran */
    const om=m.tp==null||!(dt>0)?0:(U.p-m.tp)/dt;m.tp=U.p;if(m.sj==null)m.sj=m.sjv=m.pl=m.plv=0;const sp=(x,v,tg,w,z)=>{for(let i=0;i<2;i++){m[v]+=((tg-m[x])*w*w-2*z*w*m[v])*h1/2;m[x]+=m[v]*h1/2}};
    sp('sj','sjv',-om*TV.pan[0],TV.pan[1],TV.pan[2]);const sj=m.sj;
    const hy=RG.hip+(1-G.iy)*105+G.by0-G.souffle*.25+tu.plie,HP=[(2+G.q*26)*B.p,hy],ta=(G.q*.95+m.tw)*U.p-om*.008,ca=Math.cos(ta),sa=Math.sin(ta),br=1+G.souffle*.006,
      fx=y=>FM?FT.bas+(FT.haut-FT.bas)*cl(-y/40):1,T=q=>{const p=FM?[q[0]*fx(q[1]),q[1]]:q;return[HP[0]+p[0]*ca-p[1]*br*sa,HP[1]+p[0]*sa+p[1]*br*ca]},X=(a,f)=>U.g*(a*U.k+f*U.q),TX=(a,f)=>T([X(a[0],f[0]),mx(a[1],f[1],U.q)]),loc=(f,y)=>{c.save();c.translate(HP[0],HP[1]);c.rotate(ta);c.scale(U.g*fx(y||0),br);f();c.restore()};
    /* repère du trois quarts, pour les prises */
    const hp0=[2+G.q*26,hy],t0=G.q*.95+m.tw,c0=Math.cos(t0),s0=Math.sin(t0),T0=p=>[hp0[0]+p[0]*c0-p[1]*br*s0,hp0[1]+p[0]*s0+p[1]*br*c0];
    /* bottes et hanches : D bras du bâton (droite du Veilleur), G l'autre */
    const fD=[mx(RG.pied[0]+G.pr,-RG.pied[1]-G.pv,R.v)-2*Math.sin(PI*R.v),mx(1.6,0,R.v)],fG=[mx(RG.pied[1]+G.pv,-RG.pied[0]-G.pr,L.v)+2*Math.sin(PI*L.v),mx(0,1.6,L.v)],hD=[HP[0]+mx(-5,-7,B.v)-B.q,HP[1]+mx(3,2,B.v)],hG=[HP[0]+mx(7,5,B.v)+B.q,HP[1]+mx(2,3,B.v)];
    /* cape : deux pans de tissu, celui qu'il quitte se range derrière lui, l'autre s'ouvre ; doublure de face */
    const anc=z=>{const p=U.p*z,x=(a,f,b)=>p>=0?a*U.k+f*U.q:b*U.k+f*U.q;return[[x(15,17,9),-40],[x(10,12,5),-37],[x(5,6,2),-32]].map(([a,y])=>{const q=T([-a*z,y]);return[q[0]*z,q[1]]})},
      pas=(p,z)=>{if(dt>0){m['a'+z]=Math.min(.05,(m['a'+z]||0)+dt);while(m['a'+z]>=1/60-1e-6){capePas(p,A[z],t,Math.min(2,G.vent),-G.cape*900-Math.abs(om)*TV.elan*(z===tu.dir?1:.35),G.capeUp*1500);m['a'+z]-=1/60}}for(let j=0;j<3;j++){p[j*CN][0]=A[z][j][0];p[j*CN][1]=A[z][j][1]}},A={};
    A[1]=anc(1);A[-1]=anc(-1);
    for(const z of[1,-1])if(!m.pan[z]){const p=m.pan[z]=capeInit(A[z]);for(let i=0;i<90;i++)capePas(p,A[z],t-1.5+i/60,.6,120,0)}
    pas(m.pan[1],1);pas(m.pan[-1],-1);
    const ouv=z=>ez((C.p*z+.8)/1.7),range=z=>{const w=ouv(z),p=m.pan[z];return p.map((a,n)=>{const j=n/CN|0,i=n%CN,r=i/(CN-1),o=A[z][j];return[mx(mx(o[0],-10+j*3.4,Math.min(1,r*2)),a[0],w),mx(mx(o[1],-9,r),a[1],w)]})},w1=ouv(1),w2=ouv(-1);
    for(const [f,u] of[[fD,tu.lD],[fG,tu.lG]]){c.fillStyle='rgba(0,0,0,'+.5*Math.max(0,1-u/9)+')';c.beginPath();c.ellipse(f[0]+4*(f===fD?R.p:L.p),f[1]+.6,mx(13,10,(f===fD?R:L).q),mx(2.3,3,(f===fD?R:L).q),0,0,6.283);c.fill()}
    {const P1=range(1),P2=range(-1),e=C.q;if(w1>.02&&w2>.02){c.fillStyle='#0b0e2c';c.beginPath();crb(c,P1.slice(2*CN),1);crb(c,P2.slice(2*CN).reverse().map(a=>[-a[0],a[1]]),0);c.closePath();c.fill()}
      const un=z=>{if((z>0?w1:w2)<.02)return;c.save();c.scale(z,1);cape(c,z>0?P1:P2,rim,e);c.restore()};un(C.p>=0?-1:1);un(C.p>=0?1:-1)}
    /* la tresse, du côté où il regarde ; elle passe derrière lui quand il nous fait face : le mantelet la cache peu à peu */
    const tresse=dv=>{if(!FM)return;const g=U.g;c.save();c.scale(g,1);if(dv){const x=HP[0]*g+mx(-24,4,ez((U.k-.35)/.6));c.beginPath();c.rect(x-140,-190,140,200);c.clip()}natDessin(c,m.nt,rim);c.restore()};
    if(FM){const g=U.g,n=T([4*U.p,-42+FT.cou]);if(g!==m.ng){if(m.ng&&m.nt)for(const p of m.nt){p[0]*=-1;p[2]*=-1}m.ng=g}if(m.nx==null)m.nx=0;natVie(m,G,t,dt,m.nx,[n[0]*g,n[1]],(ta*.35+(G.tete+m.hd)*H.p)*g,[HP[0]*g,HP[1]],ta*g,U.k);tresse(0)}
    const jD=()=>jambeT(c,hD,fD,G.lr*R.k+tu.lD,R.v,rim,R),jG=()=>jambeT(c,hG,fG,G.lv*L.k+tu.lG,1-L.v,rim,L);let kD,kG;if(B.p>0){kG=jG();kD=jD()}else{kD=jD();kG=jG()}
    /* bâton : même main, il passe devant lui */
    const zS=(S.s-TS)/(1-TS),bp=p=>[p[0]*S.p,p[1]+zS*3-tu.lS],sb=bp(G.sb),st=bp(G.st);st[0]+=tu.dir*tu.lS*.9;const an=Math.atan2(st[1]-sb[1],st[0]-sb[0]),ux=Math.cos(an),uy=Math.sin(an);
    {const e=[st[0]-ux*W.appui.baton,st[1]-uy*W.appui.baton];sb[0]=e[0];sb[1]=e[1]}
    const a0=Math.atan2(G.st[1]-G.sb[1],G.st[0]-G.sb[0]),vx=Math.cos(a0),vy=Math.sin(a0),pr=(Q,R0)=>{const fx=Q[0]-G.h[0],fy=Q[1]-G.h[1];if(Math.hypot(fx,fy)<=R0)return 0;const p=fx*vx+fy*vy,d2=fx*fx+fy*fy-p*p;return d2<R0*R0?p-Math.sign(p)*Math.sqrt(R0*R0-d2):p},
      dl=Math.hypot(G.h[0]-G.sb[0],G.h[1]-G.sb[1])+mx(pr(T0(RG.sN),51),pr(T0(RG.sF),38.5),S.v),hD2=[sb[0]+ux*dl,sb[1]+uy*dl];
    /* bras du bâton */
    const p=U.p,SD=T([-(p>=0?9:15)*U.k-17*U.q,-36]),SG=T([(p>=0?15:9)*U.k+17*U.q,-36]),la=mx(27,20,U.v),lb=mx(25.5,20,U.v),fin=ez((Math.abs(p)-.45)/.55);
    let E=v3([SD[0],SD[1],18*U.c],[hD2[0],hD2[1],16+30*zS],26,25,[-.75,1,-.2]);{const e=ik(SD,hD2,la,lb,p>=0?1:-1)[0];E=mx2(E,e,fin)}
    /* bras libre */
    const pF0=[G.h[0]-vx*21*(1-G.cnt),G.h[1]-vy*21*(1-G.cnt)],l0=[mL[0],mL[1]],lF=[25.5,1+(mL[1]-2)*.7],lE=[9-mL[0]*.2,8+mL[1]*.4],le=p>=0?l0:lE;
    let hG2=T([le[0]*U.k+lF[0]*U.q+sj*.35,le[1]*U.k+lF[1]*U.q]);const k2=G.deux*ez(1-tu.v.baton*4);if(k2>0)hG2=mx2(hG2,pF0,k2);
    const ga=mx(20,27,U.v),gb=mx(20,25.5,U.v),g1=ik(SG,hG2,ga,gb,1),g2=ik(SG,hG2,ga,gb,-1),EG=mx2(g1[0],g2[0],ez(1-Math.max(0,p)));hG2=g1[1];
    let uG=null,uD=null;const brG=()=>{const u=brasT(c,SG,EG,hG2,mx(1,0,U.v),rim*mx(1,.8,U.v),-1,mx(.45,1,U.k),an,k2);uG=u;if(k2>=.9)MN.prise(c,hG2,an,u,{loin:1,part:1});else MN.libre(c,hG2,u,G.mf+(1-G.mf)*k2,p>=0?{loin:1}:{mir:1})},
      brD=()=>{uD=brasT(c,SD,E,hD2,U.v,rim*mx(.8,1,U.v),p>=0?-1:1,mx(.45,1,U.k))};
    const Gdev=p<.12,Ddev=p>-.12;if(!Gdev)brG();if(!Ddev)brD();
    /* jupe : du genou gauche au genou droit de l'écran */
    {const g=B.g,k=B.k,q=B.q,KA=g>0?kD:[-kG[0],kG[1]],KB=g>0?kG:[-kD[0],kD[1]],TT0=a=>{const r=T([a[0]*g,a[1]]);return[r[0]*g,r[1]]},w0=TT0([-12*k-14*q,-5]),w1=TT0([15*k+14*q,-5]),hx=HP[0]*g,bas=Math.min(-5.5,Math.max(KA[1],KB[1])+1.5),xa=Math.min(KA[0]-mx(10,9,q),hx-mx(14,16.5,q)),xb=Math.max(KB[0]+mx(7,9,q),hx+mx(15,16.5,q)),sw=m.jx*k+sj*g*.8,
      gx=mx(Math.max(w1[0]+3+sw*.2,KB[0]+13),w1[0]+4+sw*.2,q),gy=mx(Math.min((w1[1]+bas)/2,KB[1]-4),(w1[1]+bas)/2,q);
      c.save();c.scale(g,1);const by=mx(-2,1,q),jup=()=>{c.beginPath();c.moveTo(w0[0],w0[1]);c.quadraticCurveTo(w0[0]-mx(3,4,q)+sw*.2,(w0[1]+bas)/2,xa+sw*.7,bas+1);c.quadraticCurveTo((xa*2+xb)/3+sw,bas+4.6,(xa+xb)/2+sw,bas+1);c.quadraticCurveTo((xa+xb*2)/3+sw,bas+mx(4,4.6,q),xb+sw*.8,bas+by);c.quadraticCurveTo(gx,gy,w1[0],w1[1]);c.closePath()};
      jup();c.fillStyle=KP.rob;c.fill();c.save();c.clip();const jx=(k,y)=>[w0[0]+(w1[0]-w0[0])*k+((xa+(xb-xa)*k+sw)-(w0[0]+(w1[0]-w0[0])*k))*y,w0[1]+(bas+5-w0[1])*y],pan=(a,b,col,al)=>{if(al<.01)return;const p=jx(a,0),q=jx(a,1),r=jx(b,1),s=jx(b,0);c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.lineTo(r[0],r[1]);c.lineTo(s[0],s[1]);c.closePath();const ga=c.globalAlpha;c.globalAlpha=ga*al;c.fillStyle=col;c.fill();c.globalAlpha=ga};
      const D1='rgba(5,6,28,.6)',L1='rgba(112,130,216,.26)';c.beginPath();c.moveTo(xa+sw*.7-3,bas-1.4);c.quadraticCurveTo((xa*2+xb)/3+sw,bas+2.2,(xa+xb)/2+sw,bas-1.4);c.quadraticCurveTo((xa+xb*2)/3+sw,bas+mx(1.6,2.2,q),xb+sw*.8+2,bas+mx(-4.4,-1.4,q));or(c,'#dfb061',1.4);pan(-.3,mx(.2,.1,q),D1,1);pan(mx(.27,.12,q),mx(.36,.2,q),L1,1);pan(mx(.36,.2,q),mx(.46,.28,q),'rgba(5,6,28,.5)',1);pan(mx(.6,.9,q),1.4,'rgba(5,6,28,'+mx(.34,.6,q)+')',1);pan(.8,.88,L1,q);pan(.72,.8,'rgba(5,6,28,.5)',q);c.restore();
      c.fillStyle='rgba(255,214,150,'+(.4+.45*rim)*k+')';c.beginPath();c.moveTo(w1[0],w1[1]+2);c.quadraticCurveTo(gx,gy,xb+sw*.8-.2,bas+mx(-2.4,1,q));c.quadraticCurveTo(gx-2.6,gy+.6,w1[0],w1[1]+2);c.fill();
      c.restore();tu.bas=bas}
    const q=U.q,k=U.k,mu=n=>mf(BU[n][0],BU[n][1],q);
    loc(()=>{const b=mu('buste');c.fillStyle=KP.rob;c.fill(b);c.save();c.clip(b);fa(c,Pd('M-16 -40H-5Q-8 -20 -5 0H-16Z'),'rgba(5,6,28,.55)',k);fa(c,Pd('M14 -40H20V0H13Q16.6 -20 14 -40Z'),'rgba(5,6,28,.3)',k);fa(c,Pd('M-20 -40H-10Q-12 -20 -10 0H-20ZM20 -40H10Q12 -20 10 0H20Z'),'rgba(5,6,28,.45)',q);c.restore()},-20);
    /* tabard */
    {const g=U.g,p0=TX([1,-34],[-8,-34]),p1=TX([15,-34],[8,-34]),q0=TX([1.4,-2],[-8,-2]),q1=TX([15.6,-2],[8,-2]),tb=m.tx*U.p+sj,yb=Math.min(-5.5,tu.bas+4),dk=(p>0?kG[0]-hG[0]:kD[0]-hD[0])*k,b0=[q0[0]+tb*.9+dk*.45-g,yb-mx(4,5,q)],b1=[q1[0]+tb*.9+dk*.6+g*mx(2,1,q),yb-mx(6.5,5,q)],bm=[(b0[0]+b1[0])/2+tb*.25,yb+4.5];
      c.beginPath();c.moveTo(p0[0],p0[1]);c.lineTo(q0[0],q0[1]);c.quadraticCurveTo(q0[0]+tb*.15,(q0[1]+b0[1])/2,b0[0],b0[1]);c.lineTo(bm[0],bm[1]);c.lineTo(b1[0],b1[1]);c.quadraticCurveTo(q1[0]+tb*.15+g,(q1[1]+b1[1])/2,q1[0],q1[1]);c.lineTo(p1[0],p1[1]);c.closePath();
      c.fillStyle=lin(c,g*mx(20,0,q),-84,g*mx(4,0,q),-14,[[0,KP.cr0],[.5,'#e9d3b2'],[1,KP.cr1]]);c.fill();c.save();c.clip();
      const omb=(a,b,d,s,al)=>{const x=g*s,ga=c.globalAlpha;c.globalAlpha=ga*al;c.fillStyle=KP.crS;c.beginPath();c.moveTo(a[0]-2*x,a[1]);c.lineTo(a[0]+3.6*x,a[1]);c.lineTo(b[0]+3*x,b[1]);c.lineTo(d[0]+5*x,d[1]+3);c.lineTo(d[0]-3*x,d[1]);c.lineTo(b[0]-2*x,b[1]);c.fill();c.globalAlpha=ga};omb(p0,q0,b0,1,mx(1,.7,q));if(q>.02)omb(p1,q1,b1,-1,.7*q);
      c.fillStyle=KP.crS;c.beginPath();c.moveTo(q0[0]-2*g,q0[1]);c.lineTo(q1[0]+2*g,q1[1]);c.lineTo(q1[0]+2*g,q1[1]+mx(5,6.5,q));c.lineTo(q0[0]-2*g,q0[1]+mx(8,6.5,q));c.fill();
      c.strokeStyle='rgba(255,250,226,'+.75*k+')';c.lineWidth=2.2;c.beginPath();c.moveTo(p1[0]-1.4*g,p1[1]);c.lineTo(q1[0]-1.4*g,q1[1]);c.quadraticCurveTo(q1[0]+tb*.15-.4*g,(q1[1]+b1[1])/2,b1[0]-1.4*g,b1[1]);c.stroke();const pt=panTab(q0,q1,b0,b1,bm,tb,g,q);orTab(c,b0,bm,b1);pt.plis(c);c.restore();
      LB.tisse(c,EMB,pt.f,EMB)}
    loc(()=>{const b=mu('cein');c.fillStyle=KP.cuir;c.fill(b);c.save();c.clip(b);fa(c,mu('ceinL'),'rgba(255,206,150,.45)',1);fa(c,Pd('M-14 -10H-6L-5 3H-14Z'),'rgba(14,5,16,.5)',k);fa(c,Pd('M-17 -10H-11L-10 3H-17ZM17 -10H11L10 3H17Z'),'rgba(14,5,16,.4)',q);c.restore();
      boucle(c,mx(8.3,0,q),q*1.4)});
    /* épaulière du côté lointain, sous le mantelet */
    if(!Ddev)epaule(c,SD,E,ta,1,1-.42*k,cl(q*5));if(!Gdev)epaule(c,SG,EG,ta,-1,1-.42*k,cl(q*5));
    loc(()=>{const b=mu('mant');c.fillStyle='#26307a';c.fill(b);c.save();c.clip(b);fa(c,mu('gal'),'#dfb061',1);fa(c,Pd('M-20 -30C-20 -42 -9 -49 4 -49L6 -44C-6 -44 -13 -38 -14 -28Z'),'rgba(126,144,232,.4)',k);fa(c,Pd('M11 -49L25 -48V-30L11.4 -31C13 -36 13 -43 11 -49Z'),'rgba(6,7,30,.42)',k);fa(c,Pd('M-8 -21C-4 -28 -3 -34 -4 -40L2 -40C3 -32 1 -26 -2 -21Z'),'rgba(6,7,30,.4)',k);
      fa(c,Pd('M-23 -30C-22 -42 -13 -48 -7 -49L-9 -44C-15 -41 -18 -36 -18 -29ZM23 -30C22 -42 13 -48 7 -49L9 -44C15 -41 18 -36 18 -29Z'),'rgba(126,144,232,.32)',q);fa(c,Pd('M-11 -50Q-9 -31 0 -29Q9 -31 11 -50Z'),'rgba(6,7,30,.5)',q);c.restore();
      fa(c,Pd('M13 -47.4C20.4 -44.4 23.4 -39.4 23 -33C21.9 -39 19.2 -43 13 -47.4Z'),'rgba(255,222,150,'+(.35+.5*rim)+')',k*k);
      const bx=mx(9.6,0,q),by=mx(-36,-28.5,q);agrafe(c,bx,by)},-40);
    tresse(1);
    /* tête : elle part la première et tourne sur le cou */
    {const N=T([4*U.p,-42+(FM?FT.cou:0)]);c.save();c.translate(N[0]+(H.p-U.p)*2,N[1]+tu.plie*.2);c.rotate(ta*.35+(G.tete+m.hd)*H.p+(H.p-U.p)*.05);c.scale(H.g,1);teteT(c,rim,G.clin,G.flamme,H.q);c.restore()}
    /* lanterne : elle traîne derrière le geste */
    {const x=st[0],v=m.lx0==null||!(dt>0)?0:(x-m.lx0)/dt;m.lx0=x;sp('pl','plv',Math.max(-TV.lampe[1],Math.min(TV.lampe[1],v*TV.lampe[0])),TV.lampe[2],TV.lampe[3])}
    const LC=hampeT(c,sb,st,lum.gl,lum.col,G.lampe*S.p+m.pl,lum.lamp,S);
    if(k2>=.9&&uG)MN.prise(c,hG2,an,uG,{loin:1,part:2});
    /* main du bâton : de trois quarts on voit son dos ; il passe de l'autre côté, on voit la paume ; de face, elle est de bout, plus étroite */
    const prD=()=>MN.prise(c,hD2,an,uD,p>=0?{kx:mx(.72,1,ez(p/.5))}:{loin:1,mir:1,kx:mx(.72,1,ez(-p/.5))});if(!Ddev)prD();else{brD();prD();epaule(c,SD,E,ta,1,p<0?1-.42*k:1,1)}
    if(Gdev){brG();epaule(c,SG,EG,ta,-1,p>0?1-.42*k:1,p>0?cl(q*5):1)}
    return LC}
  /* ---- état : va(face, t) demande un sens ; chaque pièce part de là où elle est, donc un demi-tour peut être repris en route ---- */
  const TP=['tete','baton','buste','bassin','pD','pG','cape'];
  LB.watcherTour=face=>{const N={face:face||1,dir:face||1,t0:-9,on:false,v:{},p:face||1,lD:0,lG:0,lS:0,plie:0},b={},vit={};for(const n of TP){N.v[n]=face<0?1:0;b[n]=N.v[n];vit[n]=0}
    const r0={lD:0,lG:0,lS:0,plie:0},cfg=n=>n==='pD'?(N.dir<0?TV.pied1:TV.pied2):n==='pG'?(N.dir<0?TV.pied2:TV.pied1):TV[n],
      /* quintique : part avec la vitesse du geste interrompu, arrive arrêtée ; une pièce déjà lancée n'attend pas */
      val=(n,t)=>{const [d0,D]=cfg(n),d=vit[n]?0:d0,x1=N.dir<0?1:0,u=cl((t-N.t0-d)/D),u3=u*u*u;return cl(b[n]+(x1-b[n])*u3*(10-15*u+6*u*u)+vit[n]*D*(u-u3*(6-8*u+3*u*u)))};
    N.at=t=>{if(!N.on)return false;const e=t-N.t0;if(e>=TV.fin||e<-.01){N.on=false;for(const n of TP)N.v[n]=N.dir<0?1:0;N.p=N.dir;N.lD=N.lG=N.lS=N.plie=0;N.fini=true;return false}
      for(const n of TP)N.v[n]=val(n,t);const pas=n=>{const [d,D]=cfg(n);return TV.pas*Math.sin(PI*cl((e-d)/D))*Math.min(1,Math.abs((N.dir<0?1:0)-b[n])*2.5)},A=Math.min(1,Math.abs((N.dir<0?1:0)-b.baton)*2.5),u=cl((e-TV.baton[0])/TV.baton[1]);
      N.lD=pas('pD');N.lG=pas('pG');N.lS=TV.leve*A*Math.pow(Math.sin(PI*u),1.2);N.plie=2.2*A*Math.sin(PI*cl(e/.75));{const z=1-ez(e/.22);if(z>0)for(const n in r0)N[n]+=r0[n]*z}N.p=TT(N.v.baton).p;return true};
    N.va=(f,t)=>{if(f===N.dir)return;if(still()){N.dir=N.face=f;N.on=false;N.p=f;for(const n of TP)N.v[n]=f<0?1:0;return}
      const en=N.at(t),v={};if(en)for(const n of TP)v[n]=(N.v[n]-val(n,t-.008))/.008;for(const n of TP){b[n]=N.v[n];vit[n]=v[n]||0}for(const n in r0)r0[n]=en?N[n]:0;N.dir=f;N.t0=t;N.neuf=!N.on;N.on=true};
    return N};
  /* x, y = pieds ; k = échelle ; N = LB.watcherTour ; même retour que LB.drawWatcher. Hors du demi-tour : le dessin du jeu, inchangé */
  LB.drawWatcherTour=(c,x,y,k,N,pose,t,opt)=>{const on=N.at(t),f=on?1:N.dir;c.save();c.translate(x,y);c.scale(f*k,k);const r=LB.drawWatcher(c,0,0,pose,t,Object.assign({},opt,on||N.fini?{tour:N}:{},{far:!on&&f<0}));c.restore();return{lx:x+r.lx*f*k,ly:y+r.ly*k,shake:r.shake}};

  /* ==== de dos à trois quarts : il pivote sur ses bottes, 2.5D dessinée. Chaque pièce a ses dessins clés (dos, trois quarts dos, profil, trois quarts) et ses poses intermédiaires ;
     ce qui est posé sur un volume (plis de la cape, couture du capuchon, visière, tabard, boucle) glisse autour de lui et passe derrière. Cap en degrés : 0 de dos, 90 de profil, VO.a1 la garde du jeu. ==== */
  const VO={a1:122,ordre:108,d:1.9,
    /* pièce : [retard, durée] (part de la durée totale) */
    tete:[0,.62],baton:[.1,.62],buste:[.08,.64],bassin:[.15,.62],pD:[.14,.34],pG:[.46,.34],cape:[.2,.76],leve:9,pas:6};
  LB.WATCHER_VOLTE=VO;
  /* passe par des clés [cap, valeurs], sans à-coup */
  const cle=(a,K)=>{const n=K.length;if(a<=K[0][0])return K[0][1];if(a>=K[n-1][0])return K[n-1][1];let i=0;while(K[i+1][0]<a)i++;const [x0,p]=K[i],[x1,q]=K[i+1],h=x1-x0,u=(a-x0)/h,A=K[i-1],B=K[i+2],u2=u*u,u3=u2*u;
    return p.map((v,j)=>{const s=(q[j]-v)/h,m0=A?((v-A[1][j])/(x0-A[0])+s)/2:s,m1=B?((B[1][j]-q[j])/(B[0]-x1)+s)/2:s;return(2*u3-3*u2+1)*v+(u3-2*u2+u)*h*m0+(3*u2-2*u3)*q[j]+(u3-u2)*h*m1})};
  /* cape : trois chaînes de sept points, de la silhouette (gauche) au bord de devant (droite) */
  const VC=[[0,[[-10,-90,-23,-80,-25.5,-62,-30,-44,-35,-29,-39,-17,-42,-8],[0,-90,-1,-80,-1,-62,-4,-44,-7,-28,-10,-16,-12,-5.5],[10,-90,23.5,-80,24.5,-62,24.6,-44,23.6,-28,22,-16,20,-7]]],
    [45,[[-13,-90,-24,-79,-28,-62,-34,-45,-42,-30,-49,-19,-55,-11],[-3,-90,-5,-80,-7,-62,-11,-44,-16,-28,-21,-16,-25,-5],[10,-90,19,-80,21.5,-62,20.5,-44,18,-28,14.5,-16,10,-5]]],
    [90,[[-13,-90,-20,-79,-27,-63,-37,-48,-49,-35,-61,-25,-71,-17],[-6,-89,-8,-79,-13,-62,-20,-45,-29,-30,-38,-18,-45,-7],[3,-88,7,-78,8,-62,5.5,-45,1,-29,-5,-16,-12,-5]]],
    [108,[[-15,-89,-20,-79,-28,-65,-39,-51,-52,-39,-65,-29,-76,-21],[-13,-88,-15,-79,-19,-62,-26,-45,-36,-31,-46,-18,-55,-7],[-9,-86,-11,-78,-13.5,-62,-17,-45,-21.5,-29,-28,-16,-35,-6]]]].map(k=>[k[0],k[1].flat()]);
  function capeV(c,a,m,w,fl,rim){
    const sim=a>VO.ordre?ez((a-VO.ordre)/(VO.a1-VO.ordre)):0,e=ez((a-20)/85),B=cle(a,VC),d=ez(1-a/60),K=[0,1,2].map(j=>{const o=[],vu=sim?pan3(m.cp,j):null;for(let i=0;i<CN;i++){const v=i/(CN-1),v2=v*v,n=(j*CN+i)*2,q=vu?vu[i]:m.cp[j*CN+i],x=B[n]+[1,.5,0][j]*w*v2*d-fl*(11-3*j)*v2,y=B[n+1]-fl*(9-3*j)*v2*(1-.3*j);o.push([x+(q[0]-x)*sim,y+(q[1]-y)*sim])}return o}),
      z=CN-1,mi=(A,D,k)=>A.map((p,i)=>[p[0]+(D[i][0]-p[0])*k,p[1]+(D[i][1]-p[1])*k]),col=s=>s<.5?mi(K[0],K[1],s*2):mi(K[1],K[2],s*2-1),
      h1=mx(5,2,e),h2=mx(5,1,e),ourlet=(P,Q,R)=>{c.quadraticCurveTo((P[0]+Q[0])/2+5*e,(P[1]+Q[1])/2+h1,Q[0],Q[1]);c.quadraticCurveTo((R[0]+Q[0])/2+6*e,(R[1]+Q[1])/2+h2,R[0],R[1])},
      bande=(s0,s1,f)=>{c.fillStyle=f;c.beginPath();crb(c,col(s0),1);crb(c,col(s1).reverse(),0);c.closePath();c.fill()};
    c.beginPath();crb(c,K[0],1);ourlet(K[0][z],K[1][z],K[2][z]);crb(c,K[2].slice().reverse(),0);c.closePath();
    c.fillStyle=lin(c,mx(14,6,e),-90,mx(-20,-96,e),mx(-4,-14,e),[[0,mc('#33408e',KP.cape0,e)],[.55,mc('#1d2560','#1a2156',e)],[1,KP.cape1]]);c.fill();c.save();c.clip();
    if(e<1){bande(0,.2,'rgba(5,6,26,'+.4*(1-e)+')');bande(.82,1,'rgba(255,206,130,'+.16*(1-ez(a/22))+')')}
    if(e>0){bande(.675,1,'rgba(5,6,26,'+.55*e+')');bande(0,.21,'rgba(104,124,216,'+.26*e+')')}
    /* l'or de l'ourlet, sous les plis */
    {const u=(P,q)=>{const A=P[z],D=P[z-1],l=Math.hypot(A[0]-D[0],A[1]-D[1])||1;return[A[0]-(A[0]-D[0])/l*q,A[1]-(A[1]-D[1])/l*q]},g=mx(-1.2,0,e),a=u(K[0],3.4+g),b=u(K[1],3.6+g),d=u(K[2],3.4+g),A=u(K[0],4.6+g),B=u(K[1],6.2+g),D=u(K[2],4.4+g);
      c.fillStyle=lin(c,a[0],a[1],d[0],d[1],[[0,mc(OD,OL,e)],[.45,mc('#c2924e','#d2a259',e)],[1,mc(OL,'#a97a41',e)]]);c.beginPath();c.moveTo(a[0],a[1]);ourlet(a,b,d);c.lineTo(D[0],D[1]);ourlet(D,B,A);c.closePath();c.fill()}
    /* les plis tournent avec lui : ceux de gauche passent derrière, d'autres arrivent par la droite */
    c.lineCap='round';const R=PI/180,fin=Math.min(105,a+90),s1=Math.sin((fin-a)*R)+1;
    for(const [f,l,n] of[[-38,5,0],[-12,4,0],[11,4.6,0],[36,3.6,0],[61,3.6,1],[75.6,5,1],[87,4,1],[99,3.4,1]]){if(f<a-90||f>fin)continue;const s=(Math.sin((f-a)*R)+1)/s1,al=Math.min(1,s/.09)*(n?ez((a-8)/50):1)*(n?1:1-ez((a-95)/20));if(al<.02)continue;
      const q=col(Math.min(.97,s)).slice(1),ga=c.globalAlpha;c.globalAlpha=ga*al;c.strokeStyle='rgba(4,5,24,.5)';c.lineWidth=l;c.beginPath();crb(c,q,1);c.stroke();
      c.strokeStyle='rgba(140,158,240,'+mx(.4,s>.5?.3:.5,e)+')';c.lineWidth=1.2;const dx=.6*l*(1-e),dy=-.55*l*e;c.beginPath();crb(c,q.map(p=>[p[0]+dx,p[1]+dy]),1);c.stroke();c.globalAlpha=ga}
c.restore();
    /* arêtes : la lanterne à droite quand il est de dos, l'épaisseur du drap au bord de devant, la lune sur le dos de la cape */
    const ar=(P,co,al,l)=>{if(al<.02)return;c.strokeStyle='rgba('+co+','+al+')';c.lineWidth=l;c.beginPath();crb(c,P,1);c.stroke()};
    ar(K[2].slice(1),'255,222,160',.7*(1-ez((a-5)/60)),1.3);ar(K[2],'132,150,232',.75*Math.sin(PI*cl((a-15)/(VO.a1-15))),1.5);ar(K[0],'168,184,255',.75*e,1.3)}
  /* capuchon : dos, profil, trois quarts */
  const VH=['M-14 6C-18.4 -12 -16 -30 -5 -38C-1 -41.4 3.6 -41.2 8 -37C10.4 -34.9 12.3 -32 13.6 -29C17.6 -20 17 -8 14 6C7 9.4 -7 9.4 -14 6Z',
    'M-15 5C-21 -9 -20 -29 -8 -38C-1 -43.4 9 -43.2 15.6 -36.6C16 -34.6 16.8 -32 17.4 -29C18.8 -20 18 -8 13 3C5 8 -7 9 -15 5Z',HT.hood[0]];
  const vh=a=>a<90?mf(VH[0],VH[1],ez(a/90)):mf(VH[1],VH[2],(a-90)/(VO.a1-90));
  /* part visible d'un disque posé devant lui (visage, boucle, fibule) : tranche de profil */
  const vk=a=>cl((.2-Math.cos(a*PI/180))/(.2-Math.cos(VO.a1*PI/180)));
  function teteV(c,a,rim,cl_,fl){const p=vh(a),v=ez((a-15)/80),k=vk(a),R=PI/180,xd=mx(17.6,20,cl((a-90)/32));
    c.fillStyle=KP.cape1;c.fill(p);c.save();c.clip(p);
    const gl=mx(9,0,v);c.save();c.translate(gl,0);fa(c,Pd(HT.clair[0]),'#232c68',v);fa(c,Pd(HT.lune[0]),'rgba(118,136,224,.42)',v);c.restore();
    if(v<1){const g=c.globalAlpha;c.globalAlpha=g*(1-v);c.fillStyle=lin(c,14,-30,-14,0,[[0,'#3a4796'],[.5,'#232c6a'],[1,'#12173f']]);c.fill(p);c.globalAlpha=g}
    /* couture du dos : elle glisse vers la gauche et passe derrière */
    if(a<82){const s=Math.sin(a*R),x=-17.5*s,al=1-ez((a-58)/24),z=(d,h)=>{const q=new Path2D;q.moveTo(1+d+x*.35,-43);q.bezierCurveTo(3+d+x*.95,-30,2+d+x*1.05,-12,d+x*.92,10);return q};sa_(c,z(0),'rgba(4,5,24,.5)',2.4,al);sa_(c,z(1.6),'rgba(150,166,240,.45)',1,al);
      c.save();c.translate(x*.8,0);c.scale(1-.4*s,1);sa_(c,Pd('M-12 -4Q-4 1 2 1M13 -6Q8 -1 3 0'),'rgba(4,5,24,.4)',2,1-v);c.restore()}
    /* plis qui rayonnent autour du visage : ils arrivent avec lui */
    if(v>0){c.save();c.translate(mx(13,0,ez((a-40)/82)),0);sa_(c,Pd(HT.pli[0]),'rgba(5,6,26,.6)',2.4,v);sa_(c,Pd(HT.pliL[0]),'rgba(150,168,246,.45)',1,v);c.restore()}
    c.restore();
    /* le visage : le heaume et sa fente viennent par la tranche, puis s'ouvrent vers nous */
    if(k>0){const T=(d,dx)=>{const q=new Path2D;q.addPath(Pd(d),{a:k,b:0,c:0,d:1,e:xd-20*k+(dx||0),f:0});return q},hm=T(HT.heaume[0]),X=x=>xd-20*k+x*k;
      c.save();c.clip(p);fa(c,T(CROI),lin(c,X(17),-37,X(-1),3,[[0,OL],[.3,OM],[.62,'#a87a40'],[.86,OD],[1,'#6d4a30']]),1);c.restore();fa(c,T(HT.creux[0]),KP.nuit,1);c.fillStyle=lin(c,X(1),-30,X(19),-6,[[0,'#10153a'],[.55,'#26305f'],[1,'#3d4a80']]);c.fill(hm);c.save();c.clip(hm);
      fa(c,T('M0 -17L6 -17C6 -9 8 -4 11 0L0 2Z'),'rgba(6,7,28,.6)',1);fa(c,T(HT.hd[0]),'#56659f',1);fa(c,T(HT.joue[0]),'#465390',1);fa(c,T(HT.hg[0]),'#2f3a70',1);fa(c,T(HT.front[0]),'rgba(6,7,28,.75)',1);
      c.fillStyle='rgba(8,9,32,.7)';for(const [x,y] of[[7,-10],[7.8,-6.6],[16.8,-10.4],[16,-7]]){c.beginPath();c.ellipse(X(x),y,.9*k,1.3,0,0,6.283);c.fill()}
      const g0=c.globalAlpha;c.globalAlpha=g0*(.75+.25*fl);c.translate(X(0),0);c.scale(k,1);c.fillStyle=grad(c,'lueurV',()=>{const g=c.createRadialGradient(12,-18,1,12,-17,14);g.addColorStop(0,'rgba(255,206,110,.62)');g.addColorStop(.5,'rgba(255,180,90,.2)');g.addColorStop(1,'rgba(255,170,80,0)');return g});c.fillRect(-2,-34,26,36);c.restore();
      const vt=T(HT.visT[0]);fa(c,vt,'#f6b64e',1);fa(c,T(HT.visC[0]),'#fff4c6',1);if(cl_>.01)fa(c,vt,'#fffef0',cl_);}
    /* bas du capuchon, arêtes de lumière */
    fa(c,Pd('M-14.4 5.4Q0 11.6 14.4 5.4Q0 14.4 -14.4 5.4Z'),orDos(c),1-ez((a-20)/50));sa_(c,mf('M8 -37C17 -29 18.4 -12 14 5','M15.6 -36.6C18.4 -30 19.4 -16 13 3',ez(a/90)),'rgba(255,222,160,.75)',1,1-ez((a-60)/40));
    fa(c,Pd(HT.chaud[0]),'rgba(255,222,150,'+(.5+.5*rim)+')',ez((a-104)/18));sa_(c,Pd('M-15.4 -12C-16.6 -26 -9 -37 -1 -40.6'),'rgba(172,188,255,.85)',1.3,ez((a-30)/60))}
  /* épaulière proche : vue de dos, puis la pièce du jeu */
  const VE=['M-7 4.6C-11 -4 -10 -10.6 -8 -12C3 -12 10 -5 9.4 5.6C4.4 8 -2.6 7.8 -7 4.6Z','M-10.6 2.6C-12 -7 -5 -11.4 1 -11C8 -10.6 11.4 -4.6 10 2.4C6 7.6 -6 8 -10.6 2.6Z'];
  function epauleV(c,S,r,a){const q=ez(a/75),p=mf(VE[0],VE[1],q);c.save();c.translate(S[0],S[1]);c.rotate(r*q);
    if(q>.02){c.save();c.translate(0,-7.5*(1-q));fa(c,Pd('M-9.4 1C-9.6 9 -4 12.6 1 12.4C6 12 9 8 8.6 1Z'),KP.acierS,1);fa(c,Pd(PLAT),orPlat(c),1);c.restore()}
    c.fillStyle=KP.acier;c.fill(p);c.save();c.clip(p);c.save();c.translate(-24*(1-q),0);fa(c,Pd('M-11 0C-12 -8 -5 -12 1 -11.6C4 -11.4 6 -10 7.6 -8C0 -9 -6 -6 -7.4 3Z'),'rgba(178,194,255,.55)',1);c.restore();fa(c,Pd('M-9 3C-3 5 5 4 10 -2L11 9H-9Z'),'rgba(6,7,30,.42)',1);fa(c,mf('M-7.6 4C-2.6 7 4.4 7.2 9.8 4.8C4.4 9.2 -2.6 9 -7.6 4Z',DOME,q),orDome(c),1);c.restore();
    sa_(c,Pd('M-10 -2C-9.6 -8 -4 -10.8 1 -10.4'),'rgba(200,212,255,.9)',1,q);sa_(c,Pd('M-7 -11.4C2 -11 8.8 -5 8.8 4'),'rgba(255,226,168,.8)',1.1,1-q);
    {c.save();c.clip(p);c.translate(9*(1-q),0);sa_(c,Pd('M.6 -10.6C2.6 -6 2.4 -1 .4 5.6'),'rgba(6,7,30,.5)',1.1,1);sa_(c,Pd('M1.8 -10.4C3.8 -6 3.6 -1 1.6 5.4'),'rgba(200,212,255,.4)',.8,1);c.restore()};c.restore()}
  const VM=['M-15 -30C-16 -42 -8 -48.6 2 -48.4C11 -48.8 18 -42 18 -33C16.4 -27.6 13 -26 10 -27.6C6 -22.6 -1 -20 -6 -21.6C-11 -22.6 -14.4 -26 -15 -30Z','M-19.6 -30C-20.6 -42 -9 -48.6 4 -48.4C15 -48.8 22.6 -42 23 -33C19 -28.4 14.6 -29 11.4 -31.6C7 -24.6 -1 -21 -8 -22.6C-14.6 -23.6 -19 -26 -19.6 -30Z'],
    VG=['M-14.6 -29C-11 -23.1 -8 -21.5 -4.6 -22.1C1 -22.5 6 -24 9.9 -28.1L10.6 -28.3C13 -26.9 16 -28 17.8 -33.4C16 -29.6 13 -28.3 10.6 -30L9.4 -29.8C6 -25.8 1 -23.9 -4.6 -23.5C-8 -23.1 -11 -24.8 -14.6 -29Z',MANT],
    VB=['M-11 -38Q-13 -20 -10 -3Q2 1 13.4 -3Q16.6 -20 14 -38Z','M-13 -38Q-16 -20 -12.6 -3Q2 1 15.4 -3Q18.6 -20 17 -38Z'],VS=['M-10.8 -8Q2 -3.6 14.4 -8L14 -2.4Q2 2.2 -10.4 -2.4Z','M-13.4 -8Q2 -3.6 16.4 -8L16 -2.4Q2 2.2 -13 -2.4Z'];
  function veilleurV(c,G,m,t,dt,wx,rim,mL,V,lum){const R=PI/180,rm=still(),w=rm?0:Math.sin(t*1.9)*2.4,aB=V.buste,aH=V.bassin,e=ez(aH/VO.a1),pr=cl((aB-90)/(VO.a1-90)),k=vk(aB);
    /* bassin et buste */
    const hp1=[2+G.q*26+G.hx,RG.hip+(1-G.iy)*105+G.by0-G.souffle*.25],HP=[mx(0,hp1[0],e),mx(RG.hip+(V.houle||0),hp1[1],e)+V.plie],ta=(G.q*.95+G.bu+m.tw)*e+(V.pench||0),ca=Math.cos(ta),sa=Math.sin(ta),br=1+G.souffle*.006,
      fx=y=>FM?FT.bas+(FT.haut-FT.bas)*cl(-y/40):1,T=q=>{const p=FM?[1.5*e+(q[0]-1.5*e)*fx(q[1]),q[1]]:q;return[HP[0]+p[0]*ca-p[1]*br*sa,HP[1]+p[0]*sa+p[1]*br*ca]},loc=(f,y)=>{c.save();c.translate(HP[0],HP[1]);c.rotate(ta);c.scale(1,br);if(FM){const k=fx(y||0);c.translate(1.5*e*(1-k),0);c.scale(k,1)}f();c.restore()};
    {/* le tissu du jeu vit déjà en dessous : il prend le relais à l'arrivée */const o=p=>[hp1[0]+p[0],hp1[1]+p[1]],A=[o([-15,-40]),o([-10,-36]),o([-5,-30])];if(!m.cp||V.neuf){V.neuf=false;m.cp=capeInit(A);for(let i=0;i<150;i++)capePas(m.cp,A,t-2.5+i/60,1,0,0);m.ac=0}
      else if(dt>0){m.ac=Math.min(.05,(m.ac||0)+dt);while(m.ac>=1/60-1e-6){capePas(m.cp,A,t,Math.min(2,G.vent),-G.cape*900,G.capeUp*1500);m.ac-=1/60}}m.wx=wx;for(let j=0;j<3;j++){m.cp[j*CN][0]=A[j][0];m.cp[j*CN][1]=A[j][1]}}
    /* bottes : elles pivotent sur place, l'une après l'autre ; D = la sienne de droite, elle passe devant nous */
    const pied=(a,x0,x1,z)=>{const u=ez(a/VO.a1);return[mx(x0,x1,u),(z*2.5*Math.sin(PI*u)+mx(-1,z>0?1.6:0,u))]},fD=pied(V.pD,9.5,RG.pied[0]+G.pr,1),fG=pied(V.pG,-9.5,RG.pied[1]+G.pv,-.5),J=a=>{const q=ez(1-a/78);return{q,k:1-q,g:1}};
    const hD=[HP[0]+mx(7,-5,e),HP[1]+3],hG=[HP[0]+mx(-7,7,e),HP[1]+2],pas=V.pas||[0,0],lD=V.lD+pas[1]*7,lG=V.lG+pas[0]*7;
    for(const [f,l,a] of[[fD,lD,V.pD],[fG,lG,V.pG]]){c.fillStyle='rgba(0,0,0,'+.5*Math.max(0,1-l/9)*ez(a/60)+')';c.beginPath();c.ellipse(f[0]+4*ez(a/80),f[1]+.6,mx(9,13,ez(a/80)),2.3,0,0,6.283);c.fill()}
    const sous=V.cape>=VO.ordre,dc=()=>{c.save();const p=V.pench||0;if(p)c.rotate(p);c.translate(0,(V.houle||0)*(1-e)+V.plie);capeV(c,V.cape,m,w+(V.vent||0)*-9,V.vol,rim);c.restore()};if(sous)dc();
    const kG=jambeT(c,hG,fG,lG+G.lv*e,mx(.35,1,e),rim,J(V.pG)),kD=jambeT(c,hD,fD,lD+G.lr*e,mx(.35,0,e),rim,J(V.pD));
    /* bâton : la main droite passe devant lui, de sa droite jusqu'à l'avant ; il le soulève, le plante */
    const aS=V.baton,z=ez(aS/VO.a1),ps=Math.sin(PI*z),bat=V.bat||0,sb0=[31,bat],st0=[44,-139+bat],lv=V.lS,sb=[mx(sb0[0],G.sb[0],z)-9*ps,mx(sb0[1],G.sb[1],z)-lv+3*ps],st=[mx(st0[0],G.st[0],z)-12*ps,mx(st0[1],G.st[1],z)-lv+3*ps],an=Math.atan2(st[1]-sb[1],st[0]-sb[0]),ux=Math.cos(an),uy=Math.sin(an);{const L=mx(139.6,W.appui.baton,z);sb[0]=st[0]-ux*L;sb[1]=st[1]-uy*L}
    const dl=mx(67.8,Math.hypot(G.h[0]-G.sb[0],G.h[1]-G.sb[1]),z)-lv*.35;let H=[sb[0]+ux*dl,sb[1]+uy*dl];
    const SD0=[HP[0]+17*Math.cos(aB*R),HP[1]-33.5],SD1=T(RG.sN),SD=mx2([SD0[0],SD0[1]],SD1,ez((aB-60)/62)),q=ez(aB/95),la=mx(12.6,RG.bN[0],q),lb=mx(12.6,RG.bN[1],q);
    {const dx=SD[0]-H[0],dy=SD[1]-H[1],p=dx*ux+dy*uy,d2=dx*dx+dy*dy-p*p,R0=la+lb-1.5;if(p*p+d2>R0*R0&&d2<R0*R0){const s=p-Math.sign(p)*Math.sqrt(R0*R0-d2);H=[H[0]+ux*s,H[1]+uy*s]}}
    /* main du côté lointain : elle paraît quand il est de profil, puis rejoint le bâton, sous l'autre, comme au repos */
    let BL=null;const k2=G.deux*ez((aB-62)/50);if(aB>50){const u=ez((aB-50)/72),L=T([mx(4,mL[0],u),mx(4,mL[1],u)]);BL=bras(c,T(RG.sF),[mx(L[0],H[0]-ux*21,k2),mx(L[1],H[1]-uy*21,k2)],RG.bF,1,true,rim,-1,an,k2);if(k2>=.9)LB.mains.prise(c,BL.H,an,BL.u,{loin:1,part:1});else LB.mains.libre(c,BL.H,BL.u,G.mf+(1-G.mf)*k2,{loin:1})}
    const mu=(K)=>mf(K[0],K[1],pr);
    /* jupe */
    const w0=T([mx(-10,-12,pr),-5]),w1=T([mx(13,15,pr),-5]),bas=Math.min(-5.5,Math.max(kD[1],kG[1])+1.5),xa=Math.min(Math.min(kD[0],kG[0])-mx(7,10,pr),HP[0]-mx(11,14,pr)),xb=Math.max(Math.max(kD[0],kG[0])+7,HP[0]+mx(13,15,pr)),sw=m.jx*e-V.vol*3;
    {const gx=Math.max(w1[0]+3+sw*.2,(kG[0]+13)*pr+(w1[0]+3)*(1-pr)),gy=Math.min((w1[1]+bas)/2,kG[1]-4);c.beginPath();c.moveTo(w0[0],w0[1]);c.quadraticCurveTo(w0[0]-3+sw*.2,(w0[1]+bas)/2,xa+sw*.6,bas+1);c.quadraticCurveTo((xa*2+xb)/3+sw,bas+4.6,(xa+xb)/2+sw,bas+1);c.quadraticCurveTo((xa+xb*2)/3+sw,bas+4,xb+sw*.8,bas-2);c.quadraticCurveTo(gx,gy,w1[0],w1[1]);c.closePath();c.fillStyle=KP.rob;c.fill();c.save();c.clip();
      const jx=(k,y)=>[w0[0]+(w1[0]-w0[0])*k+((xa+(xb-xa)*k+sw)-(w0[0]+(w1[0]-w0[0])*k))*y,w0[1]+(bas+4-w0[1])*y],pan=(a,b,col)=>{const p=jx(a,0),q=jx(a,1),r=jx(b,1),s=jx(b,0);c.fillStyle=col;c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.lineTo(r[0],r[1]);c.lineTo(s[0],s[1]);c.fill()},g=.3*(1-cl((aH-60)/62));
      c.beginPath();c.moveTo(xa+sw*.6-3,bas-1.4);c.quadraticCurveTo((xa*2+xb)/3+sw,bas+2.2,(xa+xb)/2+sw,bas-1.4);c.quadraticCurveTo((xa+xb*2)/3+sw,bas+1.6,xb+sw*.8+2,bas-4.4);or(c,'#dfb061',1.4);pan(-.2,.2+g,'rgba(5,6,28,.6)');pan(.27+g,.36+g,'rgba(112,130,216,.26)');pan(.36+g,.46+g,'rgba(5,6,28,.5)');pan(.6+g,1.4,'rgba(5,6,28,.34)');c.restore();
      c.fillStyle='rgba(255,214,150,'+(.4+.45*rim)+')';c.beginPath();c.moveTo(w1[0],w1[1]+2);c.quadraticCurveTo(gx,gy,xb+sw*.8-.2,bas-2.4);c.quadraticCurveTo(gx-2.6,gy+.6,w1[0],w1[1]+2);c.fill()}
    loc(()=>{const b=mu(VB);c.fillStyle=KP.rob;c.fill(b);c.save();c.clip(b);fa(c,Pd('M-16 -40H-5Q-8 -20 -5 0H-16Z'),'rgba(5,6,28,.55)',1);fa(c,Pd('M14 -40H20V0H13Q16.6 -20 14 -40Z'),'rgba(5,6,28,.3)',1);c.restore()},-20);
    /* tabard : sa lisière glisse sur le ventre à mesure qu'il se présente */
    if(aB>44){const s=(Math.sin((aB+48)*R)-.1736)/.8264,x0=1+13*s,x1=mx(13.4,15,pr),p0=T([Math.min(x0,x1),-34]),p1=T([x1,-34]),q0=T([Math.min(x0+.4,x1),-2]),q1=T([x1+.6,-2]),n=1-s,tb=m.tx*e-V.vol*4,yb=Math.min(-5.5,bas+4),dk=(kG[0]-hG[0])*pr,b0=[q0[0]+tb*.9+dk*.45-n,yb-4],b1=[q1[0]+tb*.9+dk*.6+2*n,yb-mx(4,6.5,n)],bm=[(b0[0]+b1[0])/2+tb*.25,yb+4.5-3*(1-n)];
      if(p1[0]-p0[0]>.8){c.beginPath();c.moveTo(p0[0],p0[1]);c.lineTo(q0[0],q0[1]);c.quadraticCurveTo(q0[0]+tb*.15,(q0[1]+b0[1])/2,b0[0],b0[1]);c.lineTo(bm[0],bm[1]);c.lineTo(b1[0],b1[1]);c.quadraticCurveTo(q1[0]+tb*.15+1,(q1[1]+b1[1])/2,q1[0],q1[1]);c.lineTo(p1[0],p1[1]);c.closePath();
        c.fillStyle=lin(c,20,-84,4,-14,[[0,KP.cr0],[.5,'#e9d3b2'],[1,KP.cr1]]);c.fill();c.save();c.clip();c.fillStyle=KP.crS;const o=3.6*n;c.beginPath();c.moveTo(p0[0]-2,p0[1]);c.lineTo(p0[0]+o,p0[1]);c.lineTo(q0[0]+o*.85,q0[1]);c.lineTo(b0[0]+o*1.4,b0[1]+3);c.lineTo(b0[0]-3,b0[1]);c.lineTo(q0[0]-2,q0[1]);c.fill();
        c.beginPath();c.moveTo(q0[0]-2,q0[1]);c.lineTo(q1[0]+2,q1[1]);c.lineTo(q1[0]+2,q1[1]+5);c.lineTo(q0[0]-2,q0[1]+8);c.fill();c.strokeStyle='rgba(255,250,226,'+.75*n+')';c.lineWidth=2.2;c.beginPath();c.moveTo(p1[0]-1.4,p1[1]);c.lineTo(q1[0]-1.4,q1[1]);c.quadraticCurveTo(q1[0]+tb*.15-.4,(q1[1]+b1[1])/2,b1[0]-1.4,b1[1]);c.stroke();
        const pt=panTab(q0,q1,b0,b1,bm,tb,1,0);orTab(c,b0,bm,b1);if(n>.3)pt.plis(c);c.restore();
        if(q1[0]-q0[0]>3.5){c.save();c.beginPath();c.moveTo(q0[0],q0[1]);c.quadraticCurveTo(q0[0]+tb*.15,(q0[1]+b0[1])/2,b0[0],b0[1]);c.lineTo(bm[0],bm[1]);c.lineTo(b1[0],b1[1]);c.quadraticCurveTo(q1[0]+tb*.15+1,(q1[1]+b1[1])/2,q1[0],q1[1]);c.closePath();c.clip();LB.tisse(c,EMB,pt.f,EMB);c.restore()}}}
    loc(()=>{const b=mu(VS);c.fillStyle=KP.cuir;c.fill(b);c.save();c.clip(b);fa(c,Pd('M-14 -8Q2 -3.6 17 -8L17 -6.4Q2 -2 -14 -6.4Z'),'rgba(255,206,150,.45)',1);fa(c,Pd('M-14 -10H-6L-5 3H-14Z'),'rgba(14,5,16,.5)',1);c.restore();
      if(k>.05){boucle(c,mx(13.6,8.3,k),0,k)}
      },0);loc(()=>{/* mantelet */
      const p=mu(VM);c.fillStyle='#26307a';c.fill(p);c.save();c.clip(p);fa(c,mu(VG),'#dfb061',1);fa(c,Pd('M-20 -30C-20 -42 -9 -49 4 -49L6 -44C-6 -44 -13 -38 -14 -28Z'),'rgba(126,144,232,.4)',1);c.save();c.translate(4*(1-pr),0);fa(c,Pd('M11 -49L25 -48V-30L11.4 -31C13 -36 13 -43 11 -49Z'),'rgba(6,7,30,.42)',pr);fa(c,Pd('M-8 -21C-4 -28 -3 -34 -4 -40L2 -40C3 -32 1 -26 -2 -21Z'),'rgba(6,7,30,.4)',1);c.restore();c.restore();
      fa(c,mf('M8 -47.4C15.4 -44.4 18.4 -39.4 18 -33C16.9 -39 14.2 -43 8 -47.4Z','M13 -47.4C20.4 -44.4 23.4 -39.4 23 -33C21.9 -39 19.2 -43 13 -47.4Z',pr),'rgba(255,222,150,'+(.35+.5*rim)+')',1);
      if(k>.05){agrafe(c,mx(16,9.6,k),mx(-33.6,-36,k),k)}},-40);
    const E=ik(SD,H,la,lb,1)[0];let LC;const bras_=()=>{LC=hampeT(c,sb,st,lum.gl*mx(1.3,1,z),lum.col,(-.06+w*.02)*(1-z)+G.lampe*z+V.lampe,lum.lamp,{p:1,g:1,v:z});if(BL&&k2>=.9)LB.mains.prise(c,BL.H,an,BL.u,{loin:1,part:2});const u=brasT(c,SD,E,H,0,rim*.8,-1,1);{const d=1-ez((aB-2)/11);if(d>0){c.save();c.globalAlpha*=d;c.strokeStyle=KP.rob;c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(SD[0]+1,SD[1]+1);c.quadraticCurveTo(H[0]-10,H[1]+1.8,H[0]-3,H[1]-.2);c.stroke();tr(c,'M'+(H[0]-6)+' '+(H[1]-4.8)+'l1.2 9',OM,1.8);c.restore()}}/* le dos de la main, sur la hampe : la même prise de dos et de face */LB.mains.prise(c,H,an,u)};
    if(!sous){bras_();dc()}
    /* épaulière lointaine, qui passe derrière lui */
    {const s=Math.cos(Math.min(90,aB*1.9)*R);if(s>.16){c.save();c.translate(HP[0]-23+9*s,HP[1]-33.5);c.scale(-s,1);const p=Pd(VE[0]);c.fillStyle=KP.acier;c.fill(p);c.save();c.clip(p);fa(c,Pd('M-9 3C-3 5 5 4 10 -2L11 9H-9Z'),'rgba(6,7,30,.45)',1);c.restore();fa(c,Pd('M-7.6 4C-2.6 7 4.4 7.2 9.8 4.8C4.4 9.2 -2.6 9 -7.6 4Z'),OD,1);tr(c,'M-7 -11.4C2 -11 8.8 -5 8.8 4','rgba(178,194,255,.6)',1);c.restore()}}
    /* de dos, le capuchon passe sur l'épaulière ; de profil, c'est elle qui passe devant : son bord remonte en tournant */
    const ep=()=>epauleV(c,SD,ta+((Math.atan2(E[1]-SD[1],E[0]-SD[0])-PI/2)-ta)*.24,aB),dv=ez((aB-14)/40);if(dv<1)ep();
    /* la tresse : de dos, elle tombe entre les épaules ; elle passe à gauche avec la nuque, puis le tissu vivant prend le relais */
    if(FM){const a1=(G.q*.95+G.bu+m.tw),r1=a1*.35+G.tete+m.hd,C=Math.cos(a1),D=Math.sin(a1),y=-42+FT.cou;natVie(m,G,t,dt,wx,[hp1[0]+4*C-y*br*D,hp1[1]+4*D+y*br*C],r1,hp1,a1,1);
      const f=ez(V.tete/VO.a1),d=natDos(t,V.vent||0,natL().n),o=V.houle||0,L=m.nt.map((q,i)=>[mx(d[i][0],q[0],f)-V.vol*5*i/natL().n,mx(d[i][1]+o,q[1],f)]);natDessin(c,L,mx(.5,rim,f),f<.5)}
    /* tête : elle part la première */
    {const N=T([mx(0,4,ez(V.tete/VO.a1)),mx(-44.5,-42+(FM?FT.cou:0),e)]);c.save();c.translate(N[0]+4*Math.sin(PI*cl((V.tete-aB)/60)),N[1]);c.rotate((ta*.35+G.tete+m.hd)*e+.05*(V.tete-aB)/60);teteV(c,V.tete,rim,G.clin*e,G.flamme);c.restore()}
    if(sous)bras_();
    if(dv>=1)ep();else if(dv>0){c.save();c.beginPath();{const y=SD[1]+6-22*dv;c.moveTo(SD[0]-20,y+22);c.quadraticCurveTo(SD[0]-13,y,SD[0],y);c.quadraticCurveTo(SD[0]+13,y,SD[0]+20,y+22);c.lineTo(SD[0]+20,SD[1]+30);c.lineTo(SD[0]-20,SD[1]+30)}c.clip();ep();c.restore()}return LC}
  /* cap de chaque pièce à la part u (0 à 1) du pivot */
  LB.watcherVolte=(u,o)=>{const V=Object.assign({u},o),e=(n,p)=>{const x=cl((u-VO[n][0])/VO[n][1]);return p?x*x*x*(10-15*x+6*x*x):x};for(const n of['tete','baton','buste','bassin','pD','pG','cape'])V[n]=VO.a1*e(n,1);
    V.lD=VO.pas*Math.sin(PI*e('pD'));V.lG=VO.pas*Math.sin(PI*e('pG'));V.lS=VO.leve*Math.pow(Math.sin(PI*e('baton')),1.2);V.plie=2.4*Math.sin(PI*cl(u/.95));V.vol=Math.pow(Math.sin(PI*e('cape')),1.4)-.28*Math.sin(PI*cl((u-.8)/.2));V.lampe=.16*Math.sin(PI*e('baton'))*Math.cos(PI*e('baton'))*-1;return V};

  LB.drawWatcher=(c,x,y,pose,t,opt)=>{jeune(opt);FM=opt&&opt.femme!=null?!!opt.femme:LB.heroine();FL=!!opt&&(opt.esprit||opt.id==='esprit'||opt.id==='espritb');
    const tenue=LB.contre.tient(c,x,pose,opt);if(tenue){pose='block';opt=tenue}   /* coup arrêté : la garde reste levée le temps de l'encaisser (27-contre.js) */
    const o=opt||{},k=o.k==null?1:o.k,P=LB.WATCHER_POSES[pose]||LB.WATCHER_POSES.idle,g=Object.assign({},P(k,o,t||0));
    t=t||0;clk=t;
    for(const n in o)if(o[n]!==undefined&&n!=='k')g[n]=o[n];
    if(o.sa!=null||o.staffA!=null)g.staff=undefined;if(o.staff)g.sa=undefined;   /* la façon de tenir le sceptre donnée par le chapitre l'emporte */
    if(o.ink||o.dos||o.volte&&o.volte.u<=0)return back(c,x+(g.dx||0),y+(g.dy||0),o,g.lamp==null?1:g.lamp,t);
    /* sceptre tenu par son angle (Chapitre II) : la main suit, le bâton passe dans la main */
    if(g.staffA!=null&&!o.staff&&o.sa==null){const A=g.staffA,up=cl((-1.42-A)/.45),dx=Math.cos(A),dy=Math.sin(A),h=[RS.hand[0]-1+dx*4,RS.hand[1]-8*up];
      g.hand=o.hand||h;g.staff=[[g.hand[0]-dx*60,g.hand[1]-dy*60],[g.hand[0]+dx*80,g.hand[1]+dy*80]];g.sa=undefined;
      if(o.glow==null)g.glow=up>.3?1:.25;if(o.lit==null)g.lit=up>.3?1:0}
    /* suivi de la pose : changement (fondu, retombée, poussière), sens d'une esquive de côté */
    const rm=still();let s=null;
    if(o.anim!==false){const cl0=o.id!=null?o.id:Math.round(x/64);s=slot(c,cl0);
      /* la chute ne repart pas du début si le chapitre change de toile ou d'identifiant en route */
      if(pose==='chute'){const H=LB.heure();if(s.pose!=='chute'&&!(t>=s.lt&&t-s.lt<.25)&&CHU&&CHU!==s&&CHU.pose==='chute'&&H-CHU.h<.15)MEM.get(c).set(cl0,s=CHU);CHU=s;s.h=H;
        if(s.pose==='chute'&&(t<s.lt-1e-6||t-s.lt>.25)){s.t0+=t-1/60-s.lt;s.lt=s.mt=s.pt=s.vt=t-1/60;s.ev.length=0}}   /* ni si son horloge repart de zéro */
      const nf=t>s.lt+1e-6;
      if(t<s.lt-1e-6||t-s.lt>.25){/* un plan neuf repart de zéro : sans cela la pose restait à son premier instant jusqu'à rattraper l'ancienne heure */if(t<s.lt-1)s.lt=t;s.pose=pose;s.t0=t;s.bl=null;s.ev.length=0;s.dir=0;s.lk=k;s.sw=s.sv=0;s.px=null}
      else if(nf&&pose!==s.pose){
        if(s.fin&&!rm){const TO=W.anim.to;s.bl={f:s.fin,t0:t,d:TO[pose]!=null?TO[pose]:TO.def,cut:1,land:!!DODGE[s.pose]&&pose==='idle',cale:s.pose==='dodgeSide'&&pose==='idle'}}
        if(DODGE[pose]&&!rm)s.ev.push([t,s.fin?s.fin.fx:0]);
        /* pris en l'air : il retombe d'abord, puis ses jambes lâchent (20-chute.js) */
        s.haut=pose==='chute'&&!rm?(s.saut||0)*(g.scale||1):0;s.tb=Math.sqrt(2*s.haut/(LB.CHUTE_T.g*(g.scale||1)));
        s.pose=pose;s.t0=t;s.dir=0;s.lk=k;if(pose==='chute')LB.chute.son(s.tb*.85)}
      else if(nf&&pose==='dodgeSide'){const dk=k-s.lk;if(dk>1e-4)s.dir=1;else if(dk<-1e-4){if(s.dir===1&&s.fin&&!rm)s.ev.push([t,s.fin.fx]);s.dir=-1}s.lk=k}
      if(pose==='chute'&&nf&&!rm){const C=LB.CHUTE_T,a=s.lt-s.t0-s.tb*.85,b=t-s.t0-s.tb*.85;for(const [h,X] of[[C.genou,4],[C.lampe,90]])if(a<h&&b>=h)s.ev.push([t,X*(o.body&&o.body.s||1)])}
      s.lt=Math.max(s.lt,t);while(s.ev.length&&t-s.ev[0][0]>W.anim.dust)s.ev.shift()}
    const A=curves(pose,k,t,o,s&&AUTO[pose]?s:null,rm,s?t-s.t0:0);
    if(o.anim&&typeof o.anim==='object')Object.assign(A,o.anim);
    LB.contre.corps(c,x,pose,o,A);if(o.apres)o.apres(A);
    if(o.saut){g.dy=(g.dy||0)-o.saut.y;if(!rm)LB.saut.corps(A,o.saut)}   /* il saute : 20-saut.js */
    /* géométrie finale : le geste (bras, bx, by) tourne la main et le bâton autour du pivot, le souffle lève le haut du corps ;
       l'épaule reste fixe (bord du mantelet), le bras s'y accroche */
    const sc=g.scale||1,bd=g.body,bs=bd?(bd.s||1):1,bdy=bd?(bd.dy||0):0;
    if(bd&&!o.hand&&!o.staff&&o.sa==null){const p=q=>[q[0]*bs,q[1]*bs+bdy];if(g.hand)g.hand=p(g.hand);if(g.staff)g.staff=g.staff.map(p);else g.L=(g.L||76)*bs}   /* cadre réduit : la prise de la pose suit le corps */
    const pv=[W.arm.pivot[0]*bs,W.arm.pivot[1]*bs+bdy],
      cb=Math.cos(A.bras),sn=Math.sin(A.bras),M=p=>{const dx=p[0]-pv[0],dy=p[1]-pv[1];return[pv[0]+dx*cb-dy*sn+A.bx,pv[1]+dx*sn+dy*cb+A.by+A.souffle]};
    /* appuis : ancré, le corps seul se penche (cisaillement q depuis les bottes) et plie (ix, iy) ; bottes et talon du bâton restent au sol */
    const AP=W.appui,anc=!!ANC[pose]&&o.breath!==false||(pose==='walk'||pose==='dodgeSide')&&o.anim!==false,rg=pose==='chute'?0:(g.rot||0)+(g.rot2||0),pd=anc&&AP.pied[pose];
    if(pd&&!MOVES[pose]){A.pr+=pd[0]*(pose==='counter'?k:1);A.pv+=pd[1]*(pose==='counter'?k:1)}
    if(anc&&!rm){A.q+=rg;if(pose==='dodgeSide')A.bras+=rg*.7}
    const F={X:x+(g.dx||0)+A.x*sc,Y:y+(g.dy||0)+A.y*sc,R:nr((anc&&!rm?0:rg)+A.lean),SX:(g.sx==null?1:g.sx)*sc*A.sx,SY:(g.sy==null?1:g.sy)*sc*A.sy,
      bs,bdy,h:M(g.hand||[26,-62])};
    for(const n of MIXN.slice(0,8))F[n]=A[n];for(const n of['q','ix','iy','by0','pr','pv','lr','lv','deux','mf','cnt','an','av','hx','bu','msol','mxs','mys','sol','vi','yr','yv','or','ov'])F[n]=A[n];
    if(A.stf){[F.sb,F.st,F.h]=A.stf.map(q=>[q[0]*bs,q[1]*bs+bdy]);g.lamp=(g.lamp==null?1:g.lamp)*A.feu;
      if(s&&s.haut>0)F.Y-=s.haut*Math.max(0,1-Math.pow((t-s.t0)/s.tb,2))}
    else if(g.staff&&anc&&!MOVES[pose]&&g.staff[0][1]>bdy-5){
      /* bâton planté : le talon ne bouge pas, la hampe penche autour de lui, la main est sur la hampe */
      const tl=A.talon||[0,0],b0=[g.staff[0][0]+tl[0],g.staff[0][1]+tl[1]],a=Math.atan2(g.staff[1][1]-g.staff[0][1],g.staff[1][0]-g.staff[0][0]-tl[0]*.8)+A.til,ux=Math.cos(a),uy=Math.sin(a),
        d=Math.hypot((g.hand||[46,-66])[0]-g.staff[0][0],(g.hand||[46,-66])[1]-g.staff[0][1])+A.gl;
      F.sb=b0;F.st=[b0[0]+ux*AP.baton*bs,b0[1]+uy*AP.baton*bs];F.h=[b0[0]+ux*d,b0[1]+uy*d]}
    else if(g.staff){F.sb=M(g.staff[0]);F.st=M(g.staff[1])}
    else{const a=(g.sa==null?-.45:g.sa)+A.bras,Ln=g.L||76,ux=Math.cos(a),uy=Math.sin(a);F.sa=a;F.Ln=Ln;F.sb=[F.h[0]-ux*18,F.h[1]-uy*18];F.st=[F.h[0]+ux*Ln,F.h[1]+uy*Ln]}
    /* le bâton a toujours sa vraie longueur : la lanterne reste où la pose la met, le talon est à AP.baton d'elle */
    {const a=Math.atan2(F.st[1]-F.sb[1],F.st[0]-F.sb[0]);F.sb=[F.st[0]-Math.cos(a)*AP.baton*bs,F.st[1]-Math.sin(a)*AP.baton*bs]}
    /* retombée : fondu depuis la dernière image de la pose précédente (bâton tenu), tassement à la réception d'une esquive */
    let G=F;
    /* coupe de plan (pieds qui sautent de plus de W.anim.cut) : pas de glissé ; sinon poussière à la réception d'une esquive */
    if(s&&s.bl&&s.bl.cut){const b=s.bl;b.cut=0;if(pose==='chute')b.f=Object.assign({},b.f,{Y:F.Y,X:Math.abs(F.X-b.f.X)>W.anim.cut*sc?F.X:b.f.X});if(Math.abs(F.X-b.f.X)>W.anim.cut*sc||Math.abs(F.Y-b.f.Y)>W.anim.cut*sc)s.bl=null;else if(b.land)s.ev.push([t,b.f.fx])}
    if(s&&s.bl){const b=s.bl,f=b.f,e=ez((t-b.t0)/b.d);
      if(e<1){G={R:f.R+nr(F.R-f.R)*e};for(const n of MIXN)G[n]=mx(f[n],F[n],e);G.h=mx2(f.h,F.h,e);
        /* le bâton tourne autour de la main (angle et longueurs), il ne se raccourcit pas en coupant au plus court ; la main reste dessus */
        const pa=q=>Math.atan2(q.st[1]-q.h[1],q.st[0]-q.h[0]),ln=(q,p)=>Math.hypot(q[p][0]-q.h[0],q[p][1]-q.h[1]),
          a=pa(f)+nr(pa(F)-pa(f))*e,lt=mx(ln(f,'st'),ln(F,'st'),e),lb=mx(ln(f,'sb'),ln(F,'sb'),e),ux=Math.cos(a),uy=Math.sin(a);
        G.st=[G.h[0]+ux*lt,G.h[1]+uy*lt];G.sb=[G.h[0]-ux*lb,G.h[1]-uy*lb];
        /* une botte qui change de place se lève */
        for(const [p,l] of[['pr','lr']])G[l]+=Math.min(1,Math.abs(F[p]-f[p])/6)*AP.leve*arc(e)}
      const r=b.land?arc((t-b.t0)/W.anim.land):0;
      if(r>0){if(G===F)G=Object.assign({},F);G.iy*=1-.13*r;G.ix*=1+.06*r;G.cape+=.2*r;G.capeUp+=.1*r;G.lampe-=.22*r}
      /* deux petits appuis, puis le bâton : il reprend sa garde sans que les bottes glissent */
      if(b.cale){const C=W.pas.cale,q=t-b.t0;if(G===F)G=Object.assign({},F);
        for(const [n,p,l,g] of[['av','pv','lv','av'],['ar','pr','lr','an']]){const v=cl((q-C[n][0])/(C[n][1]-C[n][0]));G[p]=mx(f[p],F[p],ez(v));G[l]=mx(f[l],0,cl(q/.03))+C.h*arc(v);G[g]=mx(f[g],0,ez(q/.1))+(n==='ar'?.22:-.14)*arc(v)}}
      if(e>=1&&(!b.land||t-b.t0>=(b.cale?W.pas.cale.fin:W.anim.land)))s.bl=null}
    G.fx=(G.X-x)/sc;
    if(s){const dt=t-(s.vt==null?t:s.vt);if(dt>1e-4){if(dt<.1&&s.vX!=null){const v=Math.abs(G.X-s.vX)/dt/sc;s.vx=s.vx==null?v:s.vx+(v-s.vx)*Math.min(1,dt*8)}s.vX=G.X;s.vt=t}else if(s.vt==null){s.vX=G.X;s.vt=t}}if(s)s.fin=G;
    const col=g.lanternCol||(g.lit?W.lantern.lit:W.lantern.idle),glow=g.glow==null?.25:g.glow,lamp=g.lamp==null?1:g.lamp,gl=glow*Math.max(0,Math.min(2,G.flamme));
    /* liseré : suit la lanterne (plus vif quand elle s'embrase, absent quand elle s'éteint) */
    const rim=(.35+.65*cl(glow))*cl(lamp);
    const L=G.st,u0=L[0]*G.SX,v0=L[1]*G.SY,cr=Math.cos(G.R),sr=Math.sin(G.R);let lx=G.X+u0*cr-v0*sr,ly=G.Y+u0*sr+v0*cr;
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
    c.save();c.translate(G.X,G.Y);if(G.R)c.rotate(G.R);if(G.SX!==1||G.SY!==1)c.scale(G.SX,G.SY);
    const au=g.aura||0;
    if(au>0){const r=70+60*au,gr=c.createRadialGradient(0,-10,6,0,-10,r);
      gr.addColorStop(0,'rgba(255,255,255,'+(.7*au)+')');gr.addColorStop(.5,'rgba(255,226,140,'+(.3*au)+')');gr.addColorStop(1,'rgba(255,217,102,0)');
      c.fillStyle=gr;c.beginPath();c.arc(0,-10,r,0,6.283);c.fill()}
    const m=s||slot(c,'c'+(o.id!=null?o.id:Math.round(x/64))),dt=m.mt==null?0:t-m.mt,h1=Math.max(0,Math.min(.034,dt));
    /* ressorts : main libre, pan du tabard, jupe, tête et buste arrivent avec un temps de retard et un léger dépassement */
    const vX=m.ox==null||Math.abs(G.X-m.ox)>40?0:(G.X-m.ox)/(dt||1)/sc;m.ox=G.X;
    const res=(k,tg,w,z)=>{if(m[k]==null||rm||dt<0||dt>.25){m[k]=tg;m['v'+k]=0}else for(let n=0;n<2;n++){m['v'+k]+=((tg-m[k])*w*w-2*z*w*m['v'+k])*h1/2;m[k]+=m['v'+k]*h1/2}return m[k]};
    const wd=rm?0:Math.sin(t*2.3)*.9+Math.sin(t*3.9)*.4;
    res('tx',-G.q*34-vX*.05+wd*(.6+.5*G.vent)-1,9,.28);res('jx',-G.q*14-(JN?Math.max(-130,Math.min(130,vX)):vX)*.03+wd*.5*G.vent,11,.35);
    const qv=(G.q-(m.pq==null?G.q:m.pq))/(h1||1);m.pq=G.q;res('hd',-Math.max(-.22,Math.min(.22,qv*.09)),13,.4);res('tw',0,10,.5);
    m.bord=o.bord==null?-1e9:o.bord;m.sautS=o.saut;m.saut=o.saut?o.saut.y/sc:0;m.air=Math.max(0,(y-G.Y)/sc);const b=W.bras.main[pose]||W.bras.main.idle,Q=W.bras.ressort,mL=[res('lx',b[0]+A.mx,Q[0],Q[1]),res('ly',b[1]+A.my,Q[0],Q[1])];
    m.mt=t;
    let Gb=G;const sub=G.bdy!==0||G.bs!==1;
    if(sub){const k=1/G.bs,p=q=>[q[0]*k,(q[1]-G.bdy)*k];Gb=Object.assign({},G,{h:p(G.h),sb:p(G.sb),st:p(G.st)});c.translate(0,G.bdy);c.scale(G.bs,G.bs)}
    let LC=null;COUCH=pose==='chute';const tu=o.tour;m.vis=o.visage===true;m.sous=o.visage==='main';m.libres=o.libres;
    /* fin d'un demi-tour : la cape ouverte, l'élan des pans et de la lanterne passent au dessin courant */
    if(tu&&!tu.on&&tu.fini){tu.fini=false;if(m.pan){const d=tu.dir;m.cp=m.pan[d];m.pan=null;m.ac=0;m.tx+=m.sj*d;m.vtx=(m.vtx||0)+m.sjv*d;if(s){const x=W.anim.swing.max;s.sw=Math.max(-x,Math.min(x,m.pl*d));s.sv=m.plv*d;G.lampe+=s.sw}}}
    if(o.volte&&o.volte.u<1)LC=veilleurV(c,Gb,m,t,rm?0:dt,G.X/sc,rim,mL,o.volte,{gl,col,lamp});else if(tu&&tu.on){if(tu.neuf||!m.pan){tu.neuf=false;m.pan={};m.pan[-tu.dir]=m.cp;m.ng=0;m.tp=m.lx0=null;m.sj=m.sjv=m.pl=m.plv=0}LC=veilleurT(c,Gb,m,t,rm?0:dt,rim,mL,tu,{gl,col,lamp})}
    else veilleur(c,Gb,m,t,rm?0:dt,G.X/sc,rim,mL,!!g.far,G=>{m.bt=[G.sb,G.st];if(o.sansBaton){c.save();c.globalAlpha*=1-o.sansBaton}LC=(JN?JN.hampe:hampe)(c,G.sb,G.st,gl,col,G.lampe,lamp)||G.st;if(o.sansBaton)c.restore();
      const a=Math.atan2(G.st[1]-G.sb[1],G.st[0]-G.sb[0]),bx=Math.cos(a),by=Math.sin(a);
      /* lumière rassemblée au bout du bâton (contres de la phase II du C1), rayon court */
      if(au>0){const gr=36*au,og=c.createRadialGradient(LC[0],LC[1],0,LC[0],LC[1],gr*2);og.addColorStop(0,'rgba(255,255,255,1)');og.addColorStop(.4,'rgba(255,240,176,.7)');og.addColorStop(1,'rgba(255,217,102,0)');c.fillStyle=og;c.beginPath();c.arc(LC[0],LC[1],gr*2,0,6.283);c.fill()}
      if(g.beam&&g.beam.al>0){c.save();c.globalCompositeOperation='lighter';LB.lanternBeam(c,[LC[0]+bx*8,LC[1]+by*8],[LC[0]+bx*(8+g.beam.len),LC[1]+by*(8+g.beam.len)],g.beam.w,g.beam.al);c.restore()}});
    if(sub){c.scale(1/G.bs,1/G.bs);c.translate(0,-G.bdy);LC=[LC[0]*G.bs,LC[1]*G.bs+G.bdy]}
    lx=G.X+LC[0]*G.SX*cr-LC[1]*G.SY*sr;ly=G.Y+LC[0]*G.SX*sr+LC[1]*G.SY*cr;
    if(o.inFrame)o.inFrame(c,g);
    c.restore();
    if(fxOn)fxF((Lx,Ly)=>fxFront(c,pose,A,k,Lx,Ly,(G.X-x)/sc,rm));
    if(s&&s.ev.length&&!rm)fxF(()=>{for(const e of s.ev)shards(c,e[1],bdy,t-e[0],12,['#a57d94','#654055'],240*ZR,7,700*ZR)});
    /* centre de la lanterne dans le repère de l'appelant ; shake = secousse d'écran suggérée (px, bague et halo ; 0 en mouvement réduit) */
    if(o.lanternCol===LB.DENY_COL||o.lanternCol===LB.access.T.violet){const h=LB.heure();c.save();   /* appui refusé : la lanterne fume (Kevin, 22 déc. 2026), en plus de sa couleur */
      for(let i=0;i<3;i++){const u=rm?(i+.5)/3:(h*1.6+i/3)%1;c.fillStyle='rgba(176,166,192,'+(.85*(1-u))+')';c.beginPath();c.arc(lx+Math.sin(i*2.1+u*5)*5*k,ly-(20+34*u)*k,(3.5+4*u)*k,0,6.283);c.fill()}c.restore()}
    if(o.fx!==false||o.id==null)LB.contre.veilleur(c,x,y,lx,ly,pose);
    /* prise : la main telle qu'elle est dessinée, corps penché compris, puis le repère du corps ; mains : celle de devant, celle du fond, l'avant-bras de devant (28-esprit.js) ; bat : le talon et le haut du bâton (opt.libres) */const pr=g.hand||[46,-66],pt=p=>{const a=(sub?p[0]*G.bs:p[0])*G.SX,b=(sub?p[1]*G.bs+G.bdy:p[1])*G.SY;return[G.X+a*cr-b*sr,G.Y+a*sr+b*cr]};
    return{lx,ly,mains:(o.id==='esprit'||o.libres)&&m.mains&&m.mains[0]?m.mains.map(pt):null,bat:o.libres&&m.bt?m.bt.map(pt):null,shake:rm?0:(A.shake||0)*ZR*sc,prise:[G.X+pr[0]*G.SX*cr-pr[1]*G.SY*sr,G.Y+pr[0]*G.SX*sr+pr[1]*G.SY*cr,cr,sr,G.SX,G.SY,G.X,G.Y,G.R]};
  };
})();
/* Dôme de la garde tenue (déplacé du Chapitre II, phase III ; rayon 136 depuis le 8 novembre pour envelopper la tête du Veilleur (92 avant : la tête, à ~130 px, dépassait) ; utilisé aussi par l'onglet Tuto). LB.DOME_FX : rayon r, délai puis
   fondu d'apparition (delay, fade, en s depuis le début du maintien), couleur d'alerte de fatigue amber. LB.domeAlpha(t)
   donne l'opacité t secondes après le début du maintien. LB.drawDome(c, x, y, o), dessin dans 27-contre.js : (x, y) = pieds du Veilleur ; o.a  opacité (0..1) ; o.warn  fatigue
   (tremblement et contour ambré, o.t = horloge du chapitre) ; o.r rayon de remplacement, o.jx/jy tremblement fourni. */
LB.DOME_FX={r:136,delay:.12,fade:.15,amber:'255,190,90'};
LB.domeAlpha=t=>Math.max(0,Math.min(1,(t-LB.DOME_FX.delay)/LB.DOME_FX.fade));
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
