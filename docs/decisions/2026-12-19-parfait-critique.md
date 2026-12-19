# Parfait et critique lisibles (19 déc. 2026)

Demande de Kevin : on doit comprendre qu'on a fait un parfait, puis pourquoi le boss perd 2 PV. Planche `docs/planches/parfait-critique.html` validée (« bien faire ressentir la diff quand c'est un parfait, le reste est excellent »).

Aucune règle ne change : fenêtre du parfait 0,13 s, critique = toute la série en parfaits = 2 PV. Aucun mot à l'écran, rien sur le Veilleur ni sa lanterne. Tout est montré et sonné (malentendants : l'image suffit).

- Parfait : arrêt sur image plus long qu'à un arrêt simple (0,16 s), caméra resserrée d'un coup sec, grande étoile blanche à rayons au point d'impact, tintement clair.
- L'étoile laisse un éclat blanc gardé en l'air. Chaque parfait de la série ajoute un éclat et sonne une note plus haut.
- Série rompue (arrêt hors fenêtre, coup reçu) : les éclats ternissent et tombent.
- Critique : au contre, les éclats filent sur le boss et frappent une seconde fois (0,2 s après). Deux cases du HUD tombent l'une après l'autre, la cloche sonne.
- La leçon (premier bloquer du C1, Promeneur du C3) ne compte jamais comme parfait : pas de critique offert.

Commun : `LB.parfait` (`shared/js/29-parfait.js`, réglages `LB.parfait.T`), branché aux trois chapitres. Sons : `tintement-c1` et `cloche-c1` (C1), `clochette` et `cloche` (C2, C3), déjà dans le jeu ; l'ancienne couche « clochette » du parfait (C2, C3) est retirée.
