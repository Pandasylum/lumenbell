# Charte des boutons et des textes (21 déc. 2026)

Validé par Kevin sur la planche `docs/planches/ui-charte.html` (« centrer les boutons (genre panneau défaite) mais je valide », 21 déc. 23 h 33). Sources : `docs/planches/src-ui/`. Aspect seulement : aucun mot, son, état ni navigation changé.

## Refusé
Première planche : plaques de métal à coins ferrés, lettres en relief, lanterne en volume (« pas fan, j'aimerais rester dans l'idée d'avant »). Ne pas y revenir.

## Retenu : l'Estampe d'avant, affinée
- Mêmes découpes, aplats, polices, liseré ; la couleur reste celle du chapitre (`--ember`, `--lis`, `--matter`, `--night`).
- Coup de pinceau discret dans les plaques et les panneaux, ombre de papier dessous. Appui : la plaque s'enfonce et s'allume.
- Boutons des panneaux (défaite, victoire, pause) centrés.
- Tout ce qui se touche fait 44 px de haut au moins. Sous-titres, règles et légendes agrandis, lisibles sur la lune.
- Titre : la cloche du filet se balance, une lueur passe sur les lettres. Même dessin dans les menus, le hub, les cinématiques et « à suivre ».
- Bouton d'action caché derrière les cartes.
- Écrans bas ou étroits : espaces resserrés, tout tient sans défiler (`tests/menu-layout.js`).

## Code
`shared/js/35-charte.js` : `LB.CHARTE_T` (temps), `LB.CHARTE_CSS()` (posée par-dessus `LB.FRAME_CSS`), `LB.charte` (textures, lettres, filet, légende). Textures et lettres préparées une fois, rien de redessiné à chaque image. `LB.nomPhase` (`24-cine.js`) : carton de nom de phase commun.

## Mesures (serveur sans carte graphique, 915 x 412, sur la planche, avant puis après, images par seconde)
| Chapitre | Menu | Combat |
|---|---|---|
| C1 | 61,1 puis 59,9 | 17,5 puis 18,7 |
| C2 | 56,1 puis 55,8 | 36,4 puis 35,0 |
| C3 | 36,4 puis 35,8 | 28,8 puis 28,5 |

Pas d'écart net, mesures bruitées. Pas mesuré sur le Redmi : à juger sur APK.
