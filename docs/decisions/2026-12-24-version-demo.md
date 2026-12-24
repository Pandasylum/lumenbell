# Version démo (itch.io, Steam)
Kevin, 24 décembre 2026.
- Une version à part : hub, Tutoriel, Chapitre I, puis la phase I du Chapitre II. Rien du reste du jeu dans ses fichiers (pour qu'elle ne puisse pas être débloquée).
- Elle s'arrête après la phase I du II, sur un écran qui propose d'acheter le jeu (formulation B validée par Kevin, `docs/planches/demo-fin.html` : « La Voix s’est tue. La veille continue. » / « La suite du chemin est dans le jeu complet. » / « Acheter le jeu » / « Revenir aux tours » ; anglais : « The Voice is silent. The watch goes on. » / « The rest of the road is in the full game. » / « Buy the game » / « Back to the towers »). Lien de boutique réglable.
- Le dépôt reste public jusqu'à la fin du jeu.

Construite par `LB_DEMO=1 python3 build/build_site.py` dans `build/out/demo/` (retraits et contrôle : `build/demo.py`) ; `site/` ne change pas.
État : hub, Tutoriel et Chapitre I faits ; la phase I du II et l'écran de fin restent à faire.
