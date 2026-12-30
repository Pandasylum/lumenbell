# Signature Pandasylum à la fin du jeu (30 déc. 2026)

Kevin : « ça Serait bien de l'avoir en logo de fin de mon jeu », logo « ok », fin sonore « B » (le verrou), et « oui » pour retirer « Un jeu de Pandasylum » sous « Fin », puisque la signature vient juste après.

- Où : dernier carton des trois fins du Chapitre VII, après « Fin » et « Merci d'avoir joué », avant le menu. Films, durées et musiques inchangés.
- Quoi : une goutte tombe sur la feuille, l'encre court des deux côtés du pli, le panda paraît, « Pandasylum » se pose sur un bruit de verrou. 4,8 s.
- Passer : un appui n'importe où, ou n'importe quelle touche, sans bouton à l'écran (`passe`, `shared/js/24-cine.js`). Le film compte alors comme vu jusqu'au bout. « Passer » pendant le film passe aussi la signature.
- Son : `signature-pandasylum`, sur le volume des bruitages. Goutte et verrou CC0 (`tools/son/cc0/credits.json`), papier et salle calculés : exception voulue à la règle « jamais de son fabriqué » du C7, c'est la marque du studio, la même dans ses autres jeux et ses vidéos. Le fichier du jeu est coupé de ses silences (départ à 0,78 s, `SIGNATURE.T.bruit`) : même son, au même instant.
- Mémoire : la carte du dessin part avec le film, se range dans le noir juste avant la signature, tout est rendu au menu.
- La ligne « Un jeu de Pandasylum » reste en tête des crédits du Hub.
- Code : `79-signature.js`, `80-cine.js` du C7. Planche : `docs/planches/signature-pandasylum.html`, sources dans `src-signature/`. Test : `tests/ch7-fins.js`.

## Au lancement du jeu (30 déc. 2026, 16 h 19 UTC)
Kevin : « y a plein de jeu qui mette le logo au début, mais je sais pas », puis hésite et laisse la Direction trancher. Tranché, facile à retirer : la version courte (2,3 s, même fin B) au lancement, la longue reste après la fin.
- Où : version PC et APK, une fois par lancement, jamais au retour au Hub. Rien sur le web ni dans les deux démos : le joueur entre tout de suite, et le navigateur bloque souvent le son avant le premier clic.
- Comment : `site/depart.html`, une petite page à part (234 Ko) ouverte avant le Hub par `pc/main.js` et `apk/capacitor.config.json` (`appStartPath`). Rien d'autre ne se charge pendant qu'elle joue : pas de saccade, le Hub se charge juste après. Sources : `site/src/depart/` ; le dessin est `79-signature.js`, repris tel quel, avec ses temps courts.
- Passer : appui, touche ou manette. Volume général et bruitages du joueur. Son bloqué : l'image joue seule. Image illisible : le Hub s'ouvre.
- Mesuré sur la version PC (Linux, quatre lancements) : Hub prêt à 0,93 s avant, 3,38 s après, soit 2,45 s de plus. Pas mesuré sur téléphone.
- Pour la retirer : `/index.html` dans `pc/main.js`, et la ligne `server` de `apk/capacitor.config.json`.
- Test : `tests/depart.js`.
