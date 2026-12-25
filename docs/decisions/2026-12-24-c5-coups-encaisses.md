# C5 : le boss encaisse chaque contre (24 déc. 2026)

Kevin, 18 h 18 UTC : « Vérifie que les boss ont bien des sensations de dégâts avec les contres, normalement oui pour C1 à C4 ». Modèle : le C2, « les animations sur le boss, quand je contre, sa micro vie ».

Constat sur les planches du C5 : le corps bougeait à peine, une grande étoile et un nuage de cendre le cachaient, et l'éclair des rages l'effaçait pendant une demi-seconde.

Validé par Kevin le 25 déc. 2026 (carte « Oui, tout le C5 »), sur `c5-p1-sorts.html`, `c5-p2-sorts.html`, `c5-p3-sorts.html` :
- à chaque coup, le corps part avec lui, la tête fouette, les bras s'ouvrent, les genoux cèdent, puis il se reprend en 1,2 s ;
- la matière casse : éclats d'acier et lumière qui court dans la plaque pour le géant, morceaux de drap pour L'Argenté (jamais de fente sur un homme), cendre qui tombe des épaules ;
- quatre forces : arme bloquée 0,4, coup simple ou boule dans la tête 1, rage 1,5, ultime 1,9 ;
- pendant le grand éclair, le corps passe devant le voile : on le voit se tordre ;
- étoile du coup plus petite et plus brève, nuages réduits.

L'idée des contres et les temps n'ont pas changé. Les cinématiques validées ne changent pas (`CHOCS.on = 0`).

Réglages : `FORCE`, `encaisseV`, `encaisseG`, `debris`, `dansEclair` dans `docs/planches/src-c5-p1/jeu.js`. Au codage : mesurer `dansEclair` sur téléphone, le corps y est dessiné deux fois.
