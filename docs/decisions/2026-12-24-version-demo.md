# Version démo (itch.io, Steam)
Kevin, 24 décembre 2026.
- Une version à part : hub, Tutoriel, Chapitre I, puis la phase I du Chapitre II. Rien du reste du jeu dans ses fichiers (pour qu'elle ne puisse pas être débloquée).
- Elle s'arrête après la phase I du II, sur un écran qui propose d'acheter le jeu (formulation à valider : `docs/planches/demo-fin.html`). Lien de boutique réglable.
- Le dépôt reste public jusqu'à la fin du jeu.

Construite par `LB_DEMO=1 python3 build/build_site.py` dans `build/out/demo/` (retraits et contrôle : `build/demo.py`) ; `site/` ne change pas.
État : hub, Tutoriel et Chapitre I faits ; la phase I du II et l'écran de fin restent à faire.
