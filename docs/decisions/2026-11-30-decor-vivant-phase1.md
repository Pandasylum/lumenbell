# 2026-11-30 · Chapitre II, phase I : le décor vu par l'ogive et les petites arches devient vivant

> **Remplacé le même jour** par `2026-11-30-decor-phase1.md` (salle close, sans fenêtres sur la mer).

Branche `c2/bloc-retours`. Classe visuel. Aucun texte, aucun effet sur le jeu. Réglages : table `MIR_VUE` (`24-backgrounds.js`), tous PROVISOIRES, à régler à l'œil.

## Ce que le joueur voit
- **Houle** : deux bandes de mer qui glissent en sens contraires, à des vitesses différentes (3 et −7 px/s). Chaque bande se répète sans raccord (nombre entier de crêtes par motif).
- **Mâts** : lent roulis, chacun avec sa période (7,7 à 10,4 s) et son décalage ; coques d'épaves idem, plus faiblement.
- **Brume** : deux bandes qui dérivent en sens contraires, l'une derrière les mâts, l'autre devant.
- **Reflet de lune** : trois groupes de traits pâles sous la source froide, qui scintillent chacun à leur période (2,3 / 3,1 / 4,2 s), opacité faible, bleu-blanc froid, jamais doré.
- **Grosse vague** (toutes les 20 à 40 s, 7 s de traversée) : une crête sombre traverse l'ogive, les mâts penchent 0,08 rad de plus puis reviennent.
- Les petites arches montrent la même mer, plus faible et plus lointaine, avec leurs deux mâts.

## Technique
- Le cadre de la salle passe en **deux calques fixes** autour du décor vivant : `2b` (lumière froide, corps de la mer, dégradé des arches) puis `mirVue()` puis `2a` (verre, pierre percée des fenêtres, claveaux, fissures, voûte). Le mur est donc découpé aux fenêtres (ogive et petites arches).
- Tout le mobile vient de **sprites pré-rendus une fois** (plans `p2`, libérés avec la scène) ; chaque image ne fait que les déplacer, les tourner ou changer leur opacité. Aucun dégradé ni canvas créé par image ; tout est découpé dans les fenêtres (`clip` sur des chemins créés une fois).
- Le tirage de la grosse vague a son **propre générateur** (graine fixe) et sa propre horloge `rt` : il ne consomme jamais le hasard du combat. Rien dans le jeu ne lit ce décor.
- Zoom ou rotation de cinématique : les calques ne sont pas utilisés, le même dessin tourne en direct (comme les autres fonds).

## Limites
- Pas vérifié à l'œil ni mesuré sur mobile dans cette session (aucun test lancé, consigne). À regarder sur l'aperçu : lisibilité des reflets et des attaques devant le fond, fluidité sur téléphone.
- Le motif des pierres du mur est celui de la PR précédente (le décor ne l'a pas modifié).
