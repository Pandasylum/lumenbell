# C3 · Sorts, gestes et contres (23 déc. 2026)
Planches validées par Kevin le 23 déc. : `docs/planches/c3-gestes.html`, `c3-contres-corps.html`, `c3-cerf-tenir-taper.html` (sources `src-c3-sorts/`). Pour les bois, la charge, le brame et la boule renvoyée, la dernière prime.

## Règles (valent pour tout nouveau sort)
- Le geste demandé est celui que l'image donne envie de faire : ce qui vole droit ou claque se **tape**, ce qui entoure le Veilleur se **tient**. Un même geste se lit toujours pareil.
- Un sort qui entoure le Veilleur tourne vraiment autour de lui : orbite dessinée en deux passes, plus petite et sombre derrière, plus grande devant. Jamais de modèle 3D.
- Quand le dernier geste est un vortex, le contre lance la boule dans la **tête** du boss. Remplace « Dissiper » (`2026-12-13-tenir-vortex.md`) pour ces sorts ; rages et derniers assauts gardent la foudre.
- **Un vrai tenir** (Kevin : « le tenir est un peu court par rapport à la durée du sort », « trop de temps entre le moment où les feuilles sont autour de moi et le tenir ») : la garde s'ouvre dès que l'effet entoure le Veilleur et se garde jusqu'au choc, avec 0,3 s de grâce. Prise plus tard : pas de vortex, le sort touche. Table `TENIR` (`06-tables.js`).

## Phase III
| Sort | Avant | Maintenant |
|---|---|---|
| Bois-racines | tap, tenir et relâcher, tap | une seule liane qui claque : 3 taps (2 en Facile) |
| Charge fleurie | tenir et relâcher au contact, tap sur une fleur | tenir jusqu'au choc, puis il se cabre et abat ses bois : tap |
| Brame | tenir à travers les rafales, relâcher | inchangé, le souffle ne cesse plus ; garde ouverte à 1,2 s |
| Ronce (Semis) | tenir 0,9 s | 1,35 s ; Facile 0,9 s |
| Ronde de feuilles | tenir 1,35 s | 1,55 s, garde ouverte 0,2 s plus tôt ; Facile 1,1 s |
| Vesse géante (Difficile) | tenir 0,9 s | 1,35 s, la fumée fait le tour du Veilleur |
| Lucioles (Difficile) | tenir 0,9 s | 1,65 s, l'essaim l'encercle |

Les tenirs des rages et des derniers assauts gardent leurs temps (0,9 à 1,65 s) ; seule la règle du vrai tenir s'y ajoute. Aucun rythme n'est accéléré. L'appel sonore du tenir sonne 0,45 s avant.

## Dessin
- Tenue ratée : l'anneau (feuilles, fumée, lucioles) se referme sur le Veilleur puis s'éparpille ; la liane manquée passe le bouclier et le cingle.
- Contres des phases I à III : le corps encaisse, recule et revient ; la nuit remplace l'éclair blanc. Le Marcheur de la phase II sort de derrière le flanc de la masse.
- Porteurs et villageois : inchangés, on relâche au contact.
