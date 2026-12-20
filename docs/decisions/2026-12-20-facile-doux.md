# Facile plus doux (20 déc. 2026)

Retour joueurs : le Facile est trop dur dès le début du Chapitre I. Kevin : « facile mais avec un peu de challenge ».

Validé par Kevin (20 déc., ~1 h), commun aux trois chapitres :
1. Récupération du Veilleur en Facile : 0,7 s → 0,5 s (`LB.HERO_DIFF.easy.rm` = 0,72, `shared/js/16-hero.js`). Une erreur coûte moins ; la fenêtre ×2 et les 6 PV restent.
2. Tenir avant fatigue (relâcher, C2-C3) en Facile : 3 s → 4 s (`LB.HERO_T.release.fatigue.easy`).
3. Aide visuelle proposée sur la carte de défaite à chaque défaite tant qu'elle est éteinte, en Facile et en Normal (avant : 3e défaite en Facile). Toujours verrouillée en Difficile et en Épreuve (`LB.help.defeat`, `shared/js/28-ui.js`).

Rejeté : boss P1-P2 à 6 PV en Facile (restent 8). Les PV du Veilleur sont déjà rendus en entier à chaque phase (aucun soin à ajouter).
Rythme interne des attaques inchangé (règle 7).

Ajouts validés par Kevin (20 déc., 1 h 02 et 1 h 04), Facile seul, même rythme que le Normal, moins de coups à la file :
- C2 Phare (`PHARE_DIFF.easy`) : anneaux 3 → 2, tempête de cloches 3 → 2, pluie de clochettes 6 → 4, onde sonore 3-4 → 2-3.
- C3 égarés : rage 1, épines 4 → 3 ; ultime 7 → 5 éléments (épine et rose retirées).
- C3 chef : étreinte 3 → 2 coups ; Double Ramure 3 → 2 sorts (fouet, boule).
- C3 souche : vesse 3 → 2 ; dernier assaut, racines 3 → 2 (`ults.easy`).
- C3 cerf : lucioles 3 → 2 ; dernier assaut, rafales 5 → 3 (`ultc.easy`).
C1, Voix et Ancien : déjà allégés, inchangés.
