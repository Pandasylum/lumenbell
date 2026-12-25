# Musiques du Chapitre III (Earshot)
Earshot 7a7f7c5 (MIT), seed 3, comme tools/son/ch2 (eslib.py, mus.py : tools/son/, chemins /opt/es/...).
- `mus3.py` : anciennes musiques, remplacées le 22 déc. (docs/decisions/2026-12-22-c3-musiques.md) (menu, P1, P2, P3 en 4 paliers cumulatifs, intro, outro) ; pulsation 0,45 s fixe.
- `ecoute3.py` : fichiers d'écoute ; `jeu3.py` : fichiers de jeu (64 kbit/s) vers shared/sounds/.
- `scenes_spectacle.py` : remonte les musiques de scène allongées le 25 déc. 2026 (fin des Égarés, chute du chef, naissance du cerf).
- Bruitages, voix, cloches et ambiances : enregistrements CC0 (`tools/son/cc0/`, PR 407). Les anciens scripts Earshot (`sfx3*.py`, `amb3.py`) sont retirés : les relancer écraserait les sons CC0 (historique git).
