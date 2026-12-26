# Chapitre V · Ashen Vigil (fiche)

Règles : `AGENTS.md`. Journal : `NOTES.md`. Sons : `SONS.md`. Décision : `docs/decisions/2026-12-25-c5-p1-code.md`. Textes validés : `docs/decisions/2026-12-22-lore-c5.md`.

État : base, trois phases, menu, intro et fin codés. Tour fermée au hub (`HUB_ESSAI`).

Une seule portée pour tout le chapitre : les noms des planches (`docs/planches/src-c5-*`) sont gardés. Le dessin vient des planches, jamais redessiné.

| Fichier | Rôle |
|---|---|
| `08-matieres` (`K4`, `K5`, `toile5`, `borne5`, `ens5`) | peinture, toiles de travail, dessins cuits au premier usage et rendus au changement d'écran. Jamais de calque gardé hors d'un `ens5` |
| `09-decor-kit` (`D5`), `15-cendre` (`CD`), `16-crypte` (`S1`) | kit de décor, cendre, salle de la phase I |
| `10-desenchaine` (`DZ`), `14-desenchaine-vif` (`DV`), `30-p2-geant` (`GT`) | le géant : pièces, corps qui bouge, corps complet |
| `11-argente` (`AG`), `13-argente-vif` (`AV`), `12-cendre-argent` (`CA`) | le vieil homme : pièces, corps qui bouge et blessures ; les deux réunis |
| `17-rythme` | recale un plan sur le rythme du jeu (`rythmer`, `enchaine`, `cadence`), pauses `RY` |
| `18-jeu` | pose, marche (`marcheur`), piste, image d'un plan (`rendre`), géant endormi (`DOR`) |
| `19-contres` (`C5F`, `KC5`), `19-esprit` (`ESP`, `creux5`) | contres de rage et d'ultime, esprit de lumière, marques laissées au sol |
| `20-combat` | `combat5(D)` : combat des trois phases, mode d'emploi en tête. `SONS5`, `FIN5` : bruits des plans |
| `21-p1-plans`, `25-p1-sons`, `26-p1-combat` | phase I : sorts et rages, bruits, branchement |
| `40-p3-decor` (`S3`, `TOIT`), `47-p3-verriere`, `41-p3-lanterne` | phase III : la chambre et son toit, la verrière qui casse et le plein jour, la lanterne du cœur |
| `42-p3-jeu`, `43-p3-contres` | phase III : deux corps ou un corps et sa silhouette (`rendre3`), contres de rage et d'ultime |
| `44-p3-partie1`, `45-p3-partie2`, `46-p3-fin` | phase III : plans des deux parties, dernier contre |
| `48-p3-combat`, `49-p3-sons` | phase III : branchement, passage d'une partie à l'autre (`S.part`), bruits |
| `82-spectacle`, `83` à `89-fin-p3` | outils des scènes ; entrée et fin de chaque phase, passage de la phase III (`88`) |
| `61-menu-scene`, `80-cine`, `81-cine-*` (`CINE5`, `X5`, `NEIGE`, `FI5`), `89-cine-*` (`BR6`, `FO5`) | menu ; intro et fin : un plan = f(c, t), ses pièces dans `pieces`, cuites et rendues par `CINE5.garde` |

## Pièges
- Un plan est écrit en temps de dessin ; seul `vers()` le relie au jeu. Un coup raté se note sur le coup du plan (`src.res`).
- Phase III : `S.part` dit la partie, `S.lot3` garde les contres joués (leurs morceaux restent par terre), `S.apres` ce qui suit le film.
- Un calcul long se fait peu à peu (`p.pousse`, `PHASES[n].devance`), sinon à-coup.

## Tests
`node tests/ch5-p1.js [easy|normal|hard]`, de même `ch5-p2.js` et `ch5-p3.js` (parties jouées par un robot), `ch5-cines.js` (intro et fin jouées en entier), `ch5-parcours.js` (tout le chapitre d’une traite ; `--images dossier` pour voir les raccords), `tenirs.js ch5`, `texts.js ch5`, `squelette.js ch5` et `statique`, `audio.js`.
