# Signature au lancement : un film (31 déc. 2026)

Kevin, après essai de l'exe 1.0.1 (panda saccadé, nom absent, son décalé) : « Fait un film pour ça », puis « ça pourra charger derrière en plus ».

Remplace la partie « Comment » de la section « Au lancement du jeu » de `2026-12-30-signature-pandasylum.md` et le worker de `2026-12-30-attentes-hub-carte.md`. La longue signature après la fin ne change pas.

- Film : la version courte validée (2,3 s, loquet), image et son ensemble, `site/src/depart/signature-courte.webm` (VP9 + Opus, lisibles sans codec propriétaire), posé dans `depart.html`.
- Élargie de 1920 à 2520x1080 en prolongeant son fond : pas de bandes sur un écran plus large que 16:9. Commande dans `depart-pre.html`.
- Il part une fois chargé en entier et la fenêtre à sa taille ; le Hub se prépare derrière ; on y passe à la vraie fin du film. Appui : passé. Illisible : le Hub, sans animation de secours.
- Mesuré (version PC, Electron sous Linux, sans carte son ni puce graphique) : processeur normal, 2 images perdues sur 138, film fini à 2,4 s ; ralenti 4x et 6x, les images continuent pendant les blocages du Hub, puis court noir avant le Hub. Pas mesuré sur le Redmi.
