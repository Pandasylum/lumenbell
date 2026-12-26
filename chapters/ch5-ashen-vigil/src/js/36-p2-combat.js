/* ---------- phase II, Le Désenchaîné : ses sorts, ses rages, ses scènes, branchés sur le combat commun (20-combat.js) ----------
   Les dessins : 34-p2-plans.js, 33-p2-contres.js, 31-p2-jeu.js. Les scènes : 85-entree-p2.js, 86-fin-p2.js. */
const GARDE2=RG({x:602}),REPRISE2=3.1;   /* l'ultime reprend quand sa barre est déjà au-dessus de lui */
const DEF2={ph:'p2',
  SORTS:{barre:{f:pBarre,tenir:1},ras:{f:pRas},pas:{f:pPas},traine:{f:pTraine,tenir:1}},
  rages:[()=>LOT2.rage1=pRage1b(),()=>LOT2.rage2=pRage2b()],noms:['rage1','rage2'],
  ultime:()=>{const p=pUltime2();DEF2.reprise[1]=pisteG(p.K,GT.REPOS)(REPRISE2);return p},
  reprise:[REPRISE2,GARDE2],relais:()=>pRelais2(),garde:GARDE2,
  cible:(p,h)=>ouG(GT.geo(p.f(h),0,barreDe(p,h)),p.ouv),
  /* ses blessures sont celles de la partie, jamais celles que le plan suppose */
  pose(p){if(p.jeu&&!p.blesse5){p.blesse5=1;const n=S.blesse,b=p.bl,o=p.ouv;p.bl=o&&o.gros?t=>t<o.hit?n:b(t):()=>n;if(n>1&&!p.tient)p.tient=()=>({tete:1});/* le heaume tient jusqu'à l'ultime */
      if(o&&!p.plantes)p.plantes=[[o.to+.33,(o.hit2||o.hit)+(o.gros?1.5:1.05)+.86]]}pretG(p)},
  reste:P=>P.u>.45?TPS.bras:0,
  /* de dos, il lâche le vieil homme et reprend sa barre ; barre plantée, il vient la reprendre */
  retour(p,t,P,but,d){if(P.u>.45){const f=d/1.6;return[[0,P],...retourG(GARDE2.x,0).slice(1).map(([a,...k])=>[a*f,...k])]}
    return barreDe(p,t)?[[0,P],[.1,{}],[d*.6,E5(plP(GARDE2.x),{oeil:1})],[d,but]]:[[0,P],[.12,{}],[d,but]]},
  echoue(p,t,d){p.coupe=t;p.morc=null;const P=p.f(t),fin=t+d*(P.u>.45?.86/1.6:.6);p.plantes=(p.plantes||[]).filter(q=>q[0]<=t).map(([a,b,z])=>[a,Math.min(b,fin),z]);p.mains=null;p.vieuxDevant=null},
  rendre(c,p,t,amb){if(p.id==='rage1'||p.id==='rage2')S.casse2=Math.max(S.casse2||0,p.id==='rage2'?2:1);rendre2(c,p,t,amb)}};
{const P=combat5(DEF2),d0=P.debut;
  PHASES[2]=Object.assign(P,{uses:['jeu','p2'],debut(){LOT2={};AV.porte(2);/* assis, le vieil homme garde ses blessures de la phase I */d0.call(P)},
  /* ce qui servira bientôt se cuit d'avance, une pièce par image : son dos dès l'entrée, la salle que la rage ou l'ultime va casser */
  devance(){const j=S.jeu,g=S.mode==='play'&&j&&(j.T&&j.T.g!=='sort'?j.T.g:j.suiv&&j.suiv.g),k=NIV==='difficile'&&S.casse2?2:1,p=enFacile(1,2);
    if(devance5([[GT.Q,'dos flanc basDos teteDos teteMi tetePr talon cubP'],[S2.Q,'F0 CF0 P0 CP0 A E']]))return;
    if(g==='rage')devance5([[S2.Q,`F${k} CF${k} P${p} CP${p}`],[GT.Q,'epC epT plaque fl2 br0 taille petF petD genou dos2 flanc2 teteDos2 teteMi2 tetePr2 fl3 br1']]);else if(g==='ultime')devance5([[S2.Q,`F${k+3} CF${k+3}`]])},
  entree(){const E=sEntree2();return{E,len:E.len,nom:9.8,sons:SON_E2,cam:t=>cadre(CAM_E2,t),noir:t=>ez(1-S01(t,.1,.8)),bandes:t=>1-S01(t,E.len-.4,.35),dessine(c,t){rendreFilm(c,E,t,t+3)}}},
  /* la fin part de l'ultime qui vient d'être joué, à l'instant du dernier contre */
  sortie(U){if(!U||U.id!=='ultime'){U=rythmer(DEF2.ultime(),'p2');LOT2.rage1=LOT2.rage1||pRage1b();S.casse2=S.casse2||1;U.jeu=1;U.bl=U.bl||(()=>1);pretG(U)}const E=sFin2(U);return{E,len:E.len,dec:F2C,sons:SON_F2,cam:t=>cadre(CAM_F2,t),noir:t=>ez(S01(t,E.len-1.05,.9)),bandes:t=>S01(t,F2C,.35),dessine(c,t){rendreFilm(c,E,t,gt)}}}})}

