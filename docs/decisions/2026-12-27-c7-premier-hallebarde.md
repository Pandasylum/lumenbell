# C7, phase II : le Premier et sa hallebarde (27 décembre 2026)

Demande de Kevin : « Ok, qu'il ai une belle animation réaliste avec son arme ». Animation seule : aucun temps de sort, tenir, PV ni texte ne change. Suite de `2026-12-27-c7-premier-rages.md`. Tour VII toujours fermée.

## Appliqué
- En garde, il tient la hallebarde à deux mains, le talon posé sur la dalle.
- Un seul coup de hache pour tout le combat (`HACHE`, `kit2.js`) : il plie, pousse des jambes, l'arme passe au-dessus de sa tête, tombe, l'entraîne plus bas que le coup, rebondit, puis revient en garde.
- Tout ne part plus ensemble (`RET`) : hanches et genoux d'abord, épaules, arme, tête en dernier.
- Le talon planté ne glisse plus. Quand la distance grandit, la main remonte le long du manche au lieu d'étirer le bras.
- Chaîne : une main lance, l'autre s'appuie sur l'arme, et le manche penche avec l'effort. Rage et ultime : même coup pour son esprit ; lui se retient à sa hallebarde.
- La hampe ne croise pas son visage, la lame ne touche pas ses cheveux. Penché en avant, il garde la tête droite et regarde le Veilleur : règle posée une fois pour toutes les poses (`combat`, `entree.js`).
- Défaite : le dernier coup de hache de la planche est dans le jeu, 0,95 s après le dernier PV perdu. Le Veilleur reste plié debout, puis tombe sous le coup, avec la chute commune.

## Proposé, à valider en jouant
- La carte de défaite arrive donc 0,95 s plus tard qu'aux autres phases.

## Pas fait
- Quand sa main quitte le manche pour la chaîne, son bras reste un peu trop long (5 % environ) pendant une demi-seconde.
- Facile, Difficile, marteler, entrée et sortie de phase : lots suivants.
