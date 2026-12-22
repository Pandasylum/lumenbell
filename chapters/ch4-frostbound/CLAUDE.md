# Chapitre IV · Frostbound (fiche)

Règles : `AGENTS.md`. Journal : `NOTES.md`. Sons : `SONS.md`. Décisions : `docs/decisions/2026-12-22-c4-refonte-planches.md` (planches), `2026-12-22-c4-p1-code.md` (code de la phase I). Textes : `docs/textes/ch4.md`, écrits à la main, jamais `--write`.

État : menu et phase I codés ; phases II et III et films encore en blocs gris (`18-socle`), un lot chacun. Chapitre fermé au hub (`HUB_ESSAI`, voir `site/NOTES.md`).

| Fichier | Rôle |
|---|---|
| `08-matieres` (`K4`), `09-givre` (`G4`) | matières peintes et glace, pour tout le chapitre : à reprendre en phases II et III |
| `11-terrasse` (`P1D`) | décor de la phase I et du menu, en bandes sans fin ; `prepare()` cuit une pièce par appel |
| `18-socle` | blocs gris des phases II et III : à vider au fil des lots |
| `20-p1-logic` | tour de jeu commun aux trois phases ; la phase I passe par `S.f` |
| `21-p1-tables` | places, durées, combos (`RANGS`), instants des bruits (`BRUIT`) de la phase I |
| `22-p1-logic`, `24-p1-boss`, `26-p1-sorts`, `28-p1-render` | marche et jugement, Frères, sorts, image |
| `61-menu-scene` | menu : aileron net devant la lune, dos dans la brume |

Reste à faire, chaque lot sur sa planche : phase II (`30` à `39`), phase III (`40` à `49`), films (`80`), musiques de `tools/son/ch4/jeu/`.

## Tests
`node tests/ch4-p1.js [easy|normal|hard]` (partie jouée par un robot), `node tests/texts.js ch4`, `node tests/squelette.js ch4` et `statique`.
