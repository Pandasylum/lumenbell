/* ---------- LB.loop : l'unique boucle requestAnimationFrame de la série ----------
   Les boucles du jeu (Chapitre I, Chapitre II, cinématiques, fonds de menu) s'y abonnent : LB.loop.add(fn) rend un identifiant, LB.loop.remove(id) la retire.
   fn(now) reçoit l'horodatage de requestAnimationFrame, comme avant : chaque abonné garde son propre « dernier instant » et calcule son dt lui-même,
   donc la vitesse du jeu ne dépend jamais du nombre d'images (une image sautée fait simplement un dt double).
   Plafond : la fréquence de l'écran est mesurée en continu (médiane des LB.LOOP_T.win derniers écarts entre images, les écarts > gap sont ignorés).
   À LB.LOOP_T.capHz (100 Hz) et plus, une image sur deux est sautée (60 images/s à 120 Hz) ; sous ce seuil (60, 90 Hz...) fréquence native.
   Tant qu'aucun abonné n'est inscrit, aucun requestAnimationFrame n'est demandé. Onglet masqué : rAF s'arrête, au retour l'écart énorme est ignoré par la mesure. */
LB.LOOP_T={
  win:30,      /* écarts entre images retenus pour estimer la fréquence de l'écran */
  every:10,    /* l'estimation est recalculée toutes les N images */
  capHz:100,   /* fréquence (Hz) à partir de laquelle une image sur deux est sautée */
  tol:.95,     /* tolérance de mesure : plafond actif si la médiane est ≤ 1000/(capHz*tol) ms (≈ 10,5 ms) */
  off:12,      /* médiane (ms) au-dessus de laquelle le plafond est levé (écran passé sous ~83 Hz) */
  gap:250,     /* écarts plus longs (ms) : onglet masqué ou pause, ignorés */
  still:400    /* LB.still : durée (ms) d'une pause avant que la scène arrête de se redessiner (laisse finir les fondus) */
};
LB.loop=(()=>{
  const T=LB.LOOP_T,subs=new Map();
  let id=0,raf=0,list=[],prev=null,ds=[],n=0,med=0,cap=false,skip=false;
  const median=a=>{const s=a.slice().sort((x,y)=>x-y);return s[s.length>>1]};
  function tick(now){
    raf=window.requestAnimationFrame(tick);
    if(prev!==null){
      const d=now-prev;
      if(d>0&&d<T.gap){
        ds.push(d);if(ds.length>T.win)ds.shift();
        if(++n%T.every===0&&ds.length>=T.win>>1){
          med=median(ds);
          if(!cap&&med<=1000/(T.capHz*T.tol)){cap=true;skip=false}
          else if(cap&&med>T.off)cap=false}}}
    prev=now;
    if(cap){skip=!skip;if(skip)return}
    const l=list;
    for(let i=0;i<l.length;i++){const e=l[i];if(subs.has(e[0]))e[1](now)}
  }
  const rebuild=()=>{list=[...subs].map(([k,f])=>[k,f])};
  return{
    add(fn){const k=++id;subs.set(k,fn);rebuild();if(!raf)raf=window.requestAnimationFrame(tick);return k},
    remove(k){if(!subs.delete(k))return;rebuild();if(!subs.size&&raf){window.cancelAnimationFrame(raf);raf=0;prev=null}},
    /* état de la mesure (réglage, tests) : fréquence estimée de l'écran (Hz, 0 avant la première estimation) et plafond actif ou non */
    get hz(){return med?1000/med:0},
    get capped(){return cap}
  };
})();
/* ---------- LB.still : scène figée pendant la pause ----------
   Une pause laissée ouverte (fenêtre non active, onglet oublié) ne doit pas redessiner toute la scène 60 fois par seconde : LB.still.skip(on, now) rend vrai quand
   `on` (la pause est affichée) dure depuis plus de LB.LOOP_T.still ms ; la boucle du chapitre saute alors le dessin de la scène et la dernière image reste sous le voile.
   LB.still.reset() : à appeler quand le canevas a été effacé (redimensionnement). Rien d'autre ne change, la logique du jeu et l'audio ne passent pas par là. */
LB.still=(()=>{let t0=0;return{
  skip(on,now){if(!on){t0=0;return false}if(!t0){t0=now;return false}return now-t0>LB.LOOP_T.still},
  reset(){t0=0}}})();
