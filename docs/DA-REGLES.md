# DA · le Chapitre I fait foi pour le rendu

Règle de Kevin (7 déc. 2026) : décors, sorts, contres, boss, cinématiques de **tous** les chapitres reprennent le rendu du Chapitre I. Charte d'origine : `docs/decisions/2026-11-27-charte-graphique.md`. Décision : `docs/decisions/2026-12-07-da-c1-partout.md`. Avant tout graphique neuf : planche validée par Kevin (CLAUDE.md, section DA).

## Critères vérifiables
Chaque point se contrôle en lisant le code ou en regardant une capture à côté du C1.

1. **Masses mates** : murs, sol, troncs, coques se lisent en tons posés (un dégradé doux à 2 ou 3 tons sous les assises est permis : le pont du C1 en fait autant). Jamais de masse brillante ou de dégradé qui remplace la forme.
2. **Pinceau** : chaque grande forme reçoit des touches (`brush`/`touches`/`grain`) **clippées dans sa forme** (voir `brush` dans `20-p1-bridge-decor.js`). Pas de texture posée à plat sur tout l'écran.
3. **Tons et liseré** : quelques tons par plan (assises, touches, ombre) et un **liseré clair** sur le bord tourné vers la source (trait `rgba(255,196,150,.3)` du pont C1). Aucun contour noir.
4. **Une lumière chaude** : la lanterne (et, au C1, la braise) est la seule lumière chaude propre au joueur ; les autres sources sont froides ou éteintes. Pas de grand halo qui noie le plan : une lueur est un petit sprite.
5. **Palette retenue** : teinte du chapitre (braise I, marée II, mousse III) en peu de tons désaturés ; le saturé est réservé à ce qui doit être lu (annonce, contre, repère).
6. **Plans distincts** : cinq plans (source, lointain, structure, sol, air) ; plus un plan est loin, plus il se fond dans la brume.
7. **Sol avec de la matière** : dalles, planches, racines à arête éclairée, jamais un plan lisse.
8. **Fixe pré-rendu** : tout ce qui ne bouge pas est dessiné une fois dans un calque (`LB.cacheLayer`) puis recopié ; seul le vivant (brume, braise, lueurs) se dessine à chaque image.
9. **Sorts et contres** (même style que le C1) : formes nettes en aplats découpés (flamme, éclat, lame, anneau), tons du chapitre, liseré clair ; lisibles sur le décor ; pas de boule de lumière floue qui remplace la forme. Le contre répond à l'attaque, dans la forme et le ton du sort.
10. **Valeurs de jeu intactes** : un correctif visuel ne touche ni timing ni PV ni fenêtre (CLAUDE.md, règles 6 et 7).

## Références validées par Kevin
En cas de doute entre ces critères et ces rendus, ces rendus gagnent : salle des miroirs actuelle du C2 (phase II), décor A19 du C2 (phase III), planches C3 validées (`docs/decisions/2026-12-07-c3-da-validee.md`). Les critères décrivent le C1 ; l'œil de Kevin tranche.

## Fichiers de référence du C1
| Sujet | Fichier |
|---|---|
| Décor en calques, pinceau, liseré (pont) | `chapters/ch1-ember-bridge/src/js/20-p1-bridge-decor.js` |
| Décor de la tour (phase III) | `chapters/ch1-ember-bridge/src/js/52-p3-belfry-decor.js` |
| Sorts et contres, phase I / II / III | `32-p1-bridge-render.js`, `40-p2-foundry-render.js`, `56-p3-belfry-render.js` (même dossier) |
| Fin de phase III (foudre, glas) | `58-p3-belfry-fin.js` |
| Rayon de la lanterne (aplats nets) | `shared/js/20-watcher.js` (`LB.lanternBeam`), `24-hero-draw.js` |
| Cinématiques (kit commun) | `shared/js/22-da-kit.js`, `76-cine-intro.js`, `80-cine-outro.js` |
| Maquettes | `docs/decisions/da/maquette-a9.html` (pont), `maquette-a10.html` (cale) |
| Exemple d'un autre chapitre au bon niveau | C2 phase III : `41-beacon-da.js` (calques, liseré, touches) ; C3 sorts : `38-fx.js` (pinceau validé) |

## Vérification automatique (CI)
`tests/da-static.js` (étape de `tests.yml`, sans navigateur) compte par fichier les halos (`glow…(`, `shadowBlur`, composite `screen`) et les compare à `tests/da-baseline.json`. Il échoue si un fichier dépasse son plafond ou si un nouveau fichier en contient. Les dégradés ne sont pas comptés. Les plafonds ne montent jamais sans décision : `node tests/da-static.js --update` les abaisse seulement. Il ne juge pas le rendu : il empêche la dérive, la planche et l'œil de Kevin restent la preuve.

## Check-list de fin de session (tout graphique)
Planche validée citée ? Critères 1 à 9 relus sur ce qui a changé ? Plafonds abaissés si du code a été retiré ? Sinon, ne pas écrire « conforme ».
