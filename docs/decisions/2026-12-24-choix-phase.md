# Phases à débloquer et choix de la phase au menu (24 décembre 2026)

Demandé puis validé par Kevin sur planche jouable (`docs/planches/phases-menu.html`, 16 h 05). Vaut pour tous les chapitres. Remplace « les trois phases sont ouvertes dès le départ ».

- La phase II s'ouvre quand la phase I est battue, la phase III quand la phase II l'est. Battre une phase dans une difficulté l'ouvre aussi dans les plus faciles, jamais dans les plus dures. Une phase battue en Épreuve compte (Normal ou Difficile, selon l'Épreuve) ; l'Épreuve elle-même ne change pas.
- Choisir Facile, Normal ou Difficile ouvre un menu des phases, sur le modèle de celui de l'Épreuve, avec « Retour » (aussi Échap, et B à la manette). La phase ouverte la plus avancée est choisie d'avance. Refusé : une ligne de boutons de phase sous les difficultés.
- Phase fermée : cadenas dessiné et « À débloquer » ; en combat, le cadenas prend la place du chiffre. L'Épreuve fermée prend le même cadenas (l'emoji disparaît). Phase ouverte : le nom qu'elle a déjà dans le jeu.
- Une phase II ou III choisie au menu part sans l'intro du chapitre ; son entrée se joue comme avant.
- Anciennes sauvegardes : toute phase déjà atteinte reste ouverte dans les trois difficultés (l'ancienne sauvegarde ne disait pas laquelle).
- Version d'essai (APK et .exe, `LB_ESSAI=1`) : tout est ouvert, tours, phases et Épreuve. Un réglage de plus, « Tout ouvert » Oui / Non ; sur Non, les verrous d'un joueur. La progression n'est jamais modifiée. Rien de tout cela n'est dans le jeu publié : `shared/essai/essai.js` n'entre que dans ce build.

Code : `shared/js/19-phases.js` (`LB.phases`), `LB.menu` et `LB.hud.verrous` (`28-ui.js`), `CHAPTER.lieux(n)` dans chaque chapitre. Contrôle : `tests/phases.js`.
