# 2026-11-29 · Nom affiché « LumenBell » et musique du Chapitre I depuis le hub

Branche `fix/nom-et-musique-hub`.

## Nom
Le nom du jeu s'écrit « LumenBell » (B majuscule) partout où le joueur le lit : `<title>` des trois pages (hub, Chapitres I et II), `title` des deux `chapter.json`, titre du menu (`28-ui.js`), titre du hub (`site/src`), mot dessiné en fin d'intro et carton « à suivre » (`24-cine.js` : `Lumen` + `Bell`, `Bell · chapter` / `Bell · chapitre`, mesures comprises).
Inchangés : `com.lumenbell.game`, nom du zip, `package*.json`, dépôt, URL, clés `lb-*`, classes CSS, noms de fichiers, constantes `BELL` / `RUSTBELL` / `SBELLS`, textes tout en capitales.
Tests adaptés (orthographe attendue seulement) : `cine`, `menu-title`, `title`, `ch2-announce`.
Docs corrigés : `CLAUDE.md`, `BIBLE.md`, `docs/GLOSSAIRE.md`. `docs/LORE.md` non modifié (référence unique) : occurrences « Lumenbell » lignes 1, 8 et 316, à valider.

## Musique
Depuis le hub (`?from=hub`), `LB.menu.mount` appelle `LB.audio.prime()` (décodage sans geste dans la page, comme `back()` du hub) ; lien direct : `LB.audio.ensure()`, inchangé.
