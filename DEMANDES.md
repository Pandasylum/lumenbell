# Demandes au moteur / au héros

Une demande par entrée : date, chapitre demandeur, besoin, statut. Une demande faite passe dans « Faites » en une ligne. Anciennes demandes fermées : `docs/archive/DEMANDES-fermees.md`.

## Ouvertes

- 2026-11-02 · hub (`site/`) · panneau de réglages : les lignes Musique et Bruitages viennent déjà de `LB.SETTINGS_T` (`SET_COMMON`, `site/src/js/10-hub.js`). Reste : le CSS du panneau (`hset…`) répète celui de `LB.settings` (`shared/js/28-ui.js`). Statut : partiel, CSS à valider.
- 2026-12-06 · mutualisation C1/C2/C3 vers `shared/` (un lot par famille, à valider à l'œil) : helpers de dessin (glow, poly, brush, ring, ombre, halo, dust, burst), brume, cloche, menu-scene, `deathCard` / `retryPhase` / `showMenu` / `hideMenu` / `setPause`, `applyLang`. `deathCard` existe encore dans chaque chapitre (C1 `08-state`, C2 `74-flow`, C3 `74-flow`). Supprimer les copies locales après chaque lot. Statut : à faire.
- 2026-12-08 · C3 P3 (Kevin) · `LB.gesture` commun : la mécanique tap / tenir / relâcher (fenêtres, charge, cap, appel visuel et sonore, verdict ok/bad/miss) identique dans tous les chapitres. Déjà commun : la pose (`LB.hero`), la charge et la fatigue (`LB.HERO_T.release`, `LB.hero.judgeRelease`). Encore dans le C3 : `releaseEvent` (`20-p1-logic.js`, `74-flow.js`), l'appel visuel et ses sons. Touche le moteur : lot à part, tests des 3 chapitres. Statut : à faire.
- 2026-12-21 · `shared/js/22-da-kit.js` · `LB.da.bornes` ignore les commandes H, V et A : un rectangle « M H V H Z » a une boîte vide, son dégradé ne peint rien. Copie corrigée dans le C2 (`35-ancien-corps.js`), à remonter. Aides de trait à trois tons de l'Ancien (`ruban`, `trait`, `croissant`, `onde`, `eclat`, dans `36-ancien-sorts.js`) : à verser dans `23-fx-kit.js` si un autre boss en veut.
- 2026-12-22 · C4 P1 · Veilleur (`shared/js/20-watcher.js`) : saut et pas de côté en marchant sont posés par-dessus la marche (hauteur, écrasement) ; une vraie pose de saut en marche serait plus belle. Statut : à décider par Kevin, planche d'abord.
- 2026-12-25 · C5 et C6 → `shared/` · 36 lignes de dessin en double entre les deux chapitres, codés en même temps d'après des planches parentes : jet et nappe sur le dôme (`ch6/17-masse.js`, `ch5/18-jeu.js`), matière (`15-matiere.js`, `15-cendre.js`, `11-kit6.js`, `08-matieres.js`), courbes (`15-moteur.js`). Notées en écarts connus dans `tests/squelette-ecarts.json`. Statut : à remonter quand les phases II et III des deux chapitres seront fusionnées.
- 2026-12-26 · C4, C5, C6 → `shared/` · les squelettes `02-core`, `74-flow`, `96-loop` et `64-music` de ces chapitres se ressemblent mais diffèrent (cartes, phases à parties, films, musiques par palier) ; aucun morceau n'est strictement identique d'un chapitre à l'autre, donc rien n'a été remonté. Une mutualisation demande un lot à part (moteur de déroulé commun : `commence`, `entre`, `carte…`, `revoir`, boucle `LB.loop`) avec les tests de chaque chapitre ; les aides du menu (`ombre`, `veilleur`, `nuit`) ressemblent aussi. Statut : à décider par Kevin.

## Faites
- 2026-12-22 · films (tous les chapitres) · la scène du menu ne tourne plus sous un film revu : fait en commun (`LB.cine.guette`, `shared/js/34-menu-scene.js`).
- 2026-11-28 · C1 · groupes de sons par scène (`LB.audio.scene`, `preload`) : fait ; depuis le 18 déc., un seul dossier `shared/sounds/` et une liste par chapitre (`chapter.json`).
- 2026-12-07 · C3 lot 1 · héros dessiné, lecture des appuis, coque CSS : fait (le C3 tourne sur `shared/`).
- 2026-12-18 · Veilleur, coup reçu sans effet « caoutchouc » : fait (PR 376, `shared/js/20-watcher.js`).
- 2026-12-21 · C4 cinés (Kevin) · bâton raccourci dans la pose `raise` : fait (longueur constante, nouveau Veilleur).

