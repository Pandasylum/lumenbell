# Décisions de design

Journal daté. Une décision validée n'est pas remise en question dans une autre session sans accord de Kevin.

## À valider (restés ouverts)
Trois points attendent encore Kevin ; les autres « à valider » des entrées archivées sont tranchés (bouton de la phase III, illusion, onomatopées, carte de défaite : validés le 30 octobre, `docs/decisions/2026-10-30-ch2-validations.md`).
- **Valeurs provisoires** pour la session d'équilibrage : table `SP` (nouveaux sorts), `DG.backWin` (retour de l'illusion), `HULL` (décor de la phase III), `SHOCK.form` (chocs par forme). Voir [sorts](docs/archive/DECISIONS-2026-10-27-28.md#sorts), [deuxième passe](docs/archive/DECISIONS-2026-10-27-28.md#deuxieme-passe), [retouches 3](docs/archive/decisions/2026-10-28-ch2-retouches-3.md).
- **Difficile du Chapitre II « nettement plus dur »** (fenêtre asymétrique, deux rages, dernier assaut à 1 PV) : à reprendre en équilibrage. Voir [états du Veilleur](docs/archive/DECISIONS-2026-10-27-28.md#etats-veilleur), [retouches](docs/archive/DECISIONS-2026-10-27-28.md#retouches).
- **Hypothèses des sessions sans surveillance** (décors C1, sorts, intro/outro, retouches) : choix faits sans pouvoir demander, jamais confirmés en bloc.

## Index des fichiers de décision (`docs/decisions/`)
Les nouvelles décisions ont chacune leur fichier daté ; une ligne par fichier ici.
- [2026-10-28 · `engine/shared` : décisions sur l'audit des éléments communs, `shared/`, `LB`, clés `lb-…`](docs/decisions/2026-10-28-engine-shared.md)
- [2026-10-28 · `engine/audio` : `LB.audio` à contexte unique, réglages `lb-snd` / `lb-mus`, sons inchangés](docs/archive/decisions/2026-10-28-engine-audio.md)
- [2026-10-28 · Chapitre II, troisième passe de retouches (`ch2/retouches-3`) : phase III, onomatopées, chocs par forme](docs/archive/decisions/2026-10-28-ch2-retouches-3.md)
- [2026-10-30 · Chapitre II, validations de Kevin : « Bloquer », illusions, onomatopées, carte de défaite](docs/decisions/2026-10-30-ch2-validations.md)
- [2026-10-31 · Chapitre II, application de `CHANGEMENTS.md` A, B, C, H, J(a), J(b)](docs/decisions/2026-10-31-ch2-lore-changements.md)
- [2026-10-30 · entrées Lore des 28 et 29 octobre : renvoi au journal de `docs/LORE.md` §15](docs/decisions/2026-10-30-decisions-lore-renvoi.md)
- [2026-10-31 · `engine/hero-states` : machine à états unique du Veilleur ; Épreuve à 4 PV](docs/decisions/2026-10-31-engine-hero-states.md)
- [2026-10-30 · voix : berceuse du chapitre III formantique ; voix du Roi Spectral enregistrée puis modulée](docs/decisions/2026-10-30-voix.md)
- [2026-11-01 · menus : nom de l'Épreuve dans tous les menus, sous-titres communs à tous les chapitres](docs/decisions/2026-11-01-menus-epreuve-sous-titres.md)
- [2026-11-01 · `engine/watcher` : un seul Veilleur dessiné (`LB.drawWatcher`), celui du Chapitre I, respiration au repos](docs/decisions/2026-11-01-engine-watcher.md)
- [2026-11-01 · `engine/cine` : intro et outro communes (`LB.cine`), titre de fin d'intro commun (`LB.title`)](docs/decisions/2026-11-01-engine-cine.md)
- [2026-11-01 · Chapitre I : phase II au fond de la Fonderie, sans chute ni passerelle](docs/decisions/2026-11-01-ch1-foundry-floor.md)

- [2026-11-01 · idées validées : nom « LumenBell », fausse fin de Facile supprimée, esquive](docs/decisions/2026-11-01-idees-validees.md)
- [2026-11-01 · Chapitre I, phase II : esquive en pas de côté, contres et Finish au sol](docs/decisions/2026-11-01-ch1-esquive-pas-de-cote.md)
- [2026-11-01 · `menu/common` : menu, cartes, pause, HUD, aide et plein écran communs (table `CHAPTER`)](docs/decisions/2026-11-01-menu-common.md)
- [2026-11-01 · `ch1/foundry-floor` : application de K, L, G, D ; Veilleur sur un bloc](docs/decisions/2026-11-01-ch1-foundry-floor-application.md)
- [2026-11-02 · version affichée v1.0.0, titre du menu « LUMENBELL », règle « à suivre »](docs/decisions/2026-11-02-version-et-titre.md)
- [2026-11-08 · `chore/version-0-2-0` : version du jeu v0.2.0, une seule pour la série](docs/decisions/2026-11-08-version-0-2-0.md)

- [2026-11-02 · package Android `com.lumenbell.game`, hub unique `site/`, déblocage par la vraie fin du précédent](docs/decisions/2026-11-02-apk-hub-package.md)

## Entrées rédigées du 26 oct. au 1er nov. 2026
Archivées, inchangées : `docs/archive/DECISIONS-2026-10-26-11-01.md` (lore et textes C1, organisation GitHub, C2 import / écarts / gameplay / décors / sorts / intro-outro / retouches, audit commun, Phare d'avant C1). Toujours en vigueur.

## Index (suite)
- [2026-11-01 · `engine/lantern-color` : lanterne jaune neutre, tirs jaune-blanc, Chapitre I relié à `LB.watcherLanternCol`](docs/decisions/2026-11-01-lanterne-couleur-releve.md)
- [2026-11-02 · `engine/tests` : `input.js` ajouté à la CI, course de `keys.js` corrigée côté test](docs/decisions/2026-11-02-engine-tests.md)
- [2026-11-01 · `ch2/cinematics` : cinématiques du Chapitre II au style du Chapitre I, carte « à suivre » commune](docs/decisions/2026-11-01-cinematiques-et-a-suivre.md)
- [2026-11-02 · `engine/next-card` : un seul module de carton « à suivre » (`LB.nextCard`, `LB.NEXT_T`)](docs/decisions/2026-11-02-cine-style-chapitres.md)
- [2026-11-02 · `engine/brand-colors` : une seule règle de couleur pour « LUMENBELL », table `LB.BRAND`](docs/decisions/2026-11-02-brand-colors.md)

- 2026-11-02 : titre du menu (cartes des deux chapitres) affiché en capitales (« LUMENBELL ») par `text-transform` dans `shared/js/28-ui.js` ; texte, couleurs et tailles inchangés, titre de page et autres textes non touchés.
- [2026-11-02 · `menu/common-ui` : lien « chapitre suivant » et carte de défaite / de fin communs](docs/decisions/2026-11-02-menu-common-ui.md)
- [2026-11-02 · `menu/crown` A : hub `site/` (six tours + centre), `build/build_site.py`, « Retour » dans les chapitres](docs/decisions/2026-11-02-hub-site.md)
- [2026-11-02 · `menu/crown-fixes` : réglages du hub, réinitialisation maintenue, trois fonds sonores, fin de chapitre → hub](docs/decisions/2026-11-02-hub-fixes.md)
- [2026-11-02 · `menu/crown-fixes-2` : mouvement réduit système seul, états des tours, carte d'entrée sous la tour](docs/decisions/2026-11-02-hub-fixes-2.md)
- [2026-11-02 · `hub/cleanup` : fond sonore du hub = variante c « nébuleuse », `CHAPTER.next` retiré](docs/decisions/2026-11-02-hub-fond-sonore.md)
- [2026-11-02 · `menu/chapter-settings` : roue de réglages dans le menu des chapitres, pause → Menu avec confirmation](docs/decisions/2026-11-02-chapter-settings.md)
- [2026-11-03 · `ui/lock-scroll` : page verrouillée (html/body `overflow:hidden`, `overscroll-behavior:none`, `touch-action:none`, `position:fixed`, `100dvh`) dans le hub et les deux chapitres ; panneaux défilants (`.ov`, `.hsbox`) en `contain` + `pan-y`. Contrepartie à valider : en portrait très petit, un chapitre plus haut que l'écran est rogné au lieu de défiler.] ⚠ sans fichier lié : information gardée telle quelle, à documenter dans `docs/decisions/`.
- [2026-11-02 · `apk/hub-package` : package `com.lumenbell.game`, workflow Android copie `site/`, zip itch `lumenbell-site.zip`](docs/decisions/2026-11-02-apk-package-applique.md)
- [2026-11-03 · `menu/outro-once` : depuis le hub, l'outro ne s'enchaîne qu'une fois (drapeau `lb-chN-outro`)](docs/decisions/2026-11-03-outro-une-fois.md)
- [2026-11-03 · `ch2/phare-refonte` : Phare Noyé avec les seules pièces de l'Ancien, phares tournants au sommet](docs/decisions/2026-11-03-ch2-phare-refonte.md)
- 2026-11-04 — CI quota : seul le périmètre touché tourne sur PR (smoke toujours, voir NOTES « Outillage »). Décision à valider : push sur main sans annulation, build/tests/workflow = tous les périmètres, Chapitre I = smoke seul, pas de job hub dédié (les étapes sautent via la sortie du job changes).
- [2026-11-04 · `fix/ui-pause-gate-help` : « Menu » de la pause ouvre directement « Quitter le combat ? »](docs/decisions/2026-11-04-pause-menu.md)
- [2026-11-04 · `fix/ui-pause-gate-help` : scène du menu masquée dès le premier rendu, écran de démarrage d'abord](docs/decisions/2026-11-04-ecran-demarrage.md)
- [2026-11-04 · `fix/ui-pause-gate-help` : aide visuelle verrouillée en Difficile comme en Épreuve](docs/decisions/2026-11-04-aide-difficile.md)
- [2026-11-04 · `fix/first-paint` : premier rendu des chapitres et du hub = seul l'écran « Commencer »](docs/decisions/2026-11-04-premier-rendu.md)
- [2026-11-04 · `fix/ch2-rage-pv` : Chapitre II, PV du boss et seuils de rage calqués sur le Chapitre I](docs/decisions/2026-11-04-c2-pv-rage-calque-c1.md)
- [2026-11-04 · `refactor/gate-css-source` : règles de l'écran de démarrage dans une source unique `shared/css/gate.css`](docs/decisions/2026-11-04-gate-css-source-unique.md)
- [2026-11-04 · `c2/voix-retouches` : La Voix, écarts d'impacts par difficulté, volées, pluie, Echo réservé aux rages](docs/decisions/2026-11-04-voix-equilibrage.md)
- [2026-11-04 · `c2/voix-sorts` : Chapitre II, la rage se relance tant que le boss n'est pas touché](docs/decisions/2026-11-04-c2-rage-relance-c1.md)
- [2026-11-05 · `c2/sons` : Chapitre II, ambiance sonore des cinématiques (pleurs, complainte, cloche fêlée, marée)](docs/decisions/2026-11-05-c2-ambiance-sonore.md)
- [2026-11-05 · `ch2/validations-5nov` : fin de phase II, cartes de défaite par phase, « Cœur turquoise », fêlure, murmure](docs/decisions/2026-11-05-ch2-validations.md)
- [2026-11-05 · `ch2/ancien-sorts` : Chapitre II, phase II, refonte des sorts de l'Ancien de Rouille, contres par sort](docs/decisions/2026-11-05-ch2-ancien-sorts.md)
- [2026-11-05 · `c2/rythme-uniforme` : Chapitre II, rythme interne identique dans les trois difficultés, règle dans CLAUDE.md](docs/decisions/2026-11-05-rythme-uniforme.md)
- [2026-11-06 · `shared/boss-rules` : `LB.BOSS_RULES`, `LB.rageState` et `LB.healFor` communs, Chapitre I non réécrit](docs/decisions/2026-11-06-boss-rules.md)
- [2026-11-05 · chapitres I et II sans écran « Commencer » (le hub le garde)](docs/decisions/2026-11-05-chapitres-sans-commencer.md)
- [2026-11-05 · nettoyage pré-P3 : archivage dans `docs/archive/`, `store/` et `build/promo*` retirés, code mort supprimé](docs/decisions/2026-11-05-nettoyage-pre-p3.md)
- [2026-11-06 · `c2/voix-x1` : la Voix perd son accélérateur de boss (`VOICE_SPEED` 1,1 → 1)](docs/decisions/2026-11-06-voix-vitesse-x1.md)
- [2026-11-06 · `c2/voix-refonte` : La Voix Creuse plus menaçante sans accélérer ; valeurs provisoires dans `SP`](docs/decisions/2026-11-06-voix-refonte.md)
- [2026-11-06 · `feat/ch2-lisibilite-voix-ancien-phare` : lisibilité de la Voix, de l'Ancien et du Phare](docs/decisions/2026-11-06-ch2-lisibilite-voix-ancien-phare.md)
- [2026-11-06 · `feat/ch2-phare-finitions` : finitions du Phare (rage finale, contres par sort, sons tap / tenir)](docs/decisions/2026-11-06-ch2-phare-finitions.md)
- [2026-11-08 · `claude/wizardly-feynman-vfy6dv` : Chapitre II, faire comprendre le tenir (lanterne, dôme, cinématiques obligatoires)](docs/decisions/2026-11-08-ch2-phare-apprendre-a-tenir.md)
- [2026-11-08 · `feat/p3-premier-faisceau-attend` : le premier faisceau du Phare attend le maintien en Facile et Normal](docs/decisions/2026-11-08-premier-faisceau-p3-attend-joueur.md)
- [2026-11-08 · `fix/mobile-pixelisation` : plafond du rapport de pixels tactile à 1,75 (`LB.DPR_COARSE_MAX`)](docs/decisions/2026-11-08-plafond-dpr-tactile.md)
- [2026-11-08 · `feat/hub-onglet-tuto` : onglet « Tuto » du hub, texte seul, bloc partagé `LB.tuto`](docs/decisions/2026-11-08-onglet-tuto-hub.md)
- [2026-11-08 · `chore/build-site-seul` : seul `site/` est généré et commité, `dist/` de chapitres supprimés](docs/decisions/2026-11-08-build-site-seul.md)
- [2026-11-09 · `ch2/musique-p3-paliers` : musique de la phase III forme II en deux paliers (`MUSIC.tier`)](docs/decisions/2026-11-09-ch2-musique-p3-paliers.md)
- [2026-11-09 · `ch2/p3-implosion-charge` : charge lisible puis explosion de l'implosion du dernier assaut du Phare](docs/decisions/2026-11-09-ch2-implosion-charge.md)
- [2026-11-09 · `ch2/glas-chaine-visible` : chaîne du décor du Glas de l'Ancien plus lisible (`DCHAIN_FX`)](docs/decisions/2026-11-09-ch2-glas-chaine-visible.md)
- [2026-11-09 · `fix/tuto-perdu-apres-maj` : rattrapage de l'onglet Tuto à l'ouverture du hub](docs/decisions/2026-11-09-tuto-rattrapage.md)

- [2026-11-17 · Phare C2, équilibrage : cloches des rages, tableau des combos](docs/decisions/2026-11-17-phare-c2-equilibrage.md)
- [2026-11-27 · direction artistique validée pour tout le jeu : ambiance, aplats, nouveau Colosse, lanterne](docs/decisions/2026-11-27-direction-artistique.md)
- [2026-11-27 · charte graphique validée pour tout le jeu : rendu, plans de décor, couleurs par chapitre](docs/decisions/2026-11-27-charte-graphique.md)
- [2026-11-27 · son : refonte avec Earshot (fichiers audio), bruitages validés son par son, licences à vérifier](docs/decisions/2026-11-27-son.md)
- [2026-11-27 · Colosse : bras à la masse validé en quatre poses ; bras au marteau à valider](docs/decisions/2026-11-27-colosse-poses.md)
- [2026-11-27 · Colosse A9, Chapitre I phase I : 4 poses de masse, torse qui pivote](docs/decisions/2026-11-27-colosse-torse.md)
- [2026-11-27 · son et onomatopées : sons Earshot ou synthèse, aucune onomatopée à l'écran, retrait dans le code](docs/decisions/2026-11-27-son-et-onomatopees.md)
- [2026-11-27 · Colosse, Chapitre I phase I : boule à la chaîne au poing, marteau dans le dos](docs/decisions/2026-11-27-colosse-armes.md)
- [2026-11-27 · Veilleur : cape large, repos vivant, élan et retombée de la garde et de l'esquive](docs/decisions/2026-11-27-veilleur-animations.md)
- [2026-11-27 · Ripostes de la phase I : queue au bassin, fissures peintes, réactions de dégâts](docs/decisions/2026-11-27-ripostes-p1.md)
- [2026-11-27 · Phase II (Fonderie) du Chapitre I, direction artistique : décor en cache, Colosse du lot 2](docs/decisions/2026-11-27-fonderie-da.md)
- [2026-11-27 · Phase II du Chapitre I : riposte après l'attaque ; fins de rage au creuset du palan](docs/decisions/2026-11-27-ripostes-p2.md)
- [2026-11-27 · Phase II du Chapitre I, corrections après essai : fins de rage en temps réel](docs/decisions/2026-11-27-ripostes-p2.md)
- [2026-11-27 · Coup de chaîne : la boule à pointes frappe directement le Veilleur (phases I et III)](docs/decisions/2026-11-27-coup-de-chaine.md)
- [2026-11-27 · Effets d'impact et rayons du Chapitre I à la charte : coin de lumière, étoiles, flammes](docs/decisions/2026-11-27-charte-graphique.md)
- [2026-11-27 · Phase II du Chapitre I : contres propres à chaque attaque, Colosse vivant, rendu seulement](docs/decisions/2026-11-27-vie-phase-ii.md)
- [2026-11-27 · Phase III du Chapitre I : le Colosse du Clocher (marteau, chaîne, griffes, charge, souffle, tornades)](docs/decisions/2026-11-27-clocher.md)
- [2026-11-28 · Chapitre I, phase I : le Colosse sans griffes visibles ni attaque à mains nues](docs/decisions/2026-11-28-griffes-phase-1.md)
- [2026-11-28 · Phase III du Chapitre I, lot 4 : grêle de braise, bombes, pierres, boule de feu](docs/decisions/2026-11-28-clocher-pluie.md)
- [2026-11-28 · Fin du Chapitre I : cinématique de la maquette validée, plan large des Flèches, plan final](docs/decisions/2026-11-28-ch1-fin.md)
- [2026-11-28 · `doc/da-ancien-phare` : Chapitre II, l'Ancien de Rouille et le Phare Noyé (maquettes a11, a12)](docs/decisions/2026-11-28-ancien-phare-da.md)
- [2026-11-27 · `ch2/da-salle-reflets` : Chapitre II, phase I, décor « grand miroir » de la maquette A11](docs/decisions/2026-11-27-ch2-salle-reflets.md)
- [2026-11-28 · hub : direction artistique validée (« La Couronne vue du rempart »), son propre au hub](docs/decisions/2026-11-28-hub-da.md)
- [2026-11-28 · `son/moteur-fichiers` : `LB.audio` joue des fichiers son (mp3 mono en base64), aucun son ne change](docs/decisions/2026-11-28-son-moteur.md)
- [2026-11-28 · `da/cadres-polices` : cadres « A · Estampe », polices Alegreya, titre « Cloche » dans `shared/`](docs/decisions/2026-11-28-cadres-polices.md)
- [2026-11-28 · `son/ch1-bruitages` : bruitages du Chapitre I par fichiers (30 MP3 Earshot), onomatopées retirées](docs/decisions/2026-11-28-son-bruitages-c1.md)
- [2026-11-28 · `da/ch1-intro-outro` : intro et outro du Chapitre I redessinées d'après la maquette validée](docs/decisions/2026-11-28-ch1-intro-outro.md)
- [2026-11-28 · `da/ch1-menu-brume` : fond du menu du Chapitre I dessiné par le code, SVG supprimé](docs/decisions/2026-11-28-ch1-menu.md)
- [2026-11-28 · `son/ch1-musique` : musiques et bande-son du Chapitre I par fichiers, phase III en paliers](docs/decisions/2026-11-28-son-musique-c1.md)
- [2026-11-28 · `hub/mise-en-jeu` : le hub prend dessin, son et mise en page de la maquette validée](docs/decisions/2026-11-28-hub-en-jeu.md)
- [2026-11-29 · `fix/nom-et-musique-hub` : nom affiché « LumenBell » partout, musique du menu décodée dès l'arrivée](docs/decisions/2026-11-29-nom-lumenbell.md)
- [2026-11-28 · `engine/son-par-scene` : groupes de sons dans `LB.audio` (`group`, `common`, `scene`, `preload`)](docs/decisions/2026-11-28-charger-par-scene.md)
- [2026-11-29 · `engine/sons-hors-page` : les sons des chapitres sortent de la page, un `.js` par groupe](docs/decisions/2026-11-28-charger-par-scene.md)
- [2026-11-29 · `engine/compteur-qualite` : `LB.quality` branchée au Chapitre II (mêmes seuils `LB.QUALITY_T`, contexte principal seul) ; compteur `LB.fps` actif seulement avec `?fps=1` ; plafond de particules inchangé] ⚠ sans fichier lié : information gardée telle quelle, à documenter dans `docs/decisions/`.
- [2026-11-29 · Chapitre II, cinématiques et Voix : A12 à A15 validées, échos entiers sans reflet, orbes illusoires en pointillé, pièces qui remontent en phase III](docs/decisions/2026-11-29-c2-cinematiques.md)
- [2026-11-29 · `engine/tests-fin` : CI du Chapitre II en trois jobs parallèles, suite de tests commune notée](docs/decisions/2026-11-29-tests-communs.md)
- [2026-11-29 · Chapitre II : intro et outro, maquette A17 validée (33 s chacune), carton « à suivre » au format du C1](docs/decisions/2026-11-29-c2-intro-outro.md)
- [2026-11-29 · son : tout le jeu rendu avec Earshot (plus de synthèse), 9 musiques du C1 refaites, validation à l’oreille](docs/decisions/2026-11-29-son-tout-earshot.md)
- [2026-11-29 · Chapitre II, phase I : écarts restants avec la maquette A14 (pluie du miroir-visage, gestes du Chœur et de la Lamentation, clones, dernier miroir noir), timings inchangés](docs/decisions/2026-11-29-c2-p1-maquette.md)
- [2026-11-29 · Chapitre II, phase II : l'Ancien de Rouille en combat redessiné d'après la maquette A15 (pièces, couleurs, matières, articulations, ancre sur le dos maniée à la main), timings et impacts inchangés](docs/decisions/2026-11-29-c2-lot3a-ancien-dessin.md)
- [2026-11-30 · Chapitre II, phase II : sorts, ripostes et contres de rage de l'Ancien d'après la maquette A15 (crans sur toutes les scènes, planche qui bascule, ripostes d'or, contre de rage en charge-silence-apothéose), timings inchangés](docs/decisions/2026-11-30-c2-p2-maquette.md)
- [2026-11-30 · Chapitre II : plus aucune onomatopée à l'écran (CLANG, KRAAAK, KRAKOOM retirés, toutes phases), comme le Chapitre I ; sons, particules, secousses et timings inchangés](docs/decisions/2026-11-30-c2-sans-onomatopees.md)
- [2026-11-30 · Chapitre II, phase II : cloches du décor mobiles (pendule lent, amplifié par impacts et rages) ; trappe et arrivée par le haut reportées au lot des cinématiques](docs/decisions/2026-11-30-c2-phase2-decor.md)
- [2026-11-30 · Chapitre II, entrées et morts des phases I (Voix) et II (Ancien de Rouille) d'après les maquettes A13 et A15 ; le Veilleur arrive par le haut, la trappe se referme derrière lui et reste fermée pendant tout le combat ; timings, sons et combat inchangés](docs/decisions/2026-11-30-c2-trappe-p2.md)
- [2026-11-30 · Chapitre II, début de phase III : la coque s'effondre (environ 6 s), mer et ciel de la phase II, Sans-Fond cachée puis transformation d'A16 sans zoom ni fondu, aucun texte (maquette A18 validée)](docs/decisions/2026-11-30-c2-phase3.md)
- [2026-11-30 · Chapitre II, phase III forme I : le combat du Phare (décor A18, tour, éclairs, faisceau, pics, fouet, pierres, vague, rages et ripostes) redessiné d'après les maquettes c2-combats et A18 ; valeurs, timings, sons et combos inchangés ; contre de rage comprimé dans la fenêtre du jeu, à valider](docs/decisions/2026-11-30-c2-tour.md)
- [2026-11-30 · Chapitre II : décor du Phare pour la fin de phase II et la phase III (maquette A19 validée) ; une tour garde le même dessin partout, le Phare de pierre est celui de l'intro (A17), à corriger ailleurs](docs/decisions/2026-11-30-c2-decor-phare.md)
- [2026-11-30 · Chapitre II, grands sorts (rage 1 de chaque boss / forme) d'après la maquette c2-grands-sorts-fx : le grand sort sort du boss, 1 coup = 1 geste, aucune aide visuelle ; P1 Le Cri (Voix, esquiver 4) fait ; Lame de fond, La mer se dresse et Le Gouffre décidés ; les Échos restent une rage, hors rotation](docs/decisions/2026-11-30-c2-grands-sorts.md)
- [2026-11-30 · Chapitre II, phase I : décor vivant derrière l'ogive et les petites arches (houle en deux bandes, mâts qui roulent, brume, reflet de lune, grosse vague rare) en sprites pré-rendus déplacés, sans effet sur le jeu ni sur son hasard ; réglages MIR_VUE](docs/decisions/2026-11-30-decor-vivant-phase1.md)
- [2026-11-30 · Chapitre II, phase I : nouveau décor de salle close (voûte en profondeur, piliers, treuil à deux chaînes qui ouvre la trappe, escalier, miroirs fêlés), remplace les fenêtres sur la mer ; contre des volées aspiré par la lanterne du bâton](docs/decisions/2026-11-30-decor-phase1.md)
- [2026-11-30 · Chapitre II, Voix Creuse : un contre unique par sort (perles d'ambre, gerbe du bâton, clochette, dôme du Cri, reflet du Veilleur, ricochets), ambre seulement, sans flash ni voile ; dégâts, fenêtres et instants inchangés ; danse à 3 miroirs](docs/decisions/2026-11-30-contres-voix.md)
- [2026-12-01 · Chapitre II, phase III forme II : le combat de la Sans-Fond (repos, anneaux, ancre de lune, cloche piège, faisceaux, éclatement, recomposition, tempête, cloches rendues, glas et implosion, ripostes et contres de rage) redessiné d'après les maquettes c2-combats ; décor de la forme I ; valeurs, timings, sons et combos inchangés ; contre de rage comprimé dans la fenêtre du jeu, à valider](docs/decisions/2026-12-01-c2-sans-fond.md)
- [2026-12-01 · Chapitre II, phase III : refonte des rages du Phare (Nuit plongée + mur d'eau, Morse en mer noire, faisceau géant ; transition en une scène ; Gouffre, ronde et roue de lumière, Glas chevauché, ancre qui dépasse le Veilleur), voile de la Nuit plein cadre ; Ancien : Rouille sort unique après la rage 1 (hors rotation)](docs/decisions/2026-12-01-c2-phare-rages.md)
- [2026-12-01 · Chapitre II : menu validé, fond canvas animé (décor du combat sans bâton, Veilleur, Phare de pierre deviné en silhouette, lumière volée qui suit le rythme des yeux), même principe que le Chapitre I ; titre, boutons et musique inchangés](docs/decisions/2026-12-01-c2-menu.md)
- [2026-12-01 · Chapitre II : parade et contres comparés au Chapitre I ; seul écart corrigé : la pause après un contre réussi est comptée depuis la fin de la riposte (table `R_CNT.rest`), plus de série qui repart pendant l'étourdissement du boss ; contre de rage gardé à 2,2 s (durée liée à l'animation, pas d'alignement sur le C1)](docs/decisions/2026-12-01-c2-contres-parade.md)
- [2026-12-02 · Moteur : le jeu reste en HTML canvas si le moteur tient 7 chapitres avec son et effets sans lag sur mobile ; première étape = optimisation du moteur, audit dans `docs/perf-audit.md`, aucun code touché](docs/decisions/2026-12-02-optimisation-moteur.md)

- 2026-12-03 : Décision — CLAUDE.md : sessions doc sans lecture d'office des documents ; LORE/GLOSSAIRE lus seulement si un texte à l'écran change ; CHANGEMENTS.md consulté par grep « À faire ». Autres règles inchangées.

- 2026-12-06 · fix/hub-ecran-noir : hub, affichage indépendant du son, boucle de dessin résistante, filet à HUB_T.safe = 1,2 s (valeur à valider).
- [2026-12-06 · Moteur : `LB.loop` (shared/js/10-loop.js), une seule boucle `requestAnimationFrame` ; une image sur deux sautée sur écran 100 Hz et plus (60 images/s à 120 Hz), natif sinon ; vitesse du jeu inchangée](docs/decisions/2026-12-06-boucle-60.md)
- 2026-12-06 : Décision — cinématiques : `LB.da.glow` et `LB.da.vign` (`shared/js/22-da-kit.js`) recopient un sprite pré-rendu (au plus `LB.DA_T.max` canvas, libérés par `LB.da.free()`, appelé à la fin de chaque cinématique par `LB.cine`) ; `LB.quality.attach` posé sur le canvas de cinématique (shadowBlur ×0,5 sur tactile, sans le suivi adaptatif `watch`). Écart mesuré au pixel : 5/255 au plus.
- 2026-12-06 : Décision — hub : #gate en opacity 0 jusqu'à document.fonts.ready (classe lb-fonts), filet CSS pur (animation, retard 0,8 s) ; polices embarquées en font-display:block.
- 2026-12-06 : Décision — fusion main (#239) dans #241 : HUB_T.safe, watch()/rescue(), boucle réarmée et clic lié en tête gardés ; révélateur de polices (opacity 0, lb-fonts, filet 0,8 s) gardé ; classe lb-ready conservée (lue par rescue et tests/hub-launch.js).
- [2026-12-06 · Chapitre II, intro : ombre du Sans-nom en fondu 0 → 35 % avant le titre, sans mouvement (à implémenter après le verdict APK sur le lag)](docs/decisions/2026-12-06-intro-c2-ombre-sans-nom.md)
- 2026-12-06 : ombre du Sans-nom implémentée (c2/intro-ombre) ; corrigé : « dernier tiers de l'intro du C2 (33 s) », soit 22 s → 33 s (plans 4 et 5), ombre retirée du plan 2. Forme : la silhouette de la Sans-Fond (méduse), d'une seule encre, derrière le phare, comme l'ombre du Colosse en intro C1 ; sans lueur ni yeux. Fixe à 35 % dès le début du plan en mouvement réduit.
- 2026-12-06 · Contres et décor C2 phase III : planche à valider, pas de code (docs/decisions/2026-12-06-contres-decor-c2-p3.md).
- 2026-12-06 · Nettoyage C2 (17 éléments morts) et préparation C3 : checklist d'ajout de chapitre et modèle de fiche vide (docs/decisions/2026-12-06-nettoyage-prep-c3.md).
- 2026-12-06 · Onde sonore C2 forme II = Tempête de cloches : 4 anneaux en Normal, 0,5 s entre deux tirs, sans pointillés (docs/decisions/2026-12-06-c2-onde-sonore.md).
- [2026-12-06 · Son du Chapitre II : bruitages et musiques Earshot (thème « Les cloches noyées », paliers P3 124/142/150/160)](docs/decisions/2026-12-06-son-c2-earshot.md)
- 2026-12-06 · C2 phase III : sorts, contres et réactions de l'eau de la planche appliqués, contres du Gouffre et de la roue en or (docs/decisions/2026-12-06-c2-p3-sorts-contres-eau.md).
- 2026-12-06 · C2 phases I et II : sorts, contres et parade avec réactions de l'eau, garde partagée WX.garde pour les trois phases (docs/decisions/2026-12-06-c2-p1-p2-sorts-contres-eau.md).

- 2026-12-06 : cinématiques, horloge réelle + canvas à 1 pixel sur tactile (docs/decisions/2026-12-06-cine-horloge-reelle.md)

- 2026-11-25 : C3 Hollow Roots, sorts, rages et systèmes de Difficile v2 finale, documentation seule (docs/decisions/2026-11-25-ch3-sorts-rages-difficile.md).

- 2026-12-07 : C3 lot 1 squelette moteur, non relié au hub (chapters/ch3-hollow-roots/NOTES.md).

- 2026-12-07 : C3 direction artistique validée, planche docs/planches/c3-da.html (docs/decisions/2026-12-07-c3-da-validee.md).

- 2026-12-07 : C3 planche P1 validée ; sorts suivants directement en jeu, sans planche (docs/decisions/2026-12-07-c3-p1-planche-validee.md).

- 2026-12-07 : C3 phase I en jeu (la bande de neuf égarés est l'ennemi, séries et dernier assaut à valider ; docs/decisions/2026-12-07-c3-p1-en-jeu.md).
- 2026-12-07 : C3 P1 sorts, contres, rages, cinématiques en jeu ; séries en combos comme au C2 ; Promeneur d'apprentissage (docs/decisions/2026-12-07-c3-p1-sorts-contres.md).
- 2026-12-07 : C3 menu, intro, outro appliqués (docs/decisions/2026-12-07-c3-menu-intro-outro.md).
- 2026-12-07 : musique C3 appliquée, pulsation fixe 0,45 s, paliers P3 cumulatifs (docs/decisions/2026-12-07-son-c3-musique.md).
- 2026-12-07 : bruitages C3 appliqués (P1, intro, outro), stock C2 d'abord, 32 sons Earshot neufs (docs/decisions/2026-12-07-son-c3-bruitages.md).
- 2026-12-07 : C3 relié au hub (tour III), phases II/III verrouillées tant que la I n'est pas finie, endSeen restauré, nettoyage (docs/decisions/2026-12-07-c3-relie-au-hub.md).
- 2026-12-07 : textes des cartes C3 phase I validés (docs/decisions/2026-12-07-c3-textes-cartes-p1.md).
- 2026-12-07 volume musiques C2/C3 calé sur C1 (mus 1, master 1, sfx .675) : docs/decisions/2026-12-07-volume-musiques-c2-c3.md
- 2026-12-07 : DA du C1 opposable à tous les chapitres, sorts et contres compris (docs/decisions/2026-12-07-da-c1-partout.md, docs/DA-REGLES.md, cliquet CI sur les grands halos tests/da-static.js, salle des miroirs actuelle = référence validée, recensement C2 docs/AUDIT-DA-C2.md).
- 7 déc. : C3, la musique P1 démarre pendant la cinématique d'entrée de la phase (comme le C1), plus après elle.
- 2026-12-07 : C3, décor du Bois-Sourd repeint dans la DA du C1, lune mate en grande source (docs/decisions/2026-12-07-c3-decor-da-c1.md).

- 2026-12-07 : nettoyage docs : entrées longues de DECISIONS (26 oct.–1er nov.) et journal NOTES du 3 au 6 déc. archivés tels quels dans `docs/archive/` ; AUDIT-SON et perf-audit archivés ; captures du hub retirées. Aucune règle ni décision modifiée.
- 2026-12-08 : C3, menu, intro et outro recalés sur le décor dans la DA du C1, planche suivie à la lettre (docs/decisions/2026-12-08-c3-menu-cines-da-c1.md).
- 2026-12-08 : C3, phase II en jeu : le chef aux ramures sur l'agglomérat d'égarés, grande foudre commune LB.foudre (docs/decisions/2026-12-08-c3-p2-agglomerat-en-jeu.md).
- 2026-12-08 : mémoire, les calques du menu et des cinématiques sont libérés quand on n'en a plus besoin et recalculés à la demande (aucune perte de rendu), mesure par tests/mem-probe.js.
- 2026-12-08 : C3, profondeur et vie du décor commun (Veilleur à y 470, cortège sur le chemin en échelle selon la distance, cloche, feuillage, lucioles, brume basse), planche validée par Kevin (docs/decisions/2026-12-08-c3-profondeur-vie-decor.md).
- 2026-12-08 : C3, phase III en jeu (lot 1) : la souche puis le cerf de bois, sorts, rages, contres et blessures de la planche v7 (docs/decisions/2026-12-08-c3-p3-boss-en-jeu.md).
- 8 déc. : C3 : phases ouvertes dès le départ (comme C1/C2), unl reste écrite. APK testé avant le build du 8 déc. 12:20 = ancien code.
- 2026-12-08 : C3 : PV rendus en entier à chaque phase (heal:true, comme le C2) ; aucune aide visuelle sur les villageois ; garde = règle commune LB.hero.
- 2026-12-08 : C3, ambiance sonore par phase faite des sons déjà présents (docs/decisions/2026-12-08-son-c3-ambiance.md).
- 2026-12-08 : nettoyage et audit de cohérence C1/C2/C3 : verrous de phase et fenêtres de garde mis en commun, code mort et archives retirés, notes DA consolidées ; écarts à valider (docs/decisions/2026-12-08-audit-coherence-chapitres.md).
- 2026-12-08 : C3, sons des moments qui manquaient (cloche P1, entrées P2/P3, sorts P3, chutes) (docs/decisions/2026-12-08-son-c3-moments.md).
- 2026-12-08 : C3 sons de vie du combat (grognements, craquements aléatoires par phase), ajout à PR #297.
- 2026-12-08 : écran de combat mis à l'échelle de la fenêtre (LB.fit) et bouton plein écran sur écran large avec souris seulement, à la demande de Kevin ; revient sur le retrait du plein écran des chapitres (docs/decisions/2026-12-08-plein-ecran-bureau.md).
- 2026-12-09 : fatigue du tenir : une table commune par difficulté (3 / 2,5 / 2 s) pour C2 et C3, sorts C3 adaptés, relâcher libre une fois chargé — docs/decisions/2026-12-09-fatigue-tenir-unique.md
- 2026-12-09 : C3, pas de musique sur l'entrée de combat (scène + carte), ambiance seule ; revient sur #279 et la musique continue de la carte d'entrée
- 2026-12-09 : entrée de combat sans musique (ambiance seule) au C2 et au C3, le C1 inchangé (combat direct après le panneau)
- 2026-12-09 : C3, voix du chef aux ramures et des égarés (efforts, douleur, rugissements, chute, entrées), 16 sons Earshot, complète #297 (docs/decisions/2026-12-09-son-c3-voix.md)
- 2026-12-13 : audit performance, aucune fuite mesurée (3 chapitres, 8 min dans un écran) ; scène figée pendant la pause (LB.still, 3 chapitres) ; docs allégées (NOTES, COMMUN, CHANGEMENTS archivés) ; docs/PRINCIPES.md = principes communs à ne plus redemander ; menus C2/C3 plus lourds que le C1 : à trancher (docs/decisions/2026-12-13-audit-perf.md)
- 2026-12-13 : perf, pistes de l'audit tranchées : menus C2/C3 et calques de combat allégés dans un seul lot perf, plus tard, après les lots visuels du C3, avec comparaison d'images ; menu inactif à 15 images/s refusé (docs/decisions/2026-12-13-audit-perf.md)
- 2026-12-13 : C3 P3, le tenir et son vortex intégré en jeu (planche c3-tenir-vortex) : vortex seulement pendant le maintien chargé, boule nette devant le Veilleur, trop tôt = la boule éclate sur lui (1 PV), bon relâcher = dissipée (docs/decisions/2026-12-13-tenir-vortex.md)
- 2026-12-13 : C3 P3, contres des 8 sorts simples en jeu (planche c3-contres v3) : un contre par sort, sans foudre ni tonnerre, coup porté commun LB.impact (docs/decisions/2026-12-13-c3-contres.md)
- 2026-12-13 · C2 Ancien : combo d'ancre relancé (rouille gardée, sans nouveau nuage) jusqu'au premier contre réussi ; la rouille se nettoie alors côté Veilleur seulement, jusqu'à la fin du combat. Retrait de l'eau des vagues inchangé (voulu).
- 2026-12-13 : C3 P2, contres des sorts simples en jeu (Marcheur « Les liens », Fouet rendu, Racine « pluie de lumière » ; Boule inchangée), sans foudre ni tonnerre ; branche maîtresse fendue à la rage 1, tombée à la rage 2 (D) ou à l'ultime (F/N), cassée en P3 (docs/decisions/2026-12-13-c3-contres-p2.md)
- 2026-12-13 : C3 rages, grammaire commune (nuit sur le décor, matière du boss, annonce du sol, contre qui lève la nuit) ; lot A en jeu : commun + P1 égarés (docs/decisions/2026-12-13-c3-rages-spectaculaires.md)
- 2026-12-13 : C3 rages, lot B en jeu : P2 du chef (cage de bras, pluie de glands, Double Ramure aux temps refaits) (docs/decisions/2026-12-13-c3-rages-spectaculaires.md)
- 2026-12-13 : C3 rages, lot C en jeu : P3 souche (rage 1 « La souche se réveille » en 5,4 s, voile et annonce du sol sur les trois rages, plus de ramure d'os) (docs/decisions/2026-12-13-c3-rages-spectaculaires.md)
- 2026-12-14 : C3 rages P2, recalage sur la planche validée : fouet de l'ultime qui part de la masse, nuit de rage sans lueur verte par-dessus (docs/decisions/2026-12-13-c3-rages-spectaculaires.md)
- 2026-12-14 : C3 rages, lot D en jeu : P3 cerf (« La harde », « La harde en fleurs », « Le chant s'arrête » : voile, harde de brume, sol annoncé, harde qui se défait en feuilles au contre) ; souche fendue et éclats s'enfoncent dans la brume au début du cerf ; cloche fêlée (celle de la Procession) une fois à l'entrée des rages de la souche (docs/decisions/2026-12-13-c3-rages-spectaculaires.md)
- 2026-12-14 : C3, bras droit du chef sous le collet du manteau, souche qui respire et se penche dans ses coups, lueur verte éteinte sous la nuit des rages P1 (docs/decisions/2026-12-14-c3-cheffe-souche.md)
- 2026-12-14 : hauts faits, règles validées et socle commun (carillon du hub, cloche en combat, 7 compétences + Veille) (docs/decisions/2026-12-14-hauts-faits.md)
- 2026-12-14 : hauts faits, lot 2 : conditions et compteurs des chapitres I à III, cumulatifs, Veillées, bouton « Réinitialiser les hauts faits » ; Épreuve de la terre absente (docs/decisions/2026-12-14-hauts-faits.md)
- 2026-12-14 : Épreuve de la terre (C3) créée sur le modèle de l'Épreuve de l'eau, connectée aux hauts faits ; dans les trois Épreuves, toute la vie est rendue entre les phases (docs/decisions/2026-12-14-epreuve-terre.md)
- 2026-12-14 : mémoire des calques : LB.mem libère les calques pré-rendus hors de leur écran (C1, C2, C3), reconstruits à l'accès ; rendu identique, C2 phase III 105 → 55 Mo (docs/decisions/2026-12-14-memoire-calques.md)
- 2026-12-14 : lore et textes du C3 : outro « la lumière est revenue aux égarés », défaite P2 alignée, titre C4 Frostbound, définitions Égarés / Ramure / Bois-Sourd / chef / villageois (docs/decisions/2026-12-14-lore-c3-textes.md)
- 2026-12-14 : C3, annonces du sol : un seul signe par coup (poche de sève qui grandit sur une pulsation et crève au coup, principe du geyser du C1 adapté), une poche à la fois dans une série ; éléments de rage inchangés (docs/decisions/2026-12-14-c3-annonce-sol.md).
- 2026-12-14 : C3, rage 1 des égarés : ronce en colimaçon qui lance épines et rose, tirs à 0,675 s (validée sur planche avant/après ; docs/decisions/2026-12-14-c3-annonce-sol.md).
- 2026-12-14 : C3, attaques du sol : pousse du Semis et sillons de sève remis (retour APK) ; règle « sillon ou pousse qui progresse, jamais de surgissement » dans docs/PRINCIPES.md.
- 2026-12-14 : parfait fixé à 0,13 s partout, fenêtre Difficile 0,25 s ; contre critique (série entière parfaite) = 2 dégâts, jamais sous le PV d'une rage ; succès Parfaits (cumul + 9 par phase) et palier 2 500 aux coups arrêtés (docs/decisions/2026-12-14-parfait-2-degats.md).
- 2026-12-14 : retour visuel du parfait aligné C1/C2/C3 (arc blanc plus grand commun, signature braise / eau / sève au point d'impact), ligne « Parfaits » au C1 (docs/decisions/2026-12-14-parfait-retour-visuel.md).
- 2026-12-15 : audit lore C3 : LORE.md à jour (C3 écrit, Frostbound, Racines retirées), carte P1 « au pied de la tour » (docs/decisions/2026-12-15-audit-lore-c3.md).
- 2026-12-15 : lore et textes du Chapitre IV · Frostbound validés (Scribe de givre, Frères de givre, Sentinelle, Grand Blanc ; C5 = Ashen Vigil) : LORE.md, GLOSSAIRE.md, textes prêts à intégrer (docs/decisions/2026-12-15-lore-c4.md).
- 2026-12-15 : anglais de « Hauts faits » = « Achievements » (bouton du hub, titre, « Reset achievements » ; docs/decisions/2026-12-14-hauts-faits.md).
- 2026-12-15 : C3 P3, une tenue placée dans un combo garde le même délai qu'un villageois des phases I et II après le coup précédent (garde-fou P1.guard : 1,4 s N, 1,5 s D) ; rythme interne des sorts inchangé (PR 341, à valider sur APK).
- 2026-12-15 : principe commun « fluidité » (réaction au geste réel, trajets continus, coup reçu qui glisse, signal à l'ouverture de la fenêtre, temps de recharger) : docs/decisions/2026-12-15-fluidite.md, PRINCIPES.md.
- 2026-12-15 : C3 P3, rage 1 avancée d'une pulsation, rugissement sonore (docs/decisions/2026-12-15-c3-p3-rage1-delai.md)
- 2026-12-16 : Veilleur, épaule au bord du mantelet, second bras discret, miroir du hub avec le bâton dans la même main (docs/decisions/2026-12-16-veilleur-epaule-miroir.md).
- 2026-12-16 : C3, cloche du décor de fond refaite (silhouette du C1) et battant qui ne traverse plus la cloche, carillon du réveil P3 (docs/decisions/2026-12-16-c3-cloche-fond.md).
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
