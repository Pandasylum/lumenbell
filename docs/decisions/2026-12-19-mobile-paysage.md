# Mobile en paysage : le combat prend tout l'écran (19 déc. 2026)

Demande de Kevin (22 h 49) : en paysage sur téléphone, combat plein écran, vie en haut, boutons de menu, pause et phases ; bouton d'action transparent pour inviter à toucher.
Planche validée (23 h 28, « bouton à droite seul ») : `docs/planches/mobile-paysage.html`.

- Seuil : paysage bas (`max-height:520px`, paysage), le même que l'ancienne colonne de droite. PC et portrait inchangés.
- L'arène couvre l'écran ; le canvas garde son 16:9 et déborde en haut et en bas (3/4 de la part rognée en haut, sous le voile).
- En haut à gauche : vie du Veilleur puis du boss. En haut à droite : Pause, Réessayer, phases, Menu, réglages. Voile sombre léger derrière.
- Bouton d'action en bas à droite, transparent (plus net quand on appuie). Pas de bouton à gauche : il cachait le Veilleur. Toucher l'arène agit partout, comme avant.
- Commun : `LB.LAND_T` / `LB.LAND_CSS` (`shared/js/28-ui.js`), aucun chapitre touché. Hub non concerné.
