# Feuille de route

## Fait
- Chapitre I – Ember Bridge v1.0 (itch.io + APK/AAB).
- Découpage de la source du Chapitre I en fichiers.
- Import de Silent Bells, build et test dédiés (tag `ch2-import`).
- Chapitre II : harmonisation avec Ember Bridge (A technique, B gameplay et textes, C visuels), nouveaux sorts codés.
- Chapitre II : menu animé (Phare deviné, Veilleur, lumière volée), maquette du 1er décembre 2026.
- Audit des éléments communs (`docs/COMMUN.md`), vocabulaire unique bloquer / esquiver (`docs/GLOSSAIRE.md`).
- Code commun `shared/` (langue, clés `lb-…` avec migration depuis `eb-…`, audio) et source du Chapitre II en morceaux.
- Moteur commun fusionné : états du Veilleur (`engine/hero-states`), Veilleur unique (`engine/watcher`), couleur de la lanterne et des tirs (`engine/lantern-color`), intro et outro communes (`engine/cine`), menu commun (`menu/common`).
- Hub « La Couronne » (`site/`, `build/build_site.py`) : roue de réglages (hub, menus, jeu), pause Menu / Chapitres avec confirmation, page verrouillée contre le défilement, fond sonore du hub (variante c).
- Package `com.lumenbell.game` : `site/` entier dans l'APK, zip itch.io unique.
- Règles communes : couleur du titre (`LB.BRAND`), carte de défaite, lien suivant et carton « à suivre ».
- Chapitre I : phase II au fond de la Fonderie, esquive en pas de côté, lanterne du Colosse, fausse fin de Facile supprimée (`ch1/foundry-floor`, `ch1/dodge-side`).
- Chapitre II : cartes « à suivre » communes, intros et outros communes (`ch2/cinematics`).
- Chapitre I, phase III au Clocher : lots 1, 1b, 2, 3 et 4 faits (Colosse et attaques, contres et rage, décor du sommet, grêle, bombes, pierres, cri).
- Cadres « A · Estampe », polices Alegreya et titre « Cloche » dans `shared/` (28 nov. 2026, `da/cadres-polices`, PR #166 fusionnée) : `docs/decisions/2026-11-28-cadres-polices.md`. Hub passé aux cadres et aux polices Alegreya (`hub/mise-en-jeu`, `build/fonts-hub.css` supprimé). Fond de menu « brume » (`da/ch1-menu-brume`, PR #171) fusionné.
- Nettoyage pré-P3 fait (5 nov. 2026) : code mort et reliquats « Commencer » retirés, `store/` et scripts promo sortis, archivage dans `archives/`, builds régénérés. Détail : archives/docs/AUDIT-NETTOYAGE.md.

## Prochaines étapes
1. Fin du Chapitre I (cinématique de fin, plan large des Flèches, plan final ; `da/ch1-fin`, PR #157 fusionnée, maquette `docs/decisions/da/ch1-fin.js`) et intro et outro du Chapitre I (`da/ch1-intro-outro`, PR #165 fusionnée, maquette `docs/decisions/da/ch1-intro-outro.js`) : faites. Puis, dans l'ordre : cadres et polices, menu, son (et onomatopées, C1 puis C2 ; le son Earshot des deux séquences, à venir en jeu, remplacera les repères synthétisés actuels), Chapitre II, hub.
2. Test sur téléphone (ressenti, lisibilité, fluidité), dont l'APK du hub (`apk/hub-package`).
3. Moteur commun, tests (`engine/tests`) : suite des tests du moteur. Plan en sessions : `docs/COMMUN.md` §4.
4. ch2/perf : optimisation du Chapitre II, après la fusion des deux jeux : mesure des images par seconde, poids, minification ; build identique à chaque étape, comme pour le Chapitre I.
5. **Renommage LumenBell** : règle d'écriture du titre tranchée. Menu en majuscules « LUMENBELL » (fait) ; dans les titres, « LUMEN » en couleur du chapitre et « BELL » en crème ; au hub, « LUMEN » en jaune lanterne (#ffe066). Reste « LumenBell » dans les textes affichés, le titre de page, le nom d'app Android et les documents.
6. Plus tard : modules ES, Google Play, iOS ; chapitre III (Racines).

## Idées notées pour plus tard
- **Session « sorts et équilibrage »** (après C1) : régler fenêtres et durées des nouveaux sorts du Chapitre II (codés, voir `docs/CH2-SPEC.md`). En tête : la phase III en Difficile (84 / 9 / 0 victoires du bot à 40 / 70 / 100 ms), le Difficile en général, la pénalité du reflet (0,6 s).
- **Déblocage progressif** (phases, difficultés) : à étendre à toute la série avec un écran commun ; désactivé pour les tests (constante de réglage dans le Chapitre II).
- **Revue complète des sorts, des fenêtres de contre et des effets des boss**, chapitre par chapitre : un tableau par chapitre (attaque, préparation, fenêtre, contre, effet, durée), puis équilibrage Facile / Normal / Difficile. À faire après les visuels et le test sur téléphone (session d'équilibrage).
- **Contre-attaque à jauge de fatigue** (chaque attaque du boss la fait monter, point faible dévoilé, contre-attaque automatique) : mécanique réservée à un chapitre suivant.
- **Écriture ancienne** (signes anguleux de la cloche) : à définir, pour « Couronne », « Lié », « cloche ».
- Cinématiques de phase du Chapitre II (trappe, descente, fin de phase II, transformation, fin de phase III) : non refaites avec `LB.cine` ; style à part, différent des intros et outros (décision de Kevin du 2 novembre 2026).

## Avant une sortie publique
- Vérifier les noms (TMview, INPI) et l'origine de l'icône.
- Keystore sauvegardé en deux endroits ; Play App Signing activé.
- Tester sur téléphone : musique en arrière-plan, pause/reprise, APK minifié.
