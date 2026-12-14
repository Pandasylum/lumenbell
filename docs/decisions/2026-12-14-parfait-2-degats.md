# Parfait, critique à 2 dégâts, fenêtres communes (14 déc. 2026)

Validé par Kevin le 14 déc. 2026. Valable dans les trois difficultés et les trois chapitres (code commun, le C1 fait foi).

## Vocabulaire
- **Parfait** : un blocage ou une esquive appuyé dans les 0,13 s qui précèdent l'impact (référence du genre : Lies of P, 130 à 155 ms).
- **Critique** : une série entière arrêtée en parfait (chaque blocage ou esquive de la série est parfait). Le critique n'existe que sur une série d'au moins un arrêt.

## Règles
- Le contre d'une série critique fait 2 dégâts au boss (`LB.hitDmg`, `LB.perfSeries`, `shared/js/18-boss-diff.js`), sinon 1. Un seul parfait dans une série ne suffit pas.
- Les dégâts s'arrêtent au PV d'une rage (et du dernier assaut) : jamais en dessous, aucune rage ne se saute (`LB.bossDmg`). Appliqué à tous les contres, y compris ceux de rage et le dernier coup.
- Fenêtre parfaite commune : 0,13 s en Facile, Normal et Difficile (avant : 24 % de la fenêtre, soit 0,16 / 0,08 / 0,048 s).
- Fenêtre de blocage et d'esquive en Difficile : 0,25 s (avant 0,200 s ; `LB.HERO_DIFF.hard.m` 0,6 → 0,75). Facile (0,666 s) et Normal (0,333 s) inchangés.

## Hauts faits (shared/js/31-feats.js)
- Compteur cumulé de parfaits (un parfait = un arrêt, pas un critique) : une cloche « Parfaits » à 4 paliers (25, 100, 250, 500).
- Neuf succès « 10 parfaits dans la même phase », Normal ou plus, un par phase des trois chapitres (essai de phase remis à zéro, faisables en réessayant). Un parfait compte même si le seuil de rage plafonne ses dégâts.
- Une poutre « Parfaits » ajoutée au carillon du hub (9 cloches, comme la limite d'une poutre) ; la cloche cumulative est sur la poutre Longue haleine.
- Palier de plus au cumulatif « Coups arrêtés » : 100, 500, 1 000, 2 500. Les cumulatifs liés au nombre de chapitres (flèches, Difficile, Épreuves) gardent un palier par chapitre : un palier de plus viendra avec le Chapitre IV.
- Textes et gravure (anneau et point) en proposition, à valider.
