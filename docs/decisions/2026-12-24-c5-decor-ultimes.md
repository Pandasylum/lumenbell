# C5 : le décor garde la marque des ultimes (24 déc. 2026)

Demande de Kevin (21 h 41 UTC) : « Quand l'ultime fait une énorme animation qui peut détruire le décor, le marquer visuellement. » Lu comme une règle pour tous les chapitres.

Validé par Kevin le 25 déc. 2026 (carte « Oui, tout le C5 »), sur les planches de sorts du C5 :
- Phase I : la salle a brûlé. Mur de l'alcôve et dune noircis en langues de feu, dalles fendues et soulevées, un reste de braise dans les joints, tabouret calciné. Cela reste pendant toute la scène de fin.
- Phase II : inchangé, c'était déjà fait. La verrière reste brisée, le verre et les pierres restent au sol.
- Phase III : la chambre a éclaté. Baies soufflées, mur percé entre deux baies, verre de la grande lanterne crevé et deux de ses rayons tombés, étagère arrachée et livres au sol, dalles dressées. Le lit, l'ami et sa petite lanterne n'ont rien. Cela reste pendant toute la scène de fin.

Règles tenues :
- Une fente suit les vrais joints du mur et des dalles, ou casse une dalle d'une arête à l'autre ; elle ne passe jamais sur l'arc d'une baie. Les veines de braise de la phase I, sur les dalles, ont été recalées de la même façon.
- Un ultime manqué ne casse rien.
- Temps des sorts et cinématiques inchangés.

Sources : `docs/planches/src-c5-decors/d1.js` (`o.feu`), `d3.js` (5e argument de `arriere`), `d5.js` (`fente`, `fendre`, `fendue`, `dresse`). Dans une cinématique : `decor: () => ({feu: 1})` en phase I, `abime: 1` en phase III.
