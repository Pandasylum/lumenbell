# 2027-01-01 · Dans un combo, un sort à la fois, partout le même enchaînement

Kevin, 1er janvier : « Bug : des fouets invisibles et qui enchaînent directement sur un autre sort sans pause », « je reçois la vague et une boule en même temps », « faut que ça soit général », puis : « Pourquoi 4s, si un combo n'est pas fini, le contre devrait pas se jouer, mais s'enchaîne de manière fluide non ? »

- Le premier signe d'un sort vient après le dernier coup du précédent (environ 0,3 s), jamais avant. Règle : `LB.combo.apres`, `LB.combo.SOUFFLE`.
- Au milieu d'un combo, pas de contre : une boule renvoyée quitte le Veilleur, reste dessinée jusqu'au boss, et le sort suivant s'annonce pendant son vol. Le contre complet vient après le dernier sort.
- Deux coups ne touchent jamais en même temps ; un sort ou une boule ne disparaît pas.
- Fouet invisible : après un fouet contré il restait caché jusqu'au contre suivant ; dans un combo, le sort suivant le coupait.
- C2, C3, C4 modifiés. C5, C6, C7 respectaient déjà la règle (contrôle, sans les toucher). C1 : pas de combo. Rages et derniers assauts : inchangés.
- C4 : la règle remplace, entre deux sorts d'un combo, l'enchaînement serré du 24 déc. (`2026-12-24-rythme-commun.md`) ; les coups d'un même sort ne bougent pas.
- Écarts restants, dus aux animations : C3 suit la pulsation de 0,45 s ; au C7 le sort rentre sa main avant le suivant (0,6 à 0,7 s) ; au C6, phase II, un sort met jusqu'à 1 s à se retirer.
- Contrôle : `tests/enchainements.js` (C2 à C7).
