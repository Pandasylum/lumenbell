# Version PC (.exe) d'essai (Kevin, 22 déc. 2026)

- Un .exe Windows d'essai maintenant ; la version Steam (succès, page du magasin) à la fin du jeu.
- Outil : Electron (`pc/`). Même moteur que l'APK (Chromium), donc même rendu du canvas, manette comprise ; Steam possible ensuite. Tauri, plus léger, dépend du navigateur du PC et gêne la surimpression Steam.
- Même `site/` que le web et l'APK, copié à la fabrication : aucun code de jeu propre au PC.
- Fabrication : `.github/workflows/windows.yml` (à la main, ou sur une PR qui touche l'emballage). Fichier portable `LumenBell.exe`, non signé.
- Affichage : Plein écran (devant tout tant que le jeu a la main), Fenêtré plein écran (sans bordure), Fenêtré ; la fenêtre elle-même, gardée d'une page à l'autre ; F11 et Alt+Entrée en plus du réglage. Le moteur n'a pas de plein écran « exclusif » : les deux premiers se ressemblent à l'image.
- « Quitter le jeu » au hub, en dernier après Hauts faits et Tutoriel, confirmation Oui / Non (Non a le focus), Échap au hub ouvre la même. Dans le .exe seulement (`window.LB_PC`). Planche validée : `docs/planches/hub-quitter.html`.
