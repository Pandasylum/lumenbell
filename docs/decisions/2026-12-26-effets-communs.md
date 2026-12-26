# Un seul dessin par matière, du Chapitre I au Chapitre VI (26 déc. 2026)

Demande de Kevin (14 h 04 UTC) : « je peux pas avoir des effets differents par chapitre ». Validé : feu et explosion (14 h 44, « effet de feu et d'explosion tres beau, on part sur ce modèle? »), vortex, glace, plante, foudre (15 h 25, « Tout les vortex ok, glace, plante, foudre ok »), vagues du C2 mélangées (15 h 29), poussière des C5 et C6 dans les effets communs (15 h 26, « tu mettras aussi les effets commun de la poussière C5 et du c6 »). Planche : `docs/planches/effets-communs.html`.

**Règle.** Une matière = un dessin, dans `shared/js/29-matiere.js` (`LB.matiere`), sur le modèle des explosions du C6. Un chapitre choisit son ton, jamais sa façon de dessiner. Aucun temps, dégât ni geste ne change.

**Lot 1 (fait).** Feu, souffle, explosion, poussière, fumée, éclats, étoile et rais des coups. Le coup porté (`LB.contre.coup`) est le même au C5 et au C6 qu'ailleurs ; les anciennes étoiles à pétales des coups disparaissent. Restent en pétales : le halo du Veilleur, la grande foudre et le rayon de la lanterne.
**Lot 2 (à faire).** Eau, glace, plante, foudre, dessin du vortex.

**Coût.** Voiles, petites flammes et images d'explosion sont cuits une fois et bornés (voir `shared/NOTES.md`). Pas encore mesuré sur téléphone.

**Images de référence.** 96 images des C1 à C4 changent, relues une à une (avant, après) : seuls le feu, la poussière, la fumée et l'éclat des coups diffèrent. Au C2, l'état du jeu a été comparé à 27 instants : identique.

**Souffle froid du C4.** Les haleines de la rage 1 (phase I) et les échardes des contres prennent le souffle de givre commun (`LB.matiere.bise`, `29-matiere-glace.js`) : vent, éclats, paillettes. Relu par la Direction le 26 déc., 19 h 31 UTC.

**Relecture de la Direction (26 déc., 18 h 24 UTC).** Les coups frappent au moins aussi fort qu'avant : cœur blanc, bord de feu, fumée légère et chaude. Le feu de Vharos passe par `LB.matiere.criniere` (langues de hauteurs différentes, cœur jaune). Le souffle reste un jet dirigé jusqu'à son front.
