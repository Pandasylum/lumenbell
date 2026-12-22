# DA · le Chapitre I fait foi pour le rendu

Refonte du 21 déc. 2026 : la référence de lumière et de matière est la P1 du C1 (`docs/planches/c1-p1-da-plus.html`). Méthode de chaque lot : `docs/decisions/2026-12-21-refonte-da.md`.

Règle de Kevin (7 déc. 2026) : décors, sorts, contres, boss, cinématiques de **tous** les chapitres reprennent le rendu du Chapitre I. Charte d'origine : `docs/decisions/2026-11-27-charte-graphique.md`. Décision : `docs/decisions/2026-12-07-da-c1-partout.md`. Avant tout graphique neuf : planche validée par Kevin (`AGENTS.md`, section DA).

## Critères vérifiables
Chaque point se contrôle en lisant le code ou en regardant une capture à côté du C1.

1. **Masses mates** : murs, sol, troncs, coques se lisent en tons posés (un dégradé doux à 2 ou 3 tons sous les assises est permis : le pont du C1 en fait autant). Jamais de masse brillante ou de dégradé qui remplace la forme.
2. **Pinceau** : chaque grande forme reçoit des touches (`brush`/`touches`/`grain`) **clippées dans sa forme** (voir `brush` dans `22-p1-decor.js`). Pas de texture posée à plat sur tout l'écran.
3. **Tons et liseré** : quelques tons par plan (assises, touches, ombre) et un **liseré clair** sur le bord tourné vers la source (trait `rgba(255,196,150,.3)` du pont C1). Aucun contour noir.
4. **Une lumière chaude** : la lanterne (et, au C1, la braise) est la seule lumière chaude propre au joueur ; les autres sources sont froides ou éteintes. Pas de grand halo qui noie le plan : une lueur est un petit sprite.
5. **Palette retenue** : teinte du chapitre (braise I, marée II, mousse III) en peu de tons désaturés ; le saturé est réservé à ce qui doit être lu (annonce, contre, repère).
6. **Plans distincts** : cinq plans (source, lointain, structure, sol, air) ; plus un plan est loin, plus il se fond dans la brume.
7. **Sol avec de la matière** : dalles, planches, racines à arête éclairée, jamais un plan lisse.
8. **Fixe pré-rendu** : tout ce qui ne bouge pas est dessiné une fois dans un calque (`LB.cacheLayer`) puis recopié ; seul le vivant (brume, braise, lueurs) se dessine à chaque image.
9. **Sorts et contres** (même style que le C1) : formes nettes en aplats découpés (flamme, éclat, lame, anneau), tons du chapitre, liseré clair ; lisibles sur le décor ; pas de boule de lumière floue qui remplace la forme. Le contre répond à l'attaque, dans la forme et le ton du sort.
10. **Valeurs de jeu intactes** : un correctif visuel ne touche ni timing ni PV ni fenêtre (`AGENTS.md`, règle 7).

Règles venues des retours de Kevin (21 et 22 déc. 2026) :

11. **Demi-tour en volume** : un personnage qui se retourne passe par des poses intermédiaires dessinées (2.5D à la main). Jamais à plat (largeur écrasée ou miroir d'un coup), jamais de modèle 3D.
12. **Tenir puis relâcher** : le vortex commun (`LB.vortex`, `shared/js/39-vortex.js`), à la teinte du chapitre. La boule grossit avec ce qu'elle absorbe, jamais d'un coup. Exception : un saut chargé (C4, phase I) ne renvoie rien, donc pas de vortex ; la neige se soulève aux pieds (`LB.fx.neigeSaut`).
13. **Lisibilité d'un sort** : pas de contour noir, blanc ou épais, pas de couleur claire ni de traînée colorée ajoutée sur l'objet. On le lit par sa matière et ce qu'il dérange (eau, fumée, poussière, feuilles), dans la palette du fond ; il apparaît progressivement, sans découpe brusque ; un éclat reste un éclat. Jamais enlaidir le boss ou le fond pour détacher un sort.
14. **Geste et projectile** : jamais de geste de lancer sans projectile.
15. **Palette d'un boss** : accordée à son fond (même lumière, ombres teintées), sans s'y fondre ni perdre ses couleurs propres ; matière peinte.
16. **Boss blessé** : il paraît blessé après chaque rage.
17. **Menus** : le boss est dans l'ombre, à moitié caché, peu reconnaissable.

## Références validées par Kevin
En cas de doute entre ces critères et ces rendus, ces rendus gagnent : ceux de la liste ci-dessous. Les critères décrivent le C1 ; l'œil de Kevin tranche.

**L'esprit prime sur la liste** (Kevin, 7 déc.) : appliquer les critères à la lettre a déjà fait refuser une planche (ambiance et halo de lanterne perdus). On compare à l'œil avec le C1 et avec les références, puis on vérifie la liste ; jamais l'inverse.

Références en vigueur depuis la refonte (planches validées, `docs/planches/`) :
- **Décors** : la P1 du C1 refaite, `c1-p1-da-plus.html` ; puis `c1-fonds.html`, `c2-fonds.html`, `c3-fonds-cines.html`.
- **Personnages et boss** : la nouvelle Voix du C2, `c2-voix.html` ; puis `veilleur.html`, `c1-colosse.html`, `c2-ancien.html`, `c2-phare-sans-fond.html`, `c3-egares.html`, `c3-chef-ramures.html`, `c3-p3-refonte.html`.
- **Hub, menus, boutons** : `hub-affiche.html` (hub), `hub-menus.html`, `ui-charte.html`.
- Une planche par lot, ses sources dans `src-…/`. Planches remplacées par la refonte : `docs/archive/planches/` (jamais comme référence).

## Fichiers de référence
| Sujet | Fichier |
|---|---|
| Lumière, matière, peinture en volume | `shared/js/22-da-kit.js` (`LB.da`), `33-volume.js` (`LB.vol`) |
| Feu, traînées, filets | `shared/js/23-fx-kit.js` (`LB.fx`) |
| Décors du C1 | `21-decor-kit.js` (`DK`), `22-p1-decor.js`, `36-p2-decor.js`, `44-p3-decor.js` (`chapters/ch1-ember-bridge/src/js/`) |
| Décors du C2, du C3 | C2 `15-decor-kit.js`, `17-decors.js`, `19-decor-recifs.js`, `20-decor-cale.js` ; C3 `13-decor.js` |
| Corps de boss | C2 `25-voix-corps.js`, `35-ancien-corps.js` ; C1 `26-boss-body.js` ; C3 `25-egares-corps.js`, `35-chef-corps.js`, `45-p3-corps.js` |
| Sorts et contres | C2 `39-voix-sorts.js`, `51-voix-contres.js`, `36-ancien-sorts.js` ; C3 `29-egares-sorts.js`, `37-chef-sorts.js`, `47-p3-sorts.js` ; C1 `27-boss-fx.js`, `47-p3-contres.js` |
| Veilleur, rayon de la lanterne | `shared/js/20-watcher.js` |
| Cinématiques | `shared/js/24-cine.js` ; C1 `78-cine-kit.js`, C2 `82-cine-da.js`, C3 `80-cine.js` |

## Vérification automatique (CI)
`tests/da-static.js` (étape de `tests.yml`, sans navigateur) compte par fichier les halos (`glow…(`, `shadowBlur`, composite `screen`) et les compare à `tests/da-baseline.json`. Il échoue si un fichier dépasse son plafond ou si un nouveau fichier en contient. Les dégradés ne sont pas comptés. Les plafonds ne montent jamais sans décision : `node tests/da-static.js --update` les abaisse seulement. Il ne juge pas le rendu : il empêche la dérive, la planche et l'œil de Kevin restent la preuve.

`tests/squelette.js` mesure chaque chapitre livré, en téléphone paysage : pièces communes utilisées et non recopiées, clarté, couleurs criardes, tons chauds, légendes, poids, sons. Il remplace la comparaison à la main avec le Chapitre I pour ce qui se mesure ; écarts connus dans `tests/squelette-ecarts.json`, détail dans `docs/decisions/2026-12-22-squelette.md`.

### Ce qui est contrôlé, ce qui reste à l'œil
| Règle | Contrôle | Effet |
|---|---|---|
| Halos (4, 9) | `da-static.js` | bloque |
| Pièces communes, rien de recopié, calques cuits (8), poids | `squelette.js` | bloque |
| Clarté, couleurs criardes, tons chauds, mesurés sur l'image (4, 5) | `squelette.js chN` | bloque |
| Relâcher sans vortex commun, vortex redessiné (12) | `squelette.js statique` | bloque |
| Trait noir ou blanc dans un fichier de sorts (3, 13) | `squelette.js statique` | avis |
| Largeur multipliée par un cosinus (11) | `squelette.js statique` | avis, ne voit que ce cas |
| Ressemblance à la planche, matière, pinceau, plans, teinte du chapitre, contre qui répond au sort, lisibilité, demi-tours, 14 à 17 | l'œil, à côté du C1 | |

Un chapitre neuf n'a aucun écart connu : tout ce qui bloque vaut pour lui dès sa création.

## Check-list de fin de session (tout graphique)
Planche validée citée ? Critères 1 à 9 et 11 à 17 relus sur ce qui a changé ? Plafonds abaissés si du code a été retiré ? Sinon, ne pas écrire « conforme ».

## Alignement commun (hors rendu)
Placements, échelles, sol, HUD : `docs/PRINCIPES.md`, « Cohérence ». Écarts connus et validés : `docs/decisions/2026-12-08-audit-coherence-chapitres.md`.
