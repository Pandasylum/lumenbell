# Chapitre VI · The Breach (fiche)

Règles : `AGENTS.md`. Journal : `NOTES.md`. Sons : `SONS.md`. Recette de chapitre : `docs/RECETTES.md`.

Né du modèle (`tools/modele-chapitre/`) : il se joue déjà, en blocs gris. Le commun est branché, il reste à remplir, chaque planche ou texte validé d'abord :

- [ ] Palette : `src/page/style.css` (`:root`), `CHAPTER` (`02-core`), `LB.CH_COL` et `LB.CH_LIS` (`shared/js/24-cine.js`)
- [ ] Textes : `70-texts` (« À ÉCRIRE »), nom de l'Épreuve (`02-core`), légendes (`80-cine`)
- [ ] Décor : `10-decor`, un paysage par phase
- [ ] Boss : `24-p1-boss`, `34-p2-boss`, `44-p3-boss` ; sorts et coups : `28-p1-render`, puis `38-p2-render`, `48-p3-render`
- [ ] Sorts : un geste = une lecture à l'image (`docs/GRAMMAIRE-SORTS.md`). Tenirs et vortex : table `COUPS.tenus` (`06-tables`), règle commune `LB.tenir`, jamais recodée ; planches déjà faites à relire face à cette page avant de coder ; ligne du chapitre dans `CHAPITRES` (`tests/tenirs.js`) et dans `tests/plan.js`
- [ ] Mécaniques propres : `06-tables`, puis `30-p2-logic`, `40-p3-logic` si `20-p1-logic` ne suffit pas
- [x] Menu : `61-menu-scene` ; intro, choix et fins : `80-cine`, dessins `19-x-films` (fabriqué, `tools/c6_films.js`)
- [ ] Musiques (prêtées par le Chapitre I) : `chapter.json`, `64-music` ; bruitages : `04-sfx`

## Tests
`node tests/tenirs.js ch6` (chaque tenir, joué de six façons), `node tests/squelette.js ch6` (image, son, poids, téléphone) et `node tests/squelette.js statique` (code).
