# Temps morts dans les sorts C2 et C3 (19 déc. 2026)

Suite des pauses habitées (`2026-12-19-c2-dynamique.md`, `2026-12-19-c3-dynamique.md`) : il restait des creux à l'intérieur des sorts, quand le boss n'a aucun geste à faire pendant que son sort court. Planche Avant/Après `docs/planches/temps-morts-c3.html` et `temps-morts-c2.html` (sources `src-temps-morts/`), validée par Kevin (PR 402 fusionnée, 19 déc. 22 h 23). Dessin seul : aucune fenêtre, aucun instant de coup, aucune valeur de difficulté ne change.

## Recensement (captures du jeu, sort par sort)
- C3, égarés : debout pendant toute la marche des villageois (Cortège, Promeneur).
- C3, chef : assis sans rien faire une fois le bâton planté (Marcheur).
- C3, souche : Porteurs en entier ; fin des Vesses, de la Ronde, du Semis.
- C2, Ancien : pendant que la vague court et que la poutre tombe ; harpon planté.
- C2, Phare : pendant que les pics du récif et la vague courent.
- Rien à combler : cerf (C3), Voix et Sans-Fond (C2), Boule, Fouet et Racine du chef.

## Ce qui change
Le repos habité déjà validé se prolonge dans ces creux et s'éteint en glissant dès qu'un geste de sort reprend. Jamais pendant une rage ni le dernier assaut.
- C3 (table `DY3_T.creux`, `06-tables.js` ; `DY3`, `26-fx.js` ; souffle dans `stumpLife`, `48-p3-fx.js`) : la bande se penche et se balance, le meneur fait signe au villageois d'avancer ; le chef se ramasse sur son bâton ; la souche respire plus fort et son poing libre se soulève puis se replante (jamais un poing levé par le sort ni la main enfoncée). La base de la souche ne bouge pas.
- C2 (table `DYN_T.creux`, `DYN`, `10-effects.js` ; `S.dynCreux` posé par le dessin de l'Ancien, `34-p2-boss.js`) : l'Ancien se remonte cran par cran ; la tour du Phare ne bouge pas, ses tentacules ondulent.

## Constat
La pause de la souche de la PR 393 (doigts en terre, coude, sève) se voit à peine en jeu : le coude n'est qu'un indice de côté pour l'IK, la sève ne se dessine qu'avec une fêlure. D'où le poing qui se soulève dans les creux.
