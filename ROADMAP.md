# Feuille de route

## Fait (au 24 déc. 2026)
- Chapitres I Ember Bridge, II Silent Bells, III Hollow Roots jouables de bout en bout, ouverts par le hub « La Couronne » (`site/`) ; APK `com.lumenbell.game`, zip itch.io.
- Moteur commun `shared/` (langue, clés `lb-…`, audio, Veilleur, difficulté `LB.BOSS_DIFF`, ciné, menu, HUD, aide visuelle `LB.cue`, parfait `LB.parfait`, hauts faits, mémoire des calques `LB.mem`).
- Rangement en 13 lots (18 déc.) : même disposition pour chaque chapitre (`docs/RECETTES.md`), textes dans `docs/textes/`, un seul dossier `shared/sounds/`.
- Rendu : décors des trois chapitres en volume et vivants (C1 fait foi), sorts, contres, boss et HUD repris (lots VFX 1 à 9), pauses habitées et temps forts, temps morts des sorts C2-C3.
- Son : tous les bruitages, voix, cloches et ambiances en enregistrements CC0, recalés sur les nouvelles images (PR 571) ; musiques refaites avec de vrais instruments (22 déc.).
- Écran Tutoriel au hub, leçons en combat jouées une seule fois (même recette partout), Facile / Difficile (Difficile = rythme du Normal), accessibilité, manette, version PC (`pc/`).
- Chapitre IV Frostbound : menu, trois phases et films codés ; encore fermé au hub (`HUB_ESSAI`, `site/NOTES.md`).
- Animations des chapitres I à IV refaites (23 déc.) : entrées, gestes, sorts et contres, blessures, défaites, passages, intros et outros, musiques de scène.
- Une seule grammaire des sorts (`docs/GRAMMAIRE-SORTS.md`), contrôlée par `tests/tenirs.js`.

## Refonte graphique (ordre de Kevin, 21 déc.)
Méthode et contrôles : `docs/decisions/2026-12-21-refonte-da.md`. Fait et fusionné le 22 déc. 2026 (PR 452 à 471) : Veilleur, boss, sorts et contres, fonds, cinématiques, hub, menus, boutons et textes des chapitres I à III. Le C4 a été codé directement à ce niveau.

## Prochaines étapes (ordre de Kevin, 23 et 24 déc.)
L'audit des chapitres I à IV est fait et fusionné (sorts et tenirs, code, sons, mémoire, documents : PR 566 à 578).
1. Terrain d'entraînement ouvert depuis le tutoriel : planche validée, codé (PR 579).
2. Tableau des timings modifiable, chapitres I à IV côte à côte : changer une valeur, revoir le sort, l'appliquer au jeu.
3. APK et `.exe` d'essai : juger sur téléphone tout ce qui a été fusionné depuis le 22 déc.
4. Cinématiques en vidéo pour alléger le jeu, un essai d'abord pour voir la fluidité : intro, outro et entrées, puis passages et fins.
5. Chapitres V à VII : lore validé, planches à juger par Kevin, puis code. Planches de sorts à relire face à `docs/GRAMMAIRE-SORTS.md` avant de les coder. C6 : base et phase I codées (25 déc.), phases II et III, intro, choix, fin et menu en cours ; tour fermée d'ici là. C7 : base et phase I codées (27 déc.), phases II et III, passages, intro, menu et fins à faire ; tour fermée.
6. Demandes moteur ouvertes : `DEMANDES.md`.

## Idées notées pour plus tard
- **Session « sorts et équilibrage »** (après C1) : régler fenêtres et durées des nouveaux sorts du Chapitre II (codés, voir `chapters/ch2-silent-bells/CH2-SPEC.md`). En tête : la phase III en Difficile (84 / 9 / 0 victoires du bot à 40 / 70 / 100 ms), le Difficile en général, la pénalité du reflet (0,6 s).
- **Déblocage progressif** (phases, difficultés) : à étendre à toute la série avec un écran commun ; désactivé pour les tests (constante de réglage dans le Chapitre II).
- Steam (Kevin, 13 déc.) : l'`.exe` existe (`pc/`), la mise en vente attend la fin du jeu.
- **Contre-attaque à jauge de fatigue** (chaque attaque du boss la fait monter, point faible dévoilé, contre-attaque automatique) : mécanique réservée à un chapitre suivant.
- **Écriture ancienne** (signes anguleux de la cloche) : à définir, pour « Couronne », « Lié », « cloche ».

## Avant une sortie publique
- Vérifier les noms (TMview, INPI) et l'origine de l'icône.
- Keystore sauvegardé en deux endroits ; Play App Signing activé.
- Tester sur téléphone : musique en arrière-plan, pause/reprise, APK minifié.
