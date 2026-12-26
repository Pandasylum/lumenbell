# Un seul dessin par matière, du Chapitre I au Chapitre VI (26 déc. 2026)

Demande de Kevin (14 h 04 UTC) : « je peux pas avoir des effets differents par chapitre ». Validé : feu et explosion (14 h 44, « effet de feu et d'explosion tres beau, on part sur ce modèle? »), vortex, glace, plante, foudre (15 h 25, « Tout les vortex ok, glace, plante, foudre ok »), vagues du C2 mélangées (15 h 29, « Oui, bien la »), poussière des C5 et C6 dans les effets communs (15 h 26, « tu mettras aussi les effets commun de la poussière C5 et du c6 »). Planche : `docs/planches/effets-communs.html`.

**Règle.** Une matière = un dessin, dans `shared/js/29-matiere.js` (`LB.matiere`), sur le modèle des explosions du C6. Un chapitre choisit son ton, jamais sa façon de dessiner. Aucun temps, dégât ni geste ne change.

**Lot 1 (fait).** Feu, souffle, explosion, poussière, fumée, éclats, étoile et rais des coups. Le coup porté (`LB.contre.coup`) est le même au C5 et au C6 qu'ailleurs ; les anciennes étoiles à pétales des coups disparaissent. Restent en pétales : le halo du Veilleur, la grande foudre et le rayon de la lanterne.
**Lot 2 (fait).** Eau (`29-matiere-eau.js` : vague, gerbe, coulée), glace et souffle froid (`-glace.js`), ronces (`-plante.js`), foudre (`-foudre.js`), boule du vortex (`-vortex.js`). Les dessins propres à chaque chapitre sont retirés. La règle du vortex ne change pas.
- Au C4, la mer de pages du Grand Blanc et la gerbe de son aileron restent en feuillets : ce n'est pas de l'eau.
- L'encre du C4 prend la gerbe commune, sombre et sans écume.
- Au C6, une flamme avalée par le vortex se fond dans la boule de feu ; cendre, os et pierre restent visibles.
- Au C2, les gouttes rondes des vagues deviennent des gouttes étirées dans leur course.

**Nappe à bords nets (demande de la Direction, 19 h 10 UTC, pour la montée du C7).** `LB.matiere.nappe` (`29-matiere-nappe.js`) : un corps de poussière, puis des morceaux nets (pétales, plaques de rouille, éclats de pierre) qui filent le long d'un trajet. Pas encore employée dans le jeu, pas encore vue par Kevin.

**Coût.** Voiles, petites flammes et images d'explosion sont cuits une fois et bornés (voir `shared/NOTES.md`). Pas encore mesuré sur téléphone.

**Images de référence.** 96 images des C1 à C4 changent, relues une à une (avant, après) : seuls le feu, la poussière, la fumée et l'éclat des coups diffèrent. Au C2, l'état du jeu a été comparé à 27 instants : identique.

**Souffle froid du C4.** Les haleines de la rage 1 (phase I) et les échardes des contres prennent le souffle de givre commun (`LB.matiere.bise`, `29-matiere-glace.js`) : vent, éclats, paillettes. Relu par la Direction le 26 déc., 19 h 31 UTC.

**Relecture de la Direction (26 déc., 18 h 24 UTC).** Les coups frappent au moins aussi fort qu'avant : cœur blanc, bord de feu, fumée légère et chaude. Le feu de Vharos passe par `LB.matiere.criniere` (langues de hauteurs différentes, cœur jaune). Le souffle reste un jet dirigé jusqu'à son front.

**Flammèches (demande de la Direction, 20 h 29 UTC).** Plus aucune goutte de feu cernée : `LB.matiere.flammeche` (tête claire, queue qui traîne, bord fondu) remplace les gouttes du vortex et des contres de feu du C3, les gouttes de fonte du C1 (`LB.fx.goutte`, corps du Colosse, fin de la phase II) et celles du C6. Le filet de feu du C3 reste noué à la mèche de la bougie, ne touche pas le visage et s'éteint sur place.
**Éclats de glace du C4.** `LB.matiere.eclats` garde la taille, la direction et le nombre voulus par chaque scène : la mort de la phase II envoie toujours ses grandes lames de glace vers l'écran.
**Images de référence, lot 2.** 66 images des C1 à C4 changent, relues une à une : eau, glace, plante, foudre, vortex, flammèches, rien d'autre. Les 26 images des flammèches (24 au C1, 2 au C3) sont validées par Kevin (26 déc., 21 h 08 UTC, « Oui, je valide », à la question « Valider les flammèches à la place des gouttes de feu ? », image avant et après à l'appui : `docs/planches/effets-communs-flammeches.jpg`).
