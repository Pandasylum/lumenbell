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

**L'esprit prime sur la liste** (Kevin, 7 déc.) : appliquer les critères à la lettre a déjà fait refuser une planche (ambiance et halo de lanterne perdus). On compare à l'œil avec le C1 et avec les références ci-dessous, puis on vérifie la liste ; jamais l'inverse.

Références ajoutées par Kevin :
- Décor C3 (Bois-Sourd), planche `planches/c3-decor-c1.html`, validée le 7 déc. (lune mate en grande source), en jeu PR #281 ; profondeur et vie du décor, planche `planches/c3-profondeur.html`, validée le 8 déc. (PR #285).
- Salle des miroirs actuelle du C2 : référence validée, à ne pas « corriger » vers la liste.
- Boss C3 : planches `c3-boss-p1`, `c3-boss-p2-agglomerat`, `c3-boss-p3` (v7), sorts `c3-p1-sorts`, cinés `c3-cine-da` et `c3-menu-intro-outro`.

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

## Alignement commun (hors rendu)
Une planche ne fait pas foi pour une valeur commune (leçon du Veilleur du C3, 7 déc.). Un audit d'alignement couvre aussi placements, échelles, sol, HUD, pas seulement le code partagé. Ce qui est commun vit dans `shared/` (`LB.hero`, `LB.HERO_T`, `LB.hud`, `LB.healFor`, `LB.rageState`…) et les copies locales sont supprimées. Écarts connus et validés : `docs/decisions/2026-12-08-audit-coherence-chapitres.md`.
