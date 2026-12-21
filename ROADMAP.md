# Feuille de route

## Fait (au 20 déc. 2026)
- Chapitres I Ember Bridge, II Silent Bells, III Hollow Roots jouables de bout en bout, ouverts par le hub « La Couronne » (`site/`) ; APK `com.lumenbell.game`, zip itch.io.
- Moteur commun `shared/` (langue, clés `lb-…`, audio, Veilleur, difficulté `LB.BOSS_DIFF`, ciné, menu, HUD, aide visuelle `LB.cue`, parfait `LB.parfait`, hauts faits, mémoire des calques `LB.mem`).
- Rangement en 13 lots (18 déc.) : même disposition pour chaque chapitre (`docs/RECETTES.md`), textes dans `docs/textes/`, un seul dossier `shared/sounds/`.
- Rendu : décors des trois chapitres en volume et vivants (C1 fait foi), sorts, contres, boss et HUD repris (lots VFX 1 à 9), pauses habitées et temps forts, temps morts des sorts C2-C3.
- Son : tous les bruitages, voix, cloches et ambiances en enregistrements CC0 (PR 386, 392, 407) ; musiques gardées.
- Tuto (une leçon : le premier bloquer du C1), Facile / Difficile aux trois chapitres (Difficile = rythme du Normal).
- Chapitre IV Frostbound : lore écrit, planches des trois phases en cours de validation, rien de codé.

## Refonte graphique (ordre de Kevin, 21 déc., prioritaire)
Méthode et contrôles : `docs/decisions/2026-12-21-refonte-da.md`.
1. Socle : P1 du C1 et commun `shared/` (en cours), puis essai sur le Redmi.
2. C1 : P2, P3, menu, cinématiques.
3. Hub.
4. C2.
5. C3.
6. C4, codé directement à ce niveau.

## Prochaines étapes (ordre de Kevin, 19 déc.)
1. Mobile paysage (PR 406) et hub sur mobile ; décors plus larges pour ce format (décor jamais rogné).
2. Juger sur APK ce qui a été fusionné sans écoute ni essai sur téléphone (sons CC0, VFX, dynamique, aide visuelle).
3. Demandes moteur ouvertes : `DEMANDES.md` (`LB.gesture` commun, mutualisation des cartes et du menu).
4. Chapitre IV en dernier : planches validées, puis un lot par session.

## Idées notées pour plus tard
- **Session « sorts et équilibrage »** (après C1) : régler fenêtres et durées des nouveaux sorts du Chapitre II (codés, voir `chapters/ch2-silent-bells/CH2-SPEC.md`). En tête : la phase III en Difficile (84 / 9 / 0 victoires du bot à 40 / 70 / 100 ms), le Difficile en général, la pénalité du reflet (0,6 s).
- **Déblocage progressif** (phases, difficultés) : à étendre à toute la série avec un écran commun ; désactivé pour les tests (constante de réglage dans le Chapitre II).
- **Revue complète des sorts, des fenêtres de contre et des effets des boss**, chapitre par chapitre : un tableau par chapitre (attaque, préparation, fenêtre, contre, effet, durée), puis équilibrage Facile / Normal / Difficile. À faire après les visuels et le test sur téléphone (session d'équilibrage).
- Version `.exe` pour Steam (Kevin, 13 déc.).
- **Contre-attaque à jauge de fatigue** (chaque attaque du boss la fait monter, point faible dévoilé, contre-attaque automatique) : mécanique réservée à un chapitre suivant.
- **Écriture ancienne** (signes anguleux de la cloche) : à définir, pour « Couronne », « Lié », « cloche ».
- Cinématiques de phase du Chapitre II (trappe, descente, fin de phase II, transformation, fin de phase III) : non refaites avec `LB.cine` ; style à part, différent des intros et outros (décision de Kevin du 2 novembre 2026).

## Avant une sortie publique
- Vérifier les noms (TMview, INPI) et l'origine de l'icône.
- Keystore sauvegardé en deux endroits ; Play App Signing activé.
- Tester sur téléphone : musique en arrière-plan, pause/reprise, APK minifié.
