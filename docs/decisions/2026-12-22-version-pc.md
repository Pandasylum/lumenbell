# Version PC (.exe) d'essai (Kevin, 22 déc. 2026)

- Un .exe Windows d'essai maintenant ; la version Steam (succès, page du magasin) à la fin du jeu.
- Outil : Electron (`pc/`). Même moteur que l'APK (Chromium), donc même rendu du canvas, manette comprise ; Steam possible ensuite. Tauri, plus léger, dépend du navigateur du PC et gêne la surimpression Steam.
- Même `site/` que le web et l'APK, copié à la fabrication : aucun code de jeu propre au PC.
- Fabrication : `.github/workflows/windows.yml` (à la main, ou sur une PR qui touche l'emballage). Fichier portable `LumenBell.exe`, non signé.
- Plein écran = la fenêtre elle-même, gardé d'une page à l'autre ; F11 et Alt+Entrée en plus du réglage. Sans bordure : pas fait.
- À venir, après accord sur la planche : « Quitter le jeu » au hub, dans le .exe seulement.
