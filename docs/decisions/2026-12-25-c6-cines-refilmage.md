# Chapitre VI : cinématiques refilmées, deux plans ajoutés

Décidé par Kevin le 25 décembre 2026 (« Ok », 17 h 55 UTC). Planche : `docs/planches/c6-cines.html`. Aucun code de jeu.

- **La porte et le rempart restent cassés après la phase III**, dans toutes les scènes où on les voit : chemin de ronde ouvert et village en contrebas (« La tour brille encore »), porte soufflée et mur éventré au pied de la tour (« La tour s'éteint »). La grande tour reste debout.
- **Deux plans courts, sans texte.** La montée au rempart, entre les phases I et II (5,2 s) : l'ombre du Roi passe sur le mur, l'escalier cède, le Veilleur saute et débouche sous la lune. La chute, entre les phases II et III (3,4 s, dans « La porte cède ») : le haut du mur s'effondre, ils tombent au pied de la porte, les pans y restent.
- **Corps, blessures, bras, dragon de face, toits et contres d'ultime** sont ceux des planches de sorts validées, pris à la source (`src-c6-sorts/retouches6.py`), jamais recopiés.
- La traction de la chaîne (`traction6.js`) est validée : inchangée.
- Textes et musiques inchangés. Dans le film de la phase II, la musique d'entrée part 5,2 s plus tard (après la montée) et celle de la fin 3,4 s plus tard (après la chute). Rien d'autre ne bouge.
- Outils : `src-c6-scenes/passages6.js` (montée, chute, éboulis, rempart ouvert, mur lointain cassé).

## Reprise du 25 décembre au soir (remarques de Kevin, 19 h 02 à 19 h 06 UTC)

- « Sensation d'avoir les bâtiments plats » : la rue, le puits, le village et le rempart de l'intro sont en volume, sur un seul point de fuite (`src-c6-scenes/rue6.js`). Le village vu par la brèche (« La tour brille encore ») reprend les mêmes maisons.
- « Le Veilleur arrive depuis une maison » : il vient de la rue, au premier plan.
- « La montée d'escalier est bizarre » : un pied par marche, saut du trou avec appel et réception.
- « Les rochers sont fixes et ne flottent pas » : pierres, vantail et pans dérivent et tournent, le souffle du dragon les pousse.
- « Plans qui bougent n'importe comment » en phase III : un `restore` de trop dans la déchirure (`src-c6-sorts/retouches6.py`) annulait la caméra pour les personnages, seul le décor zoomait. Corrigé. Toute retouche de calque doit garder autant de `save` que de `restore`.
- Les planches de sorts du C6 partagent ces fichiers (`retouches6.py`, `toits6.js`, `volume6.js`) et n'ont pas été reconstruites : les correctifs y viendront à leur prochaine construction.
- Deuxième relecture, en mouvement : le mur qui s'effondre ne perd plus de pan, l'éclat de la brèche couvre le changement d'image quand le Roi devient monstre, la lanterne du Doyen ne change plus de place quand le Veilleur la prend, les créneaux arrachés dérivent, chaque pied a son ombre dans l'escalier, l'aurore n'a plus de bord droit.

## Reprise après les remarques de Kevin (25 déc., 20 h 31 à 20 h 33 UTC)
- « les lampadaire de l'intro détonne dans le style » : poteau de bois sur socle de pierre (`B6.poteau`), le même partout (rue, porte, rempart, bout des terres) ; l'ancien tube de fer disparaît des scènes.
- « le remprt à l'air tout plat en haut » : dessus du parapet, dalles et merlons épais, dans la perspective de la montée.
- « ouverture de l'armiure : […] Il a des spamse ? » : un seul geste, ses poings tiennent les deux bords et les écartent. Aucun réglage de combat (spasme, tremblement) dans une cinématique.
- « les débrits ont l'air tout plat » : blocs découpés dans le haut de la tour, trois faces maçonnées, qui tournent en tombant ; pans épais, cassés le long des joints.
- Règle : tout objet solide montre son dessus, son côté et sa face à l'ombre, dans la perspective du lieu. Tour des 25 plans fait là-dessus : trou de la porte, pans flottants et montants de la dernière scène épaissis ; plan 13, bras du Roi rattaché à son épaule.
- Contrôle en mouvement (suites d'images à 24 et 60 par seconde) : cape du Veilleur pendant la chute, bloc qui défonce l'escalier, gravats, lumière et Veilleur au raccord après la chute, lueur dans la main du Roi (plan 13), secousse de la montée adoucie.
- Paroles et récit calés (Kevin, 20 h 59 UTC : « Il parle en se faisant tabasser le doyen ? […] il va y avoir de la voix ») : chaque phrase a sa fenêtre en secondes (`REP`, films6.js), textes inchangés. Personne ne parle pendant un contre, un coup ou un grand choc. Ces fenêtres servent aux voix ; la première phrase de l'intro est la plus serrée (80 signes en 5 s).

## Voix de Vharos (25 déc., soir)
Demandes de Kevin : « tu peux faire la voix du perso ? Avec la transition sur la voix de l'umbryn ? » ; « Prends ce que tu veux de moi - Le doyen qui cède totalement », « donc couvert par l'umbryn » ; « doyen pas assez vieux et fatigué » ; écho sur la voix ; « on peut cumuler avec celle du doyen ».
- Voix choisies par lui : Doyen 6 et Umbryn 3, créées sur son compte ElevenLabs (offre Creator, usage commercial permis). Français seulement, sous-titres dans les deux langues, textes inchangés.
- Les deux voix disent la phrase ensemble (`src-c6-scenes/voix/chaine.py`), le Doyen toujours audible dessous. Dosage, bornes et écho par phrase : `voix/repliques.py`. Une vraie voix enregistrée peut remplacer la prise du Doyen.
- VALIDÉ par Kevin (« ok.... j'adore », 25 déc., 23 h 01) : porte, le Doyen seul ; « je t'entends », un souffle derrière lui ; « Tais-toi ! », seul ; « Parle », la seconde voix monte ; dragon, deux voix à égalité ; phase III, l'Umbryn couvre tout, écho profond ; le choix, le vieil homme seul, sans écho.
- La musique et les bruits baissent de moitié pendant une phrase. Fenêtres reprises : plans 6 et 8 (`REP`).
