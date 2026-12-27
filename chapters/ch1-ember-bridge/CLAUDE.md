# Chapitre I · Ember Bridge (fiche)

Référence de la série : le rendu, les valeurs et les timings du C1 font foi. Règles : `AGENTS.md`. Journal : `NOTES.md`. Sons : `SONS.md`. Textes : `docs/textes/ch1.md`.

## Boss et phases
- P1 pont (`G`), P2 Fonderie (`Q`), P3 Clocher (`R`, `ringBell`, `FIN`).
- Cinématiques `SC` et `DRAW` ; difficulté sur `LB.BOSS_DIFF` (`shared/js/18-boss-diff.js`).

## Fichiers (`src/js/`)
- Cœur : `02-core`, `08-state`, `10-effects`, `96-loop`, `72-boot`.
- Décors : kit `21-decor-kit` (`DK`, réglages `DK.T`), matières `23-decor-matiere` (`KT`), puis un fichier par phase.
- P1 : `20-p1-logic`, `22-p1-decor`, `28-p1-render`, `29-p1-fin` (`PONT`, instants `FP`). P2 : `30-p2-logic`, `36-p2-decor` (tout le décor, `FDN`), `38-p2-render`, `39-p2-fin` (`FONDE`, instants `FF`). P3 : `40-p3-logic`, `42-p3-poses`, `44-p3-decor`, `46-p3-boss`, `47-p3-contres` (`RET`), `48-p3-render`, `49-entrees` (les trois entrées : `ENT1` à `ENT3`, instants `E1` à `E3`), `49-p3-fin` (`FINV`, la mort, instants `FIN`), `49-p3-end` (`FINCINE`, statue).
- Héros et boss : `24-hero-draw`, `26-boss-body` (`COLOSSE` ; pièce modifiée : `tools/colosse-cadres.js`), `27-boss-fx` (`FXN`, `COLFX`), `27-sorts` (`SRT` : marteau, orbe, bague, contres de la Fonderie ; `FXN.tornade`, `croissant`, `rayon`, `charge`), `27-fins-kit` (défaites : `piste`, `DEF`, `RACCORD` ; corps libre `COLOSSE.vif`), `27-gestes` (`GST` : une piste par geste de combat, lue à l'horloge de l'état). UI et textes : `60-menu`, `70-texts`. Son : `04-sfx`, `64-music`. Cinés : `78-cine-kit` (`CK` calques par plan, `SOMMET`), `80-cine-intro`, `88-cine-outro`.
- Ultimes et rages fixes : `39-ultime-lac` (`LAC`, Fonderie), `49-ultime-vol` et `49-ultime-tour` (Clocher, première et seconde partie) ; suites `RAGE2`, `RAGE3` ; `27-ultimes-kit` (`GS`) est fabriqué par `tools/c1_ultimes.py`, jamais retouché à la main. Test : `tests/ch1-ultimes.js`.
- Contres de rage et d'ultime : `29-contres-pont` (`RIP`, le moteur et le pont ; `RIP_T`, `RIP_SON`), `39-contre-fonte`, `49-contres-clocher` ; `27-plaies` (`PLAIES`, ce qui casse sur lui), `43-p3-degats` (`DEGATS`, le sommet abîmé) ; l'esprit : `LB.esprit` (`shared/js/28-esprit.js`).
- Mise en scène : `27-scenes-kit` (`SCN`), `27-vivant` (`VIVANT`, repos), `29-marques` (`MARQUES`, décor marqué), `39-p2-sortie` (`SORTIE`), `49-p3-vie` (`VIE3`, instants `VT`), `49-entree-suite` (`SUITE`, de l'intro au pont), `86-outro-braises` (`BRAISES`).
- Matières cassées et coulantes : `27-casse` (`CASSE`, `TRACES` : dalles brisées, traces des chocs), `29-p1-saut` (`PLONGE`), `39-lave` (`LAVES`), `49-neige` (`HIVER`), `80-cine-mains` (`MAINS`).
- Ordre d'assemblage : `src/parts.txt` (tout fichier doit y figurer).

## Tests
`node tests/smoke.js ch1` (attendu `errs []`), `tests/da-static.js` si graphique, `tests/keys.js` si clés. Texte : `tests/announce.js`.

## Pièges
- Un seul IIFE : tous les fichiers partagent la portée.
- Source modifiée : régénérer `site/` (`python3 build/build_site.py`) et commiter.
- Sauvegarde : clés `lb-ch1-…`, anciennes `eb-…` lues en repli ; ne rien renommer.
- Le moteur et le héros sont dans `shared/` : besoin = `DEMANDES.md`.
