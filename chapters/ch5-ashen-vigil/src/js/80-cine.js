/* ---------- FILM : intro et fin du chapitre (LB.cine) ----------
   Textes : docs/decisions/2026-12-22-lore-c5.md, mot pour mot. Dessins : FI5 (81), FO5 (89). d : durée (s), calée sur la musique (docs/planches/c5-intro-outro.html).
   Au début d'un plan l'image est encore noire : CINE5.garde rend les pièces du plan d'avant ; les siennes ont été cuites avant le film (amorce, CINE5.tout). */
const FILM=(()=>{
  const plans=(F,L)=>()=>L.map((q,i)=>Object.assign(q,{draw:(p,t,lt,st,c)=>F().plans[i](c,lt),enter:()=>CINE5.garde(F().pieces[i],F().pieces.slice(i).flat())}));
  const polices=()=>{for(const f of ['800 96px "Alegreya SC"','700 26px "Alegreya SC"'])document.fonts.load(f)};   /* avant le titre, sinon sa première image prend la police de repli */
  const film=(o,F,L)=>LB.cine.create(Object.assign({scenes:plans(F,L),onStart:polices,son},o));
  /* bruitages des films : discrets sous la musique, calés sur les instants des plans (81-cine-intro.js, 89-cine-outro.js) */
  return{
    intro:film({key:'intro',amorce:[()=>CINE5.tout(FI5.pieces),...[0,1,2,3,4].flatMap(i=>[[i,0],[i,2.4],[i,3.6],[i,5.6]])]},()=>FI5,[
      {sons:[['vent',.3,.45]],d:6.6,en:"Up there, the snow is gray. Night and day, ash from the tower falls with it.",fr:"Là-haut, la neige tombe grise. Nuit et jour, la tour y mêle sa cendre."},
      {sons:[['cendre',3.4,.55],['choc',3.85,.45]],d:7.7,en:"Families used to live at the foot of the tower. They left when the ash covered their roofs.",fr:"Des familles vivaient à son pied. Elles sont parties quand la cendre a recouvert les toits."},
      {sons:[['gronde',8.5,.45]],d:10.2,en:"They said a man lived alone in the tower. Every evening he went down under the stones, and they could hear him talking. Another voice answered him.",fr:"Elles racontaient qu'un homme vivait seul dans la tour. Chaque soir, il descendait sous les pierres, et on l'entendait parler. Une autre voix lui répondait."},
      {sons:[['pas',.5,.45],['pas',1.2,.45],['pas',1.9,.45],['pas',2.6,.45],['vent',3.4,.55],['pas',5,.4],['pas',5.7,.4]],d:6.6,en:"A silver-gray light still flickers at the top. The Watcher takes the path to the tower.",fr:"Une lueur gris argenté tremble encore au sommet. Le Veilleur prend le chemin de la tour."},
      {sons:[['tourL',2.3,.6]],d:7.2,en:"",fr:""}]),
    outro:film({tale:'outro',amorce:[()=>CINE5.tout(FO5.pieces),...[0,1,2,3,4,5].flatMap(i=>[[i,0],[i,3],[i,6]]),[1,3.4],[3,3.1]]},()=>FO5,[
      {sons:[['lampe',5,.7]],d:6.6,en:"The old man's lantern was the first to go out. Now the Unbound's lantern is fading too, and the tower goes dark with it.",fr:"La lanterne du vieil homme s'est éteinte la première. Celle de la Désenchaînée faiblit à son tour, et la tour s'éteint avec elle."},
      {d:9.2,en:"For years, they watched over each other.",fr:"Pendant des années, ils ont veillé l'un sur l'autre."},
      {sons:[['pose',6.2,.6],['pose',8.4,.5]],d:12.6,en:"The Watcher leaves the two lanterns side by side. No one else will ever know what happened here.",fr:"Le Veilleur laisse les deux lanternes côte à côte. Personne d'autre ne saura ce qui s'est passé ici."},
      {sons:[['cendre',2.6,.45],['chaine',4.2,.35]],d:7.6,en:"The ash has stopped falling. Beneath the tower, the chain lies open on the ground.",fr:"La cendre a cessé de tomber. Sous la tour, la chaîne gît au sol, ouverte."},
      {d:7.4,en:"Far away, a tower guards the last door. Its violet light is growing dim.",fr:"Loin de là, une tour garde la dernière porte. Sa lumière violette s'assombrit."},
      {d:7,en:"Chapter VI · The Breach. To be continued.",fr:"Chapitre VI · The Breach. À suivre.",col:LB.CH_COL[6]}])}})();
