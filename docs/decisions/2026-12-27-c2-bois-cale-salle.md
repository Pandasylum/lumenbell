# C2 : la cale et la salle de la poulie dans un seul bois

Date : 27 décembre 2026. Statut : validé par Kevin.

- Trappe et poulie, prises comme modèles : « Parfait, faut regarder tout le décors sous cet oeil, hublot, petit anneau dans les coins ect... Y a pleins de détails à reprendre ».
- Les deux salles entières : « Aaaah, voilà, la ça commence a être top ».

## Ce qui change
- Pièces communes neuves dans `shared/js/` : `LB.bois` (planche, bout, bande de fer, clou, tige : veines, épaisseur, vraie perspective par quatre coins), `LB.objets` (corde, organeau, hublot, échelle, caisse, tonneau, glène, bague) et `LB.chaine` (maillons épais, préparée pour tous les chapitres, ici posée au seul C2, phases I et II).
- Phase II, la cale : bordé, membrures, plafond, trappe, plancher, hublots, hamac, échelle, caisses, tonneaux, crochets et chaînes. La trappe s'ouvre pour de vrai à l'entrée ; l'ancien battant est supprimé.
- Phase I, la salle : treuil, roue, poutre, chaînes, panneau du sol, rampe, organeaux, tonneau, porte.
- Entrée de la phase II : le plafond n'est plus dédoublé ni barré d'une bande sombre, et l'ombre du Veilleur ne le suit plus dans sa chute.

Aucun temps, aucune zone de touche, aucun texte ne change. Le Phare, le C6 et le C5 viendront dans une autre PR.

## Coût
Mesuré avec `tests/squelette.js ch2`, sur la même machine, avant puis après :
- phase I : 1,6 puis 1,7 Mpx recopiés par image, 1137 puis 1053 tracés, 8 Mo de calques inchangés ;
- phase II : 3,4 puis 3,5 Mpx, 771 puis 697 tracés, 26 puis 27 Mo de calques.
Temps par image : le même, aux variations de la machine près (21 à 28 ms en phase I, 28 à 34 ms en phase II). Pas essayé sur le Redmi.

## Écart connu relevé
`LB.chaine` reprend quelques lignes encore écrites sur place aux C6 et C7 (`tests/squelette-ecarts.json`) : la PR 727 les remplace par la pièce commune.

Planches : `docs/planches/c2-bois-cale.jpg` et `docs/planches/c2-bois-salle.jpg`.
