# Recettes d'ajout

Remplace `C3-AJOUT-CHAPITRE.md`. Plan d'ensemble : `docs/ARCHITECTURE-CIBLE.md`. Les éléments qui n'existent pas encore (`SONS.md`, `docs/textes/`, `tests/texts.js`, `CLAUDE.md` de chapitre, `shared/sounds-stock/`) arrivent avec les lots 4 à 8 du plan.

Toutes : planche ou texte validé par Kevin d'abord ; commun réutilisé, jamais recopié ; build de `site/` commité ; une ligne dans `NOTES.md` du dossier.

- Son : 1. chercher dans `shared/sounds/` et `shared/sounds-stock/` ; 2. sinon mp3 mono dans `chapters/chN/sounds/<scène>/` (racine seulement s'il sonne dans toutes les scènes) ; 3. appel par `LB.audio` depuis `04-sfx` ou `64-music`, nulle part ailleurs ; 4. ligne dans `SONS.md` ; 5. `tests/audio.js`. Servi à un 2e chapitre : il monte dans `shared/`.
- Texte : 1. proposer, attendre la validation ; 2. `docs/LORE.md`, `docs/GLOSSAIRE.md`, `CHANGEMENTS.md` ; 3. `_('anglais','français')`, interface dans `70-texts`, narratif dans la table de la scène ; 4. `node tests/texts.js chN --write`, relire le diff de `docs/textes/chN.md` ; 5. `tests/announce.js`.
- Mécanique (sort, contre, rage) : 1. planche validée ; 2. durées dans `06-tables`, jamais en dur ; 3. logique dans `pN-logic`, rendu dans `pN-render` avec `shared/js/22-da-kit.js` ; 4. PV, seuils, rages par `LB.BOSS_DIFF` / `LB.BOSS_RULES`, écart listé dans `docs/decisions` ; 5. utile à un autre chapitre : `DEMANDES.md`, puis `shared/` ; 6. `smoke` + test ciblé de la phase.
- Scène (menu, cinématique, décor) : 1. planche validée ; 2. calques pré-rendus, `shared/js/24-cine.js`, `61-menu-scene` ; 3. fichier dans la bande 60 ou 80 ; 4. sons dans le dossier de la scène ; 5. `tests/da-static.js`.
- Boss ou phase : 1. fiche et planche validées ; 2. fichiers `pN-logic`, `pN-decor`, `pN-boss`, `pN-render` dans la bande de la phase ; 3. tables dans `06-tables` ; 4. sons dans `sounds/phaseN/` ; 5. carte de phase dans les textes ; 6. test `chN-pN.js` ; 7. fiche `CLAUDE.md` du chapitre mise à jour.
- Chapitre : 1. fiche validée ; 2. copier la disposition du dernier chapitre (section 1), `chapter.json`, `parts.txt` avec `@shared` ; 3. `CHAPTERS` dans `build/build_site.py`, `HUB_CH` dans `site/src/js/10-hub.js` ; 4. `smoke.js chN`, `boss-diff-static.js`, `texts.js chN` ; 5. périmètre `chN` dans `tests.yml`, `android.yml` ; 6. fiche `CLAUDE.md`, `docs/textes/chN.md`, `ROADMAP.md`, ligne `DECISIONS.md`.
