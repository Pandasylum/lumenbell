# 2026-12-01 · Chapitre II, Phare Noyé : grand final de la nuit en morse

Branche `c2/grand-sort-mer`. Décision validée par Kevin : la rage « Morse » (rage 2, Difficile ; appelée « nuit en morse » dans la demande) n'était pas assez impressionnante pour une fin de phase. Les signaux restent tels quels ; un grand final est ajouté après le dernier.

## Le final (un seul geste, qui sort du boss)
1. Après le dernier signal, tout s'éteint : voile de nuit, lanternes éteintes, silence (rien ne se passe pendant une seconde, aucun son nouveau).
2. Le Phare se dresse de toute sa hauteur hors de l'eau (remous et anneaux d'écume à son pied).
3. Sa lampe s'ouvre : un seul faisceau géant balaie la mer de droite à gauche ; l'eau se fend sur son passage (fond sombre, deux parois d'eau, embruns).
4. Le Veilleur contre ce coup (une tenue) ; à l'impact du contre, la lumière revient d'un bloc. Le Phare retombe ensuite dans l'eau.
- Aucun mot à l'écran, aucune aide visuelle ajoutée (l'aide de tenue du jeu reste celle qui existe pour tous les sorts à tenir).

## Règles
- Une menace `fin` à tenir, réelle, ajoutée à la fin de `morse()` (64-prologue.js) ; table `BEACON_FX.morse.fin` (40-boss-drowned-beacon.js) : obscurité 1 s, dressage 1,6 s, ouverture de la lampe 0,6 s, balayage 3,4 s, retombée à 6,6 s, pause 0,5 s. Mêmes valeurs en Facile, Normal et Difficile (aucun réglage de difficulté), multipliées par `f` comme les autres sorts.
- Fenêtre de tenue : la largeur du Veilleur sur le balayage, soit 0,6 s (`holdNeed`, qui intègre le balayage). Dégâts, récupération, contre : ceux du jeu ; contre = celui du Morse, inchangé (charge, apothéose, grande foudre sur la tour).
- Place de l'attaque inchangée : rage 2 du Phare (forme I), Difficile. Aucun fichier de `shared/` touché.

## Bande manquante (corrigée)
- Cause : les voiles plein cadre dessinés avec la tour (nuit, charge et apothéose des contres de rage) étaient des rectangles à 20-30 px de marge dans un repère décalé de +74 px en x et +38 px en y (position de la tour, sol du jeu), puis secoué : une bande restait à gauche et en haut. Ce n'est ni un zoom ni une caméra.
- Correctif : ces quatre rectangles sont plein cadre (marge 600 px, constante `PLEIN` de 41-beacon-da.js). Noirceur, rythme et dessin inchangés. Vérifié sur capture avec tremblement fort (quatre bords couverts).

## Écarts et limites
- Pas de nouveau son : le « silence » est l'absence d'effet pendant la seconde d'obscurité.
- Le Phare se dresse par un étirement de son dessin (x 1,06, y 1,2 autour de sa base) : les pièces du jeu ne sont pas modifiées.
- Tests : smoke C2 et `keys.js` seuls. Aucun test ne joue le final ; contrôle sur captures, à confirmer sur l'aperçu.
