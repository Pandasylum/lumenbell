# Chapitre IV · journal

- Créé depuis `tools/modele-chapitre/` (`python3 tools/nouveau_chapitre.py`).
- 22 déc. 2026 · Base et phase I. Le monde avance (`S.f.cam`), le Veilleur reste à x 250. Chaque coup a son instant (`th`) ; l'allure est une suite de fondus (`F.m`), `camA(t)` prédit la place de la terrasse à l'impact : ne jamais changer l'allure sans passer par `allure()`.
- Une brèche ne s'ouvre qu'après un contre (`cede`), jamais posée d'avance : sinon des temps morts de plusieurs secondes.
- Bandes du décor : seule la part visible est copiée (`bande`). 2,8 Mpx et 18 Mo en phase I, 43 ms par image sur le serveur sans carte graphique (planche : 42,9 ms, 28,7 Mo). Pas mesuré sur le Redmi.
- En temps simulé (`horloge.js`), la scène du menu continue de tourner derrière le combat : mesurer avec `squelette.js`, pas avec le crochet `__lbTest`.
- 22 déc. 2026 · Mise à genoux : `b.gen` (0 debout, 1 à genoux) avance à vitesse bornée (`P1T.genou`), sinon le Frère saute d'une pose à l'autre en se relevant.
