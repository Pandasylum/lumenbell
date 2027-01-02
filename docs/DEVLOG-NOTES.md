# Notes de communication : ce que le joueur verra

Octobre et novembre 2026 : `docs/archive/DEVLOG-NOTES-2026-10.md`, `docs/archive/DEVLOG-NOTES-2026-11.md`. Ajout en fin de fichier ; archivage par mois (projet Communication).

## 2026-12-01 · c2/phare-refonte-rages
- Le Phare plonge dans le noir pour sa Nuit, ses lampes jaillissent de l'eau, puis un mur d'eau à tenir ; en Morse, il tourne sur lui-même et lève des colonnes d'eau ; à la fin, il se dresse et verse un faisceau géant.
- Entre les deux formes, le Phare s'effondre pièce par pièce ; la Sans-Fond s'extirpe de la cage tombée au milieu, ramasse chaque pièce là où elle gît et se bâtit. L'entrée et la fin de la phase III suivent les maquettes : elle sort de la carcasse de l'Ancien, et meurt sur sa cloche fêlée.
- La Sans-Fond avale trois cloches puis les recrache, fait tourner une ronde de cloches qui devient une roue de lumière, et finit à cheval sur sa grande cloche, brisée par l'onde du Veilleur. Les orbes de la Voix ont des épines et un œil fendu ; chaque riposte prend son temps : le Veilleur lève son bâton, la lumière frappe, l'écran marque le coup.

## 2026-12-01 · ch2/menu
- Le menu du Chapitre II montre le décor du combat sous la lune, le Veilleur au sol et, à droite du titre, l'ombre du Phare de pierre : on ne le voit jamais en entier, on le devine.
- Dans son beffroi vide, la lumière volée s'éveille et s'éteint au rythme des yeux du Colosse du Chapitre I ; la brume bleutée dérive ; en mouvement réduit, une seule image fixe.

## 2026-12-01 · docs/menage
- Ce que le joueur verra : rien de visible. Ménage de documentation (index de `DECISIONS.md`, `CHANGEMENTS.md`).
- Ce que le joueur verra : rien de visible ; nettoyage interne du Chapitre I (code mort retiré).
- Chapitre II, fin : plus aucune erreur au lever du jour de la cinématique de fin ; le rendu et le rythme restent identiques.

- Ce que le joueur verra : rien ne change en jeu (CI seulement : tests de maquettes lançables à la main).
- Ce que le joueur verra : image identique ; le Phare (Chapitre II, phase III) est plus fluide, surtout sur téléphone (halos, brume, écume, nuages et vagues précalculés).
- CI : annonces tourne en 4 jobs parallèles (fr/en × normal/difficile), chacun ~10 min max. Le joueur ne voit rien (CI seulement).
- Ce que le joueur verra (Chapitre II) : après un contre réussi, le boss a le temps d'être étourdi avant la série suivante, comme au Chapitre I ; fini l'enchaînement immédiat après une riposte de rage. Le contre de rage garde sa durée (2,2 s) ; seule la pause qui suit change.
- Ce que le joueur verra (hub, APK) : plus de bouton « Commencer » qui traîne avant le hub ; l'écran de démarrage n'affiche son bouton que lorsque le hub est prêt, sur un fond sombre sans flash.
- Ce que le joueur verra (Chapitre II) : sur la carte d'intro de phase (ex. « Phase III · Le Clocher »), le bouton « Commencer »/« Continuer » est centré au lieu d'être collé à gauche (aussi au Chapitre I), y compris sur mobile en portrait.
- Ce que le joueur verra (Chapitre I) : même centrage du bouton sur les cartes d'intro et de fin de phase.
- Ce que le joueur verra : rien pour l'instant (audit du moteur en lecture seule, aucun changement de code ni de jeu).

- 2026-12-03 : Ce que le joueur verra : rien de changé à l'écran (consignes internes seulement).
- 2026-12-06 : Ce que le joueur verra : rien de changé à l'écran ni au son (audit documenté dans `docs/AUDIT-SON.md`).

- 2026-12-06 : Ce que le joueur verra : rien de changé à l'écran (planche de comparaison C1/C2 de la phase III ajoutée dans docs/planches).
- Le hub ne s'affiche plus jamais en écran noir après « Commencer » : l'affichage ne dépend plus du son ni d'une ressource lente, et un filet l'affiche de force si besoin.
- Le bouton « Commencer » du hub est visible dès l'ouverture et reste utilisable même si le chargement du hub est interrompu.
- Ce que le joueur verra : sur un écran 120 Hz, le jeu et les cinématiques tournent à 60 images/s (moins de chauffe et de saccades sur mobile) ; la vitesse du jeu et les écrans 60 et 90 Hz ne changent pas.
- 2026-12-06 : Ce que le joueur verra : les cinématiques (intro et fin) s'affichent comme avant, mais saccadent moins sur mobile (lueurs allégées comme dans le jeu, lueurs et vignette pré-rendues).
- 2026-12-06 : Ce que le joueur verra (hub) : l'écran « Commencer » apparaît en fondu court une fois les polices prêtes, sans style ni police provisoires ; jamais invisible plus de ~0,8 s.
- 2026-12-06 : Ce que le joueur verra : retour à l'état d'avant la PR #242 ; les cinématiques (intro et fin) reprennent leur préchauffage d'origine, sans changement visible en jeu.
- 2026-12-06 : Ce que le joueur verra : rien pour l'instant (décision validée, implémentation après le verdict APK sur le lag).
- 2026-12-06 : Ce que le joueur verra : dans l'intro du Chapitre II, plans 4 et 5, la silhouette sombre d'une méduse géante se forme derrière le phare et monte jusqu'à 35 % pendant le dernier tiers, avant le titre ; en mouvement réduit, elle reste affichée, fixe.
- 2026-12-06 : Ce que le joueur verra : en mouvement réduit, les flashs blancs des cinématiques du Chapitre II sont plus doux ; dans le combat du Phare, un anneau d'eau s'élargit sous le Morse à chaque signal et le fouet de la Sans-Fond laisse une courte traînée.
- Rien ne change à l’écran du joueur : planche de travail seulement (contres et décor, C2 phase III).
- 2026-12-06 : Ce que le joueur verra : rien à l'écran ; inventaire de docs seulement (docs/SONS-C2.md, colonne Synthétique ajoutée dans docs/SONS-C1.md).

- Planche C2 P3 : la bouée de la Grande cloche est basse et trapue, bande brun-rouille, cage en pyramide ouverte. Seule la cloche bouge : elle se balance à l'annonce et à l'impact, droite au contre. Aucune lueur.

- Onde sonore (Chapitre II) : on voit où l'onde part (anneau à la tour), sa voie au sol et le repère qui se resserre sur le Veilleur ; le contact fait répondre un anneau d'écume au sol.
- Rien de nouveau à l'écran : nettoyage interne du Chapitre II, aucun changement de jeu.
- Onde sonore du Phare (Chapitre II, Tempête de cloches) : moins d'anneaux (4 en Normal) et plus espacés ; la petite cloche qui va tirer s'allume et se charge, un repère se resserre sur le Veilleur jusqu'à l'impact, et des perles sous chaque cloche montrent les anneaux qui restent.

- Chapitre II : nouveaux bruitages et nouvelles musiques, sur le thème des cloches noyées. La musique du Phare accélère au fil du combat, comme au premier chapitre.

- Phare Noyé (Chapitre II) : les sorts éclaboussent l'eau au pied du Veilleur (trace d'éclair, cratères d'écume, reflets du faisceau, lisière après la vague) et les contres répondent au décor (lampe éteinte, étincelles qui flottent).
- La Sans-Fond reçoit enfin ses contres du Gouffre et de la roue : ce qu'elle a craché lui revient en or, droit dans la gueule.
- Chapitre II : la Voix pousse enfin son Cri à la première rage, chaque boss crie quand sa rage commence, et l'intro du chapitre fait entendre la corne de brume, les bateaux et les pas du Veilleur.
- Chapitre II : la salle des miroirs et la cale réagissent enfin aux sorts de la Voix et de l'Ancien : gouttes, ronds, reflets et éclats qui flottent dans l'eau, et chaque contre laisse sa trace dorée sur l'eau.
- La parade du Veilleur est la même dans les trois phases : un éclat bleu au bout de l'arc, une ride à ses pieds, un cratère d'eau sur la parade parfaite.

- Chapitre II, phase III : les nouveaux contres s'entendent (lampe qui s'éteint, braises sur l'eau, anneau qui tinte, renvoi doré dans la gueule de la Sans-Fond).

- Intro du Chapitre I sur téléphone : l'image reste calée sur la musique (quelques images sautées plutôt qu'un ralenti) ; cinématiques un peu moins nettes mais plus fluides.

- Chapitre II, Voix : le miroir qui éclate fait pleuvoir du verre et explose ; sa mort a plus de poids (secousses, chaque miroir qui s'éteint a son éclat).
- Chapitre II, entrées et fins de phase : les coups lourds secouent l'écran et sonnent plus fort ; dans l'outro, le sol tremble et chaque choc se sent.
- Chapitre II, Phare Noyé : quand la Sans-Fond fait sonner la cloche, chaque glas et la cloche qui se fêle ont leur son.
- Chapitre II, Sans-Fond : plus de trait clair sur la ligne d'eau entre deux balayages du faisceau.

- 7 déc. · C3 : rien de jouable encore (squelette interne, hors du hub).

- 7 déc. · C3 : la phase I est jouable (non reliée au hub) : neuf égarés lancent leurs sorts, on bloque, on relâche au contact des villageois, la rage en apporte de plus durs. Jugement sur APK.
- C3 P1 (retours Kevin 7 déc.) : villageois plus petits, moins nombreux au début (1er cortège -1, aucun avant la 4e série), arrivée animée (brume, halo, grandissent). Visuels des sorts non alignés charte C1/C2 : PR séparée.
- C3 P1 : la bande des égarés monte en puissance : 3 au début, +3 après la rage 1, +3 après la rage 2 (Facile/Normal : au dernier assaut) ; ils sont plus petits.
- C3 P1 : les égarés lancent de vrais sorts (plaques d'écorce, épines et roses, liane-lasso, ronces), chacun bloqué par un contre d'ambre ; les rages se terminent en grand spectacle de lumière.
- C3 P1 : on entre dans le bois, trois villageois approchent et se changent en égarés ; à la fin, le Veilleur lève un bouclier immense qui explose et couche toute la bande.
- C3 : le menu s'ouvre sur la forêt, des ramures de cerf et des yeux dans la brume, le Veilleur au bord.
- C3 : une intro de cinq plans (cortège de villageois, cloche muette, Sonneur qui chante) puis une fin en six plans qui s'achève sur « Frostbound ».
- C3 : la berceuse du Sonneur bat dans le menu, l'intro, l'outro et le combat des égarés, avec une cloche muette qui marque la pulsation.
- C3 : le combat des égarés a ses bruitages (lancers d'écorce, d'épine, de rose et de liane, blocages, relâcher, contres, cri de rage, chute, bouclier qui explose, glas) ; l'intro et la fin aussi (vent, bougies, transformation, lanterne qui s'allume, livre de glace).
- Le Chapitre III s'ouvre depuis la Couronne (tour III) dès le Chapitre II terminé ; les phases II et III restent fermées tant que la I n'est pas finie.
- C3 : les cartes de la phase I racontent : gerbes au pied de l'arbre, un bruit au loin à la fin, la forêt qui étouffe le Veilleur à la défaite.
Le Veilleur du chapitre III a la même taille et se tient sur le même sol qu'aux chapitres I et II.
- Son : les musiques des Chapitres II et III s'entendent au même volume que celles du Chapitre I (elles étaient environ 13 dB plus basses).

- Rien de visible pour l'instant : la règle « le rendu du Chapitre I fait foi » (décors, sorts, contres) est désormais écrite et surveillée par la CI ; le Chapitre II sera repris phase par phase sur planche validée.
- C3 : la musique de la phase 1 démarre dès l'entrée du boss, pendant la cinématique d'entrée.
- C3 : la forêt du Bois-Sourd est repeinte dans le style du Chapitre I : une grande lune derrière les égarés, la tour des Racines sur un chemin dallé, des bougies au pied du grand arbre.
- C3 : le menu montre une ramure de cerf sur la grande lune ; l'intro et l'outro se passent dans la nouvelle forêt, le cortège monte le chemin dallé vers la tour et le Veilleur est à sa taille de combat.
- C3 : la phase II arrive : le chef aux ramures sort de la forêt, fusionne avec les égarés couchés et combat hissé sur leur masse ; ses racines, son fouet et sa boule se bloquent, tiennent ou se relâchent.
- C3 : à la fin de la phase II, la grande foudre ambre déchire la masse en deux et le chef tombe à genoux, son bâton et son andouiller au sol.
- Tous chapitres (mémoire) : une fois le combat lancé, le décor du menu et les plans de cinématique ne restent plus en mémoire (C2 : environ 160 → 110 Mo de calques en jeu, C3 : 58 → 35 Mo, C1 : 47 → 36 Mo) ; ils se recalculent à la réouverture du menu ou au rejeu. Rien ne change à l'image.
- C3 : le Veilleur se tient sur le champ, plus bas que la ligne de l'horizon ; les petits villageois du fond montent le chemin dallé vers la tour, tout petits et grisés par la brume, loin du combat.
- C3 : le décor du fond vit : la cloche de la tour se balance, le feuillage ondule plus largement, des lucioles flânent et une brume basse glisse devant le chemin.
- C3 : la phase III arrive : la souche du Bois-Sourd se bat à coups de poings, de racines, de feuilles, de champignons et de Porteurs ; chaque contre en foudre la blesse pour de bon (couronne, bras), puis elle se fend et le cerf de bois en sort.
- C3 : le cerf de bois brame, charge dans les fleurs, plante sa ramure ; la foudre lui ouvre le poitrail sur la lanterne éteinte, brise un bois, et à la fin il tombe à genoux, la lanterne roule au sol.
- C3 : la phase III s'ouvre sur le réveil : le chef ramasse son bâton, invoque, le plante, la souche jaillit de terre et il quitte le champ de bataille.
- C3 : les boutons Phase I, II, III du haut sont utilisables dès le départ, comme aux autres chapitres.
- C3 : la garde est comme au C1 et au C2 : un appui pendant l'action ou la récupération ne lève plus de garde, seule la lanterne rougit. Une parade réussie dessine un arc de lumière devant le Veilleur (plus grand et blanc s'il est parfait), un tenir ou un relâcher réussi, un anneau sur le dôme ; le dôme tremble en ambre quand la charge est éteinte et se brise, avec un bruit de verre, quand la garde cède.
- C3 : le Veilleur retrouve tous ses PV à chaque phase (P1, P2, P3) ; en P3 les villageois ne s'éclairent plus d'eux-mêmes et n'ont plus d'anneau : la lumière vient du Veilleur qui tient.
- C3 : les cartes des phases II et III ont leur récit : le chef qui s'avance à travers les feuillages, le bruit sourd sous les profondeurs après sa chute, la souche qui s'éveille, les racines qui se referment quand on tombe en phase II.
- C3 : les villageois du Marcheur quittent la route en biais et descendent jusqu'à la ligne du Veilleur, au lieu de marcher sur celle du fond.
- C3 : les égarés couchés (fin P1, début P2) gardent leur volume au lieu de s'aplatir ; la racine rampante de P2 est une vraie racine d'écorce, avec ombre, dos clair, nœuds et radicelles.
- C3 : un fond sonore de forêt accompagne chaque phase : vent dans le feuillage, berceuse lointaine du Sonneur, cloche muette ; plus sombre en P2, plus grave en P3.

- 8 déc. : (session nettoyage) rien de visible pour les phases ; au C3 la fenêtre de parade vaut exactement celle du C1 et du C2 (0,333 s au lieu de 0,33 s).
- 8 déc. : le tuto du hub gagne « Relâcher » (C3) ; au C2 la musique démarre dès la cinématique d'entrée de phase.

- Les bras et jointures des boss du chapitre III ne sont plus des morceaux raccrochés.
- La Boule du chef se lit par son geste : la chaîne passe au-dessus (on tient), il la rappelle puis la relance en glissant au sol (on relâche).
- C3 : bruitages dans commun (P2/P3 les perdaient : le groupe phase1 est déchargé après la P1).
- C3 : la musique de la phase ne se coupe plus sur la carte de texte d'entrée.
- Au C3, la cloche du contre résonne en fond, les égarés grognent et fusionnent avec du son à l'entrée de la P2, et l'invocation de la P3 (chant, cloche fêlée, racines, souche qui jaillit) est sonorisée ; les sorts de la P3 ont leurs bruits.
- Au C3, pendant le combat, les égarés grognent, le bois craque et la souche ou le cerf soufflent de temps en temps.
- Les paroles de la berceuse flottent maintenant sur l'image, dans l'intro et l'outro du C3.
- C3 P3 : plus de cercles verts ; un villageois n'est repoussé que si on a vraiment chargé puis relâché.
- C3 P3 : chaque geste s'annonce à l'œil et à l'oreille : tic sec pour un tap, note qui monte pour une tenue, cloche aiguë au moment de relâcher ; sur chaque sort à tenir, les débris se condensent en une boule pleine devant le Veilleur puis explosent : on relâche à l’explosion, avec le bruit du matériau du sort.
- Écran de combat à l'échelle de la fenêtre (LB.fit, shared/js/28-ui.js) : zoom commun C1/C2/C3, tient en entier sans défiler.
- Au début de la P1 du C3, les égarés grognent en se transformant, et on les entend davantage pendant le combat.

- Chapitre III : tenir puis relâcher suit désormais les valeurs communes (charge, tenue la plus longue) du moteur partagé ; le tutoriel « Relâcher » montre le même geste.

- C3 : fin de la phase I plus courte (8,4 s au lieu de 10) et le Veilleur reste éclairé au plan final ; en phase II, quand tu repousses la Boule, elle revient violemment sur la tête du chef puis rebondit dans le tas.
- C3 : si tu lâches ou rates un sort à tenir (phases I, II, III), le dôme se fend et retombe en morceaux sur le Veilleur ; en phase II la ronce est jetée par un égaré qui lève le bras.
- C3 P3 : quand un tenir est raté ou épuisé, le sort continue son geste sur le Veilleur (semis, ronde, bougie, branche, lucioles, rafale…) puis le dôme casse.
- Nettoyage : rien ne change à l'écran (code mort du C3 retiré).
- C3 P3 : le boss enchaîne moins de sorts d'affilée (une série de 3 sorts n'arrive plus qu'en deuxième moitié, comme au Phare du C2) : on a le temps de comprendre chaque sort.
- C3 P3 : tous les contres, même les plus petits, tonnent maintenant avec la foudre (le tonnerre du C1).
- C3 P1 : à la fin de la phase, la nuit tombe derrière le Veilleur, il reste éclairé (plus d'ombre noire sur lui).
- C3 P2 : les deux ramures du chef partent de derrière la tête, menton et collet passent par-dessus l épaule.
- C3 : pendant les scènes d'entrée de combat (arrivée du boss, carte de texte d'entrée), plus de musique, seulement l'ambiance de la phase ; la musique démarre au début du combat.
- C2 : plus de musique pendant la cinématique d'entrée de phase, seulement l'ambiance (comme le C3) ; le morceau part au bouton Commencer.
- C3 : le chef aux ramures et les égarés ont enfin une voix : efforts à chaque geste, grognements quand le contre les touche, rugissements de rage, cri puis gémissement à la chute.
- C3 : à son entrée, le chef appelle quand il plante son bâton ; au réveil de la souche il l'arrache en grondant puis s'éloigne en appelant. Les égarés soupirent en tombant.
- C3 P2 : la boule repoussée ne revient plus qu'une seule fois (celle du contre sur la tête du chef).

## 2026-12-13 · perf/audit
- Une partie mise en pause (ou dont la fenêtre perd le focus) ne fait plus travailler l'appareil pour rien : l'image se fige sous le voile de pause, ce qui doit éviter que le jeu ramollisse quand il reste ouvert longtemps.
- Rien d'autre ne change à l'écran ; les menus des chapitres II et III restent plus lourds que celui du Chapitre I (piste notée, à décider).
- C3 P2, Boule : le contre part dès l'impact réussi, sans pause, depuis la boule posée contre le dôme (plus de second retour).
- C3 phase III : quand on tient un sort, ses éléments (épines, feuilles, spores, lucioles, écorce, rafales) sont aspirés en spirale et forment une boule devant le Veilleur ; pleine, elle se fend et crépite : on relâche, elle éclate et le sort est dissipé.
- Lâcher trop tôt défait le vortex : la boule éclate sur le Veilleur. Ne pas tenir laisse le sort frapper, sans boule.
- C3 phase III : chaque sort repoussé a son propre contre. La ronce, les feuilles, les spores, les bougies, les lucioles, le grand bois, les pétales et les rafales reviennent en ambre et frappent la souche ou le cerf.
- Le coup porté se sent : un court arrêt sur image, l'écran tremble, une étoile d'ambre éclate et le boss plie. La foudre et le tonnerre sont gardés pour les rages.
- C2, Ancien de Rouille : après la première rage, le combo d'ancre revient dans la rouille tant que le contre n'est pas passé ; au premier contre réussi, la rouille se nettoie côté Veilleur pour le reste du combat.
- C3 phase II : le Marcheur, le Fouet et la Racine ont chacun leur contre. La flamme d'une bougie remonte les ronces de la masse et les fait casser, le fouet repart claquer au visage du chef, les racines éclatent en une pluie de lumière qui retombe sur lui.
- La foudre de la première rage fend la grande branche au-dessus du chef : elle lui balaie la tête et reste pendue. Elle finit par lui tomber dessus, et on la retrouve brisée au pied de l'arbre en phase III.
- C3 phase I : à chaque rage la nuit tombe et la forêt se referme autour des égarés. Avant chaque ronce, un égaré frappe le sol, la terre se bombe et gronde sous le bouclier ; le contre fait tomber la foudre et lève la nuit.
- C3 phase II : à chaque rage la nuit tombe sur le chef. Quatre bras-racines montent devant la lune et font une cage autour du Veilleur ; en rage 2 la ramure couvre la lune et des glands géants s'en détachent ; à l'ultime, la ramure couvre tout et les racines s'annoncent par le sol qui gronde. La grande foudre brise la cage ou la ramure et la lune revient.
- C3 phase III, la souche : à chaque rage la nuit tombe sur le décor et le sol gronde avant chaque racine. Rage 1 « La souche se réveille » : un poing, un coup, plus clair et plus court (5,4 s) ; elle respire, se penche dans chaque coup et lâche des éclats de couronne.
- C3 phase II : à l'ultime, la ronce-fouet jaillit de la masse et claque sur le bouclier quand le chef lance le bras ; pendant les rages, la nuit tombe vraiment noire autour du chef.
- C3 phase III, le cerf : à chaque rage la nuit tombe et une harde de cerfs de brume galope sur l'horizon ; aux coups de sabot, un cerf bondit et se brise en feuilles sur le bouclier, puis la harde charge avec lui. Au contre, la harde se défait en feuilles.
- La souche fendue ne reste plus derrière le cerf : elle s'enfonce dans la brume. Les rages de la souche s'ouvrent sur un coup de la cloche fêlée.
- C3 : le chef aux ramures montre enfin son bras droit, qui pend de l'épaule sous son manteau. La souche respire, son poids passe d'un poing sur l'autre et elle se penche dans chacun de ses coups. Pendant les rages des égarés, la nuit reste vraiment noire.
- Le menu du Chapitre II et le combat du Phare tournent bien plus légers (l'image et le mouvement sont les mêmes) ; le menu du Chapitre III aussi, un peu moins que le II.
- Nouveau dans le hub : les Hauts faits, un carillon de cloches à rallumer. Toucher une cloche la fait sonner et dévoile son indice. En combat, une petite cloche sonne au bas de l'arène quand un haut fait est gagné.
- Les hauts faits des trois chapitres se gagnent en jeu : passer une phase ou une rage sans être touché (en Normal ou plus), finir un chapitre, le terminer en Difficile, réussir une Épreuve, cumuler les coups arrêtés. Rien n'est manquable : tout se refait en réessayant.
- Dans les Réglages du hub, un second bouton maintenu efface les hauts faits seuls, sans toucher à la progression.

## 2026-12-14 · c3/epreuve-terre
- Le Chapitre III a enfin son Épreuve de la terre : les trois phases d'affilée, une seule mort te ramène à la phase I, un tableau de fin avec ton temps et ton record. Elle allume « Passé par la terre » et les défis d'Épreuve.
- Dans les trois Épreuves (feu, eau, terre), tu récupères maintenant toute ta vie entre les phases.

## 2026-12-14 · c3/p1-rage-timing
## 2026-12-14 · memoire-calques
- Le jeu garde moins d'images en mémoire : seules celles de l'écran en cours restent, surtout au Chapitre II (phases I et II). Rien ne change à l'écran ; l'onglet a moins de chances d'être fermé sur un téléphone modeste.
- Pause : la carte « Combat en pause » ne peut plus rester bloquée sur une cinématique ; Reprendre et Menu marchent toujours (C1, C2, C3).

## 2026-12-14 · lore-c3-textes
- À l'outro du Chapitre III, on lit « la lumière est revenue aux égarés ». La carte de défaite de la phase II reprend la forme des deux autres phases.
## 2026-12-14 · c3-annonce-sol
- Chapitre III : chaque attaque qui sort du sol a désormais un seul signe, une poche de sève qui s'ouvre sous le point d'impact et crève pile au coup.
- Rage des égarés : une ronce tressée sort de terre et monte en colimaçon, puis lance ses épines (et une rose à laisser passer) une à une vers le Veilleur, avec le temps de la voir grimper entre deux tirs.
- Chapitre III : les pousses du Semis grandissent de nouveau depuis leur gland, et la sève qui court sous terre jusqu'au point d'impact est revenue (ultime du chef, réveil de la souche).

## 2026-12-14 · parfait-2-degats
- Un blocage ou une esquive parfaite se joue maintenant dans les 0,13 s avant l'impact, pareil dans les trois difficultés ; en Difficile la fenêtre normale passe à 0,25 s.
- Une série entière arrêtée en parfait (critique) fait 2 dégâts au boss, sans jamais sauter une rage.
- Nouveaux hauts faits : cloche des parfaits à paliers et une cloche « 10 parfaits » par phase de boss.
- Un blocage ou une esquive parfaite se voit maintenant dans les trois chapitres : un arc blanc plus grand, puis la signature du monde au point d'impact (braise au I, eau au II, sève et terre au III).
- Au Chapitre I, le tableau de fin compte aussi les « Parfaits ».
- Sur la carte d'entrée de la phase I du Chapitre III, les gerbes sont maintenant laissées « au pied de la tour » (et non de l'arbre).

## 2026-12-15 · lore-c4
- Chapitre IV · Frostbound : textes validés (intro en 5 plans, cartes des trois phases, outro avec la page des carnets lisible au gros plan), pas encore en jeu.
- Le Grand Blanc, requin de glace et de feuillets, naîtra d'un aileron d'encre dessiné par la plume du Scribe, sans carton.

## 2026-12-15 · c3-egares-bond
- Au Chapitre III, l'égaré à taper marche puis se transforme plus loin et bondit de haut sur le Veilleur, avec un grondement du sol puis un claquement au départ du saut : on le reconnaît à son bond, on tape à l'atterrissage (phases I et II).
- Rage de la phase I : les épines partent de la ronce et arrivent plus vite sur le Veilleur.

## 2026-12-15 · c3-parfait-relacher
- Au Chapitre III, relâcher le dôme compte comme parfait seulement dans les 0,13 s avant le contact (avant, aussi juste après) : les critiques sont moins fréquents, comme aux Chapitres I et II.
- Dans le hub en anglais, le bouton et le titre disent « Achievements » au lieu de « Feats ».

## 2026-12-15 · c3-p3-contres-fluides
- Phase III du Chapitre III : les Porteurs réagissent au moment où l'on relâche (repoussés là où ils sont), l'égaré bloqué est rejeté en arrière comme en phase I, et un coup manqué se voit sur le Veilleur, pas sur le bouclier.
- L'essaim de la Ronde de feuilles et les lucioles volent d'un trait jusqu'au bouclier et touchent pile à l'impact, sans saut ni arrêt devant le visage ; un vortex bien relâché éclate loin du Veilleur.
- Un coup reçu glisse désormais jusqu'au Veilleur avant d'éclater (plus d'éclats qui apparaissent sur lui d'un coup) ; relâcher pour un Porteur ne fait plus éclater le vortex d'un autre sort dans la figure.
- Feuilles : dans une série, la Ronde laisse maintenant le temps de recharger après le coup précédent.
- Tenir à vortex : la boule n'a l'air pleine qu'au moment où l'on peut relâcher (plus de boule complète trop tôt qui pousse à lâcher avant l'heure).
- Vortex : si l'on commence à tenir tard, la boule se forme plus vite et reste pleine au bon moment pour relâcher.
- Phases I et II : un coup manqué glisse aussi jusqu'au Veilleur au lieu d'apparaître sur lui, et le bouclier ne s'allume plus sur un coup raté ; les ronces lancées de la phase II touchent pile au coup.

- C3 P3 : les rages 1 (souche et cerf) démarrent une pulsation plus tôt (0,45 s), sans changer l'écart entre les coups. Le rugissement de rage fait entendre la souche (rugit) ou le cerf (brame).
- Hub : calques redessinés si le navigateur en reprend les pixels (itch, longue attente devant Start) ; cause non reproduite en local, hypothèse perte de contexte canvas.
- Hub : la musique et la Veille sont surveillées en continu (relance si le son s'endort ou s'arrête après une longue attente).
- Le Veilleur a enfin deux bras : l'épaule est à sa place, et tourné vers l'autre côté sur le rempart du hub, il garde son bâton dans la même main.
- Quand il marche (cinématiques), le Veilleur avance vraiment : pas alternés, lanterne et cape qui se balancent.
- Marche : le Veilleur garde son bâton droit, comme un bâton de marche ; il arrive aussi en marchant à l'entrée du pont (C1, phase I), au Clocher (C1, phase III) et dans la clairière (C3, phase I).
- Hub : la musique boucle sans coupure (raccord fondu de 0,4 s dans le fichier, boucle du fichier entier).
- C3 : la cloche de la tour, en fond, a la belle forme de celle du C1 ; son battant reste dedans et frappe le bord quand elle sonne au réveil du dernier boss.
- Au repos sur les menus du C1 et du C2, le Veilleur respire, sa cape bouge et sa lanterne oscille doucement (comme dans le hub et le C3).

## 2026-12-18 · docs/fusions
- Rien de visible : documentation rangée (docs fusionnées, journal de notes archivé par mois).

## 2026-12-18 · docs/architecture-cible
- Rien de visible : plan de rangement du dépôt écrit, aucun fichier du jeu touché.

## 2026-12-18 · docs/bible-readme
- Rien de visible : `BIBLE.md` rangée dans `docs/` sans doublons, README raccourci ; aucun fichier du jeu touché.
- 2026-12-18 : Ce que le joueur verra : rien (fiches CLAUDE.md et SONS.md par chapitre, docs seules).
- 2026-12-18 : Ce que le joueur verra : rien (listes de textes et outils de test, aucun texte ni rendu changé).
- 2026-12-18 : Ce que le joueur verra : rien (7 sons du Veilleur rangés au même endroit pour les trois chapitres, mêmes sons, même chargement).
- Lot 7 : aucun changement pour le joueur (mêmes sons, même chargement).
- Rien de changé pour le joueur (rangement du code du Chapitre I).
- Lot 11 : aucun changement pour le joueur (rangement du code du Chapitre III).
- Lot 12 : aucun changement pour le joueur (rangement du code du Chapitre II).
- 2026-12-18 : Ce que le joueur verra : le hub change. La tour du Chapitre I brûle, une étincelle de la lanterne la désigne trois fois puis se tait, la carte sort de la tour, l'entrée avance vers elle, le fil s'allume de proche en proche. Tours et rempart redessinés, Veilleur posé sur les dalles, brume, nuages, oiseaux et fanions.
- 2026-12-18 : Ce que le joueur verra : le Veilleur porte son nouvel habit dans les trois chapitres et le hub : mantelet festonné bordé de laiton, fermail au col, tabard plus long bordé de laiton, ourlet au bas de la robe, bleu plus profond. Tête, cape et lanterne inchangées.

- Rien ne change à l'écran : la flamme, la fumée, les braises et l'étincelle du hub et du Colosse viennent maintenant d'un même kit commun (lot 2 de la refonte VFX).

- Les panneaux (réglages, pause, résultat, menus) montent en fondu au lieu de surgir, et le noir entre le hub et les chapitres glisse au lieu de couper (lot 3 de la refonte VFX).

- Le Veilleur ne saute plus d'une pose à l'autre : garde, esquive, coup reçu et retour au repos glissent, il recule sous un coup et sa lanterne bat (lot 4 de la refonte VFX).
- En phase III du Chapitre I, il ne marche plus sur place une fois arrivé.
- Hub : la tour du Chapitre II déborde d'eau (nappe qui dévale, écume au pied), celle du III s'enroule de ronces épineuses ; elles enflent si on ne touche rien et retombent à la victoire, comme le feu de la tour I.
- Chapitre I : les coups ne blanchissent plus l'écran, la nuit se referme un instant et seul l'impact reste clair. Étincelles taillées qui tombent et refroidissent sur le pont.
- Phase I : le Veilleur ne quitte plus sa place pour contrer le souffle, trois comètes partent de sa lanterne. La boule du crochet lui est renvoyée en plein visage. Plus de « ! » : la gueule se fend de braise, la boule s'embrase.
- Coup reçu, tous chapitres : le Veilleur recule sans s'écraser. Phase II : le Colosse remonte de la lave ailes devant le creuset.
- Hub : boucle commune LB.loop (60 i/s max sur écran > 100 Hz), comme les combats.
- Chapitre III : écorce, épines, lianes et ronces ont les tons du bois sous la lune. Les ronces qui ceinturent la masse de la phase II aussi.
- Chapitre II, l'Ancien de Rouille : la planche arrachée est un vrai bordé de la cale, les clous chauffent avant de frapper, le harpon laisse un trou dans le pont.
- Chapitre I, décors refaits : le pont a du volume (on voit le dessus du tablier, le Veilleur et le Colosse se battent au milieu), des oiseaux passent, la fumée monte des cheminées, les fanions claquent. Même pont dans le menu.
- Fonderie : le four flambe, les stalactites gouttent dans la lave, un wagonnet passe au fond. Clocher : beffroi derrière le parapet, pics et mer de nuages au loin, la cloche se balance et son battant suit, les corbeaux s'envolent quand elle sonne.
- Chapitre III : les boss gagnent en volume et en menace. Égarés au visage creusé, chef aux ramures d'os et au masque de crâne, souche et cerf plus contrastés sous la lune.
- APK : orientation fixe paysage (capture d'écran ne le fait plus pivoter). À juger sur Redmi.
- Chapitre III : les villageois se transforment en égarés sous vos yeux, l'onde du dôme les couche, la masse du chef a du volume et le cerf s'arrache de la souche d'un seul élan.
- Chapitre II, décors refaits : la salle des miroirs a un quai, un escalier et une galerie en volume, des reflets passent sur les miroirs. La cale est une vraie cale (membrures, échelle, tonneaux, hamac), on voit le large par la brèche.
- Récifs : on se bat sur le pont de l'épave, planches en fuite, houle qui vient de l'horizon, nuages devant la lune, une vague tape parfois le bord.
- Chapitre III, décor refait : le parvis fuit vers la porte de la tour, la tour a du volume, un village fume au loin sous la lune, un hibou s'envole quand la cloche sonne. Le lieu change à chaque phase : le vent se lève, puis le sol se soulève autour de la souche.
- Chapitre I : le Colosse entre sur le pont en cinq pas lourds, les yeux qui s'embrasent. En Fonderie, plus d'étoile sur sa tête ni d'éclats qui le cachent au coup final.
- Chapitre II : la Voix approche dans la glace puis traverse le miroir ; vaincue, sa robe vide tombe à l'eau et coule. Dans les cinématiques, la nuit tombe au lieu d'un flash blanc.
- Chapitre I : parer, esquiver, être touché, la chaîne, l'élan de la masse, le cri du Colosse et la foudre ont de vrais sons enregistrés, plus discrets que l'ambiance.
- Chapitre I, Fonderie : les flammes ajoutées dans la gueule du four et les ateliers du fond sont retirées ; le reste du décor (braises, gouttes, wagonnet, reflets, roue) ne change pas.
- Chapitre I, Fonderie : le fond est refait. Un haut fourneau en pierre cerclé de fer, sa gueule à herse, des ateliers de forge, et un grand portail qui ouvre sur une nef où coule la lave.
- Chapitre I, Fonderie : le Veilleur se tient sur un vrai morceau du pont effondré (tablier dallé, départ d'arche, éboulis au pied) au lieu d'un cube sombre.

- Sorts restants refaits : éclats de miroir de la Voix en verre peint qui plongent dans l'eau une fois esquivés ; bras-racines de la rage de la masse en volume, à grandes épines ; ronces du Semis aux tons des ronces du bois.
- Barres de vie refaites dans les trois chapitres : chaque case est une pierre taillée ; au coup elle se fend en deux et tombe, la barre sursaute. Les cases glissent en place au début du combat, la dernière vie du Veilleur respire, le repère de rage est une petite dent qui s'allume au seuil.
- Chapitres II et III : coups, blocages, esquives, foudre, verre brisé, ancre, bois et feuilles sonnent en vrais enregistrements, plus discrets que l'ambiance. Les musiques et les voix ne changent pas.
- Chapitre I : la grande cloche, les piétinements, les chocs de pierre, la corne et les souffles de charge sonnent en vrais enregistrements ; Chapitre II : le bourdon du dôme aussi.
- Chapitre I plus nerveux sans être plus dur : le Colosse ne reste plus planté entre deux attaques (il balance sa boule, plane, se ramasse), il repart plus vite sur le pont, et la caméra se resserre quand un contre le touche.
- Clocher : après sa charge, le Colosse enfonce le pied et pousse lui-même le geyser hors des dalles.
- Chapitre II plus vivant sans être plus dur : entre deux séries, la Voix glisse vers le Veilleur, l'Ancien se remonte cran par cran, les tentacules du Phare ondulent et la Sans-Fond respire.
- Chapitre II : la caméra se resserre quand un contre touche le boss et pendant un cri de rage, comme au Chapitre I.
- Chapitre III plus vivant sans être plus dur : entre deux sorts, les égarés se penchent en vague, le chef se ramasse sur son bâton, la souche enfonce ses doigts dans la terre, le cerf baisse ses bois ; la caméra se resserre quand un contre touche.
- Chapitre II, Difficile : même rythme et mêmes enchaînements qu'en Normal ; chaque boss garde un ou deux tours en plus (écho permanent de la Voix, 4e coup d'ancre du Roi Rouille, éclair et 4e pic du Phare). Facile : la Voix ne lance plus qu'un sort à la fois.
- Chapitre I : le tout premier coup du Colosse (Facile et Normal) reste levé tant que tu n'as pas bloqué ; plus de piège pour apprendre le bouclier.
- Contre : la gerbe d'étincelles prend la couleur du chapitre (braise au C1, écume bleutée au C2, sève verte au C3).
- Chapitre I, Difficile : le Colosse frappe au même rythme qu'en Normal. Ce qui change : moins de vie, une fenêtre plus courte, deux rages, le double lancer de chaîne sur le pont, et une boule de feu annoncée à la gueule qui vient parfois conclure un sort à la Fonderie et au Clocher.
- Chapitre I, Facile : au Clocher, le Colosse se relève aussi, pour une seconde partie aux séries allégées.
- Aide visuelle (option, Facile et Normal) : une frise au-dessus du Veilleur montre toute la série à venir et le geste de chaque coup : appuyer, tenir, relâcher ou ne rien faire. La même aux trois chapitres.
- Menus C1/C2 : plus de décalage de 1 à 2 px sous charge (test menu-layout attend la fin du fondu).
- Chapitre III, Difficile : même rythme et mêmes séries que le Normal ; chaque boss garde un seul piège de plus (graines des égarés, relâche piégée du chef, vesse géante de la souche, essaim du cerf).
- Facile : la phase III de chaque chapitre est plus courte (6 PV par partie au lieu de 8).
- Chapitres II et III : les boss ne restent plus plantés au milieu de leurs sorts. Les égarés poussent les villageois de la main, le chef guette, la souche respire et soulève un poing, l'Ancien se remonte, les tentacules du Phare ondulent.
- Un blocage ou une esquive parfaits se sentent enfin : l'image se fige, une étoile blanche éclate, un tintement sonne, et un éclat reste en l'air.
- Une série entière en parfaits : les éclats gardés filent sur le boss et frappent une seconde fois, la cloche sonne, deux cases tombent.
- Sur téléphone, le jeu se tient en paysage : l'arène prend toute la hauteur sans rien perdre du décor, chaque vie flotte au-dessus de son personnage, et un gros bouton rond attend le pouce en bas à droite.
- Tous les sons du jeu sont maintenant de vrais enregistrements : cris des boss, voix, cloches, magie, feu, eau, forêt, et les sons du hub. Seules les musiques restent celles d'avant.
- Le mode Facile pardonne plus : après un appui raté, le Veilleur se remet plus vite, et la garde tient plus longtemps. Le Phare et les boss du Chapitre III enchaînent moins de coups à la file, et le jeu propose l'aide visuelle après chaque défaite.
- Nouveau haut fait « Je suis un grand garçon » (Chapitre I) : gagner le pont, la Fonderie et le Clocher sans aide visuelle, dans l'ordre et le mode qu'on veut ; chaque phase reste acquise.
- Hauts faits : 5 « sans tel sort » (Fonderie, Clocher, Phare, égarés C3, souche C3) et « Coup double » (contres critiques 1/10/50) ; les « Pile… » par phase disparaissent.
- Rien ne change à l'écran : ménage dans les coulisses (restes de code inutiles retirés, notes de travail remises à jour) pour que les prochains chantiers aillent plus vite.
- Chapitre II, mort de l'Ancien de rouille : les pièces tombent de haut en bas (épaule et son tissu, bras, poing) ; plus rien ne reste suspendu, le tissu tombe en flottant et finit à plat au sol.
- Sur téléphone en paysage, le décor de chaque combat va maintenant jusqu'aux bords de l'écran, sans rien rogner ; le boss peut déborder de l'arène dans le décor.
- Les boss se lisent d'une seule pièce : plus de liserés aux jointures du Colosse, qui bouge aussi le haut du corps en arrivant ; la souche et le cerf du C3 sont plus clairs, et la souche sort d'un sol qui se fend et s'écarte.
- Textes C2 : intro 2 et 3, défaite de la salle des reflets et carte de la cale réécrites (le phare guidait les navires, les pêcheurs ont tiré leurs barques, la cale est coincée sous le Phare).
- Textes C3 : cinématiques d'intro et d'outro et cartes des 3 phases réécrites (la tour porte chance, les égarés suivent le chef, la souche veillait avant le village, le Sonneur chante ce que le village répète).
- Cinés d'intro et d'outro sur téléphone en paysage : l'image remplit tout l'écran, sans bandes noires, et la légende se lit sur le bas de l'image.
- C3 : le décor de la première phase demande moins de calcul à chaque image (même rendu), pour un combat plus fluide sur téléphone.
- Les combats contre l'Ancien de rouille et contre le chef du Chapitre III sont plus fluides, surtout sur téléphone : même dessin, peint une fois puis seulement posé.
- Les bruitages se fondent dans la musique : plus de tintements cristallins ni de sons « de jeu vidéo » (laser, power-up), des coups qu'on entend enfin sur téléphone, et chaque chapitre a sa couleur de son (forge chaude, mer sourde, forêt mate).
- Le bras lointain de l'Ancien de rouille a enfin son bras et son avant-bras : plus de poing qui flotte, y compris quand il s'effondre.
- Chapitre I, Difficile : au Clocher, le Colosse s'arrache un cœur de braise du poitrail et te le lance aux pieds ; il scintille de plus en plus vite avant d'exploser, à toi de lever ta garde au bon moment.
- La Sans-Fond, au Phare Noyé, est refaite : une créature des profondeurs plus monstrueuse, avec une gueule verticale hérissée de crocs et des tentacules qui saisissent vraiment les cloches, l'ancre et les anneaux.
- Phare noyé (C2 P3) : une chaîne noue le harpon, la jambe, un piton sur la souche et l'ancre ; ombre commune au sol, ancre plantée assise dans le bordage fendu. Si l'ancre tombe, la chaîne la suit.
- Outro C1 : la cloche (dessin commun BEL3) se balance et son battant bouge, comme en P3.
- Outro C1 : le beffroi entier du Clocher P3 (pavillon, piliers, poutre) porte la cloche, calque du jeu repris tel quel (BEL3.beffroi).
- La chaîne du Colosse sonne enfin lourde, les cloches qui se balancent donnent un seul coup grave, et les cris des boss s'arrêtent avec l'image au lieu de hurler dans le vide.
- Outro C1 et fin de la P3 : les Flèches ont la forme des tours du hub, en ombre avec la lueur en haut, et le Phare a le sommet plein.
- Chaque geste a enfin son bruit : la chaîne du Colosse cliquette quand il l'arme et siffle quand il la lance, sa rage rugit et s'embrase, ses pas sont ceux d'un géant ; les cris et les rages ont plus de poids, et tous les bruitages passent un peu plus devant la musique.

- Aide visuelle : bouton centré sur la carte de défaite, proposée après 3 défaites en Normal (Facile : à chaque défaite). Nouveau réglage de volume dans l engrenage.

- Tuto du premier bloquer : ellipse du bouclier en pointillés devant le Veilleur (LB.drawBlockHint) et bouton Bloquer qui scintille, sans texte, pendant que le premier coup attend.
- C1 Clocher : la cape du Veilleur passe maintenant derrière le fanal du premier plan (il est plus près que lui).
- C1 : le décor ou le Colosse ne reste plus noir/en morceaux si le navigateur manque de mémoire graphique : le jeu refait les calques tout seul, et la phase III pèse moins lourd.
- Le bouton d'action reste bleu au repos et devient doré quand tu l'appuies, avec un petit clic à chaque changement de phase.
- Si le navigateur manque de mémoire graphique, le jeu se refait tout seul, et après deux pertes il passe à une finesse plus légère au lancement suivant.
- Le bouton d'action n'affiche plus de mot : une lanterne, bleue au repos, dorée à l'appui.
- C3 : chaque relâcher a maintenant son vortex, fait des éléments du sort : flammes des bougies des égarés, feuilles mortes, brins de liane ou de ronce, pétales de la charge du cerf.
- C3 : les boules des vortex sont faites des feuilles, brins, flammes ou pétales du sort, petites quand on repousse un ennemi, grosses quand on absorbe un sort ; la ramure du cerf se dégarnit puis refleurit.
- C3 : à la rage 2 du cerf, les pétales qu'il lance pendant le tenir forment la boule à renvoyer.
- C4 (à venir) : la traversée de la terrasse des Frères de givre est dessinée de bout en bout : on marche sans s'arrêter, on saute, on s'écarte, on franchit des murs de glace et des brèches jusqu'à la porte.
- C4 (à venir) : la Sentinelle frappe parfois un reflet de la salle des miroirs : si on appuie, l'éclat revient sur le Veilleur. Après la rage 1, son heaume se fend et elle ne suit plus que l'ombre du Veilleur.
- C4 (à venir) : au menu du Chapitre IV, l'ombre d'un immense requin nage lentement devant la lune, au-dessus de la terrasse gelée ; à l'intro, un aileron fend la neige au loin.
- 21 déc. : le glas de fin du C1 sonne en même temps que l'onde ; les lueurs des tours s'allument à leur fenêtre ; la P3 n'a plus de petits « ding » à la remontée de vie du Colosse.

- Icône appli (21 déc.) : Veilleur devant la lune + nom LumenBell au-dessus, validée par Kevin sur planche. Le joueur verra la nouvelle icône du lanceur Android.
- C4 P3 (à venir) : le Scribe recopie sa page, puis sa plume devient un requin qui plonge dans les livres. Il lance des souvenirs dessinés : on les absorbe avec la lanterne ou on les renvoie, et il s'en nourrit.
- 21 déc. : si le téléphone manque de mémoire en plein combat, le décor et le boss reviennent tout seuls en quelques secondes, dans les trois chapitres et le hub. Au clavier, les réglages de volume du hub se choisissent avec Tab.
- C1 P1 refaite : la lune se lève derrière le Colosse et éclaire vraiment le pont, son feu roule et rebondit sur les dalles, les comètes du contre laissent un ruban de lumière.
- Nouveau Veilleur dans tout le jeu : genoux, cape en vrai tissu, crosse de laiton à feuilles avec sa lanterne pendue ; il marche, encaisse et respire.
- Hub refait : les clochers sortent d'une mer de nuages sous la lune, et la lanterne du Veilleur éclaire les dalles du rempart. La fenêtre d'une tour prend sa couleur quand elle est rallumée.
- Menus refaits et plein écran sur téléphone : le Colosse guette derrière les nuages (C1), le Phare vole la lumière au bout du ponton (C2), le cerf attend devant la lune (C3).
- Chapitre II, la Voix Creuse entièrement redessinée : robe à plis, visage de miroir à facettes, gorge dont les cordes vibrent quand elle chante ; ses sorts coulent de sa gorge et de son miroir, et les contres partent de la lanterne en rubans de lumière.
- Fonderie refaite : une cathédrale de feu, où seule la brèche du pont effondré laisse tomber un peu de nuit sur le Veilleur.
- Clocher refait : la lune éclaire la terrasse enneigée dalle par dalle ; au loin, les tours restent éteintes jusqu'au final, où leurs fenêtres s'allument une à une.
- C3 phase III, Difficile : le brame du cerf a une rafale de moins, on peut appuyer sur la première rafale et tenir jusqu'à la grande.
- C3 phase III refaite : la souche et le cerf sont redessinés en racines vivantes ; quand la souche meurt, son crâne tourne et devient la tête du cerf, qui s'arrache du tronc. Le brame laisse plus de temps pour lever la lanterne, et son signal sonne plus tôt.
- Chapitre II, trois nouveaux fonds : le grand miroir éclaire la salle noyée et l'eau ondule ; la cale est éventrée sur la mer et la pleine lune ; aux récifs, une épave dort au large et le Phare de pierre se dresse devant la lune.
- Boutons, panneaux et titres affinés partout : un léger coup de pinceau, une ombre de papier, et la plaque s'enfonce et s'allume sous le doigt. Textes plus grands, boutons des panneaux centrés, et la petite cloche du titre se balance.
- Chapitre II, l'Ancien de Rouille entièrement redessiné : cloches de bronze rouillé, bras et doigts articulés, lampe dans la gorge. Dans sa rage, il éventre le mur de la cale du revers du poing et la mer entre par la brèche.
- Son entrée et sa fin sont refaites : le Veilleur descend porté par sa cape ; à la fin, l'ancre entraîne l'Ancien, il se retient à son harpon, puis s'écroule sur sa cloche.
- Chapitre II, intro et outro repeintes : le Phare éteint se découpe devant la lune, l'aube réchauffe l'épave de l'Ancien, la cloche gravée se révèle à la lumière, et la vallée tremble sous ses Flèches.
- Le Colosse est entièrement redessiné : cuir tanné, fer de forge, ailes et queue vivantes, et tout son feu coule au lieu de claquer.
- Son geyser retourne le dallage du Clocher sur son passage, et ses blessures restent : l'épaule, puis les ailes, puis la corne.
- Chapitre I, intro et outro repeintes : le volcan se réveille sous la lune, le Colosse se dresse derrière le pont, et l'aube se lève sur sa statue au sommet du Clocher.
- À la fin du combat, la statue du Colosse se découpe devant une lune immense, les tours allumées au loin.
- Chapitre III, trois nouveaux fonds : la nuit s'épaissit à chaque phase, de la lune claire au bleu froid du Bois-Sourd.
- Son intro et son outro sont repeintes, jusqu'au retour de l'aube.
- Chapitre III, les égarés entièrement redessinés : neuf personnes différentes, avec leurs habits, leurs racines et leur visage d'écorce. On voit chaque villageois devenir un égaré sous nos yeux. La lanterne aspire la flamme de leurs bougies, la boule grossit, puis la flamme leur revient.
- C3 phase II, le chef aux ramures entièrement redessiné : crâne de cerf, cape de feuilles, ronces nouées à la taille. À l'entrée, ses racines prennent les égarés un par un et les hissent autour de lui. Son fouet, ses racines et sa boule de ronces partent vraiment de sa main ou de celle d'un égaré.
- Le Phare Noyé est désormais bâti avec les morceaux de l'Ancien de Rouille : ses étages tournent comme une horloge et la Sans-Fond serre la tour de ses bras.
- Quand le Phare encaisse un coup, une pièce se déboîte et un tentacule la remet en place.
- La Sans-Fond nage au-dessus de l'épave, un bras noué autour de chaque pièce qu'elle lance.
- (Rien à voir en jeu) Un modèle de chapitre et un contrôle automatique gardent la même image, le même son et la même fluidité d'un chapitre à l'autre.
- Chapitre I, toutes les musiques rejouées avec de vrais instruments : le même thème, porté par un violoncelle qui arrive au fil du combat.
- Le coup final, la chute du Colosse et le plan large des tours ont enfin leur musique d'orchestre. Dans l'intro, la chaîne se tend, claque et retombe.
- La lave du creuset coule enfin comme de la lave : elle épouse le Colosse, file en langues épaisses, puis fige en croûte fendue de braise.
- Foudres, ondes de cloche et éclats de lumière repeints dans les trois chapitres, et le miroir de la Voix éclate pour de bon.
- Hub : la musique est jouée par de vrais instruments. Après un premier tour de harpe et de célesta, le violoncelle du Chapitre I entre, puis un violon lui répond.
- Chapitre II, toutes les musiques rejouées avec de vrais instruments : le même thème, porté par une flûte qui arrive au fil du combat, sur le verre chanté et les cloches.
- Le menu du chapitre III montre la vraie forêt du combat, et le vrai cerf qui guette devant la lune.
- Dans l'ombre du menu du chapitre I, on devine le nouveau Colosse ; l'onde des cloches est peinte jusque dans les cinématiques.
- Chapitre III, toutes les musiques rejouées avec de vrais instruments : la même berceuse, portée par un cor anglais qui arrive au fil du combat, sur la harpe et la cloche muette.
- Tous les bruitages revus : cloches, chocs, cris et vents tombent pile sur leur image, et plus aucun n'est fabriqué par ordinateur.
- Chapitre II : chaque entrée et chute de boss a sa vraie ambiance (vent sous la porte, coque qui grince, mer d'orage). Chapitre III : on entend enfin fredonner.
- Dans les menus, les boss redeviennent des ombres : des cornes ou une ramure devant la lune, des yeux, et le reste dans la brume.
- Hub : on entend enfin les cloches des tours, celle que réveille l'étincelle, et le souffle quand on entre.
- En combat, la garde, l'épée et les impacts du Veilleur ressortent mieux de la musique.
- Hub : le Veilleur se retourne pour de vrai vers la tour choisie. Son bâton passe devant lui, ses bottes se replacent et sa cape glisse dans son dos.
- En Facile, un appui raté se paie moins cher : le Veilleur se remet en garde plus vite, dans tous les chapitres.
- Sur ordinateur, le hub devient une affiche : le Veilleur sur son rempart brisé, une lune immense, la première tour au premier plan.
- Partout, la mer de nuages est repeinte et prend la lumière de la lune.
- Sur ordinateur, le combat prend tout l'écran : plus aucun bouton, un clic ou Espace suffit, Échap ouvre la pause, avec Réessayer et les options.
- Le premier coup à bloquer, à tenir et à relâcher s'accompagne enfin d'une phrase claire, sur ordinateur comme sur téléphone.
- Les menus des chapitres sont centrés et allégés, et sur ordinateur chacun choisit ses touches et son affichage.
- Chapitre I, Difficile : quand le Colosse prépare deux coups de chaîne, sa boule prend feu devant lui et brûle jusqu'au second.
- Fonderie : les rochers et les tornades laissent une fumée brune derrière eux et se détachent enfin de la lave.
- Clocher : au coup de queue, le Colosse se retourne pour de vrai. Il passe face à nous, la tête d'abord, les pieds un à un, et la queue claque en dernier. Sa corne et son enclume brisées restent du bon côté.
- Chapitre II : dans la nuit du Phare, la foudre court d'abord sur l'eau, puis file vers le Veilleur : on voit enfin d'où vient le coup.
- Chapitre II : les cloches de la Sans-Fond ruissellent puis fendent l'eau, et les éclats de la Voix sont du vrai verre cassé. La petite jauge au-dessus du Veilleur a disparu.
- Chapitre III : si on touche la rose, elle éclate et son épine en jaillit. On comprend enfin pourquoi il faut la laisser passer.
- Chapitre III : la racine du chef arrache la terre en sortant, les lucioles du cerf s'envolent une à une, et la bougie éclaire le visage des villageois dans la nuit.

- Chapitre V (écrit, pas encore jouable) : au pied d’une tour de cendre, un vieil homme et un géant se protègent l’un l’autre.
- Chapitre IV, le menu : un aileron glisse devant une lune immense, le reste se perd dans la brume, et quelque chose vous regarde.
- Chapitre IV, phase I : le Veilleur traverse une terrasse gelée sans jamais s'arrêter. Les Frères de givre lui barrent la route, la dalle cède sous ses pas, et chaque lanterne brisée le rapproche de la porte.
- Chapitre IV, phase I : un Frère battu tombe à genoux, tête basse, devant les morceaux de sa lanterne.
- Chapitre IV, phase II : une armure vide garde la porte, soudée au sol par le gel. Son ombre annonce ses coups, une rosace entière s'effondre, et parfois la bonne réponse est de ne rien faire.
- Chapitre IV, phase III : au fond des archives, le Scribe ne lève pas les yeux. C'est sa plume qui voit le Veilleur, quitte sa main, plonge dans les pages et en ressort en requin.
- Chapitre IV, phase III : le Grand Blanc croque la lune, l'avale, et sa lumière luit dans son ventre. Il garde chaque blessure jusqu'au dernier coup.
- Chapitre IV, phase III : des souvenirs dessinés flottent vers le Veilleur. Il faut les laisser venir : les repousser, c'est nourrir le requin.
- Chapitre IV, l'intro : une tour prise dans la glace, trois novices qui recopient la même page, et les premiers pas dans la neige. Au loin, un aileron.
- Chapitre IV, l'outro : la lanterne du Scribe reste éteinte, le givre avale la page puis la tour, et la cendre se mêle à la neige.
- Une manette branchée marche d’office : A pour agir, Start pour la pause, la croix pour les menus.
- Le son se coupe quand on passe à une autre fenêtre.
- Réglages, Accessibilité : secousses, éclairs réduits, tenir en deux appuis, mode daltonien. La lanterne fume quand un appui est refusé.
- Chapitre II : les aiguilles que renvoient les échos ont un cœur de verre clair, on les suit mieux.
- Chapitre III : pendant la première rage de la phase II, la brume prend le pied des racines et donne de la profondeur à l’arche.
- Rien ne change à l'écran ni au jeu : ménage dans le code.
- Le passage d'une phase à la suivante ne fige presque plus le jeu : la suite se prépare pendant la carte de victoire.
- Les films sont plus fluides, surtout la fin du Chapitre I.
- Chapitre I, phase III : la foudre s'entend enfin ; dans les quatre chapitres elle claque avant de rouler. Le pont qui casse sonne comme de la pierre, à l'instant du coup.

- Pendant l'arrivée du boss, plus de musique : elle part quand on prend la main.
- Quand un boss se régénère ou se transforme, la musique se tait, puis revient plus forte quand il se redresse.
- À la fin d'une phase ou à la défaite, la musique s'éteint en douceur.
- Chapitre I : le battant de la grande cloche pend maintenant à l'intérieur, derrière le bord.
- Le jeu pèse un peu moins lourd à installer ; rien ne change à l'écran ni à l'oreille.

- Chaque rage contrée laisse une vraie blessure sur le boss : un morceau casse, tombe, et manque jusqu'à la fin du chapitre.
- Le Colosse perd ses cuirs et ses fers, la Voix son miroir, l'Ancien ses tôles, le chef de la harde un bois entier.
- Version PC : un premier LumenBell.exe d’essai pour Windows, en plein écran ou fenêtré.
- Le Tutoriel est refait : chaque geste se joue dans un décor du jeu, avec la touche ou le doigt qui s'enfonce au bon moment.
- Les gestes pas encore découverts disent quel chapitre les ouvre ; quatre nouveaux : riposter, le geste parfait, trop tôt, sauter.
- Chapitre IV : quand le Veilleur prend son élan pour un long saut, la neige se soulève à ses pieds, puis part sous son bond.
- Les Hauts faits sont refaits : un carillon par chapitre, des cloches en volume qui s'allument, et une ligne qui dit comment gagner chacune.
- Nouveaux titres pleins de clins d'œil, et dix-neuf hauts faits de plus, dont quatorze pour le Chapitre IV (« Let's-a go! », « J'ai glissé, chef »).
- Les scènes de phase se passent une fois vues, dans les quatre chapitres, et le Chapitre I présente désormais la scène avant la carte.
- En Épreuve, les combats s'enchaînent sans scène ni carte.
- Chapitre VI (pas encore jouable) : lore et textes écrits ; le Doyen veut ouvrir la porte du rempart, puis devient un monstre d'obsidienne aux côtés d'un dragon.
- Chapitre VII (pas encore jouable) : lore et textes écrits ; on monte la dernière tour, où les portraits des anciens se mettent à bouger.
- Les textes sont harmonisés : des cartons plus imagés au pont, à la Fonderie, au Clocher et au Chapitre III, et les mêmes mots en fin de partie partout.
- Les entrées et les fins de phase ont maintenant leur ambiance sonore.
- Chapitre VI (pas encore jouable) : premiers dessins animés de Vharos, du vieux Doyen au monstre, de son dragon d'obsidienne, des décors et des cinématiques.
- Chapitre VI (pas encore jouable) : musiques écrites ; au fil du combat, une voix venue de derrière la porte gagne le cor de Vharos.
- Chapitre VI (pas encore jouable) : le dragon, Vharos et le monstre portent sur eux chaque rage encaissée, cornes et ailes brisées comprises.
- Chapitre VI (pas encore jouable) : le vieux Doyen a de vrais vêtements, qui se déchirent et brûlent à chaque rage.
- Chapitre IV : sur la page des carnets, une enclume et une chaîne en tête et un nom en signes anciens ; à l'entrée, on voit enfin le Frère tendre la main vers la lanterne.
- Nouvelles entrées au Chapitre I : la caméra vient sur le Colosse, puis son nom s'affiche ; au Chapitre III, le nom du boss apparaît aussi.
- Pendant les scènes de phase, l'interface disparaît.
- Chapitre VI (pas encore jouable) : tous les sorts et les rages de Vharos dessinés et animés, du Doyen à la porte jusqu'au Monstre ; parfois, quand quelque chose vous regarde, il faut ne plus bouger.

- Leçons : les mêmes aux quatre chapitres (pointillés, bouton qui bat, phrase, « Appuie sur A » à la manette). Chacune se joue une fois, jusqu'à la réussite, puis plus.
- C2 : plus d'arc en pointillés autour du Veilleur pendant la scène de fin de la phase III.
- Chapitre III : le Cerf a une vraie mort animée. Il se cabre sous la foudre, titube, perd sa lanterne, s'abat, et la forêt le reprend.
- C2 : quand un éclat du miroir de la Voix tombe à l'eau, il fait une gerbe d'eau, plus une gerbe de lave.

- Chapitre I, fin de la phase I : le Colosse brise le pont, s'accroche au bord, fixe le Veilleur, puis lâche.
- Chapitre I, fin de la phase II : il se fissure, tombe sur le dos dans la lave ; après un silence, il en jaillit, ailes brûlées, et part par la cheminée.
- Chapitre I, mort du Colosse : le Veilleur lui saute dessus, tranche ses ailes et frappe au cœur ; il s'écroule, se redresse à genoux sans arme, et la pierre monte jusqu'à ses yeux.
- C4, défaites des trois phases refaites : le dernier Frère tend la main vers la flamme, la Sentinelle salue puis se vide, sa cape reste en bannière sur l'épée.
- Phase III : la bête tombe sur le ponton, se traîne vers la lanterne et se défait en feuilles.
- C4, entrées des trois phases refaites : un Frère casse la glace qui lui tient les pieds et vient tendre la main vers la flamme ; la Sentinelle arrache son épée et salue ; la plume réveille le Scribe en lui tirant le bras.

- C4, blessures : après chaque rage la Sentinelle perd des morceaux d'armure qui restent au sol, on voit qu'elle est vide et prise par le gel, et elle s'affaisse sur son épée. Les Frères perdent les cristaux de leur dos et le bord de leur pèlerine.
- Chapitre I : à chaque rage, le Colosse casse pour de bon (épaule, flanc, corne, avant-bras, cuisse, ailes) ; les morceaux volent et restent au sol, et il garde ses plaies jusqu'à la statue.

- Chapitre I, intro : la chaîne se tend, se fend et casse, le Colosse s'envole de la Fonderie et se hisse sur le pont ; le Veilleur fait sa ronde en ombre.
- Chapitre I, outro : le fanal tient sous la bourrasque, les cloches des Flèches se balancent, une ombre passe sous l'eau et éteint le Phare.
- C2, l'Ancien de Rouille bouge comme une machine : il arme cran par cran, frappe de tout son poids et vibre ; ses bras sortent de ses cloches d'épaule.
- C2 : chaque contre lui renvoie son propre sort (son ancre, ses planches, son harpon, ses vagues), et sa défaite est rejouée en entier.
- C6 (planche, pas encore dans le jeu) : une attaque qui pousse sans s'arrêter, à repousser en tapant plusieurs fois. Le souffle du dragon finit par lui rentrer dans la gueule. Le dragon, le Roi transformé et le Monstre finissent ainsi leurs rages et leurs ultimes. Le Doyen, lui, cache un point faible sous sa main : on le frappe quand elle s'écarte.

- C2, la Voix Creuse lance ses sorts de ses mains et de son miroir ; chaque contre lui renvoie son propre sort et la touche autrement.
- C2 : la fin du Cri et des Échos tourne autour du Veilleur avant l'impact.
- C2 : elle entre en passant de miroir en miroir ; vaincue, elle cache son visage, pleure, tend la main, puis sa robe se vide dans l'eau.

- C2, le Phare Noyé : la bête bouge dans sa tour, arme ses coups et porte elle-même les lampes de la Nuit ; chaque contre lui renvoie son propre sort.
- C2 : à l'entrée du Phare, elle arrache les pièces de l'épave une à une et bâtit sa tour sous les yeux du Veilleur.
- C1 : le Colosse attaque avec tout le corps ; il prend appui, lance, et son marteau à deux mains l'emporte.
- C1 : dans sa rage, le feu sort de ses poings, de sa gueule et de sa poitrine ouverte.

- C2 : quand le Phare cède, sa lanterne s'écrase avec la Sans-Fond dedans ; elle s'en arrache, hurle, grimpe sur la souche et reprend ses armes une à une.
- Tous les chapitres : la garde du Veilleur est une lame de verre bleu qui plie et renvoie le coup ; il encaisse avec tout le corps.
- Un blocage parfait passe à l'or et laisse un cristal près de la lanterne ; toute la série parfaite, les cristaux partent sur le boss.
- Un dôme tenu trop longtemps se fissure, puis vole en éclats.
- C4 : les reflets, les pages et la tempête tournent vraiment autour du Veilleur, derrière puis devant lui.
- C4 : la tempête, le ventre du Grand Blanc, la grande lame et la grande page se tiennent pour de bon, jusqu'à ce que le sort cède.
- C3 : les Égarés tombent chacun à leur façon et s'endorment ; le chef retient sa souche, est jeté au sol, se relève pour frapper et s'effondre.
- C3 : après chaque rage, les Égarés et le chef sont vraiment blessés : l'écorce vole, la chemise et le visage du villageois reparaissent, les ramures cassent. Rien ne guérit, jusque dans leur chute.
- C2 : la Sans-Fond se bat de tout son corps, et chaque contre lui renvoie ses propres pièces : son anneau, son ancre, sa grande cloche, sa roue. Ses cloches-pièges se referment, s'arrêtent un instant, puis frappent. En Facile, il faut tenir moins longtemps.
- C3, phase III : on tape ce qui claque, on tient ce qui nous entoure ; feuilles, fumée et lucioles tournent vraiment autour du Veilleur, et la boule repart dans la tête du boss.
- C3 : un tenir se tient pour de bon, du moment où l'effet nous entoure jusqu'au choc ; à chaque contre, le corps du boss encaisse.
- C3, rages : la ronce descend de la voûte au lieu de traverser l'Égaré, la souche et le Cerf rugissent de tout leur corps, et le dernier assaut du Cerf finit sur sa charge, tenue jusqu'au choc.
- C4 : les Frères de givre et le Scribe se battent de tout leur corps ; chaque contre rend sa flamme à la lanterne d'un Frère ou renvoie l'encre en feu au Scribe.
- C4 : on saute la boule de neige et le mur avant qu'ils touchent, et le premier Frère laisse une seconde pour se mettre en place.
- C3 : les trois entrées de boss sont de vraies scènes. Les villageois se tordent et deviennent les Égarés chacun à leur façon, le chef arrive à pas lourds et tire les siens à lui, la souche s'arrache du sol en trois efforts.

- C1 : le marteau du Colosse arrache une flamme à l'air, ses tornades sont de vraies langues de feu.
- C1 : le contre de la rage court sous les dalles et crève le pont jusque sous le Colosse.
- C3 : la souche ne s'ouvre plus en douceur. Quelque chose bat dedans, elle éclate, et le cerf s'en arrache d'un bond avant de se cabrer.

- C1 : le Colosse arrive en traînant sa boule, la fait tourner et fend le pont avant de rugir.
- C1 : à la Fonderie il tombe sur le dos et se rattrape au ras de la lave ; au Clocher il passe devant la lune puis s'écrase, et la cloche répond.
- C4 : la Sentinelle frappe et encaisse de tout son corps, les pieds pris dans la glace ; chaque contre la touche à sa façon, du trait de feu qui la traverse à l'ombre qu'elle reprend en boule de feu.
- C3 : l'intro et l'outro prennent vie. Les villageois s'agenouillent et posent leurs gerbes, le perdu s'effondre sous les racines, et au matin l'un d'eux aide le dernier à se relever.
- C3 : les sorts à tenir durent un peu moins longtemps, autant en Normal qu'en Difficile et moins en Facile ; la garde ne lâche plus juste avant la fin.
- C4 : l'intro et l'outro vivent. Une lettre se perd dans la neige, un novice s'endort sur sa copie, la lanterne gèle jour après jour ; à la fin le Veilleur offre sa flamme au Scribe, et le gel boit la page ligne à ligne.
- C2 : la mort de la Sans-Fond est entièrement refaite. Fendue par la foudre, elle s'accroche au Phare, la cloche cède sous elle, elle rampe vers le Veilleur et lève un dernier bras. La lumière qu'elle avait volée monte au ciel ; il ne reste qu'une flaque d'encre et ses crocs.
- C2 : l'intro et l'outro s'animent. Un pêcheur tire sa barque, la mer reprend une rame, une lumière traverse le beffroi ; au matin une mouette se pose sur l'épave, une Flèche se brise, et le vrai Cerf du Chapitre III sort de la brume.
- C2 : les trois boss sortent vraiment abîmés de chaque rage. Le miroir et la robe de la Voix cèdent, l'Ancien perd les tôles de son bras puis son torse s'ouvre, la Sans-Fond laisse des bras et un morceau de son dôme ; ils gardent ces plaies jusqu'à leur mort.
- Tous les chapitres : chaque sort s'entend au moment où on le voit partir. Les vagues du Chapitre II roulent et se brisent, chaque contre de la phase III du Chapitre IV a sa matière, et plus aucun son ne saute quand tout arrive en même temps.
- C1 : relancer la phase depuis la pause pendant une scène ne fait plus disparaître les barres de vie ; la pause ne reste plus ouverte derrière une carte ou le menu.
- Le jeu rend plus vite la mémoire des menus et des titres une fois refermés : moins de risque de saccade au début d'un combat sur téléphone. Rien ne change à l'image.
- C1 : la jambe du Colosse ne se détache plus quand il ramène sa boule. C3 : le nuage devant la lune se fond dans le ciel au lieu d'être coupé net. C4 : en Épreuve, le combat commence tout de suite, sans la scène d'entrée.
- C1 : le souffle du Colosse ne traverse plus un bouclier encore levé. Tant que tu le vois devant toi, il te protège, comme contre tous les autres coups.
- C2 : les rayons, les vagues et les ancres passent maintenant par-dessus le dôme et continuent leur route. Relâché trop tôt ou levé trop tard, le dôme se brise et le sort touche.
- C2 : on apprend à tenir dès la Voix, sur la vague de larmes qui ouvre le combat ; les vagues de l'Ancien se tiennent aussi.
- C4 : l'étoile volée, l'ombre de la Sentinelle et l'encre du requin entourent le Veilleur. Tiens : le dôme les absorbe, une boule grossit ; relâche quand elle tremble, elle repart dans la tête du boss.
- C4 : le dôme se brise à chaque raté, et le sort se referme sur toi. Le long flot de pages des Frères tourne maintenant autour de toi.
- C3 : le brame du Cerf est un vrai souffle qui passe sur ton dôme, et sa charge arrive dans une tempête de fleurs. Ses bois s'arrêtent au bord du dôme, plus dans ton visage.
- C3 : la boule du chef tourne autour de toi au bout de sa chaîne ; tiens, elle remplit le vortex, relâche et elle repart dans sa tête. Un raté brise toujours le dôme.
- C1 : une seconde pour respirer avant la première attaque de la Fonderie et du Clocher, comme dans les autres chapitres.
- C4 : bouton gardé en avance, le dôme absorbe l'étoile et l'ombre dès qu'elles t'entourent ; pris trop tard ou jamais relâché, il éclate.
- Tutoriel : un bouton « S'entraîner » ouvre une vieille cour où un jeune novice répète ses gestes sur un mannequin de paille. Choisis le geste, choisis la difficulté, recommence autant que tu veux.
- La cour vit sa vie : deux chats, un corbeau, une musique à elle. Et un nouveau succès pour ceux qui y passent.
- 24 déc. 2026 · C2, entrée de la Voix : quand sa silhouette passe derrière la verrière, son œil brille dans le miroir et ses éclats tournent autour d'elle.
- 24 déc. 2026 · C2, phase III : la partie pouvait se figer si tu blessais la Sans-Fond, partais dans une autre phase, puis revenais la blesser ; c'est réparé.
- 24 déc. 2026 · C1 : sur un écran plus large que le 16:9, le combat n'est plus étiré à l'ouverture. La lune est ronde, le Colosse a ses vraies proportions, et le décor va jusqu'aux bords.
- 24 déc. 2026 · Écran large : au C1, plus de personnages en double au début d'une fin de phase, et la queue du Colosse reste entière quand il est touché. Au C2, l'ancre du Phare reste entière quand il plie.
- 24 déc. 2026 · Même rythme dans les quatre chapitres : après un contre ou un coup reçu, le boss repart après le même temps partout, et les coups d'un même sort s'enchaînent mieux, surtout au Chapitre IV.
- 24 déc. 2026 · Le souffle de feu du Colosse est un sort rapide : il vient plus vite, la garde tient moins longtemps, et le bouclier se brise si tu le lèves trop tôt.
- 24 déc. 2026 · Un coup reçu n'en entraîne plus un autre malgré toi (grêle de braise, morse du Phare, boule du chef), et les vagues de la Voix ne se croisent plus.
- 24 déc. 2026 · Un double appui sur « Commencer » ne te renvoie plus au début du Chapitre I.
- 24 déc. 2026 · Accueil : le bouton Commencer n'apparaît plus gris avant de prendre son habillage.
- 24 déc. 2026 · Terrain d'entraînement : un maître surveille le jeune Veilleur depuis le coin de la tour. Il approuve, soupire, et se caresse la barbe quand tu enchaînes bien.
- 24 déc. 2026 · Accessibilité : une petite animation montre ce que change chaque réglage quand tu le touches.

- Au hub, la musique arrive dès l’appui sur « Commencer ».

- Démo (en préparation, rien en ligne) : une version à part avec le hub, le Tutoriel et le Chapitre I, sans rien du reste dans ses fichiers.
- 2026-12-24 · En Facile, au Scribe et au Grand Blanc, un sort raté laisse au moins autant de temps pour se reprendre qu’en Normal · docs/decisions/2026-12-24-facile-repit.md
- 24 déc. 2026 · Quand il esquive, le Veilleur recule et revient par de vrais pas, puis se remet en garde en deux petits appuis.
- 24 déc. 2026 · Démo : après le Pont de Cendres, on affronte la Voix, puis un écran propose d'acheter le jeu ou de revenir aux tours. Le jeu complet ne change pas.
- 24 déc. 2026 · Chapitre II : le Veilleur sort de derrière l'épave en arrivant aux récifs, le premier faisceau glisse sur son dôme, et l'ancre couchée dans la cale a enfin son poids et son ombre.
- 24 déc. 2026 · Tutoriel : pour apprendre à tenir, on voit maintenant la vague de larmes de la Voix passer par-dessus le dôme.
- 24 déc. 2026 · Chapitre I, Clocher : le souffle du Colosse sort de sa gueule et traverse la cour jusqu'au Veilleur, au lieu d'apparaître d'un coup devant lui.
- 24 déc. 2026 · Sur les écrans à 120 Hz, les scènes et les combats défilent d'un pas régulier : les petites saccades, comme à l'entrée de la Voix, devraient disparaître.
- 24 déc. 2026 · Chapitre III : le combat des Égarés commence tout de suite, sans image figée après « Commencer ».
- En Facile, un appui raté se rattrape plus vite, le boss attend un peu plus avant d'attaquer de nouveau, et cinq sorts ont un coup de moins.
- 24 déc. 2026 · Chapitre I : la fin ne s'arrête plus trois fois. La caméra s'approche de l'anneau dans la main du Colosse, le jour se lève dessus, et la carte de fin se pose sur la dernière image de l'histoire.
- 24 déc. 2026 · Sur le téléphone, l'icône du jeu montre le Veilleur en grand, sans le titre.
- 24 déc. 2026 · Chapitre I : à la fin des phases I et II, le combat s'enchaîne avec la défaite du Colosse d'un seul mouvement, sans image qui saute.
- 24 déc. 2026 · Une phase s'ouvre quand on a battu celle d'avant ; la battre en Difficile l'ouvre aussi en Normal et en Facile. En choisissant sa difficulté, on choisit maintenant sa phase. Les phases déjà atteintes restent ouvertes.
- 24 déc. 2026 · Menu des réglages : sur une petite fenêtre, son fond couvre maintenant toutes les lignes, et les barres grises de Windows ont disparu.
- 24 déc. 2026 · Chapitres V à VII, en préparation : en Difficile, chaque boss aura un geste à lui en plus, au même rythme qu'en Normal.
- 24 déc. 2026 · Chapitre IV, en Normal et en Difficile : les combats ne se jouent plus deux fois dans le même ordre. Les boss enchaînent un ou deux sorts, puis deux ou trois après leur rage, comme au Chapitre II.
- 24 déc. 2026 · Chapitres I à IV : le boss reprend plus vite après un sort vif et souffle un peu plus longtemps après un sort lourd. Le combat a moins le même battement d'une attaque à l'autre.
- 24 déc. 2026 · Partir du menu droit en phase II ou III ne fige presque plus l'image (Chapitres I à III).
- 24 déc. 2026 · Chapitre III, phase III : le cerf a deux sorts de plus, repris de la souche dont il est né. Il secoue ses bois pour semer des ronces, et fait pousser et crever des vesses à coups de sabot.
- 24 déc. 2026 · Chapitre III : quatre grands contres refaits, sans la foudre. La voûte des Égarés brûle et leur tombe dessus, la ramure du chef s'écroule devant la lune, la souche s'embrase de l'intérieur et le cerf en naît, et la vieille cloche de la tour sonne trois fois pour fendre le cerf.
- 24 déc. 2026 · Entraînement sur téléphone : le bouton rond des combats est là, au même endroit. Les gestes à essayer se rangent derrière un bouton en bas à gauche, et la cour se voit en entier.
- 24 déc. 2026 · Chapitre I : le Colosse vit entre deux attaques (il souffle, griffe les dalles, secoue ses ailes), et le pont comme la Fonderie gardent les marques de ses rages.
- 24 déc. 2026 · Chapitre I : sa seconde vie au Clocher et sa sortie de la Fonderie, où il crève la voûte, sont de vraies scènes. L'intro mène au pont sans coupure, et les braises s'éteignent sur les toits des villages à la fin.
- 24 déc. 2026 · Chapitre IV : intro, fin, entrées et défaites des boss refaites, avec une caméra qui s'approche et de vraies lumières. Quatre contres neufs remplacent la foudre, et le décor reste abîmé après les plus gros coups.
- 25 déc. 2026 · Chapitre III : la forêt se referme sur la clairière de phase en phase, et le décor garde les coups : arbres rompus, tour ébréchée, sol brûlé. En Difficile, un arbre de plus pousse à chaque rage.
- 25 déc. 2026 · Chapitre III : la chute des Égarés, la fusion et la fin du chef, la naissance du Cerf, l'intro et la tour rallumée sont de vraies scènes. Entre deux attaques, le Cerf souffle, gratte le sol et s'ébroue ; touché, il recule et plie le genou.
- 25 déc. 2026 · Chapitre II : quand un boss entre en rage, ça se voit. La Voix hurle et tous les miroirs se tournent vers toi, l'Ancien se frappe le torse comme un gong, le Phare s'éteint puis se rallume d'un coup.
- 25 déc. 2026 · Chapitre II : dans l'intro, quelque chose d'immense passe sous le Phare ; à la fin, la fissure court jusqu'à nos pieds. Le nuage de rouille se souffle d'un coup de bâton, mais l'Ancien y reste caché.
- 25 déc. 2026 · Chapitre V (planches, pas encore dans le jeu) : le vieil homme garde ses blessures de la première phase jusqu'à la fin, et chaque rage et chaque ultime a son propre contre.
- 25 déc. 2026 · Cour d'entraînement : « Entraîne-toi » enchaîne trois gestes au hasard. Réussis-les tous, et ta petite lumière tente quelque chose de bien trop grand pour elle. Même le vieux maître lève un sourcil.
- 25 déc. 2026 · Chapitre IV : les vagues de glace des Frères brisent vraiment la terrasse, et elle reste brisée ; les dalles qui vont tomber blanchissent de givre avant de céder. L'aileron fait le tour de la lune et se perd à l'horizon. Dans l'intro, le givre gagne la table et la glace casse sous les pas du Veilleur.
- 25 déc. 2026 · Chapitre V (planches, pas encore dans le jeu) : au dernier coup, la verrière de la chambre éclate et le jour tombe enfin sur les deux amis. Il ne repart plus.
- 25 déc. 2026 · Chapitre V (planches, pas encore dans le jeu) : à chaque grand contre, le Veilleur mène le geste et son esprit le suit. Quand le coup porte, il le sent jusque dans ses bottes.
- 25 déc. 2026 · Chapitre I : le pont et le Clocher cassent pour de vrai sous le Colosse, et restent cassés. Il sort du lac couvert d'une lave épaisse qui se déchire sur lui, et quand il s'éteint, la neige se pose sur ses épaules. Le Veilleur, lui, plonge à sa suite sans hésiter.
- 25 déc. 2026 · Chapitre II : la mer se brise en gouttes sur le quai et mouille les planches. Le Phare garde ses fenêtres et ses rouages du premier morceau au dernier. Les miroirs de la salle sont de vrais éclats de verre, et la lumière passe dedans.
- 25 déc. 2026 · Chapitre III : les bras du chef crèvent vraiment la terre avant de frapper. Les ronces de la rage poussent, prennent feu par le haut et s'effondrent. Dans l'intro, on voit les racines étrangler la cloche, puis lâcher devant la lanterne.

- C6 : la tour que le Roi arrache est la vraie tour du décor, pierre pour pierre, et son moignon reste ; les pierres lancées ont la taille de celles du mur.
- 25 déc. 2026 · Chapitre VI, cinématiques (planche) : l'ombre du Roi passe sur le mur et l'escalier s'effondre sous les pas du Veilleur ; plus tard, le rempart cède et ils tombent ensemble devant la porte. Ce qui est cassé le reste jusqu'à la fin.
- 25 déc. 2026 · Chapitre I : à chaque grande rage bloquée, le Veilleur dresse un esprit de lumière aussi haut que le Colosse et le guide de sa place. Il frappe avec le lieu : le parapet, le creuset, la propre masse du Colosse, puis une cloche de lumière. Ce qui casse, sur lui comme autour, reste cassé jusqu'au bout.
- 25 déc. 2026 · Chapitre VI, cinématiques (planche) : Vharos a une voix. Un vieil homme épuisé, puis quelque chose parle avec lui, et bientôt à sa place ; au moment du choix, il ne reste que le vieil homme.
- 25 déc. 2026 · Chapitre II : à chaque grande rage bloquée, l'esprit de lumière du Veilleur frappe avec ce que le port lui offre : une membrure de la cale, le double de verre de la Voix, les canons d'une épave, le filet du quai, la foudre, puis l'épave entière. Ce qui casse reste cassé.
- 25 déc. 2026 · Chapitre II : on voit enfin la créature s'arracher de la cloche morte de l'Ancien, poussée après poussée, avant de bâtir le Phare.
- 25 déc. 2026 · Chapitre VII (règles seulement, rien dans le jeu) : dans la montée, chaque ancien Veilleur sort de son tableau avec l'ombre de son géant ; au sommet, le Premier a un esprit blanc, et le final réunit les couleurs de tous les Veilleurs.
- 25 déc. 2026 · Chapitre VII (dessins seulement, rien dans le jeu) : les six anciens Veilleurs sortent de leur tableau en fantômes, leur géant en ombre derrière eux ; une fois libre, chacun nous salue à sa façon avant de reprendre sa place. L'esprit blanc du Premier et les sept couleurs du nôtre sont dessinés.
- 25 déc. 2026 · Hub et terrain d'entraînement : une même mélodie, qu'on reconnaît d'un lieu à l'autre.
- 25 déc. 2026 · Chapitre III : à chaque grande rage bloquée, l'esprit de lumière du Veilleur frappe avec la forêt : la voûte de ronces en feu, l'arbre du chemin, la branche du Chef, le bras de la souche, le muret de la route. Ce qui casse reste cassé.
- 25 déc. 2026 · Chapitre III : la souche s'ouvre sous trois coups de hache de lumière, et on voit maintenant la plaie avant que le Cerf en sorte.
- 25 déc. 2026 · Chapitres I à III : la lanterne de l'esprit n'est plus coupée quand il tend son bâton.
- 25 déc. 2026 · Chapitre IV : à chaque grande rage bloquée, l'esprit de lumière du Veilleur frappe avec le lieu : le réverbère du pont, les stalactites de la voûte, une lame et un disque de lumière. Ce qui casse reste cassé.
- 25 déc. 2026 · Chapitre IV : la lune reste derrière les nuages.
- 25 déc. 2026 · Chapitres I à III : quand l'esprit de lumière frappe, il prend appui, avance, plie les genoux et met tout son poids dans le coup, au lieu de basculer d'un bloc.
- 25 déc. 2026 · Chapitre V (tour encore fermée) : sous la tour, L'Argenté se bat au bâton, à la chaîne et à la cendre, pendant que le géant dort derrière lui ; à chaque rage, la salle se casse et le reste.
- 25 déc. 2026 · Menus des Chapitres V et VI (dessins seulement, rien dans le jeu) : l'ombre du Désenchaîné sous le jour gris, la tête du dragon devant la grande lune. Dans le Hub, les tours en péril déborderont de givre, de cendre ou d'ombre.
- 25 déc. 2026 · Hub : sur la tour où l'on joue, le givre (IV), la cendre (V) et l'ombre (VI) débordent de la baie ; la tour de la ronce n'a plus deux cloches ni de fausse fenêtre.
- 25 déc. 2026 · Chapitre VI (pas encore ouvert) : la première phase se joue. Le vieux Doyen défend sa porte à coups de lanterne, de clés et de feu violet, et finit par céder à ce qui attend derrière.
- 25 déc. 2026 · Chapitre VI : l'intro et la fin sont dans le jeu, avec leur musique et la voix de Vharos ; le menu montre le rempart sous la grande lune, et une tête cornue qui ouvre les yeux. Le chapitre reste fermé.
- 26 déc. 2026 · Chapitre VI (pas encore ouvert) : la deuxième phase se joue. Le Roi Spectral attend sur le rempart, dans son armure close ; quand elle s'ouvre, ce qu'elle retenait se bat avec lui.
- 26 déc. 2026 · Chapitre V (tour encore fermée) : le Désenchaîné arrache la barre qui l'enchaînait et se bat dans la salle haute, le vieil homme assis derrière lui ; la verrière, l'escalier et la dalle cassent et restent cassés.
- 26 déc. 2026 · Chapitre V (tour encore fermée) : dans la chambre, L'Argenté et le Désenchaîné se battent côte à côte, puis ne font plus qu'un ; à la fin, la verrière cède et le jour entre.
- 26 déc. 2026 · Chapitre VI (tour encore fermée) : la troisième phase se joue. Un dragon d'obsidienne et son cavalier, puis le cavalier à terre, puis ce qu'il devient ; chaque blessure reste jusqu'à la fin.
- 26 déc. 2026 · Chapitre V (tour encore fermée) : l'intro, la fin et le menu sont dans le jeu, avec leurs musiques. La lumière descend l'escalier de fente en fente, la tour s'éteint, la chaîne reste ouverte.
- 26 déc. 2026 · Chapitres V et VI (tours encore fermées) : les réglages d'accessibilité y marchent comme ailleurs ; « Tenir en deux appuis » au VI, secousses coupées et flashs réduits dans les deux.
- 26 déc. 2026 · Tutoriel : Percer et Marteler ont leur leçon en combat, leur page et leur place dans « Entraîne-toi ». Aide visuelle : les feintes du Chapitre IV y paraissent, comme aux chapitres d'avant, et l'image ne se fige plus sur les sorts à tenir de sa troisième phase.
- 26 déc. 2026 · Chapitre VI (tour encore fermée) : le nom du boss s'affiche à chaque entrée et change avec lui ; après une défaite, on reprend à la partie atteinte ; revoir la fin ne change plus le choix fait.
- 26 déc. 2026 · Version d'essai seulement : la tour VI s'ouvre et le Chapitre VI se joue en entier.
- 26 déc. 2026 · Chapitre V (tour encore fermée) : la crypte est repeinte, du menu au combat. Dalles usées, fer rouillé, bois sec, cendre en vrais tas ; la tour a un volume rond et sa lumière se pose sur la pierre.
- 26 déc. 2026 · Chapitre VI : la tour violette et son rempart ont un vrai volume, les fenêtres sont creusées, le village et la rue ne glissent plus sur leur sol. À la fin du Chapitre V, on voit enfin Vharos à sa fenêtre.
- 26 déc. 2026 · Chapitre V (tour encore fermée) : la chambre est repeinte. Le lit est en vraie perspective et le vieil homme y repose vraiment ; bois à fibres, fer rouillé, pierre et verre qui cassent chacun à leur façon.
- 26 déc. 2026 · Chapitre V (tour encore fermée) : l'escalier de la phase II est repeint. Verrière en fer rouillé, marches usées, vraie balustrade ; les pierres qui tombent ont des facettes et une ombre douce.
- 26 déc. 2026 · Chapitre VI (tour encore fermée) : sur téléphone, l'image remplit tout l'écran jusque dans les effets ; le rempart casse pierre par pierre, le chemin du village mène vraiment à la porte de la tour.
- 26 déc. 2026 · Chapitre IV : sur téléphone, l'ombre du grand contre et le givre de l'intro vont jusqu'aux vrais bords de l'écran. L'épée de la Sentinelle tient enfin d'un seul morceau.
- 26 déc. 2026 · Chapitre V (tour encore fermée) : le village de l'intro est repeint. Les nuages et les montagnes ont enfin de la distance, chaque maison est différente, et dans la fin le mur s'ouvre pierre par pierre.
- 26 déc. 2026 · Chapitre I : la scène de fin garde le sommet comme le combat l'a laissé, avec le marteau, les blocs et les dalles brisées. Rien ne se découvre plus au bord de l'écran quand ça tremble.
- 26 déc. 2026 · Chapitre VI (tour encore fermée) : la porte, le rempart et la brèche sont repeints ; le bois casse en fibres, la pierre en vraies pierres, la poussière s'étire au lieu de rouler en boules.
- 26 déc. 2026 · Chapitre VI (tour encore fermée) : dans les grands contres, ce sont de vrais morceaux du rempart qui volent ; à la fin, l'anneau de fer est rouillé et sa gravure se lit mieux.
- 26 déc. 2026 · Chapitre II : plus de bande au bord de l'écran quand ça tremble.
- 26 déc. 2026 · Chapitre I : les ailes du Colosse se posent sur le sol au lieu de s'y enfoncer.
- 26 déc. 2026 · Chapitres V et VI (tours encore fermées) : la tour gelée de la première image a sa vraie pierre et son village ; à la fin du VI, la tour au loin et les cyprès ont du volume.
- 26 déc. 2026 · Chapitre IV : la tour de la dernière image est la vraie tour du chapitre suivant. Chapitres V et VI (tours encore fermées) : la neige glisse vraiment des toits, la cendre vole en voiles, et la fin du VI s'ouvre sur une vraie mer de nuages.
- 26 déc. 2026 · Chapitre III : à la fin, on voit de plus près le vieil homme qui chante et répond à la cloche.
- 26 déc. 2026 · Chapitre VI (tour encore fermée) : le feu, la poussière, la lumière et les pierres bougent mieux ; sur téléphone, le Veilleur ne saute plus de côté pendant les grands contres.
- 26 déc. 2026 · Chapitres V et VI (tours encore fermées) : la cendre lancée est une vraie poudre qui retombe, les flocons ne se ressemblent plus. Chapitre IV : de vrais pas dans la neige à la fin.
- 26 déc. 2026 · Tout le jeu : l'anglais a été relu et réécrit en mots simples, des cinématiques aux hauts faits.
- 26 déc. 2026 · Le Veilleur prend son élan, saute genoux ramassés et amortit sa chute, dans tous les chapitres où il saute.
- 26 déc. 2026 · Tutoriel : dans la cour d'entraînement, une petite fille assise sur le rempart rit quand tu rates et applaudit quand tu réussis ; le chaton vient la voir. Les couleurs de la cour sont plus douces.
- 26 déc. 2026 · Partout : les symboles des tabards, des bannières et des étoles sont tissés dans l'étoffe, ils plient et s'assombrissent avec elle. Les bannières de la crypte du Chapitre V bougent un peu.
- 26 déc. 2026 · Chapitre V (tour encore fermée) : les vagues de cendre glissent sur le dôme, et quand il cède trop tôt, tout retombe sur le Veilleur.
- 26 déc. 2026 · Partout, suite : la cloche des bannières du beffroi, l'ancre des tentures de la salle des reflets et l'emblème du Désenchaîné sont tissés à leur tour.
- 26 déc. 2026 · Hauts faits : douze cloches pour le Chapitre V et douze pour le Chapitre VI (visibles à l'ouverture de leur tour), et trois de plus dans Compétences, dont une pour qui réussit les neuf gestes.
- 26 déc. 2026 · Rien de visible : un contrôle garde maintenant chaque image validée des Chapitres I à IV, et refuse un feu, une chaîne ou un pilier redessiné à part.
- 26 déc. 2026 · La tour de la Brèche a retrouvé le haut de sa chambre : le dessous du toit ne cache plus le mur, et la corniche se voit.
- 26 déc. 2026 · Chapitres V et VI : la tour de la Brèche, le rempart et deux portes ont repris leur perspective ; plus rien ne flotte ni ne se coupe.
- 26 déc. 2026 · Chapitres V et VI : trois Veilleurs muets sont sculptés sur l'arc de la grande porte, deux aux départs et leur ancien barbu à la clé ; chaînes, anneaux et crochet sont en vieux fer, et la tour de la Brèche est vraiment posée sur sa terrasse.
- 26 déc. 2026 · Chapitres II à VI : un sort tenu raté touche le Veilleur à l'instant exact où il perd un cœur ; dans les grandes vagues de cendre du Chapitre V, on le voit toujours, et on voit son dôme éclater.
- 26 déc. 2026 · Dans la cour du Hub, le saut est celui du jeu (genoux ramassés, cape levée) ; au Chapitre VI, marteler a les jambes de la cour (bottes qui traînent, qui regagnent du terrain) et un saut réussi est compté.
- 26 déc. 2026 · Chapitres III à VI : la lanterne prend sa teinte de récupération (différente du rouge de l'erreur) et, aux V et VI, suit le mode daltonien quand l'appui est refusé ; au IV, V et VI le blocage et le coup reçu sonnent à deux voix, comme aux trois premiers.
- 26 déc. 2026 · Partout : quand tu perds, le Veilleur s'effondre vraiment. Ses genoux lâchent, la lanterne heurte le sol et sa lumière faiblit. Même chute et même son dans tous les chapitres.
- 26 déc. 2026 · Partout : le feu, les explosions, la fumée et la poussière sont peints de la même main du Chapitre I au Chapitre VI ; chaque chapitre garde ses couleurs.
- 26 déc. 2026 · Un coup qui porte éclate de la même façon dans tout le jeu.
- 26 déc. 2026 · Chapitres II, III, IV et VI : rater un sort tenu se voit vraiment. Les racines, les pages, l'étole ou les bras se referment sur le Veilleur ; le Capitaine se fend et sa lame l'atteint.
- 26 déc. 2026 · Chapitre VI et cour du Hub : quand un sort se martèle, un appui le repousse d'un coup, puis il revient cran par cran cogner contre le bouclier, qui se fend et éclate comme le dôme. La leçon du Doyen explique l'appui unique et le bouton tenu.
- 26 déc. 2026 · Partout : les consignes de Relâcher et de Percer disent ce qui tremble (la boule) et ce qui s'ouvre (le point faible).
- 26 déc. 2026 · Partout : vagues, glace, ronces, foudre et vortex sont peints de la même main du Chapitre II au Chapitre VI ; l'écume des vagues se déchire, la boule du vortex tourne avec ce qu'elle avale.
- 26 déc. 2026 · Partout : plus de gouttes de feu cernées, des flammèches qui filent ; au Chapitre III, le filet de feu reste noué à la bougie.
- 26 déc. 2026 · Chapitre I : un coup raté touche vraiment le Veilleur, au Clocher comme à la Fonderie ; le Colosse se relève pour sa seconde vie d'un seul mouvement.
- 26 déc. 2026 · Chapitre I : la voûte de la Fonderie s'effondre en briques sous la lune ; à l'intro, les mains du Colosse ont enfin leurs bras.
- 26 déc. 2026 · Chapitre VII (planche) : dans la première salle de la montée, l'ombre du Colosse enchaîne un vrai combo, chaînes et feu ou marteau de guerre, avec une feinte à lire sur la braise de son marteau.
- 26 déc. 2026 · Chapitre VII (planches) : dans la montée, l'Ancien, le Cerf, le Scribe et le Désenchaîné ont chacun leurs combos. Le Désenchaîné arrache ses dalles, fait tomber la voûte et crève son mur ; son dos finit par céder. Chaque ombre tombe à sa façon.
- 26 déc. 2026 · Chapitre II : l'eau de la Sans-Fond passe vraiment par-dessus le dôme quand on tient, et balaie le Veilleur quand on rate (Éclatement, Gouffre, Convergence).
- 26 déc. 2026 · Chapitres IV et V : ombres, vagues et esprit passent bien autour du dôme ; le vieil homme assis respire et se protège quand le sol explode.
- 26 déc. 2026 · Chapitre VI : le dragon sort vraiment du noir du tunnel, la chaîne reste au poing du Roi, et le dôme brisé se voit devant le vent.
- 26 déc. 2026 · Chapitre II : le Phare éclate en vrais morceaux de lui-même, et l'esprit se tient debout sur le pont, entier, avant que ses canons ne partent avec le navire.
- 26 déc. 2026 · Chapitre II : l'ancre de la Sans-Fond racle le dôme et glisse au lieu de le traverser ; le miroir de la Voix épouse enfin son arche.
- 26 déc. 2026 · Chapitre III : un coup raté touche vraiment le Veilleur (écorce, racine, tige, vesse), et ce qui tombe au sol reste couché.
- 27 déc. 2026 · Chapitre III : à la mort du Cerf, l'esprit tire trois fois, debout, un genou bas, puis de toute sa hauteur ; chaque flèche soulève le Cerf et le repousse plus loin.
- C7 (planche) : à la fin de son combat, le Premier perd le bas de sa cape ; on le retrouve en phase III la cape en lambeaux, les fils de l'Umbryn noués aux poignets.
- C7 (planche) : l'Umbryn abat une vraie main de monstre, qui se referme sur le Veilleur ; chaque appui la fait reculer d'un cran, et le contre lui arrache deux doigts.
- C7 (planche) : l'Umbryn attaque de sept autres façons, son bras, ses mille fils, son regard, une tour arrachée, son cri, la nuit, puis ses deux mains ; chaque contre lui laisse une blessure qui reste jusqu'à la fin.
- C7 (planche) : à l'ultime, chaque ancien Veilleur qui arrive fait reculer le rayon ; le Premier vient le dernier et le fait céder.
- C7 (planche) : dans la deuxième partie du combat, l'Umbryn attaque de tout près avec sa vraie main, ses câbles et les géants des tours perdues ; elle encaisse chaque contre de tout son corps et garde ses plaies.
- C7 (planche) : la voûte s'ouvre un peu plus à chaque rage ; à l'ultime, le puits explose sous elle et des pans de mur se mettent à flotter.
- C7 (planche) : pour chaque tour perdue, la main de l'Umbryn se change en une bête que le joueur a déjà croisée, ou presque : elle s'en sert comme d'une ancre, d'une plume, d'un fléau ou d'une gueule de feu.
- 26 déc. 2026 · Partout : l'eau file en gerbes, la boule du vortex s'éclaire de l'intérieur ; la lumière court dans les branches du Chapitre III et dans les joints du Chapitre IV.
- 27 déc. 2026 · C7 (pas encore ouvert) : la première phase se joue. On monte six salles du temple ; dans chacune, un ancien Veilleur sort de son tableau et son géant se lève avec un combo tiré au sort. Percer sa garde rallume sa lanterne ; une défaite ramène en bas.
- 27 déc. 2026 · C7 (pas encore ouvert) : le Premier se bat au sommet. Il fauche avec sa propre chaîne, lance un pan de balustrade, appelle d'anciens Veilleurs, tire la lumière de sa lanterne et fait tomber une cloche de lumière. Après une défaite, on le voit regagner son trône.
- 27 déc. 2026 · Chapitres I, II et IV : la vague se creuse et roule, l'eau se soulève en vraie masse, les tornades du Colosse sont en feu plein, la glace éclate en bouquets de cristaux.
- 27 déc. 2026 · C7 (pas encore ouvert) : blessé, le Premier libère son esprit blanc, que l'ombre gagne. Une image de lui nous traverse sans danger, le vrai coup est noir. Quand tout est arrêté, on perce son poignet, puis son cœur, et sa cape part en lambeaux.
- 27 déc. 2026 · C7 (pas encore ouvert) : la hallebarde du Premier pèse enfin. Il la soulève à deux mains, pousse des jambes, et elle l'entraîne en tombant. Quand on perd, il donne le dernier coup avant de regagner son trône.
- 27 déc. 2026 · C7 (pas encore ouvert) : plus de noir entre les salles. Le Veilleur sort derrière un pilier, monte quelques marches devant un vitrail et entre dans la salle suivante d'un seul mouvement ; après le Dragon, il débouche au sommet, où le Premier l'attend.
- 27 déc. 2026 · C5 et C7 : le géant de la cinquième tour est une femme, la Désenchaînée. Son combat ne change pas ; au final du C7, son heaume est rompu et on découvre son visage et ses longs cheveux de cendre.
- 27 déc. 2026 · C7 (pas encore ouvert) : le combat du Premier est complet. Il se lève de son trône, nous met à l'épreuve d'un seul éclat et salue. En Facile, il ne ruse pas. En Difficile, il pare nos coups et renvoie notre lumière, qu'il faut repousser coup après coup. Vaincu, l'ombre remonte sa chaîne et le prend.
- 27 déc. 2026 · C7 (pas encore ouvert) : chaque sort du Premier a sa réponse. L'esprit du Veilleur se dresse derrière nous et lui renvoie sa pierre dans le ventre, ses éclats en deux coups, sa propre faille sous les pieds, sa cloche sur le casque. En Difficile, il pousse avec nous quand on martèle.
- 27 déc. 2026 · C7 (pas encore ouvert) : trois des six anciens Veilleurs sont des gardiennes. Dans leur portrait puis en fantôme, on découvre le visage de la Désenchaînée et sa longue tresse, celui de la gardienne du rempart et celui de la gardienne de la forêt.
- 27 déc. 2026 · C7 (pas encore ouvert) : le menu a son décor, le sommet vide sous la pleine lune, une fumée légère qui sort du sol et un trône où personne n'est assis. Les textes de l'intro et des phases sont en place.
- 27 déc. 2026 · C7 (pas encore ouvert) : les fantômes des anciens Veilleurs ont un vrai corps d'adulte, de longues jambes, une grande cape, leur arme plantée au sol. Le Colosse reste un nain trapu.
- 27 déc. 2026 · C1 : le Colosse a trois ultimes neufs. À la Fonderie, il plonge sous la lave et en jaillit. Au Clocher, il s'envole devant la lune et nous tombe dessus, puis son marteau boit tout le feu de la tour. Ses rages suivent toujours le même ordre et finissent par un coup de queue : on peut les apprendre.
- 27 déc. 2026 · C7 (pas encore ouvert) : l'Umbryn sort du puits et tient le Premier au bout de ses fils. Six sorts lancés à travers lui ; on ne le blesse jamais, l'esprit du Veilleur tranche les fils qui le retiennent.
- 27 déc. 2026 · C7 (pas encore ouvert) : le final. L'Umbryn attaque huit fois avec tout ce qu'il a pris au monde, et à chaque contre un ancien gardien revient se tenir à nos côtés. Puis la lumière passe sur trois choses, et c'est au joueur de choisir la fin. Et le Premier, la main sur notre bâton, ne dit que trois mots.
- 27 déc. 2026 · C7 (pas encore ouvert) : l'Umbryn entre en rage, puis lance son ultime : une flèche tranche le nœud et tous ses fils claquent. Quand sa main sort du puits, l'esprit du Veilleur la cloue et fauche les fils qui la tiennent.
- 27 déc. 2026 · C7 (pas encore ouvert) : la phase III s'ouvre sur la possession. L'Umbryn sort du puits, la chaîne du Premier casse, ses fils descendent et le soulèvent. En Difficile, après sa première rage, ils nous entourent aussi.
- 27 déc. 2026 · C7 (pas encore ouvert) : la Désenchaînée porte un vrai bâton de Veilleuse, dont la boucle s'est rompue quand on lui a arraché sa lanterne.

- C7, la montée : bien moins de mémoire, image identique (moins de risque de plantage sur téléphone).
- 27 déc. 2026 · C7 (pas encore ouvert) : libéré de ses fils, le Premier se bat à nos côtés. Il cloue la main de l'Umbryn, on la perce ; sa main se change en bête, une par tour que l'on a perdue ; chaque coup ouvre une plaie qui ne se referme plus.
- 27 déc. 2026 · C7 (pas encore ouvert) : l'Umbryn éteint la lune, abat ses deux mains, renverse son puits. Notre esprit et celui du Premier répondent ensemble ; la voûte s'ouvre. Sa jauge se vide… puis se remplit d'un coup, et le Premier prend le coup pour nous.
- 27 déc. 2026 · C7 (pas encore ouvert) : en Difficile, l'Umbryn enragé enchaîne trois attaques d'affilée, puis nous enferme dans ses fils aux côtés du Premier ; relâchée à temps, la boule d'ombre lui revient en pleine tête.
- 2026-12-27 · À la fin du Chapitre VI, la phrase parle de l'ancienne au féminin ; les boutons et la note de l'Épreuve disent la même chose dans tous les chapitres.
- 27 déc. 2026 · Chapitre I : dans la main du Colosse pétrifié, l'anneau est maintenant un vrai anneau de fer, épais et rouillé. On y devine un nom gravé, puis limé.
- 27 déc. 2026 · C6 (pas encore ouvert) : l'écusson de la porte de la tour est forgé, riveté et ciselé, au lieu d'être posé à plat sur le bois.
- 27 déc. 2026 · Les chaînes : la même dans les sept chapitres, maillons en volume enfilés les uns dans les autres, scellées ou munies d'un croc.

- Tests plus rapides (CI) : rien ne change pour le joueur.
- 28 déc. 2026 · Facile : les attaques sont plus courtes, deux gestes au plus, trois en fureur, quatre au dernier assaut. En Normal et Difficile, deux derniers assauts interminables sont raccourcis.
1. C7 : le Premier et l’Umbryn enchaînent leurs sorts au hasard, dans tous les ordres, deux au plus ; trois en Difficile à la deuxième partie de l’Umbryn après sa seconde rage.
- 28 déc. 2026 · Partout : le dôme se lève dès l'appui quand on doit tenir, les coups sonnent pareil d'un chapitre à l'autre et R relance après une défaite. En Difficile, le dernier assaut du chef au Chapitre III a un coup de moins.
- Après une défaite, on reprend toujours la phase à sa première partie (au C4, le Grand Blanc reste au Grand Blanc 1).

- C5 : Cendre-Argent tient enfin son épée par la poignée, avec un manche de fer forgé au bout cassé.

## 2026-12-29 · documents (lignes des 27, 28 et 29 décembre)
- Hub : la première tour brûle pareil, mais le Hub s’ouvre de nouveau vite sur un téléphone lent.
- Sons : la musique baisse quand une voix parle ; la tour VI (pas encore ouverte) a des bruitages plus présents.
- Les films des Chapitres IV et V ont des bruitages discrets sous la musique.
- Hauts faits : moins de « sans être touché » aux Chapitres I, V et VI, quelques-uns se gagnent en se faisant avoir.
- Des symboles gravés, taillés ou tissés pour de vrai (Chapitres II, IV et V) et les roues de la Fonderie en volume.
- Chapitre II : la salle de la poulie et la cale du navire sont redessinées, bois, hublots, cordes, caisses et chaînes ; la trappe s’ouvre pour de vrai quand le Veilleur tombe dans la cale.
- Les maisons du village d’Ashen Vigil et la rue de The Breach ont pris du volume : fenêtres creusées, volets, charpentes, puits avec son seau. Au bout de la rue de The Breach, la tour montre la vraie porte du premier combat.
- Le Veilleur a de vraies mains : ses doigts se referment sur le bâton, et il ne le lâche plus quand il saute ou prend un coup.
- Les autres personnages ont aussi de vraies mains : le Colosse serre sa chaîne entre ses doigts, le vieil homme tient sa lanterne par l’anneau, la Sentinelle a des gantelets articulés.
- Chapitre I : le pont, le menu et l’intro sont redessinés pierre par pierre ; dans la vallée, un vrai village borde la route, et la cloche se voit en haut du Clocher.
- Les tours, le rempart, les villages des Chapitres V et VI, le clocher du Chapitre I et la cour du tutoriel ont pris du volume ; la tour gelée et les réverbères du Chapitre IV aussi.
- Hollow Roots : la tour, le muret, les grands arbres et le village sont redessinés en volume, au combat, au menu et dans les films. Le dernier plan de la fin montre un vrai nord, avec ses montagnes et ses sapins sous la neige.
- La Fonderie est retaillée pierre par pierre : voûte, four, roues, lave. Après une rage, le four et la voûte gardent une vraie cassure. À la fin du chapitre, le village enneigé a ses vraies maisons.
- Chapitre II : récifs, village de pêcheurs, menu et fin redessinés pièce par pièce. La cloche gravée et les Flèches de la vallée ont une vraie matière.
- Toute la fin du Chapitre I et le ciel du Clocher ont de nouvelles montagnes, une vraie mer de nuages et une lune peinte.
- Chapitre IV : la terrasse, la salle de la rosace et les archives sont rebâties pierre par pierre et planche par planche. Vrais nuages et vraies montagnes au loin, neige plus douce.
- The Breach : murs, dalles et tours taillés pierre par pierre ; nuages plus doux, et un tourbillon qui aspire vraiment.
- Le Hub et la cour d’entraînement ont été repeints : pierres, rochers, nuages et lumière ont maintenant du volume. La lune est plus douce dans tout le jeu.
- Chapitre VI : la porte plie et un œil vivant regarde par la fente. Chapitre V : la chambre et l’arme du géant sont redessinées.
- Ashen Vigil : la crypte, la tour et la chambre sont refaites pierre par pierre, avec leurs montagnes, leurs nuages et leurs fers forgés.
- Les lanternes, les chaînes et la masse du Colosse tiennent vraiment à ce qui les porte.
- Chapitre V : le vieil homme repose vraiment dans son lit, la tête dans l’oreiller, et il respire jusqu’à ce qu’il donne sa lumière. Dans les bras du géant, son corps s’abandonne.
- Chapitre III : les villageois délivrés s’étendent vraiment sur le sol, leur bougie posée droite à leurs pieds.
- Le sac de la leçon d’esquive est une vraie toile de jute, cousue et nouée.
- Sur mobile, plus de roue dentée pendant le combat : « Menu » est seul dans le coin, et les réglages sont dans le menu qu’il ouvre.
- Chapitre V, fin : l’armure du géant éclate en vrais morceaux, sa lame se brise, la cendre et les étincelles sont repeintes. Par la fente de son heaume, on voit enfin son visage : une vieille guerrière à la tresse blanche, dont l’œil se ferme à la fin. La Désenchaînée porte de vraies sangles de cuir déchirées à la ceinture, et sa jambe se plie sous elle.
- Ashen Vigil : l’armure de la Désenchaînée a de vraies cubitières forgées, des rivets de fer et des filets de laiton terni.
- La Désenchaînée : son dos s’ouvre sur ses côtes de fer et sa lanterne, sa masse crève la dalle, ses bras tiennent à ses épaules.
- Vharos et Nocthrys redessinés de près : bras, jambes, cornes, plaies, armure du Roi, feu dans la gueule. Les cornes de Vharos partent de ses tempes, et les tentacules de sa barbe sortent vraiment de sa peau. (à publier avec la tour VI)
- Chapitre II : à l’entrée la robe de la Voix garde ses pointes ; elle flotte vraiment au-dessus de l’eau. Son cri sort en lumière, et ses éclats de verre sont de vraies lames.
- Chapitre II : l’ancre de l’Ancien est enchaînée à son dos, et ses poings ont un vrai pouce.
- Chapitre IV : sous son capuchon, le Scribe a enfin un visage : un vieil homme à lunette, penché sur sa page, qui ferme les yeux à la fin.
- Chapitre V : le vieil homme a de vraies jambes dans ses bottes, et le bras qui tient sa lanterne part de son épaule.
- Chapitre IV : la Sentinelle a de vrais bras, des cubitières forgées, un col de mailles sous le casque et une cape qui plisse. Les cinq Frères de givre ne se ressemblent plus.
- Chapitre I : le Colosse a une vraie gueule et des fissures creusées dans la pierre ; ce qu’on lui casse reste cassé jusqu’au bout.
- Chapitre II : les tentacules s’enroulent vraiment autour du Phare, et chaque rage déchire sa coque en tôle tordue.
- Chapitre III : les Égarés lèvent le bras depuis l’épaule sans se cacher le visage, chacun a sa propre blessure, et leurs robes se plient quand ils tombent. Le Chef serre son bâton dans de vraies mains.
- Chapitre III : la Souche a de vraies mains de racines qui griffent le sol, ses bras sortent du tronc, sa mousse est touffue, et au dernier coup elle brûle du dedans.
- Chapitre III : le Cerf est en bois jusqu’aux sabots : genoux noueux, sabots fendus, une queue de racines, et de vraies lianes enroulées à sa ramure, qui pendent quand il baisse la tête.
- La poussière, la cendre soufflée et la neige secouée volent en vraie poudre, et les pierres cassées sont de vrais blocs taillés, les mêmes dans tout le jeu.
- Parades, sons de cloche, rayons et ripostes sont de vraies lumières : elles éclairent le décor et les boss au lieu d’être posées dessus.
- Les réglages ont un volume général, au-dessus de la musique et des bruitages.
- La langue se choisit dans les réglages, au Hub comme dans les chapitres, et vaut pour tout le jeu. Au tout premier lancement, le jeu la demande.
- Chapitre IV : les dorures de la Sentinelle et du Scribe sont en vieux laiton terni, usé, pris dans l’armure et l’étoffe.
- Cour d’entraînement : l’agrafe et les galons du vieux maître sont en laiton terni.
- Le Veilleur a un bâton de vieux laiton forgé, et l’or de sa tenue est peint dans le tissu : il suit les plis. Sa main du bas serre vraiment le bâton. Dans la cour, Vharos jeune a un vrai bâton d’apprenti, taillé dans une branche.
- The Breach : l’or du Doyen et du Roi est peint dans leurs étoffes, il suit les plis. (à publier avec la tour VI)
- Ashen Vigil : les dernières dorures du vieil homme et de sa lanterne sont en laiton terni.
- Chaque parade parfaite allume une petite lueur qui tourne autour de la lanterne du Veilleur, à la place des losanges dorés.
- Au premier lancement, tu choisis le Veilleur ou la Veilleuse, et tu peux changer au Hub. Leur cape est un vrai tissu lourd : une vague la descend, l’ourlet ondule, et la tresse de la Veilleuse la suit.
- Chapitre IV : la neige épouse l’armure de la Sentinelle et le capuchon du Scribe ; elle se détache en mottes quand on frappe.
- Les Veilleurs n’ont plus qu’un signe, le même partout : sur la tunique, les bannières, les armures et la pierre.
- Sur téléphone, dans la cour, l’explication du geste s’affiche sous les pieds du Veilleur : elle ne cache plus le sac ni le mannequin.
- Les boss enchaînent leurs sorts au hasard partout de la même façon : deux au plus, trois seulement en Difficile à la fin d’un boss en deux parties.
- Le blocage et le coup reçu sonnent pareil dans tous les chapitres. Percer laisse le même temps partout, R relance depuis la carte de défaite, et le dôme se lève dès qu’on appuie avant un sort à tenir.
- Chapitre V : à la fin du premier combat, un vrai mur de flammes se lève derrière le vieil homme ; à la fin du deuxième, la verrière éclate en vraies lames de verre.
- Chapitre IV : la glace se brise en vrais morceaux épais, les pages s’enroulent en volant, et la Sentinelle refroidit du bord vers le cœur quand elle tombe. À la fin, le givre pousse sur la tour en bouquets de cristaux.
- Chapitre III : la Souche éclate dans le fil de son bois et laisse sortir une lumière verte, le feu qui chasse les Égarés est un vrai mur de flammes, et les racines qui bâillonnent la cloche ou emportent un villageois sont de vraies ronces.
- Chapitre II : les pics du Phare sont de vraies gerbes d’eau et de vrais rochers, le miroir de la Voix éclate en lames de verre, et à la fin la terre se déchire pour de bon jusqu’à nos pieds.
- La lueur du coup reçu a la même force dans tous les chapitres.
- Dans les contres, les explosions s’ouvrent en vraie lumière, sans traits ni aiguilles.
- Dans les contres, les étincelles sont de vraies braises rondes, avec leur traîne.
- Chapitre I : le volcan crache de vraies gerbes de lave, le pont s’ouvre sur un vrai trou de pierres et de feu, et le Colosse ressort du four couvert d’une lave qui épouse son visage. À la fin, les tours se fendent pour de bon.
- The Breach : les contres sont de vraies flammes et de vraie lumière, le dragon s’illumine à travers ses propres écailles, et la porte éclate en vraies planches. À la fin, l’obsidienne gagne tout le corps du Monstre, casse en plaques et laisse voir le Roi, puis le vieil homme. (à publier avec la tour VI)
- Chapitre I : la cloche du Clocher pend au cœur de sa charpente, derrière la poutre et ses glaçons. Elle est en vieux bronze martelé, et son battant frappe vraiment le bord.
- Chapitre I : la citadelle des Veilleurs se voit au loin sur sa montagne, dans l’intro et depuis le pont ; dans la cour, elle a gagné ses remparts et sa porte.
- Une carte des Flèches liées s’ouvre dans le Hub (bouton Carte) : le chemin parcouru s’y coud après chaque cloche.
- Dans la cour, les leçons d’esquive et de coup critique (« Le geste parfait ») sont ouvertes dès le début, et « Entraîne-toi » aussi.
- Sur écran large, le Chapitre VI remplit tout l’écran. Les ombres du Chapitre IV glissent sur le dôme au lieu d’y entrer. La porte du Chapitre VI éclate en vraies pièces de bois et de fer. L’esprit mène le navire du Chapitre II de loin. Sons : pause commune, volumes rapprochés, boucles sans clic. (à publier avec la tour VI)
- C2 : la chaîne qui arrache l'ancre est en gros maillons rouillés, vraiment passée dans l'anneau. C4 : grosses chaînes forgées dans l’acier de la Sentinelle, avec un peu de neige ; même soin pour celles de la porte et des films.

## 2026-12-29 · derniers lots
- Le Colosse a un nouveau cri de douleur.
- Chapitre VI : l'à-coup quand la porte éclate est bien plus court. (à publier avec la tour VI)
- « Accessibilité » est juste sous « Langue » dans les réglages ; secousses coupées, éclairs réduits et tenir en deux appuis s'appliquent partout.
- Chapitre II, phase III : la brume ne disparaît plus en cours de partie.
- Les réglages du Hub ont un bouton « Crédits », et le jeu se termine sur la signature de Pandasylum et un merci.
- Dans la cour, le premier « Bloquer » attend ton appui, comme au premier combat, puis reprend à vitesse normale.
- Cinq hauts faits de plus (120 en tout) ; les applaudissements de la petite fille et les soupirs du maître comptent.
- Chapitre I : le Colosse se déchire pour de vrai, et la masse qu'on lui arrache reste à terre jusqu'à ce qu'il la ramasse.
- Dans le miroir de l'entrée, votre reflet devient une femme triste, puis la Voix. Dans l'eau, elle pleure quand la Voix pleure.
- Chapitre III : le bois en feu se fend, la sève sort de vraies fentes, et l'écorce lancée passe en cloche.
- La Sentinelle est rhabillée en garde de tour : jambes, bras, maille, mains sur l'épée.
- Le Grand Blanc porte de vraies déchirures et un vrai regard ; les Frères de givre tiennent leur lance avant de la lancer.
- Chapitre V : le bras du géant endormi est entier, et Cendre-Argent plante son épée la main sur la poignée.
- Chapitre VI : Vharos a un intérieur sous sa cuirasse, l'aile de Nocthrys et la porte du Doyen sont redessinées.
- Chapitre VII : l'Umbryn crie par la gueule de son torse, son bras et ses coups reçus sont redessinés, comme la plaie du Dragon et le sol brisé du Cerf.
- Chapitre II : la Sans-Fond et le Phare sont redessinés pièce par pièce, avec de vraies déchirures ; l'ancre et le harpon de l'Ancien passent en cuivre.
- La Sentinelle tient toujours la même épée, à deux mains, en garde à la hanche ; ses épaulières suivent ses bras et la glace pousse sur la lame.
- Démo CrazyGames : après 4 minutes de jeu, une pub peut passer après une défaite ou entre deux phases, jamais pendant un combat ; sur téléphone, pas de bouton d'achat.
- 29 déc. : la carte ne s'ouvre plus seule en arrivant au Hub ; elle se déplie avec un bruit de soie à chaque ouverture (bouton compris) et s'ouvre d'elle-même à la première entrée dans chaque tour, avec le chemin jusqu'à elle.
- L'intro du Chapitre I s'enchaîne sans arrêt : plus de long noir au deuxième plan ni de saut ensuite.
- 29 déc. : la Veilleuse a sa voix. Quand on est touché, elle pousse un grognement de femme au lieu d'un grognement d'homme ; le reste du son ne change pas.
- Chapitre IV : la glace de la tour est redessinée, avec de vrais glaçons sous la couronne et des cristaux en grappes ; les glaçons des salles et du pont changent aussi.
- 29 déc. : on entre dans la tour d'abord, la carte s'y déplie et le jeu se prépare derrière elle : le menu ne saccade plus en arrivant. À l'ultime de la Fonderie, les bras, les pouces et la chaîne du Colosse ne sautent plus.
- 29 déc. : la carte se déplie à chaque entrée dans une tour, une lanterne s'y allume pendant la préparation. Le Colosse enchaîne ses ultimes depuis sa pose, sans image qui se superpose ; au Clocher, il décroche son marteau de son dos.
- 29 déc. : dans les Chapitres II à V, les boss passent d'un geste au suivant sans saut de bras. Au VII, le Premier ne disparaît plus d'un coup quand la nuit tombe. Moins de dessins par image aux Chapitres II, V et VII.
- 30 déc. : dans les sept chapitres, le texte d'une phase se lit avant sa scène d'entrée, sur un fond où grandit la lanterne pendant que la suite se prépare ; la scène mène droit au combat. Menu, scènes, combats et films passent de l'un à l'autre dans un même fondu court, sans coupe ni noir.
- 30 déc. : sur l'écran de texte d'une phase, « Commencer » n'apparaît que lorsque tout est prêt, quand la lanterne brille ; l'appui passe alors tout de suite. Nouveaux textes avant la dernière phase des Tours VI et VII.
- Intro du Chapitre I : quand la chaîne du Colosse casse, le bas du maillon rompu tombe avec le reste au lieu de rester suspendu en l'air.
- 30 déc. : la toute première fois, l'intro, les scènes d'entrée et les films de fin des sept chapitres se jouent sans à-coup : tout est prêt avant la première image. Au Chapitre I, la première fois, l'intro mène droit à l'entrée du Colosse ; le texte vient juste après, puis le combat. Au VII, les géants de la montée se lèvent sans accroc.
- 30 déc. : après « Fin » et « Merci d'avoir joué », une goutte d'encre tombe, dessine un panda, et « Pandasylum » se pose sur un bruit de verrou. Un appui passe.
- 30 déc. : au lancement du jeu sur PC et Android, le panda de Pandasylum se dessine en deux secondes avant le Hub. Un appui passe.
- Le bouton « Commencer » du Hub paraît bien plus tôt, et la carte d'une tour (surtout la I) s'ouvre plus vite après l'appui ; le dessin ne change pas.
- 30 déc. : en entrant dans une tour, le panda ne saccade plus, la soie pliée avec sa lanterne remplace le noir juste après le zoom, et la carte se déplie de 0,6 à 0,8 s plus tôt (1,6 s à 2x).
- 30 déc. : sur le Hub, quand l'étincelle touche une tour jamais ouverte, des braises jaillissent : pour la tour I elles dessinent le bouton « Entrer », pour les autres une petite gerbe. L'étincelle tape 4 fois au lieu de 3.
- 31 déc. : au C2, phase I (la Voix), le Veilleur et la Voix se tiennent 16 px plus bas, le Veilleur n'est plus collé à la marche ; l'eau part toujours de la marche et le reflet part de leurs pieds. Environ 1 ms plus lourd au repos, 3 ms au contre final.
- 31 déc. : au C3, phase I, le Veilleur qui arrive passe derrière l'arbre de gauche, et au premier plan de l'intro les villageois marchent derrière le muret, pieds sur les dalles, plus par-dessus lui.
- 31 déc. : au C5, phase II, quand tu rates l'ultime et qu'il reprend, plus rien de lourd ne tombe sur ton premier appui ; l'image un peu lourde du début de l'ultime reste, une fois par combat.
- 31 déc. : au C5, phase II, plus d'accroc une fois ton premier appui passé pendant l'ultime ; un petit reste juste avant, une fois par combat.
- 31 déc. : au lancement, le panda et le nom sont un film : fluide, avec son, le nom lisible jusqu'au bout.
- Chapitre I : les sorts du Colosse ne bondissent plus sur vous juste avant l'impact, et ses ailes battent au départ des tornades.
- Chapitre I : les tornades et les autres sorts du Colosse ne se jettent plus d'un coup sur vous.
- Chapitre I : le dernier assaut du Clocher est plus court en Normal et en Difficile.

- Chapitres II à IV : dans un enchaînement, chaque sort vient juste après le précédent, jamais par-dessus ; la boule renvoyée va toujours jusqu'au boss, et le fouet du chef ne disparaît plus.
- Chapitre III : les combats sont refaits. Les égarés soufflent leurs bougies, le chef lève la brume, la forêt jette sa sève : aspirez, puis renvoyez. Moins d'égarés, plus petits, et une leçon qui vous attend.
