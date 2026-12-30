# Fluide dès le premier lancement, C1 à C7 (30 déc. 2026)

Kevin : « L'intro se lance et ça rame », « Je peux pas me permettre d'avoir des soucis de fluidité tout le temps comme ça », « Tu proposes la meilleure solution pour ne pas surcharger le jeu inutilement, avec des décharges au bon moment », « suffit de libérer l'intro et la scène d'entrée à l'écran texte aussi alors ? et on charge à l'écran texte ? ».

## La cause
Chaque film cuisait ses décors pendant qu'il jouait, à la première image de chaque plan : jusqu'à 0,75 s d'arrêt. Une seconde fois, tout était déjà là. Les mesures d'avant partaient du menu, ou l'intro déjà vue : elles ne pouvaient pas le voir.

## La règle : une étape d'avance, jamais deux
| Écran calme | Prépare | Rend |
|---|---|---|
| Carte de la tour | menu, intro | Hub |
| Texte d'une phase | la phase et sa scène d'entrée | menu, intro |
| Combat | rien de lourd | rien de lourd |
| Carte de victoire, texte suivant | la phase suivante | la précédente |
| Texte avant le film de fin | le film entier | le combat |
| Retour au Hub | le Hub | la tour |
| Défaite | rien | rien |

- Tout charger à la carte a été écarté : l'attente s'additionne et la mémoire aussi, pour des phases que le joueur ne verra peut-être pas ce soir-là.
- C1, première fois : carte (intro et entrée prêtes), intro puis entrée enchaînées, texte juste après l'entrée du Colosse, et le combat reprend au même endroit. Ensuite : texte, entrée, combat. C2 à C7 : intro, texte, entrée, combat.
- Écart gardé, C1 : le décor de la fin reste en mémoire pendant la phase III ; il est le sien.

## Comment
- `LB.prep` dessine à blanc, un pas par image, le début de chaque plan (`PRET_…`, `FILM.…pret`) : un calque n'existe vraiment qu'à sa première pose. Les instants se comptent en temps de scène.
- `LB.fondTexte.film` : la fin attend d'être prête (30 s au plus, comme les textes) ; elle partait au bout de 6 s, prête ou non.
- C4, C5 : la carte de victoire passée trop tôt mène au fond à la lanterne au lieu d'un film pas prêt.
- Un film demandé avant d'être prêt (nouvelle partie, « ▶ Intro », « ▶ Outro ») : le fond à la lanterne répond à l'appui et le film part ensuite (`LB.fondTexte.vers`) ; prêt, il part tout de suite, comme avant.
- C2, film de fin : tous ses décors tiennent ensemble, 32 Mo de calques au lieu de 21. C'est le prix d'un film sans arrêt ; relevé dans `tests/squelette-ecarts.json`.
- C3 : la teinte d'un villageois dans la brume dépendait de celui dessiné le premier ; elle ne dépend plus que de lui.
- C7, phase I : chaque géant se bâtissait d'un trait en se levant. Celui de la salle 1 se cuit sous le texte, les suivants pendant que le Veilleur entre. « Réessayer » garde celui de la même salle. L'encre qui les couvre demande quatre fois moins de calcul, image égale à 11/255 près sur quelques pixels.
- C5, coups finals : l'explosion et la chute se dessinent à blanc pendant l'ultime (`finABlanc`), plus rien ne se cuit au coup.
- C1, phase III : les dessins à blanc changeaient de phase en passant et jetaient le Colosse déjà cuit, refait trois fois. `accord` garde l'autre jeu le temps de la préparation.
- C7, mémoire : nuages, porche et beffrois ne gardent que ce qui est peint (`rogne7`) ; la carte des Flèches rend ses toiles en se fermant, dans toutes les tours.
- C7, passages : la garde du Premier est peinte juste avant le départ ; la partie 2 se cuit un calque par image. Partie 2 à 3, laissé : écran noir uni, immobile, horloge du jeu arrêtée, le son continue.
- Lanterne sous un texte ou une carte : un gros calque se peint dès qu'il est cuit (`LB.PREP_T.gros`), sinon plusieurs se peignaient dans la même image. `LB.prep.parPieces` (C6), `PIECE5` (C5, avec `suite` pour un décor peint en plusieurs temps) et `PIECE7` (C7) découpent ce qui se cuisait d'un trait. Un `STOP` lancé dans un itérateur le tue : `LB.prep.point()` seulement dans une tâche rejouable.
- Écarts d'image de ce découpage : 1/255 sur quatre ou cinq valeurs d'un décor (C5 III, C6 I), rien ailleurs. Films du C7 : quelques bords de la chaîne à ressort du Premier.
- Sous la lanterne d'un film lancé du menu, la scène du menu ne se dessine plus : attente d'un quart à un tiers plus courte au serveur (C1 « Outro » 3,8 à 3,0 s, C7 intro 8,3 à 5,5 s).
- C7, avant une fin : beffrois, sommet et village se cuisent une pièce par étape (`tetes`, `commun`, 62-films-dessin.js) ; 63 images des trois films comparées, identiques.
- Pièges : un ensemble `LB.mem` demandé seulement en passant est rendu 1,5 s après ; un dessin à blanc ne joue ni son ni parole ; lancer deux fois `LB.prep.lance` sur le même écran annule le premier.

## Les trois derniers arrêts (C6, C7)
Trois préparations trop grosses pour une image, jamais pendant que le joueur doit agir. Plus long arrêt du passage au serveur, avant puis après :
- C7, fin de phase I, 0,25 à 0,32 s puis 0,08 à 0,13 s. Le manteau du Premier tombe par petits pas (`tiede`), le ciel du sommet se cuit nuage par nuage (`initP`), et les blessures de la salle quittée se taillent un morceau par image (`PS.prevoit`, `taille`).
- C7 III, partie 1 à 2, 0,24 s puis 0,06 à 0,16 s : même manteau (`tiede3(n)`).
- C6, dernier contre de la phase II, 0,24 à 0,26 s puis 0,15 s (0,11 s à l'endroit même). La préparation part après la parade réussie. La chute du roi se dessine à blanc par étapes (`coques`), et les cassures de la porte étaient taillées dans le sol du rempart, donc pour rien (`auLieu6`).
- Images comparées avant et après : 12 instants de la fin du C6 II, les six salles et le sommet du C7, cinq instants de sa partie 2, identiques au pixel près.

## Contrôles
- `tests/premier-lancement.js chN` (CI) : sauvegarde vide, Hub, carte, menu, Nouveau, intro entière, texte, entrée, combat. Échoue si une image du film, de l'entrée ou du combat qui cuit au moins 0,5 Mpx dépasse ses voisines de 200 ms, ou si le film de fin cuit plus de 6 Mpx en jouant.
- Images de référence des C1 à C4 : 219 sur 219 inchangées. Les instants des films se comptent depuis leur départ (`tests/references.js`).
- `tests/froid.js` : le relevé complet, retours et fins compris.
- Pas prouvé ici : le serveur n'a pas de carte graphique, rien n'est mesuré sur PC ni sur Redmi. On y mesure la cause (ce qui se cuit, et quand), pas la cadence d'une machine donnée.
