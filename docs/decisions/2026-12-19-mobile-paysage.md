# Mobile en paysage : l'arène entière, les boutons sous la main (19-20 déc. 2026)

Demande de Kevin (19 déc. 22 h 49) : en paysage sur téléphone, combat plus grand, vie en haut, boutons de menu et de phases, bouton d'action qui invite à toucher.
Planche validée (20 déc. 1 h 26, « ok parfait ») : `docs/planches/mobile-paysage-v4.html`. Refusés : plein écran rogné (v1-v3, « on perd le charme du décor et l'impression que le boss dépasse du cadre »), boutons tout en haut (v1), bouton transparent (v1).

- Seuil : paysage bas (`max-height:520px`, paysage). PC et portrait inchangés. APK verrouillé en paysage (`sensorLandscape`, `android.yml`).
- Décor jamais rogné : l'arène 16:9 garde son cadre taillé et prend toute la hauteur, centrée.
- Sur le haut de l'arène : vie du Veilleur au-dessus du Veilleur, vie du boss au-dessus du boss, phases au centre. Menu et réglages en haut à droite.
- Menu met en pause ; le menu en combat propose Reprendre puis Réessayer (aussi sur PC). Plus de ligne Pause / Réessayer en paysage bas.
- Bouton d'action rond, plein, taillé, en bas à droite ; il s'enfonce à l'appui. Toucher l'arène agit partout, comme avant.
- Commun : `LB.LAND_T` / `LB.LAND_CSS` et `#mRetry` (`shared/js/28-ui.js`). Aucun chapitre touché.
- Suite voulue par Kevin : des décors plus larges, composés pour ce format, pour remplir l'écran sans rien rogner.
