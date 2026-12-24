# LumenBell

Série de combats de boss à un seul bouton en HTML5 canvas (960 × 540) : le Veilleur, sa lanterne, des créatures plus grandes que lui. Sorties : itch.io (zip HTML5), Android (APK/AAB via Capacitor, `apk/`) et PC (`pc/`).

Chapitres, sous `chapters/` : I Ember Bridge, II Silent Bells, III Hollow Roots, IV Frostbound (jouable, encore fermé au hub). Le code commun est dans `shared/`. Le hub est dans `site/`.

## Construire et tester

```bash
python3 build/build_site.py                      # hub + chapitres dans site/ (à commiter)
python3 build/build_chapter.py ch1-ember-bridge  # un chapitre seul, version itch
cd tests && npm install && node smoke.js [ch1|ch2|all]   # C3, C4 : node ch3-p1.js, ch4-p1.js (p2, p3)   # doit afficher "errs []"
```

`PW_CHROMIUM` : chemin d'un Chromium déjà installé. Tests par type de changement : `docs/PROMPTS.md`.

## Où lire

| Besoin | Fichier |
|---|---|
| Règles de travail, tableau « ce que je touche » | `AGENTS.md` |
| Ce qui ne change pas (identité, ton, héros) | `docs/BIBLE.md` |
| Lore, vocabulaire | `docs/LORE.md`, `docs/GLOSSAIRE.md` |
| Rendu, principes communs | `docs/DA-REGLES.md`, `docs/PRINCIPES.md` |
| Suite prévue, décisions | `ROADMAP.md`, `DECISIONS.md`, `docs/decisions/` |
| Un chapitre ou le commun | fiche `CLAUDE.md` puis `NOTES.md`, dans `chapters/chN-nom/` et `shared/` |
| Ajouter un son, un texte, un sort, un chapitre | `docs/RECETTES.md` |
