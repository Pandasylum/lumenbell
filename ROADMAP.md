# Feuille de route

## Fait (au 29 déc. 2026)
- Chapitres I à VI codés de bout en bout, ouverts par le hub « La Couronne » (`site/`) ; les tours encore fermées au public et la version d'essai sont réglées dans `site/NOTES.md` et `build/build_site.py`. Le Chapitre VII est codé, pas encore ouvert.
- Moteur commun `shared/` : une seule règle de combat, un seul dessin par matière et par objet, Veilleur ou Veilleuse au choix, langue, réglages, hauts faits.
- Animations, sorts, contres, scènes, décors, sons et musiques repris et validés ; carte des Flèches au Hub.
- Contrôle du jeu et des sons, lot de corrections, optimisation sur mobile, grand nettoyage du code et du dossier partagé.
- Crédits, accessibilité, hauts faits.

## Prochaines étapes
1. APK et `.exe` d'essai : juger sur téléphone, puis un lot de corrections.
2. Mise en vente : page itch.io et visuels, démo gratuite dans le navigateur, puis Steam et Android.
3. Fin du nettoyage, CI allégée, dépôt privé en dernier.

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
