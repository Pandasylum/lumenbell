# Le passage du Phare à la Sans-Fond animé (Chapitre II, phase III)

Validé par Kevin le 23 décembre 2026 (« tout me semble bien »). Planche : `docs/planches/c2-passage-sans-fond.html` ; source `docs/planches/src-c2-morts/phare-passage.js`.

- 12 s, durée inchangée. Le Phare casse à la taille : la souche reste debout, la lanterne tombe avec la Sans-Fond dedans.
- Elle s'en arrache, hurle, grimpe sur la souche, puis arrache ses armes au récif une à une. Son nom ne s'affiche qu'à 10 s, une fois l'action finie.
- La caméra suit l'action ; la dernière image est celle du combat.

## Codé (23 décembre 2026)

- `86-cine-fond-naissance.js` (`FNA`, rendu par `DA4().NAI`) ; `CINE_PH.p2` ne garde que la rupture, l'heure du nom et les bandes.
- Écart avec la planche : le Veilleur recule à la rupture, se rapproche, sursaute et reprend sa place. La planche le montrait immobile par erreur. Reculs réduits pour qu'il reste dans le cadre.
- Sons recalés sur les nouveaux instants (`CSFX['3:p2']`), sans nouveau fichier.
- Instants : rupture 0,3 s, lanterne au sol 1,3 s, ça cogne 2,4 s, sortie 4,05 s, cri 4,35 s, armes de 5,6 à 9,7 s, défi 9,85 s, nom 10 s.
- Temps par image (serveur) : +7 à +14 ms, dont environ 8 pour la caméra qui bouge. Pas mesuré sur téléphone.
