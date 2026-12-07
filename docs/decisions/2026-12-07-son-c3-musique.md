# 2026-12-07 · Musique du Chapitre III « Hollow Roots » (validée par Kevin)

## Décision (Kevin)
- Musiques validées à l'écoute (/mnt/project-files/son-c3/ecoute/), P3 en dernière version adoucie ; intégrées par scène comme au C2 (PR #257).
- Méthode du C2 : percussions et notes Earshot (7a7f7c5, seed 3), nappes, cuivres et chœurs faits à la main ; chant = voix synthétisée (formants) ; cloche de laiton muette = cloche étouffée.

## Identité et tempo
- La berceuse du Sonneur est le métronome : pulsation 0,45 s (133,3 BPM), mesure à 6 pulsations (2,7 s), boucle de 8 mesures = 21,6 s exactes. Identique en Facile, Normal, Difficile et à tous les paliers (les attaques restent calées dessus). Mode ré dorien.
- Écart avec C1/C2 (tempo qui monte en P3) : au C3 le tempo ne change pas ; les paliers de la P3 sont CUMULATIFS (le palier n garde toutes les couches du palier n−1 et en ajoute) et subdivisent la pulsation : ×1, ×2 (demi-pulsation), ×4 avec double temps, basse en dents de scie, cuivres hauts, mélodie en croches (palier 3), puis chœurs, cuivres, pizzicato en doubles croches (palier 4). Palier 3 adouci (couches ajoutées à 60 %).

## Contenu
- `chapters/ch3-hollow-roots/sounds/` : `menu/`, `phase1/` (égarés), `phase2/` (chef aux ramures, prête), `phase3/` (4 paliers, prête), `intro/` (34 s), `outro/` (35 s). 64 kbit/s mono. Volumes de jeu : thème 0,6, menu 0,45, bandes-son 0,7 (comme le C2).
- `62-music.js` : `MUSIC3` (LB.audio.tours, LB.audio.sceneIf). Reliée : menu, intro, outro, P1 (écran choisi par `wantKey()` : cinématiques, menu, combat). P2/P3 : changer `wantKey` ; palier P3 = `MUSIC3.tierSrc(()=>0..3)` (forme I, forme II, après rage 1, après rage 2).
- Scripts de rendu : `tools/son-c3/` (mus3.py ; cache Earshot hors dépôt).

## À valider (APK)
- Volumes relatifs ; l'outro (40 s de cinématique) a une musique de 35 s ; l'intro n'est pas calée sur les plans.
