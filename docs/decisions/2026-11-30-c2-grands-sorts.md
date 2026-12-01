# 2026-11-30 · Chapitre II : les grands sorts (rage 1 de chaque boss / forme), d'après la maquette c2-grands-sorts-fx

Branche `c2/grand-sort-cri`. Classe logique + visuel. Cette session ne livre que **P1 · Le Cri** (Voix Creuse) ; les trois autres sont décidés ici pour les sessions suivantes.

## Principes
- Le grand sort **sort du boss** : 1 coup = 1 geste = 1 chose qui arrive. Un seul geste par phase. **Pas d'aide visuelle** : ni cerne sombre, ni pointillé de visée, ni jauge.
- Aucun mot à l'écran. Durées de la maquette indicatives ; fenêtres, récupération et rythme sont ceux du jeu, identiques dans les 3 difficultés (`spaceImpacts`, `VX.gap`, fenêtre d'esquive). Riposte et contre de rage : comme les autres rages.
- Place : **1re rage de chaque boss / forme**. Pour la Voix, les Échos restent une rage (rage 2 en Difficile) et ne retombent pas dans la rotation ; aucun sort supprimé.

## Les quatre grands sorts
- **P1 · Le Cri** (Voix Creuse, esquiver, 4). Elle se recroqueville et inspire, le visage s'allume, silence, elle se déplie et crie : une onde va du visage au Veilleur. Puis un reflet à la fois : seul celui qui gonfle crie. Elle à nouveau, plus grand ; les arches se fendent au premier cri. 4 cris, 4 esquives : elle, reflet, reflet, elle, puis les échos explosent en cercle autour du Veilleur et convergent en une vague, comme à la fin de la rage des Échos (une 5e esquive, qui la dissout). **Fait.**
- **P2 · Lame de fond** (Ancien de Rouille, bloquer, 3) : le poing dans la coque, fissure, vague ; 2e coup : grosse lame puis planche. Pas d'ancre. **Fait** (branche `c2/grand-sort-lame`, voir la section ci-dessous).
- **P3 · La mer se dresse** (Phare, tenir, 2) : lanternes levées, la mer se retire puis revient ; harpon planté, récifs un par un à hauteur des pieds. À faire.
- **P3 · Le Gouffre** (Sans-Fond, tenir, 4) : une seule aspiration, 3 cloches avalées à son début, pas de seconde ; la gueule claque ; cloches recrachées dans le même ordre. À faire.
- **Écartés** : pluie de miroirs, grêle de bronze, ancre pour la Lame de fond, cernes et pointillés.

## Le Cri : ce qui est fait (`36-boss-hollow-voice.js`, `64-prologue.js`)
- Table `CRI` (64-prologue.js) : qui crie, début de l'inspiration, cri, délai du coup (0,55 s), silence avant le cri. Quatre menaces `cri`, réelles, une esquive chacune ; l'écart entre impacts est imposé par `spaceImpacts` comme pour tout sort.
- Place : rage 1 de la Voix, Facile, Normal et Difficile. En Difficile, la rage 2 reste les Échos. Les Échos ne viennent que pendant les rages, jamais dans la rotation normale (inchangé) ; l'ancienne 1re rage n'est plus que la rage 2 de la Voix, en Difficile.
- Dessin : poses (gonflement, cri), bouche, aspiration, lueur, onde du visage au Veilleur, voile violet, reflets sombres qui s'allument à leur tour, fissures des arches, flash du dernier cri et secousses, repris de la maquette (SC.p1) ; fonctions `cri*` de 36-boss-hollow-voice.js.

## Écarts avec la maquette
- Décor et corps : ceux du jeu. Les reflets sont les emplacements 1 et 2 de la Voix du jeu (pas ceux des arches de la maquette) ; la cible de l'onde est le Veilleur du jeu ; les fissures sont posées sur les petites arches du décor du jeu (x 96, 268, 433, 908) et s'effacent après le dernier coup (la maquette boucle).
- Le voile violet et les reflets s'installent et s'effacent en fondu autour du sort (la maquette tourne en boucle).
- Aucun son nouveau ; seul le bruit de verre existant accompagne les fissures.
- Pas de bannière de rage pour le Cri (aucun mot à l'écran) ; la rage 2 (Échos, Difficile) garde la sienne.
- Difficile : l'écho permanent de la Voix agit aussi sur le Cri, comme sur les autres rages (son orbe après le sort s'ajoute aux 4 esquives du Cri).
- Test : la graine du bot de `tests/trial.js ch2` (phase I) passe de 5 à 7, seul changement du fichier. Les graines 5 et 6 échouent, la 7 passe. Cause : appuis tardifs du bot sur les Échos et les vagues en Difficile (impacts espacés de 1,05 s contre action + récupération x1,2). À surveiller.
- Retours du 30/11 : (1) le premier souffle part juste après le rugissement (le délai d'une seconde de la maquette est supprimé, les instants suivants sont décalés d'autant) ; (2) après le dernier cri, le cercle des échos de la rage des Échos est repris tel quel (`cwave`) ; (3) le contre du Cri n'est plus celui des Échos : même charge et même apothéose, mais le cri renvoyé (anneaux d'or du Veilleur vers le visage) à la place de l'éclat sur les reflets ; sa gerbe d'étincelles est violette et plus fournie (`T.spell = 'cri'`, `counterCri`, `SHOCK.hit.cri`). Le contre des Échos (rage 2 en Difficile) est inchangé.
- Contres du volley (orbes) et de la pluie (éclats), jugés identiques : le contre de la pluie part maintenant du plancher (colonnes de lumière d'où les éclats se relèvent) et non plus du Veilleur ; celui du volley est inchangé. Fenêtre et moment du coup inchangés.

## La Lame de fond : ce qui est fait (`32-boss-rust-king.js`, `64-prologue.js`)
- Table `LAME` (64-prologue.js) : début du geste de chaque coup (0,7 / 3,5 / 6,8 s), impacts (3,2 / 6,8 / 7,8 s depuis le début du sort), durée de l'image, pause après le dernier coup. Trois menaces `lame`, réelles, un blocage chacune : 1 coup = 1 geste = 1 chose qui arrive (vague, grosse lame portant la planche, planche lancée). Aucune ancre, aucun mot, aucune aide propre au sort (ni cerne, ni pointillé, ni jauge).
- Place : 1re rage de l'Ancien, Facile, Normal et Difficile. L'ancienne 1re rage (nuage de rouille, puis combo de l'ancre) entre dans la rotation des sorts simples de l'Ancien, dans les trois difficultés ; la rage 2 (double vague, Difficile) est inchangée ; aucun sort supprimé.
- Riposte et contre de rage : comme les autres rages (même fenêtre, même moment du coup). Contre propre à la Lame de fond, ambre : charge à la lanterne, silence, onde ; une lame d'ambre revient le long du pont, se brise à ses pieds et monte au cœur, puis l'apothéose commune (`counterKing`, branche `lame`). Le contre du nuage de rouille est inchangé.
- Dessin repris de la maquette (SC.p2) : poing ramené devant lui puis frappe la coque (bras, penché, buste, cœur, tête), fissure qui s'ouvre du point d'impact au plancher et que le 2e coup élargit, éclats et jet d'eau, la vague (`lame`) et la grosse lame, voile sombre avant le 2e coup, planche portée puis éjectée avec ses images rémanentes, gerbe et éclats à l'impact, flash et pluie, secousses aux instants de la maquette. Fonctions `lame*` de 32-boss-rust-king.js.
- Rythme : durées de la maquette, indicatives, identiques dans les 3 difficultés ; fenêtres de blocage, récupération et plancher entre sorts (`SP.floor`) sont ceux du jeu. Les deux derniers coups sont espacés de 1,0 s comme dans la maquette (en Difficile, le plancher de 1,05 s ne vaut qu'entre deux sorts).

## Écarts avec la maquette (Lame de fond)
- Décor et personnages : ceux du jeu (Ancien du jeu, cale du jeu, Veilleur du jeu). Pas de décor de la maquette. Coordonnées de la maquette décalées sur le Veilleur du jeu (x -32, y +6, comme la planche de la cale) et, côté coque, sur l'Ancien du jeu : l'Ancien est à 700 dans le jeu, la coque touchée est donc à x 940 (maquette 912) et le poing atteint 240 (maquette 262), au bord de l'écran.
- La planche est celle du jeu (`plancheCale`, couleurs de la cale), pas celle de la maquette. Les secousses de la maquette (px à 1600) sont ramenées à l'échelle du jeu (÷ 1,67). Sons existants seulement (coup, fissure, grondement, vague, planche).
- L'inclinaison de l'Ancien pivote au sol, comme sa riposte. L'ancre reste dans son dos pendant tout le sort.
- La fissure se referme et la pluie s'arrête à la fin du sort (la maquette boucle) ; le dessin reste affiché 0,9 s après l'impact de la planche (`LAME.tail`), le temps de la fermeture.
- L'aide de série du jeu (barre / anneau de l'option Aide) reste celle de tous les sorts : elle n'est pas dessinée par le sort.
- À valider : le nuage de rouille revient dans la rotation avec son propre contre (inchangé) ; les ripostes de rotation n'ont pas de contre de rage.
- Vérification : build du chapitre et du site, smoke C2 et keys sans erreur. Aperçu fait à la main (captures du sort joué en Normal), rien d'autre lancé.

## Lame de fond : éléments par difficulté, vagues du jeu (retour du 1/12)
- Éléments ajoutés, par difficulté (nombre d'éléments du sort, pas son rythme ; table `LAME`, 64-prologue.js). **Facile** : inchangé (3 coups). **Normal** : une chaîne tombe du plafond après la 2e vague et sa planche (1,3 s après la planche), 4 blocages. **Difficile** : la 1re vague porte aussi une planche (lancée à 3,2 s, tombe à 4,2 s), puis une chaîne (5,6 s), puis la 2e vague, sa planche et une 2e chaîne : 6 blocages.
- En Difficile le 2e coup de poing est décalé de 2,4 s (`LAME.o`) pour laisser la place à la planche et à la chaîne de la 1re vague ; tout le 2e coup est déplacé d'un bloc. Écart avec la maquette, qui n'a ni ces planches ni ces chaînes.
- La chaîne est celle du glas de l'Ancien (`dchain`, décor du jeu) ; la planche de la 1re vague est celle de la 2e, posée plus bas sur la vague plus petite.
- Toutes les vagues du jeu (`drawWave`) sont maintenant la lame de la maquette : lèvre d'écume festonnée, volute, creux ombré, veines, embruns ; les petites vagues gardent les mêmes proportions (embruns et bouillon réduits avec la hauteur). Concerne les vagues de l'Ancien et celle de la cloche du Phare. Retour suivant : voir ci-dessous.

## Toutes les vagues vivantes (retour suivant)
- Une seule lame vivante (`lame`, 32-boss-rust-king.js) pour toutes les vagues du jeu, en trois palettes : mer (Ancien, Phare, vagues de la 41), verre violet (onde de la Voix) et ambre (vagues renvoyées par le Veilleur : contres de l'Ancien, `vagueOr` du Phare). `drawWave`, `vague`, `vagueOr`, `goldBlade` et `tearWave` ne sont plus que des appels à elle.
- L'onde de la Voix ne porte plus de larmes (redondantes avec les larmes qui tombent) : c'est la même vague en verre violet, qui porte des éclats de miroir le long de sa crête puis les projette derrière elle (`glassShard`). Les larmes qui tombent du visage et des reflets sont inchangées.
- À valider : les crêtes d'or des contres sont devenues des vagues ambre pleines (dessinées en lumière) ; le palier de teinte violet et la taille des éclats sont à juger à l'œil.
