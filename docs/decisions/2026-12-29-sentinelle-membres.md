# C4 phase II : la Sentinelle rhabillée (jambes, bras, armure, blessures)

Statut : validée par Kevin le 29 décembre 2026, 12 h 47 UTC : « Sentinelle OK : juste les mains sur l'épée pendant les mouvement à revoir ». Mains reprises ensuite dans les douze gestes : « ça me semble bon », 12 h 57 UTC (`docs/planches/c4-sentinelle-mains.jpg`). Dessin seul : aucun temps, geste, PV ni zone touchée changé.
Planche : `docs/planches/c4-sentinelle-membres.jpg` (repos dans le jeu, gros plans, estoc, grand coup, blessure 2, mort).

- Ses demandes, 29 décembre : « pas fan de la sentinelle (la position des bras pas imagénique) », « il a vraiment de soucis de mobilité : tema les genoux de B », « Puis B la fissure dégueulasse jamais reprise », « ça a été fait 4 fois et ça recommence 😐 Bon, bah on refait ».
- Jambes et fissure du tibia : « oui », 11 h 19 UTC. Grande taille : « bras disparu ? », 11 h 18 UTC, bras refaits.
- Habillage : « de toute façon, ce sentinelle était très loin de la qualité DA que je cherche » ; « trop prochache de la désenchainé » ; « la couronne ne me plait pas, c'est pas un roi » (12 h 09) ; « manque la cote de mail au niveau des jambes, c'était cool » (12 h 10) ; « une belle mail, pas un truc moche. Les couide, les insertions sont moches » (12 h 11) ; « regarde aussi l'épée, effet de glace pas beau ».

## La règle
- C'est un garde de tour, pas un roi : heaume droit au dessus plat, longue vue, arête forgée ; ni couronne, ni créneaux, ni cristaux sur la tête. Longues spallières à cinq lames, jamais les pièces de la Désenchaînée.
- L'acier vient de `LB.forge` (`shared/js/33-forge.js`) : tons posés, ombres franches, reflet cassé par endroits, jamais un liseré qui fait le tour. La Désenchaînée garde sa copie (écart noté dans `tests/squelette-ecarts.json`) : la brancher changerait ses pixels.
- La maille est faite anneau par anneau, en plis, bord mangé ; la jupe suit le bassin avec un léger retard (`cotte`). Coude : une lame par os, la coque à pivot, la maille dans le creux. Genouillère commune aux deux jambes (`genouP`).
- Le drap tient aux épaules quelle que soit la pose. Au grand coup, les mains pressent devant le torse ; la pointe de la lame n'a pas bougé.
- Les ombres du sort « ombre » sont sa vraie silhouette (`SE4.ombre`), plus un dessin à part.
- Épaule arrachée : un pan de maille la relie au plastron.
- Les jambes portent : pieds écartés (`PIED`), genou dans l'axe de son pied, celle qui reçoit le poids plie, l'autre se tend. Le bassin tourne moins que le buste (`TAILLE`).
- Les mains ne se croisent plus sur la poitrine : estoc et balayage partent de la hanche, la garde haute passe au-dessus de l'épaule. Une main peut quitter l'épée (`L`, `M` d'une pose).
- L'épaulière est une coque : sa seule ouverture est son bord doré, le bras en sort toujours. Bras levé, la coque entière pivote avec lui et ses glaçons pendent droit. La garde haute se tient au-dessus de l'épaule du fond, coude dehors. Un bras ne s'allonge jamais : main trop loin, l'épaule avance.
- Deux dessins, jamais l'un pour l'autre : `joint`, la rainure entre deux lames de l'armure ; `breche`, la tôle qui a cédé (vide, tranche, lèvres pliées, gel qui en sort).
- Une fissure se peint dans la pièce qu'elle ouvre. Celle du tibia était peinte sur le buste : elle flottait devant la jambe.
- La lueur de sa mort passe par les brèches de sa poitrine, plus à côté.
- Les mains : la fusée est assez longue pour deux poings, celui de devant juste sous la garde, celui du fond au talon (`PRISE`). Chacun garde sa place, seul ou à deux. Le dos de la main suit l'avant-bras (`prend`) ; une main qui a lâché passe derrière la lame, jamais dessus.
