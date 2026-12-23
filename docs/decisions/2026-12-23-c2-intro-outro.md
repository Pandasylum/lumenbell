# Intro et outro du Chapitre II, animées

Validé par Kevin le 23 décembre 2026 (« je valide tout », puis « tout me semble bien » après les retours sur la cloche et le cerf). Planches : `docs/planches/c2-intro.html`, `docs/planches/c2-outro.html` ; sources `docs/planches/src-c2-morts/`.

- Durées, coupes, textes, sons et titres inchangés : 33 s chacune.
- Intro : un pêcheur tire sa barque et la brume avale le Phare ; la lune se voile, il devient noir ; la mer reprend la rame ; une lumière traverse le beffroi ; le Veilleur arrive, plante son bâton, le vent se lève.
- Outro : le Veilleur arrive, le jour descend le Phare, une mouette se pose sur l'épave ; son ombre quitte la cloche et découvre le mot ; deux secousses, une Flèche perd sa pointe et s'éteint ; la lueur quitte la forêt, des racines avancent ; le Cerf du Chapitre III marche, s'arrête, ouvre les yeux.
- Plan de la cloche : la caméra recule vraiment, cloche et sable restent dans le même monde (retour de Kevin).

## Codé (23 décembre 2026)

- `83-cine-intro-gestes.js` et `83-cine-outro-gestes.js` ; les décors restent dans `83-cine-plans-*.js`.
- Le Cerf n'est pas recopié : `parts.txt` du Chapitre II assemble les fichiers mêmes du Chapitre III (`44-p3-boss.js`, `45-p3-corps.js`), enfermés dans `CERF3`. Seul le cerf est préparé, pendant le plan de la forêt. `tests/plan.js` lance donc aussi les tests du C2 quand ces fichiers changent.
- Le Veilleur de dos sait marcher et sa cape suit le vent (`shared/js/20-watcher.js`, options `pas`, `houle`, `pench`, `bat`, `vent`) ; sans elles, rien ne change.
- Écarts avec la planche : l'écume autour des débris est un ourlet continu au lieu de petites taches qui faisaient des pointillés ; plus d'anneaux autour de la rame.
- Temps par image (serveur) : intro 16 à 32 ms (avant 18 à 39), outro 19 à 27 ms (avant 15 à 20). Pas mesuré sur téléphone.
