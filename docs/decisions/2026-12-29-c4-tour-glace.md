# C4 : glaçons et cristaux de la tour de glace

Statut : validée par Kevin le 29 décembre 2026, 19 h 15 UTC, sur la planche de la tour et celle des autres salles : « parfait ». Dessin seul : aucun temps, PV, sort ni déroulement de scène changé.
Planches : `docs/planches/c4-tour-glacons.jpg`, `docs/planches/c4-glacons-salles.jpg` (avant et après, trois phases).

- Ses demandes, 29 décembre : « refait juste les cristaux de la tour de glace » (18 h 53) ; « ils sont ou les cristaux ? Je disais juste que certains étaient moches » (19 h 07) ; « Je disais juste que celle la étaient moche » (19 h 08, captures des glaçons en dents de scie, couronne et porte).

## La règle
- Glaçon : `glacon` et `glacons` (`K4`, `08-matieres.js`). Il naît d'un bourrelet de gel qui suit la pierre, en grappes inégales avec des trous ; rond, translucide, jamais une rangée de dents. Sous une arête courbe, passer `bord(x)` : la pierre coupe le pied, jamais une tête plate en T.
- Cette pièce sert dans tout le C4 : terrasse, salle de la rosace, archives, ponton, réverbères.
- Cristal sur un mur : toujours une grappe qui monte vers le dehors, pied pris sous le gel (`mur4`, `croute4`, `81-cine-tour.js`). Un cristal seul ou couché se lit comme un bâtonnet.
- La tour gelée de la fin n'a plus de trait vertical : son côté ombre se fond dans l'autre.

## Coût
- Tout est cuit dans les calques, rien n'est repeint à chaque image (compté sur les trois phases, l'intro et la fin).
- La tour gelée et la tour au loin partent du gros plan déjà cuit : plus de cuisson au milieu de l'intro (15 ms avant), 55 ms au lieu de 43 au dernier plan de la fin. Le lancement de l'intro cuit la tour en 80 ms environ au lieu de 30. Mesures sur la machine de contrôle, pas sur le PC de Kevin.

## Pas changé
- L'armure de la Sentinelle (`pend`, `34-p2-boss.js`) et les glaçons du C7 gardent leur dessin. Le C6 embarque `K4` mais ne pose pas de glaçons.
