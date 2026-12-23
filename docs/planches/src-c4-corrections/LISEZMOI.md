# Corrections du 23 décembre (retours de Kevin sur les planches gestes et sorts)
Codé le 23 déc. 2026 (phases I et III) : cette page ne se rebâtit plus sur le jeu, voir `docs/decisions/2026-12-23-c4-combat-p1-p3.md`.
`python3 src-c4-corrections/build.py ../.. c4-corrections.html` depuis `docs/planches` ; reprend scènes et matières de `../src-c4-sorts/`.
- `marche.js` (`RET`) : un Frère ne recule jamais face au Veilleur ; il se retourne, marche, refait face ; un seul demi-tour par Frère, aucun pour le premier (`RET.depart` : le Veilleur se remet en marche un peu plus tard) ; dans `roles`, la file se compte à partir du suivant pendant un combo, sinon le deuxième repart. Boule et mur : contact devant le Veilleur, saut qui passe par-dessus.
- `p3-gestes.js` : le feuillet pèse 0,6 s sur le dôme (vrai tenir, déjà codé avec les orbites).
- Au codage : impacts et fenêtres inchangés ; décaler les sons de la boule avec son nouveau départ ; phase II non reprise ici (à fondre avec les blessures, `PL4`).
- `RT.calme` : 1 s entre le début du combat et le premier geste (demande de Kevin, 18 h 12) ; vaut aussi à la reprise après une défaite.
