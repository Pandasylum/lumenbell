# Petits défauts à corriger pendant le codage (C7 phase III)

Kevin, 26 déc. 2026, 22 h 40 UTC : « oui, on corrigera les défauts durant le code ».

1. Fin de la phase II : le tissu arraché de la cape fait papier découpé ; il doit tomber et se poser comme une étoffe.
2. Vague de l'Ancien et puits qui se renverse : la crête s'efface en touchant le dôme, une nappe prend le relais dessus. Elle devrait passer tout entière. Sur ces deux sorts, l'éclat du choc reste au même endroit, au pied du dôme.
3. Souffle du Dragon sans marteler : la source s'éteint avant la queue du rayon, à lisser.
4. Dragon qui redevient encre : sa croupe est coupée droit à droite pendant une demi-seconde (la queue du balayage est un dessin à part, à souder au corps).
5. Dragon et main d'ombre enchaînés : la main rentre au puits pendant que le Dragon en sort, les deux se croisent.
6. Plume du Scribe : au moment où il arme, la manche levée passe devant son visage.
7. Fil tranché : les tours restés sur la hampe du Premier partent en une image (nuée de fils, seule ou en combo).
8. Éclats noirs des impacts jaunes : pièce commune, à revoir pour tous les chapitres, pas ici.
9. `ctx.filter` assombrit la vague commune dans `corps.js` : trop cher sur téléphone, demander un ton encre à la vague commune.
10. Encre des géants : contour relu à chaque image (`getImageData`) ; à calculer une fois par pose dans le jeu.

## Les esprits du final (esprits7.js)
- Désenchaînée : son corps se lit plus comme un tas de pierres que comme de la cendre qui s'effrite. Lames plus petites et plus fines, poudre, braises dans les jours (`plaques`, `CENDRE`).
- Alléger le dessin : 50 à 150 ms par image sans carte graphique, jamais mesuré sur un vrai PC ni sur le téléphone. `rang` garde déjà une image de chaque esprit au rayon ultime.
- Accroupi, l'arrière de la cape fait une marche plate.
- Dragon : sa paume se perd devant son aile quand il pousse.
- Débris à la DA du jeu, surtout à la fin : morceaux de la jauge et éclats du rayon ultime, attaque 8 (Kevin, 27 déc., « peu adapter à la DA »).

## Les huit attaques (partie 3)
- Débris de la fin (jauge, éclats du rayon ultime) : voir la ligne « Débris » ci-dessus.
- Attaque 3, à 1,65 s : image confuse quand la gerbe de fils se retourne pour frapper. La courbe se replie sur elle-même ; la faire tourner au-dessus de l'œil.
- Dessin à alléger : 60 à 300 ms par image sans carte graphique, jusqu'à 1 s aux explosions. Fluidité à mesurer sur le Redmi.
- Facile et Difficile : jamais regardés image par image.
- Musique : la note tenue 2,1 s pendant que le Premier pousse (103,2 s de `musique-3.mp3`) est calée par mesure, à écouter.

## Partie 2
- Refaite le 27 déc. 2026, à valider par Kevin avant tout code. Jugée sur images fixes : la regarder à vitesse réelle, avec le son.
- Vagues (ancre à 4,6 et 7,4 s, ultime à 4,4 et 5,1 s) : grands aplats lisses. Elles prendront la nouvelle vague commune ; ne pas les redessiner ici.
- Lambeaux de chair (`GM.lambeaux`) : ils ressemblent à des coques à bord orange, à refaire en chair.
- Masse : quand le géant tombe, il cache la tête de l'Umbryn qui pique du front.
- Le passage vers l'œil géant de la partie 3 n'est pas dessiné : la salle est ouverte, mais il reste une coupe.
- Dessin lourd (150 à 400 ms par image sur la planche) : à alléger, surtout pour le téléphone.
- Armes des tours perdues : jamais vues à vitesse réelle ni sur téléphone ; à l'ancre, l'attache de l'épaule s'efface quand la vague passe devant le torse.
- Contre de l'ancre : sa vague passe à la vague commune (`LB.matiere.vague`, PR 702).
