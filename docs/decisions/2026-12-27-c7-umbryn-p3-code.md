# C7, phase III, troisième partie : le final de l'Umbryn et le choix, dans le jeu (27 décembre 2026)

Les huit attaques et le choix se jouent d'après la planche validée `docs/planches/c7-umbryn-partie3.html`. La deuxième partie y mène sans carte ; les trois se jouent d'un trait dans les trois difficultés (`tests/ch7-p3-entier.js`). Tour VII toujours fermée, absente de l'APK, de l'exécutable et de l'archive.

## Appliqué (déjà décidé)
- Gestes, temps, contres, blessures gardées et esprits : ceux de la planche, fabriqués par `tools/c7_umbryn3.py`.
- Raté : 1 PV, puis la même attaque revient. Réussie : tous les PV sont rendus. La jauge ne bouge qu'à la huitième, où ses vrais morceaux tombent.
- Fenêtres larges, tenirs sans fatigue, le percer attend le joueur et ne se rate pas.
- Le choix : la lumière passe d'une chose à l'autre, garder le bouton confirme ; la souris et le doigt marchent aussi. Textes de `2026-12-26-c7-textes-des-fins.md`. La fin choisie est gardée sous la clé `fin` : `partager`, `briser` ou `porter` (`finChoisie`), puis `FILM.outro`.

## Proposé, à valider en jouant
- La scène s'arrête juste avant l'instant qui attend un geste (marteler, relâcher un vortex, percer) et repart avec lui.
- Un raté que la planche ne montre pas (deuxième blocage de l'attaque 3, blocages de la 7, saut de la 8) : le Veilleur encaisse, 2,2 s plus tard l'attaque reprend.
- Retour du menu : l'attaque en cours recommence ; au choix, on retrouve le choix.
- Musique : une seule piste, recalée au début de chaque attaque ; elle répète sa dernière mesure quand le joueur prend son temps. Calée par mesure, jamais écoutée.

## Poids
- Calques au plus fort, au format téléphone (densité 1,5) : environ 73 Mpx avant, 34 après, 24 une fois tout cuit. À une densité de 1 : 73, puis 54 (PR 721), puis 33, et 17 au départ. La première partie en tient 14. Environ 7 000 tracés par image. Toujours à essayer sur le Redmi avant d'ouvrir la tour.
- Comment : les toiles d'une attaque passée sont rendues avant la suivante (`SOMMETF.passe`, l'attaque est notée par `vu_`, posé par `tools/c7_vues.js`) ; les corps des gardiens sont cuits à deux points par unité au lieu de trois, sous leur matière ; les grandes images sont rognées à leur partie peinte. Même image, comparée attaque par attaque. Le test échoue si une toile rendue est redemandée, ou au-delà de 40 Mpx.
- `14-umbryn-final.js` recopie le kit commun des trois parties, à réunir après la deuxième. Les plafonds du chapitre reçoivent ses compteurs, provisoirement, comme pour `13-umbryn.js`.

## Écarts avec la planche
- Sur écran large, le bras, la nuit, les éclairs et les ailes du Dragon vont jusqu'au bord ; la planche s'arrêtait à 960.
- La page de la planche n'est pas refabriquée : `partie3.js` a reçu les prises du jeu (`DIRECT`), sans effet sur elle.

## Retouches après relecture (planche `docs/planches/c7-final-retouches.jpg`)
- Bâton de la Désenchaînée (Kevin, 27 déc. : « le baton de l'esprit de la désenchainée à reprendre d'ailleurs, pas très beau en C7 ») : fût de fer rond et martelé, prise de cuir, boucle de lanterne rompue, chaîne arrachée. Une seule pièce, `baton5` (`src-c7-premier/portraits.js`), pour le portrait, le fantôme et l'esprit. Le portrait validé change donc aussi, de ce seul objet. Validé par Kevin le 27 déc., 16 h 04 UTC, portrait compris : « oui bien mieux :D ».
- Esprits : la cape retombe sur la jambe repliée ; la main tendue tient en entier dans son calque (elle était coupée chez presque tous) et la lumière part de la paume ; l'aile du Dragon monte pour la dégager.
- Attaque 3 : les deux gerbes de fils se dressent, visent, puis se déplient, sans boucle. Temps inchangés.
- Le choix est essayé à la souris, au doigt et à la manette ; l'Épreuve se joue jusqu'au bilan, sans choix.
- « Tu dois tenir. » : la prise choisie par Kevin (`2026-12-25-c7-voix-premier.md`), à la septième attaque. Il a posé sa main et donné sa lumière, la nuit s'est rompue : il parle juste après, dans le calme, sa main encore sur notre bâton. Musique baissée, sous-titre comme pour « Approche ». Jamais pendant le tenir : un lâcher trop tôt lui couperait la parole.
- La jauge reste pleine jusqu'au huitième coup : c'est voulu (`docs/C7-FICHE.md`).

## Pas fait
- Musique et vitesse réelle : à juger en jouant.
- Les trois fins (fil « menu, intro et fins »).
