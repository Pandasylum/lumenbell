# C5 : cinématiques validées (24 déc. 2026)

Kevin, 24 déc. 2026, 16 h 51 UTC : « parfait, valide c5-cines et c5-intro-outro (eveil geant est déjà dans cines) ».

- `docs/planches/c5-cines.html` : les sept scènes de phase (entrées, fins, passage). `docs/planches/c5-intro-outro.html` : cinq plans d'intro, six plans d'outro. Ce sont les références pour le codage.
- Validés avec elles : les choix marqués « Proposé » jusque-là, et les musiques posées sur les scènes, dont fin I (33,9 s), fin II (19,4 s) et l'outro à 50,4 s.
- Un objet couché au sol a une tranche, une ombre et un appui (la grande chaîne, `ferSol` dans `src-c5-cines/eveil.js`).
- La page de l'éveil seul est retirée : la scène est dans `c5-cines.html`.
- Reste au codage : cuire les décors en calques (30 à 160 ms par image sur serveur, jamais mesuré sur téléphone) ; reprendre la hauteur du nom du boss.
