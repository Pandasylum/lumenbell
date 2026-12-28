# Une seule poussière et un seul débris de pierre

État : VALIDÉ par Kevin le 28 déc. 2026 (« Tout ok et avec », 9 h 31 UTC, sur les cinq scènes avant/après ; « avec » répond à une autre question, la queue du Cerf). Demande d'origine : « unicité mon gars, ça évite ce genre de soucis ». Planche `docs/planches/poussiere-debris-avant-apres.webp`. Suite de `2026-12-26-effets-communs.md`.

Avant : boules de coton (C1, C3), cendre en dune lisse (C5), poussière en dune sur la main d'ombre (C7), blocs gris à contour (fin Briser du C7).

Fait, dans les pièces communes :
- `LB.matiere.paquets` (`shared/js/29-matiere-poussiere.js`) : poudre soufflée ou secouée. C1 : réveil, mort et fin ; C3, phase III : spores ;
- `LB.matiere.masse` (`29-matiere.js`), déjà là : fumée de la géante du C3 ;
- `LB.matiere.deferle` : mur de poussière qui roule sur le dôme ; toutes les vagues de cendre du C5 ;
- `LB.pierre.tas`, `vole`, `volee`, `gravat`, `moellon`, `plaque` (`shared/js/33-debris.js`) : la pierre cassée du pont du C1, pour tout le jeu ; posée au C1 et dans la fin Briser du C7 ;
- C7, rages 1 et 2 : poussière plus basse, la main reste lisible.

Retiré : les copies mortes de l'ancienne vague de cendre (C6 `15-matiere.js`, C7 `10-montee.js`), que rien n'appelait.

Règle : un chapitre choisit la teinte (la rampe, ou `{pal, lis, nuit}` pour la pierre), jamais la façon de dessiner. Pas de boule, pas de dune, pas de bloc à contour.

Temps, zones, dégâts, sons et textes inchangés.
