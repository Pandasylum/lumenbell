# C2 : contres de rage et d'ultime, dans le jeu

Planche validée par Kevin le 25 décembre 2026 (« Le reste me semble ok ») : `docs/planches/contres-finaux-suite.html`. Modèle : `2026-12-25-c1-contres-finaux.md`. Le Veilleur guide son esprit : `2026-12-25-veilleur-guide-esprit.md`.

## Ce qui est codé
- Voix Creuse : rage, la cloche de lumière lui renvoie son cri ; rage 2 (Difficile), son double de verre écrasé sur elle ; ultime.
- Ancien de Rouille : rage, une membrure de la cale en bélier, deux coups ; rage 2 (Difficile), sa vague retournée et trois mâts dans la cage ; ultime, l'ancre du quai qui lui arrache les morceaux, jusque dans sa défaite.
- Naissance du Phare : la créature sort de la cloche morte en trois poussées, les barreaux ploient et cassent.
- Phare : rage, les canons de l'épave ; rage 2 (Difficile), le filet du quai et la foudre ; ultime, la foudre, qui court encore pendant qu'il cède.
- Sans-Fond : rage, l'eau du quai qui soulève la tour ; rage 2 (Difficile), l'épave du fond abattue sur elle ; ultime, la foudre. La tour de la cloche ne s'abat jamais.
- Les plaies et le décor cassé restent : brèche et pièces de l'Ancien jusqu'au Phare, hauban du quai, épave absente du fond, quai crevé là où sa proue est tombée.
- Anciens contres de rage et d'ultime retirés, dessins et sons.

## Durées
Table `RIP_T`, une seule source. Le dégât tombe entre 1,25 et 1,8 s après le départ du contre dans les rages, à 3,65 s pour l'ultime de l'Ancien. La naissance du Phare dure 1,9 s de plus. Le boss attend la fin de la scène pour relancer. Dégâts, paliers et gestes du joueur inchangés.

## Écarts avec la planche
- Naissance et chute du Phare : l'éclat de lumière et les tôles de la PR 622 restent, et la gerbe d'eau de la planche jaillit par-dessus (demandé par Kevin, 25 déc., 20 h 41) ; pas de fondu entre les deux images.
- Le dégât tombe à l'image du choc ; la planche l'avançait d'environ 0,15 s par son ralenti.
- La brèche de l'Ancien est cuite une fois pendant le combat : on n'y voit aucune roue. Les engrenages visibles sont ceux du cœur, qui tournent toujours, d'un cran toutes les 0,4 s ; ceux de derrière la brèche tournent à l'ultime.
- Le verre du double de la Voix est repeint trente fois par seconde, à la finesse de l'écran.
- Deux morceaux de l'Ancien restent au quai pendant tout le combat du Phare.

## Coût
Une image, serveur sans carte graphique, médiane / la plus lourde pendant le contre.

| Contre | Avant | Après |
|---|---|---|
| Voix, rage 1, rage 2, ultime | 20 / 36, 24 / 34, 25 / 68 | 45 / 67, 58 / 81, 51 / 73 |
| Ancien, rage 1, rage 2, ultime | 25 / 46, 26 / 54, 23 / 39 | 52 / 101, 64 / 112, 67 / 89 |
| Phare, rage 1, rage 2, ultime | 29 / 39, 27 / 33, 24 / 39 | 52 / 76, 61 / 99, 57 / 118 |
| Sans-Fond, rage 1, rage 2, ultime | 30 / 44, 31 / 47, 29 / 46 | 75 / 106, 72 / 94, 56 / 74 |

Hors des contres : 0 à 5 ms de plus, sauf l'Ancien après une rage (17 à 26 ms, 29 avant que sa brèche soit cuite). Pas mesuré sur le Redmi. Les calques des trois phases restent sous leurs plafonds (`tests/squelette.js`).
- La gerbe du Phare coûte 15 à 20 ms par image pendant 0,7 s (serveur sans carte graphique), à la naissance et à la chute seulement.
