# Maisons, rue et tour en vrai volume (C5, C6)
27 déc. 2026

Kevin, 17 h 40 : « j'en ai marre de voir ses autocollants quand c'est censé être unz belle maison ». 18 h 58, sur le relevé de ce qui détonne : « Cz qui détonne : ok pour tout. Propose la correction ». Sur la maison modèle : « Magnifique dommage que le lampadaire n'y soit pas passé ». Sur le village du C5, la porte et la rue du C6 : « Juste le sceau du puit C5 qui est coupé mais ouiii, la c'est beau ».

- Les maisons du village du C5 et de la rue du C6 ont une vraie épaisseur : fenêtres creusées, volets, portes dans le mur, charpente qui sort, ombres.
- Pièces communes, à reprendre et jamais refaire : `LB.vol.poutre`, `croisee`, `huis`, `tendre` (`shared/js/33-facade.js`) ; `LB.bois` (`33-bois.js`) ; le lampadaire `poteau6` (`33-bati.js`, C5, C6, C7).
- Le lampadaire validé par Kevin fait foi pour tout le jeu.
- Tour au bout de la rue du C6 (capture de Kevin, 19 h 26) : la porte est celle de la phase I, ramenée à cette distance (`tour6`, option `grand`) ; marches, meurtrières creusées, tourelles rondes. La silhouette et la taille de la tour ne changent pas ; l'ouverture prend les proportions de la phase I.
- Porte du C6, phase I : stalles, corps au sol, statues et socles au même niveau. L'écusson, la porte, les bustes et les bannières, déjà validés, ne changent pas. Le dernier plan du C5 montre le même lieu : mêmes dessins.
- Kevin, 19 h 39, sur le seau, le corps et la tour : « Ce seau magnifique, c'est ce genre de détail que j'adore voir, oui je valide ».
- Halos : les fenêtres éclairées de la rue du C6 gardent la lueur que Kevin a vue (deux lueurs, `17-toits.js`) ; le plafond de `tests/da-static.js` passe de 0 à 2 pour ce fichier.
- Mesures : les vitres de la rue sont cuites une fois (1704 tracés par image, revenus sous 1000). `tests/squelette-ecarts.json`, C6 : phase I 36 Mo de calques et phase II 4,2 Mpx ; `main` mesurait déjà 39 et 4,6, à la limite de la tolérance.
- Kevin, 20 h 48 : « le cadavre à les pieds à l'envers non ? ». Le corps est à plat ventre : pointes des bottes contre la dalle, main droite à plat, pouce du côté du mur.
