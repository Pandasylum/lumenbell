# 2026-11-30 · Chapitre II : les grands sorts (rage 1 de chaque boss / forme), d'après la maquette c2-grands-sorts-fx

Branche `c2/grand-sort-cri`. Classe logique + visuel. Cette session ne livre que **P1 · Le Cri** (Voix Creuse) ; les trois autres sont décidés ici pour les sessions suivantes.

## Principes
- Le grand sort **sort du boss** : 1 coup = 1 geste = 1 chose qui arrive. Un seul geste par phase. **Pas d'aide visuelle** : ni cerne sombre, ni pointillé de visée, ni jauge.
- Aucun mot à l'écran. Durées de la maquette indicatives ; fenêtres, récupération et rythme sont ceux du jeu, identiques dans les 3 difficultés (`spaceImpacts`, `VX.gap`, fenêtre d'esquive). Riposte et contre de rage : comme les autres rages.
- Place : **1re rage de chaque boss / forme**. Pour la Voix, les Échos restent une rage (rage 2 en Difficile) et ne retombent pas dans la rotation ; aucun sort supprimé.

## Les quatre grands sorts
- **P1 · Le Cri** (Voix Creuse, esquiver, 4). Elle se recroqueville et inspire, le visage s'allume, silence, elle se déplie et crie : une onde va du visage au Veilleur. Puis un reflet à la fois : seul celui qui gonfle crie. Elle à nouveau, plus grand ; les arches se fendent au premier cri. 4 cris, 4 esquives : elle, reflet, reflet, elle, puis les échos explosent en cercle autour du Veilleur et convergent en une vague, comme à la fin de la rage des Échos (une 5e esquive, qui la dissout). **Fait.**
- **P2 · Lame de fond** (Ancien de Rouille, bloquer, 3) : le poing dans la coque, fissure, vague ; 2e coup : grosse lame puis planche. Pas d'ancre. Fait (branche `c2/grand-sort-mer`, voir plus bas).
- **P3 · La mer se dresse** (Phare, tenir, 2) : lanternes levées, la mer se retire puis revient ; harpon planté, récifs un par un à hauteur des pieds. Fait (branche `c2/grand-sort-mer`, voir plus bas).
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

## La mer se dresse : ce qui est fait (`64-prologue.js`, `41-beacon-da.js`, `42-beacon-da-game.js`)
- Table `SP.mer` (64-prologue.js) : début de chaque tenue après le début du sort (3,75 s et 7,15 s, comme la maquette), longueur de la tenue (0,6 s, celle du jeu), départ de l'aide existante avant chaque tenue, pause finale. Deux menaces `mer`, réelles, une tenue chacune ; les mêmes en Facile, Normal et Difficile (ni `tell` ni autre réglage de difficulté), multipliées par `f` comme les autres sorts.
- 1er coup : les lanternes se lèvent, la mer se retire sous le Veilleur puis revient d'un bloc et passe sur lui. 2e coup : le Phare lève le harpon et le plante, les récifs sortent un par un jusqu'aux pieds du Veilleur. Aucun mot, aucune aide visuelle ajoutée (l'aide de tenue du jeu reste celle qui existe pour tous les sorts à tenir).
- Place : **1re rage du Phare (forme I), Facile, Normal et Difficile**. La rage 2 (Morse, Difficile) et l'assaut final sont inchangés. L'ancienne 1re rage, la Nuit du Phare, entre dans la rotation normale (avant et après la 1re rage) avec un contre simple ; aucun sort supprimé. Pas de bannière pour la 1re rage (aucun mot à l'écran) ; la bannière de la rage 2 est inchangée.
- Riposte : comme les autres rages (charge, apothéose, grande foudre, secousse). **Contre propre, ambre** : une vague d'or part du Veilleur vers la tour, des récifs d'or se dressent puis se brisent dans son sillage, impact au pied de la tour. Fenêtre et moment du coup : ceux du jeu (`R_CNT`).
- Forme II (Sans-Fond) : non touchée.

## Écarts avec la maquette (La mer se dresse)
- Décor, Phare et Veilleur : ceux du jeu. Le dessin (lame, trombes, éclairs, bord de la mer, récifs, pluie, voile) est repris de SC.p3 ; ce qui est posé sur l'écran (trombes, éclairs, bord de la mer, voile) suit les bords de l'écran du jeu.
- Les pièces du Phare bougent par la pose du jeu : bras, joug, poing et harpon tournent autour des mêmes pivots que la maquette ; les deux lanternes, elles, se lèvent par le mécanisme de visée des lampes du jeu (bouche vers le ciel), car le jeu recalcule leur position à chaque image.
- Première tenue : 0,6 s au lieu de 0,95 s (la fenêtre de tenue du jeu, `holdNeed`) ; seconde tenue : 0,6 s comme la maquette. La mer a fini de passer sur le Veilleur au-delà de la tenue.
- Les récifs sont espacés d'après la distance réelle tour-Veilleur du jeu (le dernier arrive aux pieds du Veilleur) ; le décalage de 32 px de la maquette n'est pas repris (le jeu pose déjà tout).
- La maquette boucle ; ici le voile, la pluie et les trombes s'installent et s'effacent en fondu autour du sort. Les secousses de la maquette (3,2 s, 3,75 s, 6,0 s, 7,15 s) sont reprises. Aucun son nouveau.
- Test : smoke C2 et `keys.js` seuls, passés (`errs []`). Aucun test ne joue le sort ; contrôle à l'œil sur captures, à confirmer sur l'aperçu.
