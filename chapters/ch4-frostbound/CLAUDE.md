# Chapitre IV · Frostbound (fiche)

Règles : `AGENTS.md`. Journal : `NOTES.md`. Sons : `SONS.md`. Décisions : `docs/decisions/2026-12-22-c4-refonte-planches.md` (planches), `2026-12-22-c4-p1-code.md` (code de la phase I), `2026-12-22-c4-p2-code.md` (phase II), `2026-12-22-c4-p3-code.md` (phase III), `2026-12-22-c4-cines-code.md` puis `2026-12-23-c4-films.md` (films). Textes : `docs/textes/ch4.md`, écrits à la main, jamais `--write`.

État : menu, phases I à III et films codés. Chapitre fermé au hub (`HUB_ESSAI`, voir `site/NOTES.md`).

| Fichier | Rôle |
|---|---|
| `08-matieres` (`K4`), `09-givre` (`G4`) | matières peintes et glace, pour tout le chapitre : à reprendre en phases II et III |
| `10-orbite` (`ORB`), `12-feu` (`FEU4`) | ce qui tourne autour du Veilleur : point, ombre et vent d'une orbite ; feu, fumée, éclats de glace, déflagration, communs aux sorts et aux contres |
| `13-dome` (`CASSE`) | le dôme des trois phases : tenu, lâché, brisé, trop tard, fatigue. Un tenir neuf passe par là, jamais par un code à part |
| `14-lumiere` (`LUX`), `50-mise-en-scene` (`SCN4`) | contre-jour, nuit percée, rayons, caméra ; mise en scène des entrées et des fins, posée par-dessus les gestes |
| `29-contres-finaux` (`CF4`), `29-contres-freres`, `39-contres-sentinelle`, `49-contres-blanc`, `49-contres-blanc-fin` | contres de rage et d'ultime avec l'esprit de lumière ; `CF4.k` et `CF4.u` disent lequel et depuis quand ; durées `CF4_T`, bruits `GC4S` (`06-tables`) |
| `37-contres-rage` (`GC4`) | lustre de la Sentinelle, et ce que les contres changent au décor et aux boss ; durées `GC4_T` |
| `31-p2-fissures` (`FS4`), `49-p3-ponton` (`PONT`) | ce que les chocs laissent dans la salle et sur le ponton |
| `49-p3-requin` (`NV`), `49-p3-gueule` (`GU`), `49-p3-scenes` (`SC5`) | Grand Blanc : vie, éclairage, bandes, caméra ; gueule vue de face ; naissance, lune, mort |
| `39-vortex` (`VTX4`) | les trois vortex du chapitre : étoile, ombre, encre |
| `11-terrasse` (`P1D`) | décor de la phase I et du menu, en bandes sans fin ; `prepare()` cuit une pièce par appel |
| `20-p1-logic` | ce que les trois phases partagent ; la phase I vit dans `S.f`, la II dans `S.g`, la III dans `S.g3` |
| `21-p1-tables` | places, durées, combos (`RANGS`), instants des bruits (`BRUIT`) de la phase I |
| `22-p1-logic`, `23-p1-blessures` (`FB`), `24-p1-boss`, `25-p1-fin` (`FIN1`), `25-p1-entree` (`ENT1`), `26-p1-sorts`, `26-p1-pages`, `28-p1-render` | marche et jugement, blessures, Frères, défaite, entrée, sorts, long flot de pages, image |
| `26-p1-cassures` (`DF`) | dalles brisées par les déferlantes (la trace reste) et annonce des crevasses |
| `21-p1-marche` (`RET`), `25-p1-gestes` (`GE1`), `27-p1-contres` (`NS1`) | marche des Frères et passage de la boule ; gestes de combat ; contres, souffle, éclats, boule |
| `30-p2-tables` | places, durées, coups (`P2S`), figures (`P2F`), suites (`P2R`), bruits (`P2B`) de la phase II |
| `31-p2-salle` (`P2D`), `34-p2-boss`, `34-p2-blessures` (`PL4`), `34-p2-gestes` (`GE2`), `35-p2-fin` et `35-p2-entree` (`SE4`, une seule fermeture) | salle et rosace ; armure, blessures, poses et gestes ; défaite (`FIN2`), entrée (`ENT2`) |
| `32-p2-logic`, `36-p2-sorts` (`SO4`), `37-p2-contres` (`NS2`), `38-p2-render` | scènes, jugement et rages ; signes et coups ; contres ; image |
| `33-p2-ronde` (`RON`), `46-p3-tours` (`TOUR3`) | ronde des reflets en seize vues ; copies, tempête, brasier, page qui épouse le dôme |
| `40-p3-tables` | parties, sorts, rages (`PARTIES`, `SORTS3`), durées (`P3T`), souvenirs, bruits (`BRUIT3`) |
| `40-p3-outils` à `49-p3-scene`, puis `49-p3-fin` et `49-p3-entree` (`P3` : défaite `FIN3`, entrée `ENT3`, qui ferme l'objet) | tout le dessin de la phase III, un seul objet : archives, vide, Scribe, Grand Blanc, blessures et demi-tour, signes, sorts, contres, image d'un tour. `P3.SALLE` : la salle et le Scribe pour les films |
| `48-p3-encre` (`NS3`), `48-p3-gestes` (`GE3`) | encre et contres ; gestes du Scribe, réaction du Grand Blanc |
| `49-p3-logic`, `49-p3-render` | tours, jugement, souvenirs, passages, calques cuits d'avance ; aide visuelle et noms |
| `80-cine-tables` (`CT4`), `81-cine-tour` (`CI`) | cadrages et gestes des films ; pièces cuites par plan, tour IV, écriture, lanterne gelée |
| `82-cine-meubles` (`M4`) | meubles de l'intro en vraie perspective |
| `82-cine-intro`, `83-cine-outro`, `84-cine` (`FILM`) | les cinq plans de chaque film ; textes et durées |
| `61-menu-scene` | menu : aileron net devant la lune, dos dans la brume |

## Tests
`node tests/ch4-p1.js`, `ch4-p2.js` et `ch4-p3.js [easy|normal|hard]` (parties jouées par un robot), `node tests/texts.js ch4`, `node tests/squelette.js ch4` et `statique`.
