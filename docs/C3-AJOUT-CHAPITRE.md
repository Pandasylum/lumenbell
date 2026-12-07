# Ajouter un chapitre (checklist technique, valable pour le C3)

Prérequis : la fiche C3 (`docs/C3-FICHE-MODELE.md`, copiée en `docs/C3-FICHE.md`) est validée par Kevin. Un lot par session.

## Points à toucher (dans cet ordre)
1. `chapters/ch3-<nom>/` : copier la structure de `ch2-silent-bells` (`chapter.json`, `NOTES.md`, `src/parts.txt`, `src/page/`, `src/js/`). `chapter.json` = `{id, title, dist, zip}`. Ordre d'assemblage dans `src/parts.txt` : `@shared` pour le moteur commun. `build/assemble.py` découvre le chapitre tout seul.
2. Moteur : `shared/js/` seulement (jamais de copie locale). PV, seuils, rages : `LB.BOSS_DIFF` / `LB.BOSS_RULES` (règle 7 de `CLAUDE.md`). Besoin moteur ou héros : `DEMANDES.md`.
3. `build/build_site.py` : ajouter `("ch3", "ch3-<nom>")` à `CHAPTERS`. Puis `python3 build/build_site.py` et commiter `site/`.
4. Hub : `site/src/js/10-hub.js`, entrée n°3 de `HUB_CH` (déjà présente avec `soon:true` : retirer `soon` et mettre `path:'ch3/index.html'` à l'ouverture, avec l'accord de Kevin).
5. Tests : `tests/smoke.js` (argument `ch3`, comme `ch2`), `tests/boss-diff-static.js` (passer `'ch3'`), `tests/ch2-texts.js` à décliner pour les textes du C3.
6. CI : `.github/workflows/tests.yml` : périmètre `ch3` (détection `chapters/ch3-*`, `tests/*ch3*`, ignorer `site/ch3/*`), jobs calqués sur `tests-ch2-*`, liste des fichiers publiés (`site/ch3/index.html`). Android : `android.yml`.
7. Docs : `docs/CH3-SPEC.md` (cahier des charges tiré de la fiche), `docs/LORE.md` seulement sur demande explicite, ligne dans `DECISIONS.md`, `ROADMAP.md`.

## Règles qui s'appliquent d'emblée
Textes en deux langues (`_('en','fr')`), timings en tables, difficulté sans multiplicateur de rythme, C1 fait foi, un seul build/test par résultat.
