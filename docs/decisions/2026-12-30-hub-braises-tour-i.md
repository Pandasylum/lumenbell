# Hub : braises d'accueil sur la tour I (30 déc. 2026)

**Problème (Kevin)** : les nouveaux joueurs touchent « Tutoriel », pas la tour I.
**Choix de Kevin** : pas d'assombrissement (refusé), pas de plaque ouverte (« trop brute »), pas de contour pointillé (« pas beau »). Sa idée : le contour du bouton « Entrer » apparaît quand l'étincelle touche la tour, et l'étincelle tape une fois de plus (4 au lieu de 3). Films validés (« parfait », 30 déc., 23 h 36 UTC) : `docs/planches/hub-braises-tour-i.html`.

**Codé** (`site/src/js/09-hub-braises.js`, réglages dans `BRAISES_T`) :
- 4 étincelles pour tout le monde (`VFX_T.spark.count`).
- Tant que la tour I n'a jamais été ouverte (`dejaCommence(1)`), chaque arrivée d'étincelle (la vraie, pas un temps) lance des braises qui jaillissent de la cloche, dessinent le contour du bouton « Entrer » avec le mot, puis montent et s'éteignent (3 s).
- Largeur de la plaque = largeur du mot (EN « Enter », FR « Entrer »), contour = `LB.FRAME_T.cut`.
- Rien ne bloque un appui : tour ou plaque ouvre la carte comme d'habitude ; l'effet s'arrête alors.
- Tours II à VII débloquées et jamais ouvertes (ajout de Kevin, 23 h 37 UTC) : même braise, sans plaque ni mot, en petite gerbe de 0,8 s à l'échelle de la tour visée (les lointaines sont petites). Une fois la tour ouverte, l'étincelle est celle d'avant.
- Mouvement réduit : rien (pas d'étincelle).

**Test** : `tests/hub-braises.js` (téléphone et PC).
**À valider par Kevin** : les gerbes des tours II à VII (film du vrai jeu) ; le décalage du contour sous la cloche (`place.k`).
