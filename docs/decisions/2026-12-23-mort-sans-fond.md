# La mort de la Sans-Fond (Chapitre II, fin de la phase III)

Validé par Kevin le 23 décembre 2026 (« tout me semble bien »). Planche : `docs/planches/c2-mort-sans-fond.html` ; source `docs/planches/src-c2-mort-sans-fond/`.

- 13,8 s au lieu de 12,3, puis le fondu et le plan de la cloche fêlée, inchangés.
- La foudre du Veilleur lui fait lâcher ses pièces, le coup de grâce la fend. Elle hurle, s'accroche au toit du Phare, la cloche cède sous son poids, elle tombe, rampe vers lui, lève un dernier bras. Ses yeux se ferment un à un, elle se rompt.
- La lumière volée monte au ciel et y reste : elle ne revient plus dans la lanterne (`docs/LORE.md`). Il reste une flaque d'encre et ses crocs, aussi sous la carte de fin.

## Codé (23 décembre 2026)

- `86-cine-fond-mort.js` (`FMO`, rendu par `DA4().MORT`). La simulation des bras avance avec la scène, deux pas par image : aucun calcul d'un bloc au départ.
- Instants (`MZ`) : éclairs de 0,5 à 1,8 s, coup de grâce 2,7, cri 2,92, elle s'accroche 3,75, la cloche cède 4,95, choc au sol 5,66, elle rampe 6,5 et 7,2, bras levé 7,75, il retombe 8,35, rupture 8,95, fêlure de la cloche 9,9, marche du Veilleur 11,5, fin 13,8. Sons recalés (`CSFX['3:out']`), aucun fichier nouveau.
- Écarts avec la planche, pour suivre les règles venues après elle : plus d'étoile aux impacts (lames ouvertes et éclats de carapace), les arcs qui la cernent ne se croisent plus au centre, de petites lueurs rondes au ciel au lieu d'étoiles à branches, le Veilleur jette son coup de tout son corps et ramène son bâton sans saut.
- Raccord avec le Glas : elle garde les fentes de ses blessures, ses yeux mi-clos et ses deux bras autour de la cloche, qu'elle lâche au premier éclair.
- La couronne qui pose l'anse sur la grande cloche est dans la pièce même : le combat l'a aussi.
- Temps par image (serveur) : 30 à 37 ms contre 17 à 40 avant, sans pic au départ. Pas mesuré sur téléphone.
