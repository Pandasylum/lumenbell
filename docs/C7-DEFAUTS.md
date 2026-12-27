# C7 : petits défauts à reprendre

Liste ouverte, une ligne par défaut, pour le grand contrôle après tout le chapitre (Kevin, 27 décembre 2026 : « Je préfère tout garder pour le contrôle derrière qui pointera les defauts »).

## Phase II, le Premier
- Écarts avec la planche, acceptés par la Direction, pas encore par Kevin : sans dôme, la pierre, les anciens Veilleurs et la cloche se referment en 0,3 s (planche : 0,14 à 0,36 s).
- Sa main sur la chaîne : bras trop long de 5 % environ pendant une demi-seconde.
- Ordre des sorts (un seul au premier tour, puis un ou deux) : à juger en jouant.
- Poids : 6,7 Mpx recopiés par image, repère 4. Le plus lourd : le ciel et la salle (1,6), les rais de lumière (0,5), le halo de la lune (0,4), la grande ombre de la cloche (0,3).
- Dôme levé pendant les 0,3 s de marge : ce qui se refermait sur le Veilleur revient d'un coup sur sa ronde.
- Battu au milieu d'un sort : le sort s'efface en 0,5 s au lieu de finir.
- Trône derrière la carte de défaite : le décor est une seule image, les poteaux ne glissent plus les uns devant les autres quand la caméra se déplace (planche : léger décalage).
- La première feinte devait aller plus lentement que les suivantes (planche, « la feinte, la première fois ») : non repris.
- Poids pendant une rage : à l'ultime, environ 4 Mpx et 15 Mo de plus que pendant un sort, l'esprit blanc surtout.
- Passage du Dragon au sommet : juste avant le départ, l'image reste fixe environ une seconde (calcul des calques du Premier, mesuré sans carte graphique). À revoir au grand contrôle et à essayer sur le Redmi. Cause : `monte7` (29-passage.js) cuit d'un bloc le décor du sommet, le Premier et les premiers plans ; les calques sont aussi peints pour de bon à ce moment-là. Piste : une étape par image (comme `batit7` pour la cage), pendant le combat du Dragon une fois percé.
- Entrée du Premier : le Veilleur sort du cadre pendant que la vue va vers le trône, puis revient avec le Premier.
- Marteler perdu à l'ultime : la rage finit sans autre geste, puis recommence en entier.
- Combat du Premier essayé par robots et en images seulement, jamais sur le Redmi.
- Choix du lot 3 acceptés par la Direction, à revoir quand Kevin jouera : trois sorts d'affilée une fois sur quatre (Difficile) ; huit appuis au marteler ; parade manquée = 1 PV et contre perdu ; entrée de 46 s la première fois, elle se passe ensuite.
- Contres de l'esprit (27 déc. 2026) : essayés par robots et en images, jamais sur le Redmi ; l'esprit est maintenant à l'écran après chaque sort et pendant le marteler, poids non mesuré.
- Contre parfait (critique) : la seconde explosion, commune à tout le jeu, reste là où était sa tête (éclats, cloche, chaîne) ; corrigé pour le rayon (`crit`).
- Parade manquée : l'esprit finit d'avancer pendant qu'il se défait.
- Esprits du final (planche) : quand la Désenchaînée lève sa barre, son bras cache un instant son visage.

## Phase III, l'Umbryn, première partie
- Poids : 14 Mpx, 113 Mo et 7 764 tracés par image, le double du Premier ; le plus lourd est l'Umbryn (7) et le décor (8). L'esprit blanc du sort « pantin » ajoute 14 Mpx pendant son passage. À essayer sur le Redmi avant tout.
- (réglé, 27 déc. 2026) Kit de dessin recopié dans quatre fichiers : une seule copie, `10-kit7.js`.
- 27 déc. 2026 : les trois parties jouées d'affilée par robot (Facile, Normal, Difficile), un joueur qui réussit tout : aucun blocage, aucune erreur. Vu par robot seulement, jamais sur le Redmi.
- Un fil tranché perd les tours restés sur la hampe en une seule image.
- Entrée : le titre « The Oath » tombe sur le Premier et sur l'œil de l'Umbryn (10,2 s). Il est à la place commune (`LB.NOM_T`, même hauteur dans tous les chapitres). Règle de Kevin : dans les scènes de phase, le nom est centré en haut. À trancher au grand contrôle, pour tout le jeu.
- Combat essayé par robots et en images seulement, jamais sur le Redmi ni à vitesse réelle avec le son.

## Phase I, salle 1 (à trancher par Kevin au grand contrôle)
- Emblèmes jugés « collés » par une relecture à l'œil neuf (27 déc. 2026) : le médaillon du fond, les sept niches de l'autel, le fronton du portrait. Ils sont posés à plat sur la pierre au lieu d'y être creusés. La salle est validée et l'entrée animée la reprend telle quelle : rien n'a été changé.

## Intro et entrée de la phase I
- Vitesse, mesurée sans carte graphique en taille téléphone : 70 à 150 ms par image, 200 dans la traversée de la brèche. À essayer sur le Redmi avant tout allègement.
- Villages en volume des fins (`docs/planches/src-c7-films`, pas encore dans le jeu) : même essai à faire quand elles seront branchées.
