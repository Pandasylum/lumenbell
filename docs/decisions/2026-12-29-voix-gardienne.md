# Voix du C2 : vraies déchirures, vrai bras, et la femme dans l'eau (29 déc. 2026)

État : accepté par Kevin. La femme dans l'eau : « attache les tresses, mais ouii ». Puis, l'image retouchée et la planche des bras et de la robe lui étant montrées avec la question « C'est bon pour toi ? » : « non non, c'est bon si c'est le bon reflet » (il répond aussi par là au miroir de l'entrée, laissé tel quel). Il n'a rien dit de précis sur les bras ni la robe : la Direction lit cet accord comme valant pour toute la Voix. Images de référence reprises : `p1-fin`, elles seules.

- « toujours une vraie déchirure » : robe, capuche et manche ont un bord, une épaisseur, une ombre et un dessous. Le bras nu sort de sous la cape, avec sa manche et son coude, mains sur le visage comprises.
- « le reflet dans l'eau devrait la représenter elle adulte (voir la petite fille dans du tuto) » : à l'entrée et à la défaite, l'eau montrait le Veilleur du joueur teinté en bleu. Elle montre maintenant la petite fille du rempart devenue femme : même violet, même capuche dont la pointe retombe, mêmes tresses à ruban, mêmes yeux. Elle a sa lanterne de Veilleuse, flamme turquoise et faible : basse dans sa main à l'entrée, posée près d'elle à la mort. Aucun texte, `docs/LORE.md` pas touché.
- « attache les tresses, mais ouii » : elles partent des cheveux, sous la capuche, passent devant le col et suivent la tête.
- « mais faut montrer une personne triste » : buste et tête penchés, épaules tombantes, paupières lourdes, sourcils levés au milieu ; à la mort, sa main se tend sans force.
- « quand elle la voix pleure, ele pleure » : mains sur le visage, larmes de la même couleur, épaules qui tremblent, tant que la Voix pleure et que l'eau est à l'image. À l'entrée la Voix ne pleure pas : elle est triste, sans larmes.
- « et positionne bien le reflet sous les pieds » : le reflet se pose à chaque image sous le bas de la robe, ou sous le bout des cordes quand la robe est déchirée, et suit la Voix.
- « Si l'image apparait dans le miroir pense à corriger » : le miroir de l'entrée montre le Veilleur lui-même, dans sa lumière d'or, puis la Voix. La femme n'y était pas ; rien n'y est changé.
- Aucun temps de combat, aucun PV changé ; à la mort, le reflet apparaît 0,1 s plus tôt.

## Dans le code
`GARD` (85-cine-gardienne.js) : le dessin. `MV.geste` et `EV.geste` : son geste. `CV.lagSnap` la pose dans l'eau ; `MV.veilleuse` la garde entière dans l'eau visible. `CV.pied` : le bas de la Voix tel qu'il vient d'être dessiné (`s.pied`, 25-voix-corps.js et 26-voix-plaies.js).
