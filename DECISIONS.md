# Décisions de design

Journal daté. Une décision validée n'est pas remise en question dans une autre session sans accord de Kevin.

## À valider (restés ouverts)
Trois points attendent encore Kevin ; les autres « à valider » des entrées archivées sont tranchés (bouton de la phase III, illusion, onomatopées, carte de défaite : validés le 30 octobre, `docs/decisions/2026-10-30-ch2-validations.md`).
- **Valeurs provisoires** pour la session d'équilibrage : table `SP` (nouveaux sorts), `DG.backWin` (retour de l'illusion), `HULL` (décor de la phase III), `SHOCK.form` (chocs par forme). Voir [sorts](archives/DECISIONS-2026-10-27-28.md#sorts), [deuxième passe](archives/DECISIONS-2026-10-27-28.md#deuxieme-passe), [retouches 3](archives/decisions/2026-10-28-ch2-retouches-3.md).
- **Difficile du Chapitre II « nettement plus dur »** (fenêtre asymétrique, deux rages, dernier assaut à 1 PV) : à reprendre en équilibrage. Voir [états du Veilleur](archives/DECISIONS-2026-10-27-28.md#etats-veilleur), [retouches](archives/DECISIONS-2026-10-27-28.md#retouches).
- **Hypothèses des sessions sans surveillance** (décors C1, sorts, intro/outro, retouches) : choix faits sans pouvoir demander, jamais confirmés en bloc.

## Index des fichiers de décision (`docs/decisions/`)
Les nouvelles décisions ont chacune leur fichier daté ; une ligne par fichier ici.
- [2026-10-28 · `engine/shared` : décisions sur l'audit des éléments communs, `shared/`, `LB`, clés `lb-…`](docs/decisions/2026-10-28-engine-shared.md)
- [2026-10-28 · `engine/audio` : `LB.audio` à contexte unique, réglages `lb-snd` / `lb-mus`, sons inchangés](archives/decisions/2026-10-28-engine-audio.md)
- [2026-10-28 · Chapitre II, troisième passe de retouches (`ch2/retouches-3`) : phase III, onomatopées, chocs par forme](archives/decisions/2026-10-28-ch2-retouches-3.md)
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

## 2026-10-26 / 27 – Refonte du lore et des textes du Chapitre I
- Le secret (les Scellés sont d'anciens Veilleurs) n'est **jamais dit** ; un fragment par chapitre, davantage dans le premier.
- Intro : « membre d'un ordre qui protège les Flèches liées. Sa lanterne vit avec lui. » (ambivalence voulue). Carton 4 : « une chaîne cède » (jamais « brisée »). Carton 5 : « le feu atteindra les villages » (f minuscule : l'élément est la braise).
- Panneaux de phase épurés : ne pas redire ce que le combat montre. Entrée P1/P2/P3 et fins : voir `docs/TEXTES-CH1.md`.
- « Clocher des Veilleurs » ; le Colosse n'est **pas** dit « à genoux » dans les textes (le dessin le montre, statue agenouillée dans l'outro).
- La cloche sonne seule un peu avant l'impact d'entrée en P3 (le joueur s'interroge sur la raison du « dong »). Texte : « Un écho du passé résonne. »
- P2 : décor à base de mur de briques et terre ; support de chaîne avec chaîne d'homme rompue, second support vide (suggère la chaîne que porte le Colosse). Anneau de fer sur la corniche **visuel seulement**.
- L'anneau n'est mentionné qu'une fois en texte : panneau de fin P3, « un anneau de chaîne gravé d'un nom effacé ».
- Outro : durées augmentées pour les longs cartons (≤ 1 s), carton villages raccourci ; carton 4 sans mention de la lumière froide.
- Aucun mot d'annonce à l'écran ; textes toujours bilingues.

## 2026-10-27 – Organisation GitHub
- Dépôt privé unique `lumenbell`. Découpage d'abord en fichiers assemblés par script (pas de modules JS), puis éventuellement ES modules.
- Workflows : `tests.yml` (build reproductible + smoke) et `android.yml` (APK/AAB signés via Secrets).

## 2026-10-27 – Chapitre II · Silent Bells (voir `docs/CH2-SPEC.md`)
- Boss : trois boss distincts (la Voix Creuse, le Roi de Rouille, le Phare Noyé en deux formes). La Voix Creuse est la gardienne de la tour, tombée et corrompue ; indice : une lanterne turquoise tombe dans l'eau quand son miroir explose.
- Le Roi n'est pas rescellé (plus de gardienne pour tenir le fanal). Sa cloche de tête est la cloche du Phare ; gravure : signes anguleux + « Couronne » en clair (fausse piste : la tête du Roi).
- Mécaniques : reflets (I), parade (II), barrage (III) ; riposte par série réussie. Contre-attaque à jauge de fatigue : réservée à un chapitre suivant.
- Difficultés alignées sur Ember Bridge (Veilleur 6/4/3).
- Trois tours perdues sur six, jamais selon la performance ; ordre : Montagne, Phare Noyé, Givre, Racines, Tour vide, La brèche (Roi Sombre), Le cœur. Les lumières ne changent que le rendu de la fin.
- Intro, panneaux de phase et outro nouveaux et épurés ; code couleur par chapitre (braise, marée, givre).
- Féminin de Veilleur : Veilleure.

## 2026-10-27 – Chapitre II · import propre (technique)
- `dist/index.html` du Chapitre II vient de la source importée, sans l'hébergeur d'artefacts ni Google Fonts (polices inlinées) ; zip itch.io à date fixe. La puce « pas de crochets de test » a été remplacée par la pratique ultérieure (copie de test, voir `chapters/ch2-silent-bells/NOTES.md`). *(Texte intégral : [archives/DECISIONS-2026-10-27-28.md](archives/DECISIONS-2026-10-27-28.md#import-propre).)*

## 2026-10-27 – Chapitre II · écarts techniques (session 03, étape A)
- Source éditable `chapters/ch2-silent-bells/src/silent-bells.html` ; fonction de texte `_(en, fr)` ; clés `lb-…` (référence : `shared/NOTES.md`) ; lien du menu vers le Chapitre I retiré. Aucun changement de jeu. *(Texte intégral : [archives/DECISIONS-2026-10-27-28.md](archives/DECISIONS-2026-10-27-28.md#ecarts-techniques).)*

## 2026-10-27 – Chapitre II · gameplay et textes (session 03, étape B)
- `docs/CH2-SPEC.md` appliqué : mots d'annonce retirés, rages sans bandeau, difficultés alignées sur le Chapitre I, riposte automatique en phase III, cartes de phase, intro, outro et menu au format de la série. Onomatopées `CLANG` / `KRAKOOM` / `KRAAAK` et carte de défaite validées le 30 octobre (`docs/decisions/2026-10-30-ch2-validations.md`). *(Texte intégral : [archives/DECISIONS-2026-10-27-28.md](archives/DECISIONS-2026-10-27-28.md#ch2-gameplay-textes).)*

## 2026-10-27 – Chapitre II · blocage des appuis et déblocage (session 03, étape B, suite)
- La table `INPUT` est remplacée par les états du Veilleur. Seule règle encore vraie : `UNLOCK_ALL = true` ouvre les trois phases dès le départ (déblocage progressif désactivé pour les tests, `lb-ch2-unl` toujours écrite ; suivi dans `ROADMAP.md`). *(Texte intégral : [archives/DECISIONS-2026-10-27-28.md](archives/DECISIONS-2026-10-27-28.md#blocage-appuis).)*

## 2026-10-27 – Chapitre II · états du Veilleur comme au Chapitre I (session 03, étape B, suite)
- Machine à états `ready` → action → `recover` dans les trois phases, comme au Chapitre I ; un appui hors `ready` met seulement `deny` (0,25 s) ; un seul coup par erreur ; phase III : garde tenue tant que le bouton l'est. La pénalité des reflets a été remplacée par la deuxième passe (illusions). Durées dans `T`, `DG`, `R_T` ; Difficile « nettement plus dur » : à valider. *(Texte intégral : [archives/DECISIONS-2026-10-27-28.md](archives/DECISIONS-2026-10-27-28.md#etats-veilleur).)*

## 2026-10-28 – Chapitre I · cartes de transition (session `ch1/texts`)
- **Principe** : le titre d'une carte de transition est neutre ; ce qui raconte va dans le texte, qu'on peut ne pas lire sans perdre le fil. Ce qui est déjà montré à l'écran n'est pas écrit.
- **Fin de phase I** : ligne du haut « Transition » (au lieu de « Transition · Phase II »), titre « Phase I terminée », texte « Le Colosse fracasse le pont et plonge par la brèche dans la fonderie cachée sous l'arche, comme s'il en connaissait le chemin. » La phrase sur le Veilleur qui saute à sa poursuite est supprimée.
- **Fin de phase II** : ligne du haut « Transition », titre « Phase II terminée », texte « Le grand four engloutit le Colosse. Ravivé, il jaillit du four et s'envole par la cheminée. » La phrase sur la passerelle est supprimée (montrée et sous-titrée à l'écran).
- Textes de défaite et vocabulaire « parer / parade » inchangés (ce dernier sera traité par la session moteur).

## 2026-10-28 – Audit des éléments communs (session `engine/audit`, propositions à valider)
- Livrable `docs/COMMUN.md` : référence par élément, forme du commun (`shared/*.js`, objet `LB`) et ordre des sessions moteur. Les questions posées sont tranchées dans `docs/decisions/2026-10-28-engine-shared.md`. *(Texte intégral : [archives/DECISIONS-2026-10-27-28.md](archives/DECISIONS-2026-10-27-28.md#audit-communs).)*

## 2026-10-27 – Chapitre II · décors et personnages (session C1, étape 1, branche `ch2/visuals-fights`)
- Turquoise (`#4fe0cc`) pour l'interface du chapitre ; salle des reflets, cale et récifs ; Roi de Rouille refondu en tour (trois cloches, harpon) ; gravure de la cloche en signes anguleux. La lumière du Roi, d'abord ambre, est tranchée turquoise fixe le 29 octobre (`docs/LORE.md`, `CHANGEMENTS.md` C, pas encore dans le code). Carte du code : `chapters/ch2-silent-bells/NOTES.md`. *(Texte intégral : [archives/DECISIONS-2026-10-27-28.md](archives/DECISIONS-2026-10-27-28.md#decors-c1).)*

## 2026-10-28 – Chapitre II · bloquer au lieu de parer (décision de Kevin, appliquée en session C1, étape 2)
- Plus de « parade » : bloquer (EN *block*) et esquiver. Bouton de la phase III « Bloquer » / « Block » (validé le 30 octobre, `CHANGEMENTS.md` J) ; le lecteur d'écran garde « Ta garde est brisée » volontairement (`docs/GLOSSAIRE.md`). Chapitre I non modifié : l'écart est dans `DEMANDES.md`. *(Texte intégral : [archives/DECISIONS-2026-10-27-28.md](archives/DECISIONS-2026-10-27-28.md#bloquer).)*

## 2026-10-28 – Chapitre II · nouveaux sorts (session C1, étape 2, branche `ch2/spells`)
- Vague d'eau, double vague, nuage de rouille, vague du Roi, marée montante, tempête de cloches et écho sont codés, au timing des sorts qu'ils remplacent. Durées de la table `SP` provisoires : à valider en équilibrage. *(Texte intégral : [archives/DECISIONS-2026-10-27-28.md](archives/DECISIONS-2026-10-27-28.md#sorts).)*

## 2026-10-28 – Chapitre II · intro et outro (session C1, étape 3, branche `ch2/visuals-cinematics`)
- Textes inchangés, scènes refaites sans mot d'annonce : intro en plans coupés par le noir, Phare de pierre ; outro avec la vallée du Chapitre I, une tour qui s'éteint, la forêt et « Chapitre III. À suivre. ». Rythme révisé ensuite (voir retouches). *(Texte intégral : [archives/DECISIONS-2026-10-27-28.md](archives/DECISIONS-2026-10-27-28.md#intro-outro).)*

## 2026-10-28 – Chapitre II · retouches après test des PR #5 à #7 (branche `ch2/retouches`)
- Textes du cahier des charges mot pour mot ; intro à la vitesse du Chapitre I (`PRO_T`) ; cartons de fin de phase sur fond fixe ; trappe, descente, restes de Veilleur ; orbes illusoires en pointillé ; pluie de bris (`RAIN`) et rages (`DIFFS.u`, `RAGE`) comme au Chapitre I. Valeurs provisoires dans les tables ; Difficile à reprendre en équilibrage. *(Texte intégral : [archives/DECISIONS-2026-10-27-28.md](archives/DECISIONS-2026-10-27-28.md#retouches).)*

## 2026-10-28 – Chapitre II · deuxième passe de retouches (branche `ch2/retouches`)
- `BAM` retiré ; choc de la riposte repris du Chapitre I (`SHOCK`) ; défaite en forme II : retour à la forme I de la phase III ; l'illusion esquivée revient (`DG.backWin` provisoire, `DG.fool` retiré). Esquiver une illusion n'est pas une faute de série (validé le 30 octobre, `CHANGEMENTS.md` J). *(Texte intégral : [archives/DECISIONS-2026-10-27-28.md](archives/DECISIONS-2026-10-27-28.md#deuxieme-passe).)*

## 2026-11-01 – Chapitre II · sommet du Phare Noyé d'avant C1 (branche `ch2/phare-v1`, `CHANGEMENTS.md` M)
- Les deux blocs sombres qui encadrent la méduse (`2b75101`) reviennent au sommet de la tour, en forme I (et dans les passages où la tour est entière). Pièce propre à la tour (`PDRAW.lamp`, `LAMPS`), hors de `TOWER` : balcons, Ancien, sons, menaces et timings inchangés. À valider à l'écran par Kevin ; écart avec le tableau des pièces signalé (les blocs ne viennent d'aucune pièce de l'Ancien).
- 2e passe (Kevin) : les deux blocs sont des « lanternes latérales » propres à la tour, trouvées au sol, sans équivalent chez l'Ancien ; bronze actuel gardé. Les lumières de la tour (faisceau, foudre, crépitement, anneaux de la tempête) partent d'elles, en formes I et II ; elles attendent dans un coin à l'entrée du combat et servent à la construction. Seule l'origine visuelle change.
- Retour de Kevin : en forme II, lanternes et cloches d'épaule échangent leurs places (lanternes tenues en haut par les tentacules, hors de la partie cachée) ; les faisceaux partent des lanternes dans les deux formes.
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
- [2026-11-05 · nettoyage pré-P3 : archivage dans `archives/`, `store/` et `build/promo*` retirés, code mort supprimé](docs/decisions/2026-11-05-nettoyage-pre-p3.md)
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
- 2026-12-08 : C3, menu, intro et outro recalés sur le décor dans la DA du C1, planche suivie à la lettre (docs/decisions/2026-12-08-c3-menu-cines-da-c1.md).
