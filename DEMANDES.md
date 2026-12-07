# Demandes au moteur / au héros

Une demande par entrée : date, chapitre demandeur, besoin, statut.

## 2026-11-02 · hub (`site/`) · reprendre `LB.SETTINGS_T` et `LB.settings` — partiel (lignes faites ; CSS du panneau à valider)
- Demande de `menu/chapter-settings` : `SETTINGS_T` du hub (`site/src/js/10-hub.js`) répète les lignes Musique et Bruitages de `LB.SETTINGS_T` (`shared/js/28-ui.js`), et le panneau du hub (CSS `hset…`) répète celui de `LB.settings`. Faire lire au hub les lignes communes (puis ajouter « Réinitialiser » seul), pour qu'il n'y ait qu'une copie. Périmètre `site/` non touché par cette session.

## 2026-11-28 · Chapitre I · brancher les groupes de sons par scène — fait (PR `engine/sons-hors-page`, à fusionner)
- Demande de `engine/son-par-scene` : `LB.audio.group / common / scene / preload` existent (voir `shared/NOTES.md`). Le Chapitre I doit déclarer un groupe par scène (menu, intro, phase 1, phase 2, phase 3, outro) pour musiques et bruitages, garder en commun les sons qui servent partout (Veilleur, menus), appeler `LB.audio.scene(courante, suivante)` à chaque changement de scène et `preload` de la suivante en avance. Session `ch1/…` : la liste des noms de sons est dans `chapters/ch1-ember-bridge/sounds/`.

- 2026-12-06 · Mutualisation C1/C2 vers shared/ (moteur/rendu, un lot par famille, à valider à l'œil) : helpers de dessin (glow, poly, brush, ring, ombre, halo, dust, burst), brume, cloche, menu-scene, hero-draw, deathCard/retryPhase/showMenu/hideMenu/setPause, applyLang. Supprimer les copies locales après chaque lot.
