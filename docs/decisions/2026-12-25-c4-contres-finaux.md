# C4 : contres de rage et d'ultime, dans le jeu

Planche validée par Kevin le 25 décembre 2026 (« Le reste me semble ok », puis la lune : « Ok valide ») : `docs/planches/contres-finaux-suite.html`. Modèles : `2026-12-25-c1-contres-finaux.md`, `-c2-`, `-c3-`. Remplace les contres de `2026-12-24-c4-spectacle.md` pour les scènes ci-dessous. Aucune foudre dans ce chapitre.

## Ce qui est codé
- Frères : rage, le réverbère arraché et abattu sur le groupe, il reste au sol ; rage 2 (Difficile), le souffle de lumière ; ultime, la lame de lumière, élan de 1,5 s.
- Sentinelle : rage 1 inchangée (le lustre) ; rage 2 (Difficile), quatre stalactites de la voûte, présentes dès le début de la phase ; ultime, le disque de lumière qui la chauffe à blanc.
- Grand Blanc : rage, le rayonnage qui lui tombe dessus ; rage 2 (Difficile), le saut de l'esprit, nageoire clouée au ponton ; la lune, le harpon ; partie avancée, rage puis rage 2 (Difficile) ; dernier coup en trois temps, il l'attrape sous la mer de feuillets.
- Lune : toujours derrière les nuées, coups de mâchoire et scène de fin compris. Quand elle tombe ou remonte, les nuées se déchirent et se referment une fois.
- L'esprit bouge de tout son corps (`pas`, `2026-12-25-esprit-corps.md`) : appuis, bassin et buste réglés pour chaque contre. Rage 2 du Grand Blanc : il s'accroupit, saute, se groupe et retombe sur la nageoire, avec le mouvement dessiné sur la planche.
- Le Veilleur guide l'esprit de sa place (`LB.esprit`, `LB.elements`, rien de recopié).
- Reste cassé, mort comprise : réverbère, stalactites, planches et livres du rayonnage, trou du ponton, nageoire et queue arrachées.

Tables `CF4_T` et `GC4S` (`06-tables.js`), scènes dans `CF4`. Dégâts, paliers, gestes du joueur, temps et sons des sorts inchangés.

## Écarts avec la planche
- Rage du Grand Blanc : la moitié de rayonnage tombée sur le ponton bascule dans la mer. Laissée là, elle cachait les sorts suivants. Planches et livres restent.
- Facile et Normal : la nageoire part avec le harpon et la queue avec le dernier coup, comme sur la planche ; avant, elles restaient entières (`tests/ch4-p3.js` suit).
- Ultime de la Sentinelle : le bâton de l'esprit s'efface quand le disque naît ; il lui barrait le visage. Ultime des Frères : la garde haute descend de 10 unités, pour que sa main tienne la lame.
- Durées prévues par la planche : dernier coup du Grand Blanc 1,55 s de plus ; élan contre les Frères 1,5 s.

## Coût
Une image pendant le contre, serveur sans carte graphique, en ms, moyenne avant puis après.

| Boss | Rage | Rage 2 | Ultime |
|---|---|---|---|
| Frères | 22 / 43 | 25 / 43 | 70 / 76 |
| Sentinelle | inchangé | 31 / 49 | 68 / 96 |
| Grand Blanc | 31 / 68 | 57 / 85 | 52 / 81 (lune) |
| Grand Blanc avancé | 44 / 66 | 39 / 65 | 73 / 108 |

Soit 1,1 à 2,2 fois, environ 1,6 en moyenne (C3 : 1,6). Pas mesuré sur le Redmi.
