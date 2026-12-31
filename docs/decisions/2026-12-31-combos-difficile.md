# Combos : le Difficile n'enchaîne plus trois sorts (31 déc. 2026)

Kevin, 31 déc. : « On met le même nombre de combo que normal. Timing serré + mécanique ça suffit. »

Décision : en Difficile, comme en Normal, un combo compte un ou deux sorts (un avant la rage 1 ou deux, toujours deux ensuite) ; le cas à trois sorts de la partie 2 d'un boss en deux parties, après la rage 2, disparaît. Il remplace ce point de 2026-12-28-combos-communs.md.

Ne change pas : les temps, le geste en plus par phase, les plafonds de coups des rages (8 en Normal, 10 en Difficile), la montée du C7 (combos écrits).

Code : `SECONDE` et son usage retirés de `LB.combo` (shared/js/18-tirage.js) ; l'argument `seconde` de `suite` est ignoré (position gardée pour les appelants), `seconde` retiré de `taille`, des tables du C6 et de l'appel du C4. Test : tests/boss-diff-static.js.
