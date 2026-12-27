# Chapitre VII · journal

- Créé depuis `tools/modele-chapitre/` (`python3 tools/nouveau_chapitre.py`).
- 27 déc. 2026, phase I. Une salle attend son image : l'heure du jeu s'arrête tant qu'elle n'est pas là, un test en temps simulé doit donc laisser passer du temps réel. Un calque de géant rendu en plein combat donne une image vide (`drawImage` échoue) : tous servent à `p1` et partent au changement de salle. Les portraits se cuisent à l'ouverture de leur salle (55 Mo de moins).
- 27 déc. 2026, phase II, lot 1. `S.p.F` se lit comme sur la planche mais s'écrit au fil du combat : changer ses pas passe par `F.grand.relit(t)`, ses poses par `pose2`, sinon il saute. Les images du sommet sont prises à `IMAGES` (`prends`) : une autre phase qui range les siennes viderait le ciel.
