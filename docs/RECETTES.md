# Recettes d'ajout

Toutes : planche ou texte validé par Kevin d'abord ; commun réutilisé, jamais recopié ; build de `site/` commité ; une ligne dans `NOTES.md` du dossier. Historique du rangement (plan en 13 lots, fait le 18 déc. 2026) : `docs/archive/docs/ARCHITECTURE-CIBLE.md`.

## Disposition d'un chapitre
`chapters/chN-nom/` : `CLAUDE.md` (fiche, 40 lignes au plus), `NOTES.md` (journal), `SONS.md`, `chapter.json` (id, titre, liste `sounds`), `src/parts.txt` (ordre d'assemblage avec `@shared`), `src/page/`, `src/js/`.

Bandes de numéros (dans une bande, le numéro suit l'ordre d'exécution : une seule IIFE, les `const` lus au chargement doivent être déclarés avant) :

| Bande | Rôle | Noms |
|---|---|---|
| 00-09 | Socle | `00-open`, `02-core` (état, `CHAPTER`), `04-sfx`, `06-tables` (timings, difficulté), `08-state` |
| 10-19 | Commun du combat | `effects`, `da`, `decor`, `draw-helpers`, `hero-states`, `hero-draw` |
| 20-29 | Phase I | `p1-logic`, `p1-decor`, `p1-boss`, `p1-render`, `p1-fx` |
| 30-39, 40-49 | Phases II, III | mêmes suffixes (`p3-form2-…` pour une seconde forme) |
| 50-59 | Transverse au combat | `counters`, `rages`, `fx`, `stills` |
| 60-69 | Menu et musique | `60-menu`, `61-menu-scene`, `64-music` |
| 70-79 | Textes, déroulé | `70-texts`, `72-boot`, `74-flow`, `78-events` |
| 80-89 | Cinématiques | `80-cine-intro`, `84-cine-phases`, `88-cine-outro` |
| 96 | Boucle | `96-loop` |

Le nom du lieu ou du boss ne va pas dans le nom de fichier : il va dans la fiche `CLAUDE.md`. Écarts connus (C2, C3) : leur fiche.

## Recettes
- Son : 1. chercher dans `shared/sounds/` ; 2. sinon y ajouter le mp3 mono (CC0, `tools/son/cc0/`) ; dans tous les cas, une ligne dans la liste `sounds` de `chapters/chN/chapter.json` (`{nom: groupe}` ou `{nom: {fichier, groupe}}`, groupe `commun` seulement s'il sonne dans toutes les scènes) ; 3. appel par `LB.audio` depuis `04-sfx` ou `64-music`, nulle part ailleurs ; 4. `SONS.md` si une règle change ; 5. `tests/audio.js`.
- Texte : 1. proposer, attendre la validation ; 2. `docs/LORE.md`, `docs/GLOSSAIRE.md`, `CHANGEMENTS.md` ; 3. `_('anglais','français')`, interface dans `70-texts`, narratif dans la table de la scène ; 4. `node tests/texts.js chN --write`, relire le diff de `docs/textes/chN.md` ; 5. `tests/announce.js`.
- Mécanique (sort, contre, rage) : 1. planche validée, face à `docs/GRAMMAIRE-SORTS.md` ; 2. durées dans `06-tables` (ou la table du chapitre), jamais en dur ; 3. logique dans `pN-logic`, rendu dans `pN-render` avec `shared/js/22-da-kit.js` et `23-fx-kit.js` (chercher d'abord l'effet dans `LB.fx`, `LB.da`, `LB.foudre`, `LB.impact`) ; 4. PV, seuils, rages par `LB.BOSS_DIFF` / `LB.BOSS_RULES`, écart listé dans `docs/decisions` ; 5. utile à un autre chapitre : `DEMANDES.md`, puis `shared/` ; 6. sort tenu ou vortex : `LB.tenir`, sa ligne dans `CHAPITRES` (`tests/tenirs.js`) ; 7. `smoke` + test ciblé de la phase.
- Scène (menu, cinématique, décor) : 1. planche validée ; 2. calques pré-rendus (`LB.cacheLayer`, `LB.mem`), `shared/js/24-cine.js`, `61-menu-scene` ; 3. fichier dans la bande 60 ou 80 ; 4. sons listés dans le groupe de la scène ; 5. `tests/da-static.js`.
- Boss ou phase : 1. fiche et planche validées ; 2. fichiers `pN-logic`, `pN-decor`, `pN-boss`, `pN-render` dans la bande de la phase ; 3. tables dans `06-tables` ; 4. sons dans le groupe `phaseN` ; 5. carte de phase dans les textes ; 6. test `chN-pN.js` ; 7. fiche `CLAUDE.md` du chapitre mise à jour.
- Chapitre : 1. fiche validée ; 2. `python3 tools/nouveau_chapitre.py chN-nom "Titre"` : un chapitre qui se joue déjà en blocs gris, tout le commun branché (modèle : `tools/modele-chapitre/`), puis remplir la liste de sa fiche `CLAUDE.md`, planche ou texte validé d'abord ; 3. `CHAPTERS` dans `build/build_site.py`, `HUB_CH` dans `site/src/js/10-hub.js` ; 4. `smoke.js chN` (ou tests de phase), `boss-diff-static.js`, `texts.js chN` ; 5. ses groupes dans `tests/plan.js` (dont « Squelette · chN » : `squelette.js chN`, et `tenirs.js chN` dans « Tenirs et vortex »), sa ligne dans `CHAPITRES` (`tests/tenirs.js`), `android.yml` ; 6. fiche `CLAUDE.md`, `docs/textes/chN.md`, `ROADMAP.md`, ligne `DECISIONS.md` ; 7. budget perf de `docs/PRINCIPES.md`.
