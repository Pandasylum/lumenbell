# Version démo (itch.io, Steam)
Kevin, 24 décembre 2026.
- Une version à part : hub, Tutoriel, Chapitre I, puis la phase I du Chapitre II. Rien du reste du jeu dans ses fichiers (pour qu'elle ne puisse pas être débloquée).
- Elle s'arrête après la phase I du II, sur un écran qui propose d'acheter le jeu (formulation B validée par Kevin, `docs/planches/demo-fin.html` : « La Voix s’est tue. La veille continue. » / « La suite du chemin est dans le jeu complet. » / « Acheter le jeu » / « Revenir aux tours » ; anglais : « The Voice is silent. The watch goes on. » / « The rest of the road is in the full game. » / « Buy the game » / « Back to the towers »). Lien de boutique réglable.
- Le dépôt reste public jusqu'à la fin du jeu.

Construite par `LB_DEMO=1 python3 build/build_site.py` dans `build/out/demo/` (retraits et contrôle : `build/demo.py`) ; `site/` ne change pas.
État : hub, Tutoriel, Chapitre I, phase I du II et écran de fin faits. Lien de la boutique : `LB_DEMO_BOUTIQUE=<adresse>` au build (vide : le bouton « Acheter le jeu » ne fait rien, le build le dit).

Chapitre II : les sources ne changent pas. Au build de la démo, `build/demo-c2/coupe.mjs` retire les fichiers des phases II et III et de l'outro, puis tout ce que la Voix n'appelle plus (code, dessins, textes) ; leurs sons partent aussi. Le contrôle fait échouer le build s'il en reste.
- L'ombre du Phare (menu) et celle du Sans-nom (intro) y sont deux images noires (`tools/demo-cuire.js`, à relancer si le build le demande).
- L'Épreuve de l'eau reste fermée (elle enchaîne les trois phases), les hauts faits des phases II et III n'y sont pas, ni la leçon « tenir » du Tutoriel (sa scène montre les récifs et le Phare).
