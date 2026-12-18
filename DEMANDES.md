# Demandes au moteur / au héros

Une demande par entrée : date, chapitre demandeur, besoin, statut.

## 2026-11-02 · hub (`site/`) · reprendre `LB.SETTINGS_T` et `LB.settings` — partiel (lignes faites ; CSS du panneau à valider)
- Demande de `menu/chapter-settings` : `SETTINGS_T` du hub (`site/src/js/10-hub.js`) répète les lignes Musique et Bruitages de `LB.SETTINGS_T` (`shared/js/28-ui.js`), et le panneau du hub (CSS `hset…`) répète celui de `LB.settings`. Faire lire au hub les lignes communes (puis ajouter « Réinitialiser » seul), pour qu'il n'y ait qu'une copie. Périmètre `site/` non touché par cette session.

## 2026-11-28 · Chapitre I · brancher les groupes de sons par scène — fait (PR `engine/sons-hors-page`, à fusionner)
- Demande de `engine/son-par-scene` : `LB.audio.group / common / scene / preload` existent (voir `shared/NOTES.md`). Le Chapitre I doit déclarer un groupe par scène (menu, intro, phase 1, phase 2, phase 3, outro) pour musiques et bruitages, garder en commun les sons qui servent partout (Veilleur, menus), appeler `LB.audio.scene(courante, suivante)` à chaque changement de scène et `preload` de la suivante en avance. Session `ch1/…` : la liste des noms de sons est dans `chapters/ch1-ember-bridge/sounds/`.

- 2026-12-06 · Mutualisation C1/C2 vers shared/ (moteur/rendu, un lot par famille, à valider à l'œil) : helpers de dessin (glow, poly, brush, ring, ombre, halo, dust, burst), brume, cloche, menu-scene, hero-draw, deathCard/retryPhase/showMenu/hideMenu/setPause, applyLang. Supprimer les copies locales après chaque lot.

- 2026-12-07 · Chapitre III (lot 1) · besoin du moteur commun avant les sorts : (1) héros dessiné et ses états, (2) lecture des appuis (tap, tenir, relâcher) et fenêtres de la table `DG`, (3) coque CSS de la page (`style.css` copiée de C2). Le C3 n'en copie rien : le lot de mutualisation C1/C2 (hero-draw, helpers de dessin, deathCard/retryPhase) doit passer dans `shared/` avant le lot P1. Le « relâcher » reste dans le chapitre (fiche § 2). Statut : à faire.

- 8 déc. (Kevin, C3 P3) : la mécanique tap / tenir / relâcher (fenêtres, charge holdMin + charge, cap, appel visuel et sonore, verdict ok/bad/miss) doit vivre dans un bloc commun `LB.gesture` (shared/), identique dans tous les chapitres. Aujourd'hui seule la pose du héros est commune (`LB.hero`) ; `releaseEvent`, `holdCue` et les sons d'appel sont dans le C3 (30-p1.js, 40-draw.js, 64-sfx.js). Touche le moteur : lot à part, tests des 3 chapitres.
- 2026-12-18 · Veilleur, coup reçu (lot 5 VFX, validé sur planche) : retirer le tassement commun qui donne l'effet « caoutchouc » : `LB.WATCHER_T.anim.hurt.sy` à 0 (au lieu de .05), `damp` à 11 (au lieu de 6), et `sy` de la pose `hurt` à 1 (au lieu de 1-.18k). Le C1 a déjà retiré le sien (phases I et III). Voir docs/decisions/2026-12-18-sorts-c1-vfx.md. **Fait (PR 376)** : appliqué dans `shared/js/20-watcher.js`, vaut pour tous les chapitres.
