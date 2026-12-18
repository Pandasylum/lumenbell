# Feuille de route

## Fait
- Chapitre I v1.0 (itch.io + APK/AAB), source découpée ; fin, intro et outro refaites dans la DA (`da/ch1-fin`, `da/ch1-intro-outro`) ; phase III au Clocher (lots 1 à 4).
- Chapitre II : import, harmonisation avec le C1 (technique, gameplay, textes, visuels), nouveaux sorts, menu animé, planches P1/P2/P3 appliquées, son Earshot.
- Moteur commun `shared/` : langue, clés `lb-…`, audio, Veilleur et états, cinématiques, menu, cartes « à suivre », couleur du titre. Cadres « A · Estampe » et polices Alegreya (`docs/decisions/2026-11-28-cadres-polices.md`).
- Hub « La Couronne » (`site/`, `build/build_site.py`) ; package `com.lumenbell.game` ; zip itch.io unique.
- Nettoyages : 5 nov. (`docs/archive/docs/AUDIT-NETTOYAGE.md`), 6 déc. (code mort C2), 7 déc. (docs et dépôt).
- Chapitre III : fiche validée (PR #265), squelette, phase I, menu/intro/outro, son, relié au hub (détail : `docs/decisions/2026-12-07-c3-*.md`).

## Prochaines étapes
1. Fin du Chapitre I (cinématique de fin, plan large des Flèches, plan final ; `da/ch1-fin`, PR #157 fusionnée, maquette `docs/decisions/da/ch1-fin.js`) et intro et outro du Chapitre I (`da/ch1-intro-outro`, PR #165 fusionnée, maquette `docs/decisions/da/ch1-intro-outro.js`) : faites. Puis, dans l'ordre : cadres et polices, menu, son (et onomatopées, C1 puis C2 ; le son Earshot des deux séquences, à venir en jeu, remplacera les repères synthétisés actuels), Chapitre II, hub.
2. Test sur téléphone (ressenti, lisibilité, fluidité), dont l'APK du hub (`apk/hub-package`).
3. Moteur commun, tests (`engine/tests`) : suite des tests du moteur. Où vit le commun et principes à garder : `docs/PRINCIPES.md` ; ancien plan en sessions : `docs/archive/docs/COMMUN-audit-2026-10-28.md` §4.
4. ch2/perf : optimisation du Chapitre II, après la fusion des deux jeux : mesure des images par seconde, poids, minification ; build identique à chaque étape, comme pour le Chapitre I.
5. **Renommage LumenBell** : règle d'écriture du titre tranchée. Menu en majuscules « LUMENBELL » (fait) ; dans les titres, « LUMEN » en couleur du chapitre et « BELL » en crème ; au hub, « LUMEN » en jaune lanterne (#ffe066). Reste « LumenBell » dans les textes affichés, le titre de page, le nom d'app Android et les documents.
6. Plus tard : modules ES, Google Play, iOS ; chapitre III (Racines).

## Idées notées pour plus tard
- **Session « sorts et équilibrage »** (après C1) : régler fenêtres et durées des nouveaux sorts du Chapitre II (codés, voir `chapters/ch2-silent-bells/CH2-SPEC.md`). En tête : la phase III en Difficile (84 / 9 / 0 victoires du bot à 40 / 70 / 100 ms), le Difficile en général, la pénalité du reflet (0,6 s).
- **Déblocage progressif** (phases, difficultés) : à étendre à toute la série avec un écran commun ; désactivé pour les tests (constante de réglage dans le Chapitre II).
- **Revue complète des sorts, des fenêtres de contre et des effets des boss**, chapitre par chapitre : un tableau par chapitre (attaque, préparation, fenêtre, contre, effet, durée), puis équilibrage Facile / Normal / Difficile. À faire après les visuels et le test sur téléphone (session d'équilibrage).
- **Contre-attaque à jauge de fatigue** (chaque attaque du boss la fait monter, point faible dévoilé, contre-attaque automatique) : mécanique réservée à un chapitre suivant.
- **Écriture ancienne** (signes anguleux de la cloche) : à définir, pour « Couronne », « Lié », « cloche ».
- Cinématiques de phase du Chapitre II (trappe, descente, fin de phase II, transformation, fin de phase III) : non refaites avec `LB.cine` ; style à part, différent des intros et outros (décision de Kevin du 2 novembre 2026).

## Avant une sortie publique
- Vérifier les noms (TMview, INPI) et l'origine de l'icône.
- Keystore sauvegardé en deux endroits ; Play App Signing activé.
- Tester sur téléphone : musique en arrière-plan, pause/reprise, APK minifié.
