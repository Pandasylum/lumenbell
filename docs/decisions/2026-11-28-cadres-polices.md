# 2026-11-28 · Cadres « A · Estampe », polices Alegreya, titre « Cloche »

Branche `da/cadres-polices`. Référence validée (elle fait foi) : `docs/decisions/da/cadres-a.css` ; maquette : https://claude.ai/artifact/CThm9D8kcMmxs9sdwn1Sz7. Remplace la section Interface de `2026-11-27-charte-graphique.md`.

## Décision
- **Polices** : Alegreya SC 700 et 800 (titres, boutons, libellés, petites capitales) et Alegreya Sans 400 et 700 (texte), licence OFL, sous-ensemble latin (accents français compris), intégrées par le build (`build/fonts.css`, base64) comme avant. Aucun texte n'est plus forcé en capitales : la police fait les petites capitales.
- **Cadres** : contour irrégulier en `--lis` et fond décalé de 2 px (deux pseudo-éléments découpés), pour l'écran de jeu (boutons Menu, frise des phases, bouton d'action, cases de vie), les menus (difficultés, langues, « Chapitres », Intro et Outro), les cartes (défaite, fin, note de l'Épreuve), la pause et les réglages. Une seule source : `LB.FRAME_T` et `LB.FRAME_CSS` dans `shared/js/28-ui.js`.
- **Couleurs par chapitre** (variables du `:root` de la page de chaque chapitre, rien d'autre ne change) : I `--acc #ff7a2b`, `--sky #2a2146`, `--night #0d0b16`, `--matter #34233c`, `--lis #f3b072`, `--ink #23120a` ; II `--acc #4fc9b4`, `--sky #0d3c44`, `--night #061116`, `--matter #1c2f33`, `--lis #a6e3cc`, `--ink #06201c`. Hub inchangé. Le bouton d'action garde son bleu (`--ward`).
- **Découpe sur le canvas, jamais sur `.stage`** : les menus et cartes plein écran ne sont pas rognés. Un élément n'est jamais découpé lui-même, seulement ses pseudo-éléments.
- **Titre « Cloche »** : « Lumen » à la couleur du chapitre, « bell » crème `#f1e8dc` (`LB.BRAND.bell`), filet et cloche en `--lis`, aucun halo. Le dessin (`LB.TITLE_ART`) est unique : SVG du menu (`LB.TITLE_SVG`) et titre dessiné des cinématiques (`LB.title`, Path2D). `LB.CH_LIS` donne le `--lis` à la cinématique. Le carton « à suivre » passe aux mêmes polices et sans capitales forcées.
- **Lisibilité** : mentions 14 px minimum, cibles de 44 px (paysage bas compris).
- Aucun texte, aucune valeur de jeu, aucun timing ne change. Le fond des menus ne change pas.

## Écarts à valider
1. **Hub** : il utilise encore Big Shoulders Display et DM Sans (hors périmètre, « le hub ne change pas »). Les deux polices sortent donc des chapitres mais restent pour le hub seul, dans `build/fonts-hub.css` (lu par `build_site.py`). À retirer quand le hub passera aux cadres.
2. **Repère de rage** : la référence met `border:0` sur les cases de vie, ce qui supprimait le repère (trait sous la case). Il est gardé, en `--lis`, par une ombre intérieure.
3. **Couleur du bouton d'action et des cases pleines** : `--ward` de chaque chapitre (I `#6fd3ff`, II `#7fd6ff`), comme avant, au lieu du `#6fd3ff` écrit en dur de la référence.
4. **Titre de la page de jeu** (`h1`, « Ember Bridge » / « Silent Bells ») : le texte reste ; seul le titre du menu devient « Lumen|bell » + filet et cloche (aucun texte ne change).
5. **Frise en paysage bas** : hauteur 44 px partout ; largeur réduite à 28 px seulement quand la colonne est étroite (≤ 820 px de large), faute de place pour 44 px.
6. **Tests** : les contrôles de titre (`tests/title.js`, `cine.js`, `menu-title.js`, `fonts-offline.js`) lisent désormais « Lumen » / « bell », Alegreya et `#f1e8dc` ; ils tournent en CI (périmètre `shared`), pas en local.
7. **Menu** : le titre avec filet et cloche est plus haut (+63 px) ; la remontée du titre passe de -9vh à -6vh pour qu'il ne sorte jamais de l'écran, et la ligne du mode d'emploi réserve 21 px (14 px). En paysage bas, la note de l'Épreuve passe sur deux colonnes pour garder les mentions à 14 px.
8. **Titre dessiné** : la ligne du chapitre passe sous le filet et la cloche (ligne de base ≈ 236 au lieu de 160) ; elle reste au-dessus de la lanterne du Chapitre II.
9. Le « bell » du hub prend aussi la teinte `#f1e8dc` (LB.BRAND.bell est commun) ; écart de 1 à 3 unités par canal, le reste du hub ne change pas.
10. Correctif hors périmètre, nécessaire aux tests : `cam` manquait dans la liste de `80-cine-outro.js` (introduit par la PR de l'intro et de l'outro du Chapitre I).

## Fond de menu v2
La v2 du fond de menu (`da/ch1-menu`) n'est pas dans `main` : la branche n'existe pas sur le dépôt distant et aucune PR ne la porte (seules `da/ch1-fin` et `da/clocher-decor` sont visibles). Non refaite ici.
