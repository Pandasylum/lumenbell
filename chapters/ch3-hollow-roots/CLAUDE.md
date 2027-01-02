# Chapitre III · Hollow Roots (fiche)

Règles : `AGENTS.md`. Journal : `NOTES.md`. Sons : `SONS.md`. Recette de chapitre : `docs/RECETTES.md`. Textes : `docs/textes/ch3.md`.

## Boss et phases
- P1 la bande (`20-p1-logic`, `24-p1-boss`, `28-p1-render` ; égarés `25-egares-corps`, `29-egares-bande`, `29-fin-egares`, `29-egares-sorts`), P2 l'agglomérat (`30-p2-logic`, `34-p2-boss`, `35-chef-corps`, `36-chef-masse`, `37-chef-sorts`, `38-p2-render`, `39-fin-chef` ; objet `RAM` = le dessin du chef, repris au réveil de la P3), P3 le Bois-Sourd : la souche, puis le cerf de bois (`40-p3-logic`, `44-p3-boss` poses, `45-p3-corps` dessin et transition, `47-p3-sorts` matière des sorts, `48-p3-fx` scènes ; tenir à vortex).
- Phase III verrouillée tant que la I n'est pas finie (`unlocked()`, clé `lb-ch3-unl`).

## Fichiers (`src/js/`)
- Tables de timings : `06-tables.js` (`PULSE`, `DG`, `SP`, `DIFFS` sur `LB.BOSS_DIFF`). Rages : `27-rages`, ronces de la phase I `27-ronces-feu` (`RONCES`). Onde du dernier contre : `29-onde-feu` (`ONDEF`). Contres de rage et d'ultime, sans foudre : `29-contres-finaux` (`CF3`, `CF3_T`) et ses scènes `29-contres-*`.
- DA : `12-da` (pièces validées, `BRANCH`), `13-decor` (le paysage, `DV`, table `DV_T`), `14-villageois` (villageois et Sonneur du décor et des cinés, `PERSO`), `60-da-scenes` (repères communs). Égarés : `25-egares-corps` (`EG`, les neuf corps et l'outil de dessin : volumes, membres, tissus, pièces cuites), villageois dessiné par `26-villageois` (`VI` : égarés qui arrivent et fin du cerf ; plus aucun sort à villageois). Dessin : `28-p1-render`, `38-p2-render`. Sorts et contres de la P1 : `29-egares-sorts` (`SO`). Effets : `26-fx` (dont `DY3` : pauses habitées et temps forts, table `DY3_T`).
- Pièces du décor en volume : `12-pieces` (`PIECES3`, à reprendre avant de dessiner une pierre, une racine ou une feuille).
- Lieu : `12-lieu` (`LIEU`, état du décor d'une phase à l'autre), `13-foret` (`FORET`, `ARBRES` du Difficile). Scènes : `50-scene-outils` (`OUT3`), `51` chef, `52` égarés, `53` naissance, `54` cerf en combat, `55-film` (laquelle se joue) ; intro et tour de l'outro : `80-cine-spectacle`.
- Sorts des tenirs : P1 `flammes`, `bougies` (rage 2), `foret` (dernier assaut) : `29-flammes` (`FL`), la leçon (`leconC3`) dans `20-p1-logic` ; P2 `brume`, `etreinte` : `29-brume` (`BRU`), `30-p2-logic` ; P3 `seve` : `SVE` (`48-p3-fx`), `40-p3-logic`.
- Tenirs et vortex : règles dans `20-p1-logic` (`cedeC3`, `romptC3`, `tardC3`), table `TENIR` (06) ; dessin `CER` (`48-p3-fx`) et `TB`, la boule du chef (`38-p2-render`). Un tenir raté brise toujours le dôme (`docs/GRAMMAIRE-SORTS.md`).
- Son : `64-music`, `84-sfx`. Ciné : `80-cine`. Textes d'interface : `70-texts`. Flux et boucle : `74-flow`, `96-loop`.
- Ordre d'assemblage : `src/parts.txt`.

## Tests
`tests/ch3-p1.js`, `ch3-rose.js`, `ch3-p2.js`, `ch3-p3.js`, `ch3-vortex.js`, `da-static.js`. Texte : `tests/announce.js`.

## Pièges
- Un seul IIFE : le numéro suit l'ordre d'exécution. `const` lus au chargement : `P1`/`P2` (`06-tables`), `HXF` (`26-fx`), `SC3` (`60-da-scenes`), `CT` (`80-cine`). Ajouter un fichier : vérifier que la page se charge sans erreur.
- Aucun héros, sort ni son copié : tout vient de `shared/`.
- Source modifiée : régénérer `site/ch3/` (`build_site.py`) et commiter.
- Planches validées dans `docs/planches/` : aucun graphique codé sans elles.
