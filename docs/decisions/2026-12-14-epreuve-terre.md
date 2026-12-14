# Épreuve de la terre (C3) et soin complet des Épreuves (14 déc. 2026)

## 1. Épreuve de la terre
Le C3 avait un menu sans Épreuve (bouton vide, verrouillé). Elle existe maintenant, calquée sur l'Épreuve de l'eau (C2) : mêmes règles, même accès (bouton « Épreuve de la terre » du menu de chapitre, sous-menu Normal / Difficile avec record), mêmes valeurs communes (`LB.HERO_DIFF.trial`, `LB.BOSS_DIFF`, aucun override).
- Les trois phases d'affilée (souche puis cerf compris dans la phase III), 4 PV au départ, tous les PV rendus entre les phases, une chute ramène à la phase I (« Recommencer », même phrase de carte que le C2), frise des phases masquée, aide verrouillée, aucune pause de règle ajoutée.
- Pas d'apprentissage guidé du relâcher en Épreuve (le Promeneur qui attend, sa lueur) : c'est une aide, comme la mise en place forcée du faisceau en Épreuve au C2.
- Fin : pas d'outro ; carte « Victoire · Épreuve · Normal/Difficile » avec Temps, Coups reçus, Parfaits, Record (clés `lb-ch3-best-tn` / `-th`), comme au C2. La chute du cerf écrit `lb-ch3-end` (▶ Outro au menu) comme hors Épreuve.
- `TRIAL_OPEN=true` (ouverte pendant les tests, comme C1 et C2) ; `false` la ferme jusqu'à la vraie fin.
- Code : `S.dk` reste la difficulté de base (clé de toutes les tables), `S.key` celle du menu (`tn` / `th`). Temps, coups et parfaits sont portés d'une phase à l'autre.
- Textes : « Épreuve de la terre » (décision du 1er novembre) ; **anglais « Trial by Earth » provisoire**, calqué sur Trial by Fire / Water, à valider par le projet Lore.
- Hauts faits : l'Épreuve passe `trial:true` à `LB.feats.phase` ; « Passé par la terre », 3e palier d'« Une épreuve », « Sans une égratignure » et « La lanterne ne vacille pas » (défis chapitre entier) s'allument sur la chute du cerf en Épreuve ; « Toutes les cloches » peut maintenant s'allumer.

## 2. Décision de Kevin du 14 déc. : les Épreuves rendent toute la vie entre les phases
Remplace le +1 PV du 31 octobre (`docs/decisions/2026-10-31-engine-hero-states.md` § 6), dans les trois Épreuves (feu, eau, terre) : `LB.HERO_DIFF.trial = {hp:4, heal:true}` (`LB.healFor`). Le reste ne change pas (4 PV au départ, une mort ramène à la phase I).
- Note du menu (texte commun) : « Tu récupères toute ta vie entre les phases. » / « You recover all your life between phases. » : **proposition à valider** (remplace « Tu récupères 1 PV entre les phases. »).
- Tests mis à jour : `tests/trial.js`, `tests/input.js` ; nouveau `tests/ch3-trial.js` (lancé dans le job commun).
