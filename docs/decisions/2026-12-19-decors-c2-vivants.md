# Décors du Chapitre II : volume, perspective et vie (19 décembre 2026)

Validé par Kevin sur planche jouable (« Parfait ») : `docs/archive/planches/c2-decors-vivants.html` (sources `docs/archive/planches/src-c2-decors/`, boutons Avant / Après par phase).
Méthode : celle des décors du C1 (`docs/decisions/2026-12-18-decors-c1-vivants.md`), reprise telle quelle. Code : `chapters/ch2-silent-bells/src/js/17-decors.js` (`DEC`, réglages de la vie dans `DEC.T`).

## Ce qui change en jeu
- **Phase I, la salle des miroirs** (point de fuite 470, 262) : quai de pierre le long du mur (dessus dallé en fuite, la trappe y est posée), piliers à trois faces sur socle, travée du treuil creusée en profondeur (berceau, niche au miroir vide), escalier maçonné, second vol et galerie à corbeaux, miroirs de galerie, nervures de la voûte ; dalles noyées en fuite, arc proche, tambour de colonne et cadre brisé au premier plan. Vie : reflets qui passent sur les miroirs, poussière dans la lumière, chaînes, tenture, algues, clapot.
- **Phase II, la cale** (point de fuite 480, 250, celui du plafond) : muraille à bordé, membrures et serres à trois faces, courbes sous le pont et au pied, brèche avec l'épaisseur de la coque et des membrures rompues en contre-jour, hublots, échelle rompue, caisses, tonneaux, hamac ; plancher à bordages en fuite ; épontille et crochet pendu au premier plan. Vie : reflets de l'eau au pied de la muraille, gouttes, hamac, embruns, oiseaux au large.
- **Phase III, les récifs** (horizon 382 dans le repère de la maquette) : pont de l'épave en fuite, membrures proches et lointaines, haubans, mer à houle en fuite, lune peinte, nuages mats, îlots. Vie : étoiles, étoile filante, nuages, oiseaux, houle, écume, lambeau de voile, cordages, gerbe sur le bord du pont.
- La brèche de la cale montre le lointain de la phase III (même lune, même Phare).

## Gardé tel quel
- Tout le combat : places, `GY`, trappe, treuil, brèche, tour, effets d'eau, reflet du sol. Aucun timing, aucune valeur.
- Salle : le grand miroir éclairé derrière la Voix et le grand halo chaud de la lanterne sur le mur (refus de leur perte le 7 décembre).
- Récifs : Phare de pierre (dessin A17), cloches tombées et pics de récif aux mêmes places, bâton de l'ancienne Veilleure. Le menu garde l'ancien ciel (`ciel` de `42-p3-da.js`).

## Écarts et points à connaître
- Salle : la ligne d'eau reste aux pieds des personnages (le reflet du sol recopie l'image au-dessus de `GY`). La profondeur vient du quai derrière eux et des dalles devant, pas d'un sol reculé.
- `tests/da-baseline.json` : `16-backgrounds.js` passe de 8 à 4, `17-decors.js` entre à 4 (halo de lanterne déplacé, reflets sur l'eau des trois sols). Total du chapitre inchangé, aucun nouveau grand halo.
- Ancien dessin fixe retiré de `16-backgrounds.js` (mur, escalier, piliers, cordes, coque, membrures, sols). La planche se construit sur le site d'avant cette PR.
- Non revus à l'œil : écran de fin de phase II, cinématiques de la phase III. Coût mobile non mesuré sur appareil (à juger sur APK).
