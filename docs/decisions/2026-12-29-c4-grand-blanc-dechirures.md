# C4 : déchirures et yeux du Grand Blanc, lance des Frères

VALIDÉ par Kevin le 29 déc. 2026, 13 h 28 UTC : « Ok », en réponse à « Je valide tout le requin, avec ses déchirures et la nouvelle encre du dos ? » (planche des yeux jointe). Cela couvre les yeux, les déchirures et la nouvelle encre du dos.
Huit images de référence de la phase III reprises avec cet accord : seul y change l'œil de la plume, la même pièce que l'aileron du requin.
Lance des Frères VALIDÉE par Kevin le 29 déc. 2026, 13 h 31 UTC : option « Oui, je valide la lance » choisie sur la carte « Valider la lance des Frères de givre, tenue au poing ? ». Image p1-lance reprise avec cet accord.

Demande de Kevin : « toujours une vraie déchirure », « Laisse l'oeil neuf pointer les défauts ensuite ».

- Tête, demi-tour et gueule de face : les fissures en zigzag deviennent des déchirures (`GB4.dechire`, bâti sur `LB.fx.casse` et `LB.fx.fente`) : lèvres écaillées, paroi, creux d'encre. Mêmes endroits, silhouette, yeux et couleurs gardés.
- Front cassé après la rage 1 : la glace tient autour du gros œil, le bord a une tranche et on voit l'autre joue derrière.
- Encre du dos (commit à part) : l'ancien tracé était validé par Kevin (19 déc., « parfait, j'adore »). L'encre imbibe maintenant les pages. Kevin a gardé la nouvelle.
- Frères de givre : la lance est tenue au poing jusqu'au lâcher (`LANCE1`), jamais devant le visage. Instant du coup inchangé.
- Relecture par un œil neuf, corrigé : boule de la nageoire (plaque taillée), cordons des ouïes (coulures qui s'amincissent), bout de queue, œil qui débordait de la cassure, œil posé sur les dents de face, corps en marches d'escalier au demi-tour.
- Relevé, pas corrigé, dessins d'avant ce lot : demi-tour rapide, bandages qui disparaissent au demi-tour, base de l'aileron au demi-tour, côtes de la lune à la mort, liseré orange du ventre, rayons de lune, main des Frères au lâcher.

## Yeux

Demande de Kevin, 29 déc. : « oeil du requin à la umbrynn ? ».

- Tous les yeux (tête, dos, ventre, queue, aileron, demi-tour, gueule de face, livre) passent par la recette commune `LB.oeil` : globe presque noir, iris en anneau de glace allumé, pupille en fente, arcade qui tombe vers le museau (`OEILB`, 44-p3-boss.js). Rien d'humain (pas de blanc d'œil, pas de coin rose : retour de Kevin sur le Sans-Fond). Toute la grappe regarde dans le même axe, vers le Veilleur.
- Le gros œil noir est celui du parasite : globe noir en volume, anneau pâle de l'éclipse, enfoncé dans une orbite de glace taillée (`orbiteN`).
- Coût : un petit œil est une seule image cuite, un grand se peint en direct.
- L'œil du dos est posé sur les feuillets, plus à cheval sur le bord de la tête. Les yeux partis avec le front ne reviennent plus dans la scène de la lune.

## Regard du gros œil

Retour de Kevin, 29 déc., 13 h 39 UTC : « le requin : son oeil principal : il fait un peu perdu en train de chercher son chemin et pas focus sur une cible ». VALIDÉ de profil par Kevin le 29 déc. 2026, 14 h 14 UTC : « yes », en réponse à « Le profil te va ? » (œil et dents).

- Le gros œil ne cherche plus : il vise la vraie position du Veilleur (`cibleB`), sans dérive, demi-tour compris. Les yeux de la gueule de face ne dérivent plus.
- Anneau de glace plus vif et pupille en fente, comme les petits yeux. La plaque de glace du dessus a un bord droit qui plonge vers le museau et coupe l'anneau.
- Après l'avis demandé par Kevin (13 h 55 UTC) : de profil, la plaque est remontée, même pente, pour laisser voir presque tout l'anneau (un œil à demi couvert a l'air lassé) ; son dessous est plus sombre.
- Défaut trouvé en route, corrigé : au demi-tour, les lueurs des petits yeux restaient dans le vide, à côté de la tête. Elles suivent la tête (`W_.yT`).
- Les petits yeux, déjà validés, gardent leur dessin et leur regard.

## Dents

Demande de Kevin, 29 déc., 14 h 01 UTC : « gère bien les dents aussi » (capture du demi-tour). VALIDÉ de profil par Kevin le 29 déc. 2026, 14 h 14 UTC : « yes », en réponse à « Le profil te va ? » (œil et dents). Le demi-tour reste À JUGER.

- Les barres à bout carré deviennent les crocs de la gueule de face (`croc`, qui ne change pas) : triangles couchés vers la gorge, tailles inégales, pieds qui se touchent et sortent de la gencive, second rang sombre derrière. Une seule table pour le profil et le demi-tour (`HAUTES`, `BASSES`, `GB4.rangee`, `GB4.gencive`).
- Les dents du bas tombent entre celles du haut. Blessé, trois dents du haut sont des moignons, comme avant.
- L'avant de la gueule est ouvert : le fond noir ne fait plus un rectangle derrière les deux premiers crocs.
- Demi-tour : la rangée de l'autre joue est plus sombre, plus courte, une dent sur deux, sans arête claire, et le noir de la gorge passe derrière elle (`fondL`, 45-p3-blessures.js).
- Coût mesuré sur serveur, le requin seul, avant et après les dents : demi-tour 19,4 puis 20,6 ms, demi-tour blessé 19,2 puis 21,1 ms ; profil inchangé (15,5 puis 15,6 ms). Pas essayé sur le Redmi.
