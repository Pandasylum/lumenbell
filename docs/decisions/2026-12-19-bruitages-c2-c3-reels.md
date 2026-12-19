# Bruitages du C2 et du C3 en vrais enregistrements (19 déc. 2026)

Suite de la décision C1 (PR 386) : même recette, sans réverb, sous l'ambiance. Musiques inchangées.

- **Sons du C1 réutilisés** (fichiers `*-c1`) : C2 = bloquer, esquiver, toucher, encaisser, chaîne, foudre ; C3 = bloquer, toucher, encaisser, foudre. Tables `SFX` inchangées sauf la foudre (v 0,8 comme au C1, fichier à −8 dB).
- **Nouveaux CC0 (Freesound)** : verre brisé (C2 + C3, `verre-brise-c23`), éclaboussure et ancre traînée (`*-c2`) ; bois qui craque, souche qui craque, pas dans les feuilles, claquement et fouet de liane (`*-c3`).
- Volume : chaque fichier recalé à −5 dB sous l'ancien (RMS), pic ≤ −1 dBFS ; mono, 64 kb/s. À juger sur APK.
- Licences CC0 : Verre 221528 unfa · Éclaboussure 867462 qubodup · Ancre 199282 qubodup · Bois 400653 LampEight · Souche 354104 Bini_trns · Pas 179339 lolamadeus · Claquement 885624 mat_cook · Fouet 615761 JayRom01.
- Restent synthétisés ou Earshot : voix (Voix, chef, égarés, cerf), cloches, dôme, magie. Hors périmètre.

## Ajout : derniers sons synthétisés (Kevin : « gère tous les sons »)
- **C1** : les `tone()`/`noise()` du jeu passent en fichiers : grande cloche (`ringBell`), tintement, corne, impact lourd (piétinements, atterrissages, ronce), fracas (pierre, marteau), grondement, souffle (charges, flèche de queue). Fichiers `shared/sounds/*-c1.mp3`, groupe commun, tables `SFX` ; hauteurs jouées par `rate`.
- **C2** : le bourdon du dôme (phase III) devient une boucle réelle (`bourdon-c2`, fondu en boucle) au lieu d'oscillateurs.
- Licences CC0 : Cloche 73678 daytripper · Tintement 353233 Sojan · Corne 482686 jocmusic · Impact lourd 332058 qubodup · Fracas 522098 magnuswaker · Grondement 856174 brktkrgll · Souffle 244926 hnhnh · Bourdon 72091 JoeDinesSound.
- Restent synthétiques : musiques (inchangées) et les replis de `sfx` du C2 si un fichier n'est pas décodé.
