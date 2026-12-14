# Mémoire des calques pré-rendus : un ensemble par écran, libéré hors de son écran (14 déc. 2026)

Décision de Kevin : le jeu doit rester fluide et l'onglet ne doit plus être fermé sur un appareil modeste (le C2 en phase III, ~110 Mo de calques). Le rendu ne change pas.

## Règle
- `LB.mem` (`shared/js/09-mem.js`) : chaque module qui garde des calques pré-rendus les déclare comme un « ensemble » (`LB.mem.set(nom,{uses:[écrans],free})`) et signale chaque accès (`LB.mem.use(nom)`).
- Au changement d'écran (`LB.mem.enter`), les ensembles construits qui ne servent pas au nouvel écran sont libérés (pixels à zéro, références coupées) ; le prochain accès les reconstruit. Un usage de passage hors de ses écrans est libéré après 1,5 s sans usage (`LB.MEM_T.idle`).
- Un calque libéré est toujours reconstruit avant d'être dessiné : les modules passent par un accesseur (`DA3()`, `DA4()`, `init()`, `build()`, `need()`, `VAR()`), jamais par une référence gardée.
- Le menu ouvert pendant un combat garde les calques de ce combat : la reprise ne reconstruit rien en pleine phase.

## Ensembles
- C2 : `phare` (DA3 : ciel, bandes, pièces, halos, Phare ; menu, intro, outro, phase III), `phare-menu` et `phare-coque` (variantes de bandes), `sansfond` (DA4 ; phase III), `ancien` (phase II). Les plans de scène de `DA2` gardaient déjà ce principe.
- C3 : `c3-nb` (décor sans la tour : menu et scènes), `c3-br` (branche cassée), `c3-boss` (sprites du cerf et de la souche ; phase III).
- C1 : `c1-belfry` (décor du sommet ; phase III), `c1-foundry` (fonderie et ailes ; phase II).
- Hub : 9,8 Mo, la page est rechargée au lancement d'un chapitre ; rien à libérer.

## Mesures (calques vivants, Mo, `node tests/mem-probe.js`)
| | phase I | phase II | phase III | menu après une partie |
|---|---|---|---|---|
| C1 avant → après | 10 → 10 | 21 → 21 | 36 → 25 | 47 → 37 |
| C2 avant → après | 66 → 4 | 98 → 23 | 105 → 55 | 114 → 77 |
| C3 avant → après | 35 → 25 | 35 → 25 | 59 → 49 | 43 → 59 (la phase III est maintenant jouée dans le parcours) |

## Preuves
- `node tests/mem-ab.js` sur l'ancien et le nouveau site : 33 empreintes de canevas (3 chapitres, retours entre phases et menu), toutes identiques.
- `node tests/mem-roundtrip.js` : rondes rapides (menu, phase, Réessayer, pause, saut de phase) sans erreur ni canevas vide ; le test détecte un calque libéré non reconstruit.
- `node tests/da3-compare.js` : décor du Phare identique au pixel. `node tests/visual-shots.js` : zone de jeu identique ; écarts de 1 à 7 niveaux sur quelques pixels de bord de boutons (anti-crénelage du découpage, hors canevas).

## Reste
Un calque plein cadre du décor (C2 phase III ~55 Mo, C3 phase III ~49 Mo) ne peut baisser qu'en changeant le rendu ou la résolution : hors de cette décision.
