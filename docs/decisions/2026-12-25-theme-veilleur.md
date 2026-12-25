# Thème du Veilleur : Hub et comptine du terrain d'entraînement (25 déc. 2026)

Validé par Kevin à l'écoute (« ok ») : le Hub et la comptine du tutoriel partagent une même mélodie, celle du Veilleur.

- **Hub** (`site/src/sounds/musique.mp3`) : la « montée » (mi mineur, 66 BPM, harpe et célesta, puis violoncelle, puis violon qui répond). Même durée (58,2 s), même boucle d'un fichier entier.
- **Terrain d'entraînement** (`site/src/sounds/cour/musique-cour.mp3`) : seul l'air A change, c'est la même mélodie transposée en sol majeur sur le balancement 6/8. Partie B, orchestre, durée (50,2 s), entrée et boucle (5,52 à 50,16 s) inchangés.
- Versions du jeu : mono, 64 kbit/s, 48 kHz, au même niveau que les anciennes (-21,5 et -21,2 LUFS ; crêtes sous -5 dBFS). Saut au point de boucle dans la variation normale du signal. Les sons du Hub restent mesurés face à la musique × 0,42, niveaux inchangés.
- Sources : `son/theme-c7/src/hub_neuf.py`, `comptine_veilleur.py`. Partitions refaites dans `/mnt/project-files/partitions/hub/` (outil `outils/orchestre_veilleur.py`), anciennes archivées.
