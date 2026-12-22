# Veilleur : passage d'une pose à l'autre (lot 4 VFX)

Validé par Kevin le 18 déc. 2026 sur la planche `docs/archive/planches/veilleur-vfx.html` (vrai Chapitre I, Avant / Après / Ralenti).

- À chaque changement de pose, le Veilleur part de sa dernière image et rejoint la nouvelle (`LB.WATCHER_T.anim.to`) : court vers ce que le geste déclenche (garde, esquive, riposte, coup reçu : 0,06 à 0,07 s), plus long vers le repos (0,3 s). Saut des pieds de plus de 60 px = coupe de plan, sans glissé.
- Le bâton tourne autour de la main pendant le glissé, sans se raccourcir ; la main reste dessus.
- Coup reçu : recul, buste et tête rejetés, cape soulevée, lanterne qui bat puis se calme (`anim.hurt`).
- Inertie de la lanterne : elle penche quand le bras va vite, puis revient (`anim.swing`).
- Tête et habit inchangés ; aucune durée de combat touchée ; rien en mouvement réduit.
- Retour de Kevin pendant la validation : en P3 du C1, le Veilleur marchait encore sur place une fois arrivé. Il marche maintenant jusqu'à sa place (`P3_IN.walk`, 1,7 s) puis se tient au repos.
