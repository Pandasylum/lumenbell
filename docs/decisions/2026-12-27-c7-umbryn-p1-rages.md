# C7, phase III, lot 2 : les rages et l'ultime de l'Umbryn, première partie (27 décembre 2026)

La première partie de la phase III se joue jusqu'au bout, d'après la planche validée `docs/planches/c7-umbryn-partie1.html`. Kevin, 27 décembre : « Oublie pas, de beau contre animé avec l'esprit, c'est le pivot de la puissance », « Tu fusionnes code et garde en question que ce qui est bloquant », « Cooode ». Tour VII toujours fermée.

## Appliqué (déjà décidé)
- Rage 1, rage 2 (Difficile seulement) et ultime : gestes, temps et dessin de la planche. Seuils communs (`LB.rageState`), comme pour les autres boss.
- Nos contres ne cassent que des fils, jamais le Premier. L'esprit garde les pieds au sol.
- L'ultime finit sur un percer : une flèche tranche le nœud, tous les fils claquent en cascade.
- Le nœud suit la règle commune du percer (C6, le Premier) : ouvert 1,2 s en Facile, 0,9 s ailleurs ; manqué, ni PV perdu, ni contre, l'ultime repart.
- Un raté coûte 1 PV. La rage va au bout, sans contre, puis repart sans son cri, comme chez le Premier.

## Nouveau dessin : le contre de la main du puits
Il était sans geste de l'esprit. La flèche partie de la lanterne cloue la paume, qui tremble au bout de ses fils ; l'esprit se dresse derrière nous et fauche les fils en deux croissants de lumière ; la main lâche, retombe au puits, le Premier est reposé. Dessiné dans la planche, puis fabriqué dans le jeu.

## Proposé, à valider en jouant
- À l'ultime, si un geste a déjà été raté, le nœud ne se forme pas et l'ultime repart.
- À l'ultime, il redescend des fils neufs à la place des cassés, sauf deux.

## Corrigé au passage
- Une rage avec un raté, puis un marteler réussi, pouvait ne jamais repartir.
- Téléphone : la lueur et le rayon étaient coupés net sur le bord gauche. La vague laissait des dalles noires au sol.

## Pas fait
Facile et Difficile (ils jouent les sorts du Normal, avec leurs PV et leurs rages), scène de possession, parties 2 et 3. La vague de l'ultime emploie encore `ctx.filter` (défaut 9 de `docs/planches/src-c7-p3/A-CORRIGER-AU-CODAGE.md`) : à essayer sur le Redmi.
