# Sons communs, niveau 1 (lot 6)

Date : 2026-12-18. Plan : `docs/ARCHITECTURE-CIBLE.md` section 4 et lot 6.

- Les 7 sons du Veilleur présents à la racine des trois chapitres sont déplacés dans `shared/sounds/` : `veilleur-touche`, `veilleur-chute`, `veilleur-blocage`, `toucher`, `riposte`, `encaisser`, `bloquer`.
- Vérifié : md5 identiques dans C1, C2 et C3 ; copies retirées des trois dossiers `chapters/chN/sounds/`.
- Preuve : `python3 build/build_site.py` ne change aucun fichier de `site/` (les paquets `commun.js` ressortent identiques, ordre trié par nom).
- Tests : `tests/audio.js`, `smoke ch1`, `smoke ch2`, `ch3-p1.js`. `audio.js` exige `build/build_test.py` avant.
- Niveau 2 (stock + liste par chapitre) : lot 7, pas ici.
