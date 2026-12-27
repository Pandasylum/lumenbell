# C7, phase III, lot 1 : l'Umbryn, première partie, dans le jeu (27 décembre 2026)

La première partie de la phase III se joue en Normal d'après la planche validée `docs/planches/c7-umbryn-partie1.html` : le Premier pend aux fils de l'Umbryn, on tranche les fils pour le libérer. Kevin, 27 décembre : « Oublie pas, de beau contre animé avec l'esprit, c'est le pivot de la puissance », « Tu fusionnes code et garde en question que ce qui est bloquant ». Tour VII toujours fermée, absente de l'APK, de l'exécutable et de l'archive.

## Appliqué (déjà décidé)
- Six sorts : la chaîne, le Veilleur pendu, la lanterne vidée, l'esprit pantin, la main du puits, la nuée de fils. Gestes, temps, contres et dessin sont ceux de la planche, fabriqués par `tools/c7_umbryn.py`.
- Aucun contre ne touche le Premier : seuls les fils cèdent. L'esprit reste les pieds au sol.
- PV, pauses et tenirs communs (`LB.BOSS_DIFF`, `LB.RECUP`, `LB.tenir`). Texte de défaite : celui de `2026-12-22-lore-c7.md`.
- Raté : le dôme se brise, puis le sort touche. Contrôlé en image : réussi, sans dôme, trop tôt, trop tard.

## Proposé, à valider en jouant
- Un fil tranché reste pendant ; il en redescend un neuf quand un sort en a besoin.
- La main du puits se perce depuis la lanterne, sans geste de l'esprit (comme sur la planche). Fenêtre de 0,9 s ; manquée, la paume se referme : ni PV perdu, ni contre.
- Pendant qu'il attend un percer, un marteler ou un relâcher, le sort retient son souffle.
- Le contre du Veilleur pendu dure 4,9 s, le plus long des six.
- La défaite reprend le dernier coup de hache du Premier, sans la scène du trône.
- Le titre de la phase recouvre le cri de l'entrée.

## Provisoire
- Facile et Difficile jouent les mêmes sorts que le Normal.
- L'ultime n'existe pas encore : le dernier contre, à 0 PV, finit la phase.
- Entrée courte : du noir, il hurle et hisse le Premier. La scène de possession entière est un autre lot.
- `LB.foudre` ne sert à aucun contre du chapitre (`tests/pieces.json`) : le bloc gris qui l'employait est parti.

## Poids
Format téléphone, neuf secondes de combat (`tests/squelette.js ch7 phase3`) : 14 Mpx recopiés par image, 113 Mo de calques, 7 764 tracés. Repère, le Premier : 6,7 Mpx, 62 Mo, 2 224 tracés. Deux allègements sans changement à l'œil : les doigts du fond sont cuits assombris au lieu d'être filtrés à chaque image, le liseré de l'Umbryn se calcule sur un calque plus petit (217 à 137 ms par image, sans carte graphique). Les calques du Premier sont rendus en entrant dans la phase, ceux de l'Umbryn au menu. Les plafonds du chapitre reçoivent les compteurs du dessin fabriqué, comme pour la montée et le Premier, provisoirement.

## Pas fait
Rages 1 et 2, ultime et percer final, Facile, Difficile, scène de possession, parties 2 et 3.
