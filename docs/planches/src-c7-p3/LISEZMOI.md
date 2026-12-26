# C7 phase III, les sorts de l'Umbryn (planches)

`python3 build.py 1|2|3 [sortie.html]` construit `../c7-umbryn-partieN.html`. Rien n'est dans le jeu.
Lire d'abord `PLAN.md` (sorts, gestes, temps), puis `A-CORRIGER-AU-CODAGE.md` (petits défauts connus).

- `corps.js` : la salle, ses fils, sa main, la colonne d'ombre, le puits qui déborde. `matiere6.js` : ses matières, tirées de `LB.matiere`.
- `encre.js` : les ombres des géants (vrai dessin de `src-c7-communs/geants.js`) en encre noire et violette, bords qui s'effilochent, fin qui coule.
- `esprit.js` : ce que fait notre esprit, toujours pieds au sol. `temps.js` : les coups. `partieN.js` : les fiches. `loyal.js` : le Veilleur inconnu (partie 1).
- Le corps du Premier vient de `src-c7-p2/` (manteau, retouches) ; il ne se corrige que là.

Règles de la phase : partie 1, nos coups ne cassent que les fils, jamais le Premier ; partie 2, il se bat avec nous et l'Umbryn est blessé, ses plaies restent ouvertes.
