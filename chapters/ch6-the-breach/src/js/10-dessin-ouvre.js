/* ---------- C6 : tout le dessin du chapitre, porté des planches validées (docs/planches/src-c6-persos, src-c6-scenes, src-c6-sorts, src-c4-refonte/kit4.js) ----------
   Ouvert ici, fermé par 19-z-dessin-ferme.js : ses noms courts (S, T, W, cl…) ne sortent pas du bloc. Les outils des trois phases sont là ; une phase neuve n'ajoute que ses plans, avant la fermeture :
   19-plans-p1.js (fait), puis 19-plans-p2.js, 19-plans-p3.js, tirés de docs/planches/src-c6-sorts/p2.js et p3.js.
   Repère des planches : Veilleur à x 185 ; le jeu pose le tout à DEC (06-tables.js) pour qu'il soit à 230 comme dans toute la série.
   Un plan est une fonction du temps (15-moteur.js) ; le combat (20-combat.js) tient l'horloge, juge les gestes et ne montre que ceux que le joueur a réussis. */
const C6=(()=>{
