# Feuille de route

## Fait (au 22 déc. 2026)
- Chapitres I Ember Bridge, II Silent Bells, III Hollow Roots jouables de bout en bout, ouverts par le hub « La Couronne » (`site/`) ; APK `com.lumenbell.game`, zip itch.io.
- Moteur commun `shared/` (langue, clés `lb-…`, audio, Veilleur, difficulté `LB.BOSS_DIFF`, ciné, menu, HUD, aide visuelle `LB.cue`, parfait `LB.parfait`, hauts faits, mémoire des calques `LB.mem`).
- Rangement en 13 lots (18 déc.) : même disposition pour chaque chapitre (`docs/RECETTES.md`), textes dans `docs/textes/`, un seul dossier `shared/sounds/`.
- Rendu : décors des trois chapitres en volume et vivants (C1 fait foi), sorts, contres, boss et HUD repris (lots VFX 1 à 9), pauses habitées et temps forts, temps morts des sorts C2-C3.
- Son : tous les bruitages, voix, cloches et ambiances en enregistrements CC0 (PR 386, 392, 407) ; musiques gardées.
- Tuto (une leçon : le premier bloquer du C1), Facile / Difficile aux trois chapitres (Difficile = rythme du Normal).
- Chapitre IV Frostbound : menu et phase I codés, fermé au hub ; restent les phases II et III et les films, un lot chacun.

## Refonte graphique (ordre de Kevin, 21 déc.)
Méthode et contrôles : `docs/decisions/2026-12-21-refonte-da.md`. Fait et fusionné le 22 déc. 2026 (PR 452 à 471) : Veilleur, boss, sorts et contres, fonds, cinématiques, hub, menus, boutons et textes des chapitres I à III. Reste : le C4, codé directement à ce niveau.

## Prochaines étapes
1. Harmoniser les derniers effets restés dans l'ancien style (liste : `docs/decisions/2026-12-22-controle-structure.md`), puis vérifier l'optimisation.
2. Juger sur APK toute la refonte et ce qui a été fusionné depuis le 19 déc. sans essai sur téléphone.
3. Demandes moteur ouvertes : `DEMANDES.md` (`LB.gesture` commun, mutualisation des cartes et du menu).
4. Chapitre IV en dernier, un lot de code par session. Validés : textes, planches des phases, sorts des phases I et II, menu, cinématiques. Planches à reprendre au niveau de la refonte, puis sorts de la phase III.

## Idées notées pour plus tard
- **Session « sorts et équilibrage »** (après C1) : régler fenêtres et durées des nouveaux sorts du Chapitre II (codés, voir `chapters/ch2-silent-bells/CH2-SPEC.md`). En tête : la phase III en Difficile (84 / 9 / 0 victoires du bot à 40 / 70 / 100 ms), le Difficile en général, la pénalité du reflet (0,6 s).
- **Déblocage progressif** (phases, difficultés) : à étendre à toute la série avec un écran commun ; désactivé pour les tests (constante de réglage dans le Chapitre II).
- Version `.exe` pour Steam (Kevin, 13 déc.).
- **Contre-attaque à jauge de fatigue** (chaque attaque du boss la fait monter, point faible dévoilé, contre-attaque automatique) : mécanique réservée à un chapitre suivant.
- **Écriture ancienne** (signes anguleux de la cloche) : à définir, pour « Couronne », « Lié », « cloche ».
- Cinématiques de phase du Chapitre II (trappe, descente, fin de phase II, transformation, fin de phase III) : non refaites avec `LB.cine` ; style à part, différent des intros et outros (décision de Kevin du 2 novembre 2026).

## Avant une sortie publique
- Vérifier les noms (TMview, INPI) et l'origine de l'icône.
- Keystore sauvegardé en deux endroits ; Play App Signing activé.
- Tester sur téléphone : musique en arrière-plan, pause/reprise, APK minifié.
