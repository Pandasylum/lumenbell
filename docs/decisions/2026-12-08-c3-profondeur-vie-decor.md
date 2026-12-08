# C3 : profondeur et vie du décor commun (8 déc. 2026)

Validé par Kevin sur la planche `c3-profondeur.html` (« parfait, je valide tout »), après le retour « villageois trop grand : je le préfère en fond loin du combat ».

- Veilleur : pieds à y 470 (`HY` dans `06-da.js`), sur le champ ; la ligne d'horizon du décor reste `GY` 432. Échelle inchangée. Les effets calés sur `HYF` suivent ; les égarés ne bougent pas.
- Villageois du fond : 4 sur le chemin dallé, de y 452 à 434, échelle 0,3 à 0,4, grisés par la brume selon la distance. Réglages dans `DEC_T.vie.cort`. Même dessin que le jeu (`villageois`, `38-fx.js`). Le Porteur de la P3 peut reprendre `cortege2` (échelle selon y : `s0 + ds*(y-GY)`).
- Vie : cloche qui se balance (battant en retard), feuillage deux fois plus ample, 12 lucioles (sprite `L.warm`), brume basse (sprite `L.mist`). Aucun halo ajouté.
- Cloche, cortège, lucioles et brume basse sont coupés avec `o.noCortege` (menu, intro, outro gardent leur mise en scène).
