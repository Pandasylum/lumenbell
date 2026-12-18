# Lot 11 · C3 : déplacements, coupe P1 / P2, `70-texts`

Date : 2026-12-18. Plan : `docs/ARCHITECTURE-CIBLE.md`.

## Fait
- Ordre des fichiers du C3 = ordre d'exécution, dans les bandes du C1 : `02-core`, `06-tables`, `12-da`, `20-p1-logic`, `24-p1-boss`, `26-fx`, `27-rages`, `28-p1-render`, `30-p2-logic`, `34-p2-boss`, `38-p2-render`, `40-p3-logic`, `44-p3-boss`, `48-p3-fx`, `60-da-scenes`, `61-menu-scene`, `64-music`, `70-texts`, `74-flow`, `80-cine`, `84-sfx`, `96-loop`.
- Coupe de `30-p1` : `20-p1-logic` (phase I) et `30-p2-logic` (sorts du chef ajoutés à `SPELLS` par `Object.assign`, comme la phase III ; `passStep`, `turn2`, `CN2`). Même code.
- `70-texts` : `applyLang` (boutons, pause), sorti de `96-loop`. Cartons de phase et cinématiques restent à côté de leurs durées (règle 6).
- `const P1,P2` déclarés en fin de `06-tables` (au lieu de `20-p1-logic`) : `84-sfx` les lit au chargement.

## Preuve
- Lignes de `site/ch3/index.html` triées : seules différences = `Object.assign(SPELLS,{ … })`, `const GRID`, `const P1,P2`. Aucun autre octet de code changé.
- `texts.js ch3` : mêmes 43 couples (ordre régénéré dans `docs/textes/ch3.md`). `da-static` OK (clés de `da-baseline.json` renommées, plafonds inchangés). `ch3-p1.js normal` : phase terminée, errs [].

## Écarts au plan, à valider (le numéro suit l'ordre d'exécution)
- `26-fx`, `27-rages` au lieu de `52-fx`, `54-rages` : `28-p1-render` lit `HXF` au chargement.
- `60-da-scenes` au lieu de `62-da-scenes` : doit précéder `61-menu-scene`.
- `84-sfx` au lieu de `04-sfx` : lit `CT` (`80-cine`) et `P1` au chargement.
