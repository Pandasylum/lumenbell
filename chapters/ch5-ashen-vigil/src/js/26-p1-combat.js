/* ---------- phase I, L'Argenté : ses sorts, ses rages, ses scènes, branchés sur le combat commun (20-combat.js) ----------
   Les dessins : 21-p1-plans.js. Les scènes : 83-entree-p1.js, 84-fin-p1.js. */
PHASES[1]=Object.assign(combat5({ph:'p1',
  SORTS:{baton:{f:pBaton},chaine:{f:pChaine},vague:{f:pVague,tenir:1},rassemblee:{f:pRass,tenir:1}},
  rages:[()=>pRage1(),()=>pRage2()],noms:['rage1','rage2'],ultime:()=>pUltime(),
  /* sa lanterne est déjà au sol : l'ultime reprend là, sans la reposer */reprise:[3.1,Object.assign({},DM.garde,{x:540,pose2:1})],
  relais:()=>pRelais(),protege,garde:Object.assign({},PO.garde,{x:GX}),
  cible:(p,h)=>AV.geo(p.f(h)).poitrine,
  pose:p=>poseDe(p),rendre:(c,p,t,amb)=>rendre(c,p,t,amb)}),{
  uses:['jeu','p1'],
  /* ce qui servira bientôt se cuit d'avance, une pièce par image : le dormeur à l'entrée, son bras et le mur brisé quand une rage vient, la salle brûlée et la fin pendant l'ultime */
  devance(){const j=S.jeu,g=S.mode==='play'&&j&&(j.T&&j.T.g!=='sort'?j.T.g:j.suiv&&j.suiv.g);if(devance5([[DOR,'t0 t1']])||(g==='rage'||g==='ultime')&&(!DOR.cuit('h1')&&devance5([[DZ.Q[0],'bas buste col'],[DOR,'a e h0 h1']])||devance5([[S1.Q,'PP']])))return;
    if(g==='ultime')devance5([[S1.Q,'BR1 BR2 BR3 BRN M3a M3b CHP'],[FISL,'mur'],[ferSol.N,'om bas cote gorge haut clair jour R']]);else if(S.mode==='play')DZ.Q[0].jette('bas buste col')},
  entree(){const E=sEntree1();return{E,len:12,nom:9.1,sons:SON_E1,cam:t=>cadre(CAM_E1,t),noir:t=>ez(1-S01(t,.1,.7)),bandes:t=>1-S01(t,11.6,.35),dessine(c,t){rendreFilm(c,E,t,t+3)}}},
  /* la fin part de l'ultime qui vient de toucher : même plan, même horloge. dec : où en est la scène au moment du coup */
  sortie(U){if(!U||U.id!=='ultime'){U=rythmer(pUltime(),'p1');poseDe(U)}const E=pEveil(U),dec=DEC+EV.frappe;return{E,len:E.len,dec,sons:SON_EV,cam:t=>cadre(CAM_EV,t-DEC),noir:t=>ez(S01(t,E.len-1.05,.9)),bandes:t=>S01(t,dec,.35),dessine(c,t){rendreEveil(c,E,t,gt,cadre(CAM_EV,t-DEC))}}}});
