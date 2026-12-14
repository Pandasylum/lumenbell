# Retour visuel du parfait aux trois chapitres (14 déc. 2026)

Validé par Kevin sur la planche animée `planches/c-parfait.html` (projet, hors dépôt).

## Règle
- **Base commune** : l'arc de lumière plus grand (×1,25) et blanc, au même instant, aux trois chapitres.
- **Signature par élément**, toujours **au point d'impact** (sous la parade), jamais sur le Veilleur ni sa lanterne ; aplats nets, aucun halo ajouté.
  - C1, braise : étoile blanche, étincelles carrées de forge, une braise qui reste au sol (`pfFx` / `drawPfx`, 00-core.js ; table `PF_T`).
  - C2, eau : le cratère d'eau quitte les pieds et se pose sous le point d'impact (`WX.garde`), arc blanc en phases I et II aussi.
  - C3, sève et terre : gouttes de sève, mottes, sillon de racine (`seveParfait`, 40-draw.js ; `GUARD_FX.sap`).
- Esquive parfaite du C1 (phase II) : pas d'arc, la braise part du sol à l'endroit de la réception.
- Ligne « Parfaits » sur le tableau de fin du C1 (stats de phase et tableau de l'Épreuve), comme aux C2 et C3.
- Texte du C1 : « Blocage parfait / Esquive parfaite. Riposte ! » n'est dit (zone lecteur d'écran) que si la série est vraiment parfaite ; sinon rien.
