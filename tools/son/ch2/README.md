# Musiques du Chapitre II (Earshot)

Scripts de rendu, à relancer pour régénérer les fichiers de `shared/sounds/`.
Earshot github.com/Leonxlnx/earshot, commit 7a7f7c5 (licence MIT), seed 3 : `pip install ./src 'librosa>=0.10' scipy soundfile soxr`.
Chemins à adapter en tête de `eslib.py` (venv, cache) et des scripts (sorties).

- `../mus.py` : anciennes musiques, remplacées le 22 déc. (docs/decisions/2026-12-22-c2-musiques.md) (menu, P1, P2, P3 en 4 paliers, intro, outro) ; `ecoute.py` : fichiers d'écoute et gains finaux.
- Raccourcis et rangement par scène faits après coup (ffmpeg : coupe avec fondu de 0,4 à 0,6 s, 64 kb/s) ; voir docs/decisions/2026-12-06-son-c2-earshot.md.
- Bruitages : enregistrements CC0 (`tools/son/cc0/`, PR 386, 392, 407). L'ancien `sfx.py` Earshot est retiré : le relancer écraserait les sons CC0 (historique git).
