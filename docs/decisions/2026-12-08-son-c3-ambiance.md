# Ambiance sonore du C3 (8 déc. 2026)
- Une boucle de 24 s par phase (ambiance-p1/p2/p3, 40 kbit/s, ~120 Ko chacune), rangée dans le dossier de sa phase : décodée seulement avec sa scène.
- Faite uniquement avec les sons déjà dans sounds/ (vent de forêt, murmure, cloche sourde, scintille, racines, grondement) : aucun son neuf, script tools/son-c3/amb3.py.
- P1 : vent doux, murmure du Sonneur au loin, cloche muette, lucioles. P2 : plus sombre, craquements de racines. P3 : vent ample, grondement sourd, cloche lointaine.
- Lecture : bus des bruitages (réglage Son), volume 0,3, sous la musique ; démarre et s'arrête avec la phase (62-music.js). Intro, outro et menu gardent leurs propres sons.
- À juger sur APK : niveau de l'ambiance.
