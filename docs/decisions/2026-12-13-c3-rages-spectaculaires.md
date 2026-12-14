# C3 · rages spectaculaires : grammaire commune (13 déc. 2026)

Planche validée par Kevin le 13 déc. 2026 : `planches/c3-rages.html` (fichiers du projet, sources `src-c3-rages/`). Lot A codé : commun + P1 (égarés).

## Grammaire commune des rages du C3
- **La nuit tombe à l'entrée** : un voile sombre couvre le décor (`RG.veil`, sous le boss), un voile léger sur le boss (`RG.dim`) ; on ne lit plus que le boss, ses menaces (sève, bougies) et le Veilleur. Temps : `RGT.veil` (04-tables.js).
- **La matière du boss porte la rage** : P1, la forêt se referme en profondeur (ronces fines qui sortent du sol derrière les égarés, deux énormes ronces de premier plan, pieds hors champ) ; aucun élément ne flotte, tout est accroché à un appui.
- **Annonce du sol commune** (`groundTell`, 0,9 s avant tout ce qui sort du sol) : la terre se bombe et tremble, fente de sève en étoile qui bat de plus en plus vite, mottes, grondement qui monte (son `sol`, mélange du stock). Jamais sur le Veilleur ni la lanterne.
- **Le contre lève la nuit** : foudre et tonnerre (réservés aux rages et à l'ultime) ; la voûte brûle et tombe, le voile se lève.
- Chaque attaque part d'un geste du boss.
- Code commun : `chapters/ch3-hollow-roots/src/js/39-rages.js` (RG, mkTangle, drawTangle, groundTell, solImpact, GF1) ; les lots B à D le réutilisent.

## P1 (lot A)
- Rage 1 « La forêt se referme » : l'égaré lève le bras, frappe le sol de la main, la sève court jusqu'à la ronce (1,45× plus grande), terre qui éclate, secousse. Temps d'impact inchangés (`SP.p1.rage1`), geste : `lead`, `lift`, `slap`, `sap`, `rise`.
- Rage 2 Difficile « La procession » : cloche fêlée de la tour, chaque villageois poussé par la racine d'un égaré ; contre : l'ambre rallume les bougies puis foudre sur le meneur.
- Ultime « La forêt entière » : temps refaits (`SP.p1.ultime`, liste fixe par difficulté, liane sans retour) ; contre = bouclier immense (cinématique de fin validée), charge de la lanterne et foudre pleine sur le meneur au moment de l'explosion.
- Contres de rage P1 : la foudre touche à 1,25 s (`SP.p1.riposte.hitRage`, comme `P2.big.hit`), contre 2,4 s (`durRage`) ; ultime : `hitFin` 0, la cinématique de fin est le contre.

## Lot B : phase II (le chef)
- Rage 1 « La masse se dresse » : un bras-racine par coup d'Étreinte (P2.etreinte.arch, jusqu'à 5 en Difficile), il part de la masse, passe devant la lune, s'abat au sol ; plantés, les bras font une cage ; la nuit tombe avec eux (RGT.v2.r1). Contre : la cage s'embrase, la grande foudre la brise, la lune revient. Temps de l'Étreinte inchangés.
- Rage 2 (Difficile) « La pluie de glands » : la ramure couvre la lune, la masse s'assombrit ; à chaque coup il secoue la tête et un gland se détache de la ramure, monte, retombe sur le bouclier. Temps inchangés (P2.glands).
- Ultime « Double Ramure » : ramure en entier, voile plus noir ; temps refaits sur la pulsation par P2.finalAt (Normal : fouets 1,8 · 2,25 · 3,15, racines 4,95 · 5,85, boule tenue 6,3 à 6,9 puis relâcher 9,0, fouets 9,9 · 10,35 · 11,25). Les racines de l'ultime s'annoncent par le sol commun (groundTell) et la sève file du bâton planté.
- Le chef reste assis sur sa masse (aucun décollage) ; tout élément part d'un appui (masse, ramure, sol). Contres de la grande foudre et branche inchangés.

## Lot C : phase III, la souche
- Rage 1 refaite « La souche se réveille » : un geste net par coup. Poing levé puis abattu sur le bouclier (tap 1,35) ; poing droit dans le sol, la sève court sous terre, racine sous le Veilleur (tap 2,25) ; main gauche plantée qui pousse le Porteur (tenir puis relâcher 4,05, sans boule) ; poing droit puis gauche dans le sol (taps 4,95 et 5,4). Attaque 5,4 s au lieu de 9 (`SP.p3a.rage1s`, pas de 0,45 s conservé, aucune accélération). Vie : respiration, il se penche dans chaque coup, secousse, éclats de couronne à chaque poing planté.
- Plus aucune ramure d'os (refusée) ; la nuit tombe sur le décor seulement, la souche reste à sa lumière (`RGT.v3`, `RG.veil` sous le boss, `RG.dim`). Rage ratée : le voile se lève sur les 0,8 s de la coupe (`RG.fade`).
- Rage 2 « La plaie repousse » et ultime « Il s'arrache » : combos et temps validés inchangés ; ajout du voile et de l'annonce du sol (`groundTell`) devant les poings au sol et les racines.
- Son : le sol gronde 0,9 s avant chaque racine (`sol`), la nuit tombe (`veil`).
- Retiré : l'orbe de tenue à l'arrivée du Porteur en rage 1 (bras d'ambre du dôme seulement, comme au sort des Porteurs) ; `RG.veilM` (voile qui épargne la lune, plus utilisé).

## À valider par Kevin
- Ultime en Facile et Difficile : listes déduites de la planche (Normal) avec le nombre d'éléments de la fiche (Facile 7 menaces, Difficile 14).
- Sorts de l'ultime (écorce, épines, liane, villageois) : dessin du jeu (planche c3-p1-sorts), temps de la planche des rages.
- Ultime de la phase II en Facile et Difficile : mêmes écarts que la planche (P2.finalAt), nombre de sorts de la fiche ; Difficile décalé d'un pas (0,45 s) pour tenir le plancher entre impacts.
- Rage 1 de la souche : 5,4 s d'attaque au lieu de 9, cinq menaces (tap, tap, Porteur, tap, tap), écarts de 0,45 s au plus serré (plancher du Chapitre I).
- 14 déc. : recalage P2 sur la planche : fouet de l'ultime depuis la masse (pose lash, P2.ultWhip) ; la lueur verte de rage (drawScene) s'éteint sous le voile de nuit de la P2.
- Lot D (P3 cerf, 14 déc.) : rage 1 « La harde » (temps inchangés ; deux cerfs bondissent RGT.vc.bond = 0,6 s avant chaque coup de sabot), rage 2 « La harde en fleurs » et ultime « Le chant s'arrête » (combos inchangés + voile RGT.vc, harde en fond, annonce du sol sur le coup de sabot) ; contre : la harde se défait en feuilles. Pas de cercles d'appel (aucune aide). Souche fendue, couronne et éclats : s'enfoncent dans la brume en début de partie 2 (SP.p3b.sink), absents ensuite. Rages de la souche : un coup de cloche fêlée de la tour (son de la Procession) à l'entrée (RGT.bell).
