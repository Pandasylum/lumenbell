# DA : le Chapitre I fait foi pour le rendu, partout (7 déc. 2026)

Demande de Kevin : le décor du C3 s'écartait de la DA du C1 (dégradés lisses, pas de pinceau, pas de paliers de tons ni de liseré, palette saturée et halos, plans peu distincts, sol sans matière, fixe non pré-rendu) ; certains endroits du C2 aussi ; idem pour les sorts et les contres. « Je ne veux plus répéter la règle. »

## Décision
- Le rendu du C1 fait foi pour décors, sorts, contres, boss et cinématiques de tous les chapitres. Règle écrite dans `CLAUDE.md` (section « DA »), critères vérifiables et fichiers de référence dans `docs/DA-REGLES.md`.
- Charte du 27 nov. (`2026-11-27-charte-graphique.md`) inchangée ; cette décision la rend opposable à chaque session.
- Garde-fou CI : `tests/da-static.js` + `tests/da-baseline.json` (cliquet). Compte les halos par fichier de chapitre (pas les dégradés : le C1 en emploie) ; échec si un fichier dépasse son plafond ou si un nouveau fichier en contient. Les plafonds baissent (`--update`), ne montent que par une décision. Il ne juge pas le rendu.
- Références validées par Kevin (salle des miroirs actuelle du C2, décor A19, planches C3) : elles gagnent en cas de doute. Retour de Kevin du 7 déc. : la salle des miroirs actuelle lui plaît ; mes critères trop stricts (dégradés interdits) sont corrigés.
- Recensement du C2 : `docs/AUDIT-DA-C2.md` (salle des miroirs conforme ; sorts et contres à comparer à l'œil). Aucune correction visuelle faite : planche validée d'abord, un lot par session, modèle de visuel sur accord de Kevin.

## Limites
Le cliquet fige l'existant, il n'améliore rien : retirer des dégradés ou des halos se fait lors des lots visuels, qui abaissent alors les plafonds.
