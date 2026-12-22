# Décisions de design

Journal daté. Une décision validée n'est pas remise en question dans une autre session sans accord de Kevin.

## À valider (restés ouverts)
Deux points attendent encore Kevin ; les autres « à valider » des entrées archivées sont tranchés (bouton de la phase III, illusion, onomatopées, carte de défaite : validés le 30 octobre, `docs/decisions/2026-10-30-ch2-validations.md`).
- **Valeurs provisoires** pour la session d'équilibrage : table `SP` (nouveaux sorts), `DG.backWin` (retour de l'illusion), `HULL` (décor de la phase III), `SHOCK.form` (chocs par forme). Voir [sorts](docs/archive/DECISIONS-2026-10-27-28.md#sorts), [deuxième passe](docs/archive/DECISIONS-2026-10-27-28.md#deuxieme-passe), [retouches 3](docs/archive/decisions/2026-10-28-ch2-retouches-3.md).
- **Hypothèses des sessions sans surveillance** (décors C1, sorts, intro/outro, retouches) : choix faits sans pouvoir demander, jamais confirmés en bloc.

## Index
Une ligne par décision, ajoutée en fin de fichier ; le détail est dans `docs/decisions/<date>-<sujet>.md` (chercher par nom de fichier). Du 28 oct. au 16 déc. : `docs/archive/DECISIONS-index-2026-10-28-12-16.md`. Du 26 oct. au 1er nov., entrées longues : `docs/archive/DECISIONS-2026-10-26-11-01.md`. Toujours en vigueur sauf décision plus récente ; grep permis dans ces deux fichiers.

- 2026-12-18 · AGENTS.md source unique, audit de rangement validé, doc seule = aucun test ni CI : docs/decisions/2026-12-18-agents-rangement.md
- 2026-12-18 · Architecture cible validée (découpage par phase, docs/textes/, fiche CLAUDE.md par chapitre, stock de sons, C2 en dernier) : docs/decisions/2026-12-18-architecture-cible.md
- 2026-12-18 · Lot 5 textes : commande unique `node tests/texts.js ch1|ch2|ch3|commun [--write]`, listes dans docs/textes/ (sans fichier:ligne), CH2-SPEC.md dans le dossier du C2 ; aucun texte du jeu changé : docs/decisions/2026-12-18-lot5-textes.md
- 2026-12-18 · Lot 6 sons communs niveau 1 : 7 sons du Veilleur dans `shared/sounds/`, paquets `site/chN/sounds/` identiques, aucun changement pour le joueur : docs/decisions/2026-12-18-sons-communs-niveau1.md
- 2026-12-18 · Lot 7 : un seul dossier de sons `shared/sounds/`, liste `sounds` par chapitre dans `chapter.json`, build n’emballe que la liste, `site/` identique : docs/decisions/2026-12-18-dossier-sons-unique.md
- 2026-12-18 · Lot 11 C3 : fichiers dans l'ordre d'exécution, coupe `20-p1-logic` / `30-p2-logic`, `70-texts`, mêmes textes, code identique ; 4 noms diffèrent du plan (26-fx, 27-rages, 60-da-scenes, 84-sfx) : docs/decisions/2026-12-18-lot11-c3-deplacements.md
- 2026-12-18 · Lot 12 C2 : fichiers dans l'ordre d'exécution, boss par phase, `80-sfx-combat` fondu, `70-texts`, `64-prologue` coupé (`80-cine-intro` / `38-spells`), mêmes textes, code identique ; écarts au plan à valider : docs/decisions/2026-12-18-lot12-c2-deplacements.md
- 2026-12-18 · Hub revu validé sur planche (tour I en feu, étincelle 3 fois, tours et rempart redessinés, habit du Veilleur corps seul, tête inchangée, décor vivant) : docs/decisions/2026-12-18-hub-revu-vfx.md
- 2026-12-18 · Changements d'écran glissés validés sur planche (panneaux 0,26 s / 0,18 s, noir 0,3 s puis 0,55 s) : docs/decisions/2026-12-18-ecrans-glisses-vfx.md
- 2026-12-18 · Veilleur : passage d'une pose à l'autre sans saut (glissé, coup reçu, inertie de la lanterne), validé sur planche : docs/decisions/2026-12-18-veilleur-poses-vfx.md
- 2026-12-18 : éléments des tours II eau, III ronce, IV givre validés sur planche (docs/planches/hub-elements.html), détail dans docs/decisions/2026-12-18-hub-revu-vfx.md.
- 2026-12-18 · Sorts et contres du C1 (lot 5 VFX) : la phase III fait foi, plus de voile blanc, contre du souffle sans dash, boule renvoyée au visage, signaux par le feu : docs/decisions/2026-12-18-sorts-c1-vfx.md
- 2026-12-18 · Sorts de décor du C3 (lot 7 VFX) : écorce, épine, liane et ronces (phases I et II) dessinées comme le bois, sans contour noir ni vert fluo, validé sur planche : docs/decisions/2026-12-18-sorts-decor-c3.md
- 2026-12-18 · Sorts de décor du C2 (lot 6 VFX) : planche, clous, éclats et chaîne dessinés comme la cale, sans halo, validé sur planche : docs/decisions/2026-12-18-sorts-decor-c2.md
- 2026-12-18 · Décors du C1 refaits en volume et vivants (pont, Fonderie, Clocher, menu), méthode réutilisable pour C2 et C3 : docs/decisions/2026-12-18-decors-c1-vivants.md
- 2026-12-19 · Boss du C3 (lot 8 VFX) : finition façon Colosse (trois tons, liseré de lune, sève rare), validée sur planche ; nouveau design souche et cerf refusé : docs/decisions/2026-12-19-boss-c3-finition.md
- 2026-12-19 · Chapitre IV : planches des trois phases validées (décors au niveau du C1, boss plus effrayants, parasite dans la plume, Scribe qui disparaît et revient avec la salle, Grand Blanc plus horrible) : docs/decisions/2026-12-19-c4-planches.md
- 2026-12-19 · Boss du C3 : entrées, sorties et transitions refaites (métamorphose à vue des égarés, onde de choc sans foudre, masse en volume, cerf qui sort de la souche), validées sur planche : docs/decisions/2026-12-19-boss-c3-transitions.md
- 2026-12-19 · Décors du C2 refaits en volume et vivants (salle des miroirs, cale, récifs), méthode du C1, validés sur planche : docs/decisions/2026-12-19-decors-c2-vivants.md
- 2026-12-19 · Décors du C3 refaits en volume et vivants (un seul lieu qui change d'état par phase : parvis en fuite, tour à pans, village, muret, vie), validés sur planche : docs/decisions/2026-12-19-decors-c3-vivants.md
- 2026-12-19 · VFX lot 8, boss du C1 et du C2 : le Colosse entre en cinq pas lourds, étoile et gros éclats retirés en P2, la Voix traverse le miroir et sa robe tombe à l'eau, nuit à la place du voile blanc dans les cinés du C2, validés sur planche : docs/decisions/2026-12-19-boss-c1-c2-vfx.md
- 2026-12-19 · Bruitages du C1 en vrais enregistrements CC0 (8 sons, sans réverb, sous l'ambiance) : docs/decisions/2026-12-19-bruitages-c1-reels.md
- 2026-12-19 · Fonderie (C1 P2) : flammes ajoutées retirées, mur du fond et four refaits en volume (nef, ateliers, haut fourneau), validés sur planche : docs/decisions/2026-12-19-fonderie-fond.md
- 2026-12-19 · Sorts restants du C2 et du C3 (éclats de miroir de la Voix en verre peint, bras-racines de la rage de la masse en volume, ronces du Semis), validés sur planche : docs/decisions/2026-12-19-sorts-restants.md
- 2026-12-19 · VFX lot 9, HUD de combat commun : cases de vie taillées qui se fendent et tombent au coup, glissent au soin et au début du combat, dernière vie qui respire, repère de rage en dent, validés sur planche : docs/decisions/2026-12-19-hud-vfx.md
- 2026-12-19 · Bruitages C2 et C3 en vrais enregistrements CC0 : sons du C1 réutilisés + 8 nouveaux · docs/decisions/2026-12-19-bruitages-c2-c3-reels.md
- 2026-12-19 · C1 plus dynamique sans être plus dur : pauses habitées, pause du pont à 0,8-1,4 s en Facile et Normal, temps forts communs (caméra, gerbe de braises), le Colosse pousse le geyser au Clocher ; pauses habitées et temps forts pour tous les chapitres : docs/decisions/2026-12-19-c1-dynamique.md
- 2026-12-19 · C2 plus dynamique sans être plus dur : pauses habitées des quatre boss (la Voix approche, l'Ancien se remonte cran par cran, les tentacules du Phare ondulent, la Sans-Fond respire), temps forts communs à la place du zoom de riposte du C2 : docs/decisions/2026-12-19-c2-dynamique.md
- 2026-12-19 · C3 plus dynamique sans être plus dur : pauses habitées des quatre boss (égarés, chef, souche à base fixe, cerf), temps forts communs branchés ; aucune valeur de jeu : docs/decisions/2026-12-19-c3-dynamique.md
- 2026-12-19 · Tuto et difficulté, les trois chapitres : une seule leçon en combat (premier « bloquer » du C1, Facile et Normal), aucune pour l'esquive ; Difficile garde le rythme et les combos du Normal, ne se distingue que par les valeurs communes et des sorts ou mécaniques ajoutés avec modération : docs/decisions/2026-12-19-tuto-difficulte.md
- 2026-12-19 · C2, Difficile soulagé et Facile simplifié : Difficile au rythme et aux combos du Normal, un ou deux ajouts gardés par boss (écho permanent ; 4e coup d'ancre, chaîne de la Lame de fond ; signature et 4e pic du Phare) ; Facile de la Voix à un sort par série ; écart entre impacts 0,75 s partout : docs/decisions/2026-12-19-c2-difficile-facile.md
- 2026-12-19 · Difficile du C1 : rythme, pauses et séries du Normal aux trois phases ; un ajout par boss (double lancer au pont, boule de feu annoncée qui conclut un sort à distance à la Fonderie et en seconde vie du Clocher, rages propres à la seconde vie) : docs/decisions/2026-12-19-difficile-c1.md
- 2026-12-19 · Aide visuelle : une frise commune au-dessus du Veilleur (appuyer, tenir, relâcher, ne rien faire ; série visible d'avance), anciens repères retirés aux trois chapitres : docs/decisions/2026-12-19-aide-visuelle-frise.md
- 2026-12-19 · C3, Difficile : rythme, pauses, combos et nombre d'éléments du Normal ; une signature par boss (Semis, Relâche piégée de la boule, vesse géante, essaim à tenir) ; rage 2 et valeurs communes inchangées : docs/decisions/2026-12-19-c3-difficile.md
- 2026-12-19 · Facile, phase III : 6 PV par partie et rage à 3 PV, valeur commune (`LB.BOSS_DIFF.easy`), les deux parties gardées dans tous les modes : docs/decisions/2026-12-19-c3-difficile.md
- 2026-12-19 · Temps morts dans les sorts C2-C3 : le repos habité se prolonge dans les creux des sorts (égarés, chef, souche ; Ancien, Phare), rien pendant les rages, aucun timing changé : docs/decisions/2026-12-19-temps-morts-sorts.md
- 2026-12-19 · Parfait et critique lisibles, sans texte : étoile à rayons, arrêt plus long et tintement au parfait ; éclats gardés en l'air qui frappent une seconde fois au critique (2 cases, cloche) ; la leçon ne compte jamais comme parfait ; commun `LB.parfait` : docs/decisions/2026-12-19-parfait-critique.md
- 2026-12-19 · Mobile en paysage : arène entière dans son cadre sur toute la hauteur (jamais rognée), vies au-dessus des personnages, phases au centre, Menu en haut à droite qui met en pause (Réessayer dans le menu), bouton d'action rond et plein en bas à droite, APK en paysage ; commun `LB.LAND_T` : docs/decisions/2026-12-19-mobile-paysage.md
- 2026-12-20 · Tous les bruitages restants (169 sons des chapitres + 4 du hub) en vrais enregistrements CC0, même recette que les PR 386 et 392 ; musiques gardées : docs/decisions/2026-12-20-tous-les-sons-cc0.md
- 2026-12-20 · Facile plus doux : récupération 0,5 s, tenue 4 s avant fatigue, aide visuelle proposée à chaque défaite (Facile et Normal), moins de coups à la file au Phare et aux 4 boss du C3 ; PV inchangés : docs/decisions/2026-12-20-facile-doux.md
- 20 déc. : haut fait « Je suis un grand garçon » (C1, 3 phases sans aide, tous modes). Voir docs/decisions/2026-12-20-grand-garcon.md
- 2026-12-20 · Paysage mobile : décor de chaque phase vraiment prolongé jusqu'aux bords de l'écran (jamais de miroir), arène inchangée, LB.ailes : docs/decisions/2026-12-20-decors-larges-paysage.md
- 2026-12-20 · Personnages d'une seule pièce : un liseré de silhouette pour le Colosse, lueur des cloches du C2 gardée dans la pièce, souche et cerf sans trous ni zébrures, plus clairs, souche qui sort d'un sol qui s'ouvre, haut du corps vivant à l'entrée du Colosse : docs/decisions/2026-12-20-lissage-personnages.md
- 2026-12-20 · Textes C2 et C3 validés par Kevin (4 textes C2, cinés et 9 cartes C3, FR+EN) : PR 415 ; relevé dans docs/textes/ch2.md et ch3.md
- 2026-12-20 · Boss pré-rendus : Ancien (C2 P2), égarés et décor (C3 P2) peints une fois puis posés, même dessin : docs/decisions/2026-12-20-boss-pre-rendus.md
- 2026-12-20 · Bruitages fondus dans l'ambiance (saturation, aigus coupés, volume par famille sous la musique, teinte par chapitre), 23 sons hors sujet ou cristallins rechoisis : docs/decisions/2026-12-20-fonte-sons.md
- 2026-12-20 · Bras lointain de l'Ancien (C2 P2) : segments enfin dessinés, y compris à sa chute : docs/decisions/2026-12-20-bras-lointain-ancien.md
- 2026-12-20 · C1 P3 Difficile : bombe de braise lancée à la main (geste propre, sans feu craché) au lieu de la boule de feu, après pierres, grêle, ondes, souffle, une fois sur deux : docs/decisions/2026-12-20-bombe-braise-c1.md
- 2026-12-20 · La Sans-Fond refaite au rendu du C1 (gueule verticale, tentacules liés aux pièces et aux attaques) : docs/decisions/2026-12-20-sans-fond-refonte.md
- 2026-12-20 · Bruitages cohérents avec l'image : grosse chaîne grave, un seul coup de cloche par balancement, cris coupés avec l'image : docs/decisions/2026-12-20-sons-coherents.md
- 2026-12-20 · Tours des cinés du C1 en ombre (Flèches à la forme du hub, Phare sommet rempli), fonction commune LB.da.fleche : docs/decisions/2026-12-20-tours-ombres-c1.md
- 2026-12-21 · Chaque bruitage accordé à son image (sujet et durée du geste), moments forts plus présents, bruitages +1,5 dB : docs/decisions/2026-12-21-sons-accord-image.md
- 21 déc. : calques vidés par le navigateur (C1 P3, décor noir) : détection et reconstruction automatiques (LB.mem.lost), C1 P3 ~25 Mo plus léger. Cause non reproduite en local (hypothèse : mémoire graphique saturée).
- 2026-12-21 · Bouton d'action : bleu au repos, doré à l'appui, clic au changement de phase · docs/decisions/2026-12-21-bouton-trois-etats.md
- 21 déc. (lot 2) : mode économe automatique : après 2 pertes de calques (LB.mem.lost) sur l'appareil, drapeau localStorage lb-lowmem ; au chargement suivant LB.DPR_MAX = 1,5 (comme le tactile) pour les trois chapitres (C3 DEC_T.k, fitMain C2/C3). Jamais de bascule en plein combat. C1 P3 mesuré 96 → 61 Mo.
- 2026-12-21 · Textes du C4 Frostbound validés, repris mot pour mot FR et EN (docs/textes/ch4.md, notes de mise en scène gardées) · docs/decisions/2026-12-21-c4-textes.md
- 2026-12-21 · C4 P1 gameplay en marche continue : un bouton d'esquive, 4 sorts, rage 1, rage 2 et rappel en Difficile, ultime, 8/10/14 Frères · docs/decisions/2026-12-21-c4-p1-gameplay.md
- Bouton d'action : lanterne du Veilleur, aucun mot (planche bouton-sans-nom, A validée par Kevin 21 déc.) ; aria-label Action.
- 2026-12-21 · Un vortex à chaque relâcher du C3 (porteurs, villageois, marcheurs, boule, charge du cerf) : docs/decisions/2026-12-21-c3-vortex-relachers.md
- 2026-12-21 · Musiques du C4 : thème « Givre » décliné, tempo montant, boost après chacune des 2 rages du Grand Blanc (en cours de validation) · docs/decisions/2026-12-21-c4-musiques.md
- 2026-12-21 · C4 P1 planche de gameplay validée : mur de glace en leçon (tenir, relâcher), brèches, chute à 1 PV, chœur de rage 2, ultime à double gouffre, vivant exigé au code · docs/decisions/2026-12-21-c4-p1-planche-gameplay.md
- 2026-12-21 · C4 P2 Sentinelle : sorts en figures de 2 temps, reflets, rages et ultime, éclat renvoyé en Difficile, écart rage 1 Difficile à 8 · docs/decisions/2026-12-21-c4-p2-sorts.md
- 2026-12-21 · Cinés intro et outro du C4 : 5 + 5 plans, tour de givre au pont, tour V grise allumée, à suivre Ashen Vigil · docs/decisions/2026-12-21-c4-cines.md
- 2026-12-21 · Menu du C4 : aileron du Grand Blanc et yeux dans la brume devant la lune ; aileron au loin au plan 4 de l'intro · docs/decisions/2026-12-21-c4-menu.md
- 2026-12-21 · Fin P3 C1 : lueurs des tours à la baie, glas recoupé sur l'onde, dings de la P3 retirés (parfait gardé) · NOTES.md du C1
- 2026-12-21 · C4 P2 Sentinelle : planche des sorts et contres validée (signe par geste, vortex officiel, entrée, cape bleue, premier plan fixe) · docs/decisions/2026-12-21-c4-p2-planche-sorts.md
- 2026-12-21 · C4 P3 : Scribe court, Grand Blanc puis Grand Blanc avancé (regain), PV 4+8+8 en Normal, sorts à 2-3 actions, rages 4-6, souvenirs à absorber, souvenir arraché en Difficile · docs/decisions/2026-12-21-c4-p3-sorts.md
- 2026-12-21 · Calques vidés par le téléphone : réparation commune dans `LB.mem`, contrôlée par `tests/calques.js` en CI · shared/NOTES.md
- 2026-12-21 · Refonte graphique de tout le jeu : ordre des lots, méthode, contrôles mobiles, éléments communs, tableau des vortex · docs/decisions/2026-12-21-refonte-da.md
- 2026-12-21 · Nouveau Veilleur commun : corps articulé, bâton dans la main de devant, crosse et lanterne refaites, même dessin partout ; demi-tours en volume pour tous les personnages · docs/decisions/2026-12-21-veilleur.md, 2026-12-21-refonte-da.md
- 2026-12-21 · Hub et menus C1 à C3 refaits : tours en volume sur une mer de nuages, scènes de menu à la forme de l'écran, 30 i/s dans les menus et 60 au hub · docs/decisions/2026-12-21-hub-menus.md
- 2026-12-21 · Nouvelle Voix Creuse (C2 phase I) : corps en volume, visage-miroir à facettes, gorge à cordes, sorts en filets continus, contres ambre ; aucun timing changé · docs/decisions/2026-12-21-voix.md
- 2026-12-21 · Fonderie, Clocher, intro et outro du C1 redessinés (planche validée) ; décors de P2 et P3 codés, cinématiques après le nouveau Colosse · docs/decisions/2026-12-21-c1-fonds.md
- 2026-12-21 · Tests : plan unique (`tests/plan.js`), temps simulé sans attente, robots du C3 qui exigent la victoire, C3 lancé avec `shared/` · docs/decisions/2026-12-21-tests-plan-unique.md
- 2026-12-21 · C3 phase III, Brame du cerf en Difficile : une rafale de moins, la grande à 3,15 s, tenue sous la fatigue · docs/decisions/2026-12-21-c3-brame-difficile.md
- 2026-12-21 · Nouveaux fonds du C2 (salle des miroirs, cale, récifs) ; référence des décors = P1 du C1 refaite ; mur de la rage de l'Ancien prêt en trois états · docs/decisions/2026-12-21-fonds-c2.md
- 2026-12-21 · Android : API 36 visée (Capacitor 8.7.1), outils figés, Android 7 au minimum · docs/decisions/2026-12-21-android-api36.md
- 2026-12-21 · Charte des boutons et des textes : Estampe affinée (pinceau, ombre de papier, appui qui s'enfonce), boutons des panneaux centrés, 44 px au moins ; plaques de métal refusées · docs/decisions/2026-12-21-charte-boutons-textes.md
- 2026-12-21 · Nouvel Ancien de Rouille (C2 phase II) : corps, sorts, contres, mur de la rage, entrée et fin · docs/decisions/2026-12-21-ancien.md
- 2026-12-21 · Nouvelles intro et outro du C2 : la lune derrière le Phare, aube chaude, Flèches lues à leur baie ; textes et durées inchangés · docs/decisions/2026-12-21-cines-c2.md
- 2026-12-21 · C3 phase III : souche et cerf redessinés, sorts et contres, transition à vue (9,4 s), Brame avec 1 s de marge et signal avancé · docs/decisions/2026-12-21-c3-souche-cerf.md
- 2026-12-22 · Colosse redessiné (corps, sorts, contres), cuir et fer, blessures de la phase III l'une après l'autre · docs/decisions/2026-12-22-colosse.md
- 2026-12-22 · C1, lot 2 : intro, outro et tableau final de la phase III repeints ; textes et durées inchangés, cadre remonté sur téléphone · docs/decisions/2026-12-21-c1-fonds.md
- 2026-12-22 · C3 : trois fonds repeints, de plus en plus sombres et lisibles, voile des rages allégé, nouvelles intro et outro ; textes et durées inchangés · docs/decisions/2026-12-22-c3-fonds-cines.md
- 2026-12-21 · Nouveaux égarés (C3 phase I) : neuf corps en volume, villageois, transformation à vue, sorts, contres et vortex redessinés ; aucun timing changé · docs/decisions/2026-12-21-egares.md
- 2026-12-21 · Nouveau chef aux ramures (C3 phase II) : corps, masse d'égarés, entrée, sorts, contres et rage 1 redessinés ; le tas se peint en deux calques ; aucun timing changé · docs/decisions/2026-12-21-chef-ramures.md
- 2026-12-22 · Phare et Sans-Fond redessinés avec les pièces du nouvel Ancien (corps, sorts, contres, entrée, passage, mort) ; lampe de tête de l'Ancien refaite · docs/decisions/2026-12-21-phare.md
- 2026-12-22 · Contrôle de la structure après la refonte : code mort retiré, planches remplacées archivées, relevé des effets restés dans l'ancien style ; rendu identique · docs/decisions/2026-12-22-controle-structure.md
