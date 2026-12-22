# Rangement des musiques et des partitions (22 déc. 2026, demande de Kevin)

## Règle (un seul endroit par chose, aucun double)
1. **Musiques que le jeu charge** : seulement `shared/sounds/musique-<chN>-<morceau>.mp3` (liste par chapitre dans `chapter.json`) ; musique du hub : `site/src/sounds/musique.mp3`. Rien d'autre n'est lu par le jeu ni l'APK.
2. **Partitions et notes** (pour Kevin, hors jeu) : seulement `/mnt/project-files/partitions/<chapitre>/<morceau>/` + `SOMMAIRE.md`. Jamais dans le dépôt. `reference-jeu.mp3` y est un instantané d'écoute, pas le fichier du jeu.
3. **Travail de composition** (scripts, sources, avant/après, stems d'écoute) : `/mnt/project-files/son/<theme-...>/`. Une fois la musique entrée dans le jeu, seul le mp3 de `shared/sounds/` fait foi.
4. Musique nouvelle ou changée : mp3 dans `shared/sounds/` (+ ligne `chapter.json`), dossier de partition et `SOMMAIRE.md` à jour. Jamais deux copies d'un même mp3 de jeu ; un doute = archiver (`/mnt/project-files/archive/`), pas effacer.
5. C4 (pas encore codé) : fichiers de jeu en attente dans `tools/son/ch4/jeu/`, à déplacer vers `shared/sounds/` à l'ajout du chapitre.

## Vérifié
- Le dépôt ne contient aucune partition.
- `python3 build/build_site.py` sans `docs/` ni `tools/` : build réussi, `site/` identique. Le jeu et l'APK n'ont donc besoin ni du lore, ni de la doc, ni des planches.
