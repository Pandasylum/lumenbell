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

## Tenir et fatigue (même jour, plus récent : prime sur les durées ci-dessus)
Kevin : « tenir trop long par rapport à la fatigue, là, non ? » La garde fatigue après 4 s, 2,5 s et 2 s. Règle, commune avec le C4 : garde prise dès l'appel sonore et tenue jusqu'au bout, il reste au moins 0,3 s (`TENIR.marge`) avant la fatigue, dans les trois difficultés. `tests/ch3-vortex.js` le vérifie sur tous les tenirs de la phase III (35).

Puis (17 h 29, fil du C4, valable partout) : « durée de tenir identique normal et difficile, plus court en facile seulement ; les sorts doivent s'adapter à la fatigue du difficile ».

| Tenir | Facile | Normal et Difficile |
|---|---|---|
| Ronce | 0,9 s | 1,2 s |
| Ronde de feuilles | 0,9 s | 1,1 s |
| Vesse géante (Difficile seul) | | 1,1 s |
| Lucioles (Difficile seul) | | 1,2 s |
| Brame | 0,9 s | 1,05 s |
| Charge fleurie | 0,9 s | 1,2 s |
| Rages et dernier assaut du Cerf | 0,9 s | 1,2 s |

Les tenirs de 0,9 s qui existaient déjà (dernier assaut de la souche, première onde de la rage 1 du Cerf) ne changent pas. L'écart entre deux coups ne raccourcit pas.

Kevin, ensuite : « ok tant que le visuel corresponde ». Tous les tenirs de la phase III revus image par image dans ces durées. Deux n'avaient rien à l'écran avant l'ouverture de la garde, le début de la rage 1 et du dernier assaut du Cerf : ils reprennent le souffle du brame (`LEC.souffle`), qui atteint le Veilleur avant elle.

Le Veilleur lance ses contres de tout le corps (`LB.contre.corpsTir`, contres communs) : contres simples des trois phases et boule du vortex, table `TIR` (`06-tables.js`). Aucun instant de jeu changé.
