# Signature Pandasylum à la fin du jeu (30 déc. 2026)

Kevin : « ça Serait bien de l'avoir en logo de fin de mon jeu », logo « ok », fin sonore « B » (le verrou), et « oui » pour retirer « Un jeu de Pandasylum » sous « Fin », puisque la signature vient juste après.

- Où : dernier carton des trois fins du Chapitre VII, après « Fin » et « Merci d'avoir joué », avant le menu. Films, durées et musiques inchangés.
- Quoi : une goutte tombe sur la feuille, l'encre court des deux côtés du pli, le panda paraît, « Pandasylum » se pose sur un bruit de verrou. 4,8 s.
- Passer : un appui n'importe où, ou n'importe quelle touche, sans bouton à l'écran (`passe`, `shared/js/24-cine.js`). Le film compte alors comme vu jusqu'au bout. « Passer » pendant le film passe aussi la signature.
- Son : `signature-pandasylum`, sur le volume des bruitages. Goutte et verrou CC0 (`tools/son/cc0/credits.json`), papier et salle calculés : exception voulue à la règle « jamais de son fabriqué » du C7, c'est la marque du studio, la même dans ses autres jeux et ses vidéos. Le fichier du jeu est coupé de ses silences (départ à 0,78 s, `SIGNATURE.T.bruit`) : même son, au même instant.
- Mémoire : la carte du dessin part avec le film, se range dans le noir juste avant la signature, tout est rendu au menu.
- La ligne « Un jeu de Pandasylum » reste en tête des crédits du Hub.
- Code : `79-signature.js`, `80-cine.js` du C7. Planche : `docs/planches/signature-pandasylum.html`, sources dans `src-signature/`. Test : `tests/ch7-fins.js`.
