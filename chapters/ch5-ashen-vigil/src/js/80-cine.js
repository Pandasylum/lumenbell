/* ---------- FILM : intro et fin du chapitre (LB.cine) ----------
   Textes : docs/decisions/2026-12-22-lore-c5.md, mot pour mot. Dessins : FI5 (81), FO5 (89). d : durée (s), calée sur la musique (docs/planches/c5-intro-outro.html).
   Au début d'un plan l'image est encore noire : CINE5.garde rend les pièces du plan d'avant et cuit les siennes. */
const FILM=(()=>{
  const plans=(F,L)=>()=>L.map((q,i)=>Object.assign(q,{draw:(p,t,lt,st,c)=>F().plans[i](c,lt),enter:()=>CINE5.garde(F().pieces[i])}));
  const polices=()=>{for(const f of ['800 96px "Alegreya SC"','700 26px "Alegreya SC"'])document.fonts.load(f)};   /* avant le titre, sinon sa première image prend la police de repli */
  const film=(o,F,L)=>LB.cine.create(Object.assign({scenes:plans(F,L),onStart:polices},o));
  return{
    intro:film({key:'intro'},()=>FI5,[
      {d:6.6,en:"Up there, the snow falls gray. Night and day, the tower mixes its ash into it.",fr:"Là-haut, la neige tombe grise. Nuit et jour, la tour y mêle sa cendre."},
      {d:7.7,en:"Families once lived at its foot. They left when the ash had covered the roofs.",fr:"Des familles vivaient à son pied. Elles sont parties quand la cendre a recouvert les toits."},
      {d:10.2,en:"They told of a man who lived alone in the tower. Each evening he went down beneath the stones, and they could hear him talking. Another voice would answer.",fr:"Elles racontaient qu'un homme vivait seul dans la tour. Chaque soir, il descendait sous les pierres, et on l'entendait parler. Une autre voix lui répondait."},
      {d:6.6,en:"A silver-gray light still trembles at the top. The Watcher takes the path to the tower.",fr:"Une lueur gris argenté tremble encore au sommet. Le Veilleur prend le chemin de la tour."},
      {d:7.2,en:"",fr:""}]),
    outro:film({tale:'outro'},()=>FO5,[
      {d:6.6,en:"The old man's lantern was the first to go out. The Unchained's fades in turn, and the tower goes dark with it.",fr:"La lanterne du vieil homme s'est éteinte la première. Celle du Désenchaîné faiblit à son tour, et la tour s'éteint avec elle."},
      {d:9.2,en:"For years, they watched over each other.",fr:"Pendant des années, ils ont veillé l'un sur l'autre."},
      {d:12.6,en:"The Watcher leaves the two lanterns side by side. No one else will know what happened here.",fr:"Le Veilleur laisse les deux lanternes côte à côte. Personne d'autre ne saura ce qui s'est passé ici."},
      {d:7.6,en:"The ash has stopped falling. Beneath the tower, the chain lies open on the ground.",fr:"La cendre a cessé de tomber. Sous la tour, la chaîne gît au sol, ouverte."},
      {d:7.4,en:"Far away, a tower guards the last door. Its violet light is growing darker.",fr:"Loin de là, une tour garde la dernière porte. Sa lumière violette s'assombrit."},
      {d:7,en:"Chapter VI · The Breach. To be continued.",fr:"Chapitre VI · The Breach. À suivre.",col:LB.CH_COL[6]}])}})();
