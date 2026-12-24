# Tableau des temps des sorts (24 déc. 2026)
Demande de Kevin (23 déc.) : les sorts du C1 au C4 côte à côte, par phase et par difficulté, avec annonce, attaque et récupération. Il change une valeur, revoit le sort, un fil l'applique par une PR.

- La page : `docs/planches/timings.html`. Bouton « Copier mes changements » : le texte se colle dans un fil.
- Mesures dans le vrai jeu. Annonce : du premier signe au premier coup. Attaque : du premier au dernier coup, tenirs compris. Récupération : du dernier coup au premier signe du sort suivant, réussi ou raté.
- Appliquer un changement : la ligne donne la table et la clé ; recaler ensuite le dessin et le son du sort, comparer, tests de la phase, puis refaire la page.
- Refaire la page après tout changement de temps ou sort neuf : `node tools/timings/releve.js`, `construit.js`, `verifie.js chN` (essaie chaque − et + dans le jeu), puis `construit.js` encore. Un chapitre neuf : son adaptateur `tools/timings/chN.js` et ses ancres dans `page_chapitre.js`.
- Au C3 les coups tombent sur la musique : ils bougent par pulsation de 0,45 s.
