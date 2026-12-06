# Son du Chapitre II (Earshot)

Scripts de rendu, à relancer pour régénérer les fichiers de `chapters/ch2-silent-bells/sounds/`.
Earshot github.com/Leonxlnx/earshot, commit 7a7f7c5 (licence MIT), seed 3 : `pip install ./src 'librosa>=0.10' scipy soundfile soxr`.
Chemins à adapter en tête de `eslib.py` (venv, cache) et des scripts (sorties).

- `sfx.py` : bruitages propres au C2 (les autres sont copiés du C1 : bloquer, esquiver, encaisser, toucher, impact, riposte, pas, coup-sourd, frappe, grand-elan, orbe, chaine, veilleur-*, cloche-sourde).
- `mus.py` : musiques (menu, P1, P2, P3 en 4 paliers, intro, outro) ; `ecoute.py` : fichiers d'écoute et gains finaux.
- Raccourcis et rangement par scène faits après coup (ffmpeg : coupe avec fondu de 0,4 à 0,6 s, 64 kb/s) ; voir docs/decisions/2026-12-06-son-c2-earshot.md.
