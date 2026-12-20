# C3 plus dynamique sans être plus dur (19 déc. 2026)

Suite de `2026-12-19-c1-dynamique.md` (pauses habitées et temps forts pour tous les chapitres). Validé par Kevin sur la planche jouable `docs/planches/c3-dynamique.html` (sources `src-c3-dynamique/`). Dessin seul : aucune valeur de jeu, aucune pause raccourcie (les reprises courtes restent propres au C1).

## Ce qui change
1. **Pauses habitées** (table `DY3_T`, `06-tables.js` ; module `DY3`, `26-fx.js`). Entre deux séries (ni série, ni contre, ni cri), chaque boss fait quelque chose ; tout s'éteint en glissant dès que la série suivante part.
   - Les égarés se penchent vers le Veilleur et se balancent en vague.
   - Le chef se ramasse sur son bâton, bois baissés, la tête qui balaie.
   - La souche enfonce ses doigts dans la terre, hausse un coude après l'autre, la sève monte.
   - Le cerf baisse l'encolure, bois pointés, et encense.
2. **Temps forts** communs (`LB.fx.temps`, `shared/js/23-fx-kit.js`) branchés dans `drawScene` : caméra qui se resserre au PV perdu et au cri de rage, gerbe au contre. Coupés en mouvement réduit.

## Règles tirées
- La souche est enracinée : sa base ne bouge jamais (Kevin). Ni penchée ni tremblement ajoutés ; seuls ses bras et sa sève vivent.
- Une pause s'ajoute aux poses (jamais de bascule d'un dessin à l'autre) : elle se fond dans le sort qui suit.

## Non fait
- Les attentes à l'intérieur des sorts n'ont pas été revues (ex. phase I : la bande reste debout pendant la marche des villageois).
