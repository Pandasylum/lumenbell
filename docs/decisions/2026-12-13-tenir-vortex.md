# Le tenir et son vortex (Chapitre III, phase III) · 13 déc. 2026

> Remplacé en partie le 23 déc. 2026 (`2026-12-23-c3-tenirs.md`) : relâché trop tôt, le dôme se brise.

Planche validée par Kevin le 13 déc. (« parfait ») : fichier projet `planches/c3-tenir-vortex.html`, sources `planches/src-c3-tenir/`. Réussite choisie : **Dissiper** (pas de renvoi au boss).

> 23 déc. 2026 : pour le dernier geste d’un sort, « Dissiper » est remplacé par la boule renvoyée dans la tête du boss (`2026-12-23-c3-sorts-gestes.md`).

## Règles validées
- Base commune inchangée : `LB.HERO_T.release` (appui refusé = rien ; tenir chargé à 0,25 s ; fatigue 3 / 2,5 / 2 s). Le visuel du sort porte le timing, aucune aide.
- Le vortex ne s'enclenche que pendant le maintien : dès que la tenue est chargée, et pas avant le début de la tenue du sort. Sans maintien, aucun vortex : le sort suit son chemin et frappe (1 PV, le dôme ne casse pas puisqu'il n'est pas levé).
- Les éléments du sort sont aspirés en spirale (un sens, trois bras) et se rangent proprement en une boule devant le Veilleur. Boule pleine (fenêtre de parade, `act × m` avant le contact) : elle se tasse, tremble, se fend et crépite ; c'est le signal, à l'image et au son.
- Relâcher dans la fenêtre : la boule éclate, le sort est dissipé ; un seul contre par série (inchangé).
- Lâcher trop tôt (pendant le vortex, avant la fenêtre) : le vortex se défait, la boule éclate sur le Veilleur, 1 PV, sans casse du dôme.
- Tenir trop longtemps ou fatigue : la boule retombe sur le dôme qui cède (`LB.domeCrush`, inchangé).

## En jeu (lot du 13 déc.)
- Les six sorts de la planche ont leurs éléments : la ronce (épines, la tige nue reste et casse au bon relâcher), la ronde (feuilles mortes), la vesse géante (spores, Difficile), l'essaim de lucioles (Difficile), la branche du Bois-racines (feuilles et écorce, la branche nue reste et casse), le brame (chaque rafale grossit la boule, la grande la remplit).
- Les autres tenues de la phase III (charge fleurie, rages, ultimes) ont le même vortex, avec leurs débris (poussière, écorce) qui n'existent que dans le vortex. Validé par Kevin le 13 déc. (« si c'est en adéquation, ça me va ») : même code que la planche (spirale, boule, fentes, quatre issues), seuls les éléments changent ; la planche prévoit déjà le cas d'un élément sans chemin propre.
- Les porteurs (villageois à repousser, en sort comme en rage) gardent leur règle : pas d'éléments à aspirer, comme les villageois des phases I et II.
- Son (fichiers existants, aucun nouveau) : souffle à la naissance du vortex, crépitement quand la boule est pleine, bruit du matériau du sort quand elle éclate (réussite ou trop tôt). L'appel du tenir au début de la tenue reste.
- Valeurs : aucune nouvelle valeur de jeu ; fenêtres, fatigue et charge viennent du bloc commun (C1 = référence). Durées du dessin dans la table `VT` (46-fx3.js).

## À valider par Kevin
- Phases I et II (villageois, Boule) : hors de ce lot, règle inchangée.
