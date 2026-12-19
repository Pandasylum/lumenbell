# Chapitre I – Ember Bridge (notes du dossier)

- **État** : v1.0 publié. Source découpée dans `src/` (27 octobre 2026, branche `ch1/split`) ; `legacy/` n'existe plus. `site/ch1/index.html` = référence construite par `python3 build/build_site.py` (plus de `dist/` de chapitre), inchangée par le découpage.
- **Assemblage** : `build/assemble.py` colle les morceaux listés dans `src/parts.txt`, **dans cet ordre, octet pour octet, sans rien ajouter**. Le résultat est l'ancien fragment (sans doctype, une IIFE unique) ; `build_chapter.py` et `build_test.py` le transforment comme avant. Pas de modules JS : tous les fichiers JS partagent la portée de l'IIFE ouverte dans `02-core.js` et fermée dans `96-loop.js`.
- **Structure du code** : phases `G` (P1 pont), `Q` (P2 Fonderie, `drawLake`, `lakeY()`), `R` (P3 Clocher, `ringBell`, `FIN`, `finaleScore`) ; cinématiques `SC` (cartons `{d,en,fr}`) et `DRAW=[sStatue,sValley,sTowers,sSea,sDawn,sTitle]` ; panneaux `CARD1`, `LORE`, `showEnd`, `qEnd`, `rEnd` ; i18n `_(en,fr)`.
- **Textes** : `docs/textes/ch1.md` (`node tests/texts.js ch1 --write`) ; textes du code partagé : `docs/textes/commun.md`. Lore : `docs/LORE.md`.
- **Cartes de transition** (fin de phase I : `showEnd`, cas `G.p2` ; fin de phase II : `qEnd`) : ligne du haut « Transition », titre neutre « Phase I/II terminée », le récit dans le texte seulement (voir `DECISIONS.md`, 28 octobre 2026).
- **Tests** : `tests/smoke.js ch1` et `tests/keys.js` doivent afficher `errs []`.
- **Sauvegarde** (28 octobre 2026, `engine/shared`) : `lb-lang`, `lb-snd`, `lb-mus`, `lb-help`, `lb-ch1-intro`, `lb-ch1-end`, `lb-ch1-best-<mode>` par `LB.store` / `LB.key` ; anciennes `eb-…` lues si la nouvelle manque. Son, Musique et Aide mémorisés ; l'aide reprend sa valeur mémorisée à chaque choix de difficulté, coupée là où la case est masquée (`noHelp`).

## Carte de `src/`
| Fichier | Contenu |
|---|---|
| `page/head.html` | `<title>`, metas, liens Google Fonts (retirés par `build_chapter.py`), `<style>` ouvrant |
| `page/style.css` | Tout le CSS (entre `<style>` et `</style>`) |
| `page/body.html` | `</style>`, balisage HTML (en-tête, barres, arène, canvas `#mscene` du menu dans `#menu`, commandes), `<script>` ouvrant ; la carte `#ov`, la pause, l'écran de démarrage et le reste du menu sont créés par `LB.card`, `LB.pause`, `LB.menu` (`shared/js/28-ui.js`) ; la boîte de cinématique `#cine` par `LB.cine` |
| `js/00-open.js` | Ouverture de l'IIFE (suivie, dans `parts.txt`, de `@shared` : le code commun `shared/`, objet `LB`) |
| `js/02-core.js` | `LB.setup` (clés `lb-ch1-…`, anciennes `eb-…`), `_ = LB._`, constantes, `DIFFS`, `RUN`, `T`, `rageHp`, **`CHAPTER`** (table du cadre commun), carte et pause communes (`LB.card.mount`, `LB.pause.mount`), canvas, `el`, `LORE`, utilitaires, repères géométriques |
| `js/04-sfx.js` | `ensureAudio` (= `LB.audio.ensure`), `tone` et `noise` (encore utilisés par la cloche, les cinématiques et les sons sans correspondance), table `SFX` / `SFX_T` et `snd(nom,coef,options)` : bruitages par fichiers `sounds/*.mp3` (écart minimal par son, 4 départs max en 0,1 s) ; `thud`, `boom`, `whoosh`, `footfall`, `anvil`, `painCry`, `roar` jouent des fichiers ; `sBlock`, `sDodge`, `sHurt`, `sHit`, `sFall` (Veilleur et Veilleure : mêmes sons) ; décision `docs/decisions/2026-11-28-son-bruitages-c1.md` |
| `js/08-state.js` | `newGame`, `start`, `press`, intro de phase, `deathCard`, `showEnd` |
| `js/10-effects.js` | Étincelles, titres de phase (`ONO`, sans onomatopée), `hurtCry` (fichier `cri-touche`), cri de la foudre synthétisé (`MEGA`) |
| `js/20-p1-logic.js` | Phase I : logique du combat, rages, `bossStep`, `hud`, `step` |
| `js/22-p1-decor.js` | Phase I : calques statiques du pont (`buildStatic`) |
| `js/24-hero-draw.js` | Raccourci `lanternBeam` ; le Veilleur (corps, sceptre-lanterne, poses, bouclier) est dans `shared/js/20-watcher.js` (`LB.drawWatcher`) |
| `js/26-boss-body.js` | Colosse : **`COLOSSE`** (phase I : calques cuits, queue, fissures par pièce, `plie` / `tete` / teintes), **`COLFX`** (effets réutilisables, non branchés en phases II et III) |
| `js/28-p1-render.js` | Phase I : poses, attaques, effets, aides, `render` ; ripostes (`RP`, `COL_H`, `COL_R`, `MV_S` : réactions de dégâts, rage, gestes de lumière du Veilleur ; voir `docs/decisions/2026-11-27-ripostes-p1.md`) |
| `js/30-p2-logic.js` | Phase II : `Q`, `DG`, repères du fond (`QFLOOR`, `QLAKE`, `QEDGE`), attaques, `lakeY` (horloge de la fin), `qDive`, `qEnd`, `qStep` |
| `js/38-p2-render.js` | Phase II : décor de la Fonderie en trois calques en cache (`fdBuild`, `qBackground`, `drawLake`), creuset du palan et ripostes de fin de rage (`fdCr1`, `fdCr2`, `fdRipFx`), ailes en sprites (`drawWing`, aussi phase I), Colosse du lot 2 (`drawBoss2`, `fdPose`), attaques (`drawHits2`), contres (`drawCnFx`), `renderQ` |
| `js/40-p3-logic.js` | Phase III : `R`, `R_T`, `RATK`, `ULT`, `FIN`, `rEnd`, `rStep`, `rFinale` |
| `js/42-p3-poses.js` | Phase III : poses du Veilleur et du Colosse |
| `js/44-p3-decor.js` | Phase III : décor de la maquette (lot 3, `BEL3` : calques CIEL, LOIN, BEFFROI, SOL, fanal cuits à l'entrée par `BEL3.build()` dans `beginP3` ; brumes, nuages, cloche, neige et vignettage par image), repère décalé de `DY3` (sol de la maquette sur `DECK`), `BELL`, `FANAL3`, `TOWERS3`, cloche (`ringBell`, `bellAng`, `bellMouth`), flaque et neige fondue (`r3Ground`) ; `drawFanal` ne sert plus qu'à la scène du large |
| `js/46-p3-boss.js` | Phase III : Colosse du Clocher (`COLOSSE`), poses calées sur les impacts (`col3Pose`, `col3Hammer`, `col3Whip`, `col3Charge`…), effets de la maquette (`col3Fx`, tornades, geyser, fente), final à genou, pierre sous le fanal ; coup de queue en pivot (`col3Queue`, `Q3T`, vue de dos `dosCore` dans `COLOSSE`) et onde de flammes (`col3Onde`, `ONDE` ; effets `drawQueueFx`, `drawOnde` dans 56) ; lot 2 : contres (`col3Contre`, `CN3`, effets `col3CnFx` dans 56), cri de rage, ailes rongées (`COLOSSE.ailes3`), corne brisée (`SP.headB`) |
| `js/48-p3-render.js` | Phase III : aura, fissures, Colosse, contres (cloche, éclats, rayon), grêle, bombes, pierres et cri (`drawHits3a`, lot 4), `renderR` |
| `js/49-p3-end.js` | Fin du chapitre : `FINCINE` (scène, plan large, plan final ; fonction pure du temps `R.fin.t`, statue calculée une fois), sons dans `rFinale`, instants dans `FIN` ; maquette `docs/decisions/da/ch1-fin.js` |
| `js/60-menu.js` | `CARD1`, `goPhase`, options, pause (`setPause`), réessayer, menu commun (`LB.menu.mount`, braises), `showMenu`, difficultés (`applyDiff`, `LB.help.use`), entrées communes (`LB.input.bind`) |
| `js/64-music.js` | Musique : menu et combat = fichiers `sounds/musique-*.mp3` (un tour programmé par période, sans `loop` : tables `MFILE`, `MVOL`, `MT`), `bandeSon` (intro, outro) ; synthèse gardée pour le final (`finaleScore`), le plan large (`spaceStep`) et les montées des rages ; `MUS`, `musTick` |
| `js/70-texts.js` | Textes d'interface hors menu (`UIT`, `UIA`), `applyLang` (rappelé par les boutons de langue de `LB.menu`) |
| `js/72-boot.js` | Démarrage (`buildStatic`, `newGame`, `showMenu`) |
| `js/80-cine-intro.js` | Cinématique d'intro : scènes `DRAW`, cartons `SC` (durées), bande-son `musique-intro` (`bandeSon`), titre `LB.title` ; cadre `LB.cine` (`CINE`, drapeau `lb-ch1-intro`) |
| `js/88-cine-outro.js` | Outro de la vraie fin : scènes, cartons `SC`, bande-son `musique-outro` (`bandeSon`) ; cadre `LB.cine` (`OUTRO`, sans drapeau) |
| `js/96-loop.js` | `endSeen`, `trialOpen`, boucle `frame`, **fermeture de l'IIFE** |
| `page/end.html` | `</script>` |

Les textes `_()` restent là où ils sont utilisés (le découpage n'a rien déplacé) : grep le texte dans `chapters/ch1-ember-bridge/src/` pour trouver le fichier (`docs/textes/ch1.md` n'indique plus fichier:ligne).

## Pièges du découpage
- **L'ordre de `parts.txt` est l'ordre d'exécution.** Une seule IIFE : déplacer un morceau peut casser une `const` utilisée avant sa déclaration (TDZ) même si le build « passe ». Ne pas réordonner sans raison.
- **Chaque morceau finit par un saut de ligne**, et tout fichier de `src/` doit être listé dans `parts.txt` : `assemble.py` refuse sinon (erreur claire plutôt que JS collé ou fichier ignoré).
- **Ancrages des scripts de build** : `build_chapter.py` cherche `<style>`/`</style>` et les 3 liens Google Fonts (`page/`) ; `build_test.py` cherche `requestAnimationFrame(frame);\n})();` (fin de `96-loop.js`) et `LB.cine.create({key:'intro',` (`80-cine-intro.js`, pour y ajouter `testSeen:true`). Ne pas modifier ces lignes sans adapter les scripts.
- Le texte d'ouverture de la phase I n'existe plus qu'une fois : `CARD1` dans `js/60-menu.js` (la carte est créée par `LB.card`).
- `js/72-boot.js` finit par un commentaire « écran de démarrage » qui décrit en fait le code de `96-loop.js` : laissé tel quel pour rester octet pour octet identique.
- Les coupes sont faites sur les commentaires de section (`/* ---------- … */`) ; la ligne vide qui précède reste à la fin du morceau précédent.

## États du Veilleur communs et vocabulaire (session `engine/hero-states`, 31 octobre)
- Les trois phases passent par `LB.hero` (`shared/js/16-hero.js`, voir `shared/NOTES.md`) : phase I et III = geste `block`, phase II = `dodge`. États `act` (ex-`barrier`, `dodge`, `guard`), `recover`, `hurt` (ex-`down` des coups reçus ; `down` ne reste que pour la prise relâchée, qui est une animation, et pour figer le Veilleur à la défaite). `G.pl`, `Q.pl`, `R.pl` = `LB.hero.create()`.
- Tables : la durée de l'action, de la récupération et de la grâce est dans `LB.HERO_T` (× `m`, `rm` de la difficulté, `HD(geste)` dans le code) ; `T.barrier`, `T.recovery`, `DG.act`/`rec`/`grace`/`hurt`, `R_T.guard`/`rec`/`grace` n'existent plus. Restent des réglages d'attaque : `T.flwin` et `BRW` (fenêtre courte du souffle, passée à `LB.hero.stops` en `win`), `T.hitSw`/`hitSwLast`/`hitFl`/`hitFy` (étourdissements fixes de la phase I), `DG.drop`/`fall`/`wide`, `R_T.down`/`min`/`lasso`/`stun`. Difficultés : `php`, `m`, `rm` retirés de `DIFFS` (ils viennent de `LB.HERO_DIFF` par `LB.diff.apply` ; `DIFF.hp`, `DIFF.heal`).
- **Phase I** : une attaque bloquée renvoie à `ready` (avant, le coup simple laissait finir le blocage et la récupération). **Épreuve** : 4 PV au départ, tous les PV rendus entre les phases (`DIFF.heal`, décision du 14 décembre : remplace le +1 PV du 31 octobre), ouverte pendant les tests (`TRIAL_OPEN` dans `02-core.js`).
- **Appui refusé** : lanterne rouge (`LB.DENY_COL`) dans les trois phases (`drawPlayer`, `drawHero2`, `drawHero3`). **Barre de récupération** : `LB.drawRecoveryBar` dans `drawHints`, `drawHints2`, `drawHints3`, donc avec la case « Aide » seulement ; elle remplace l'arc gris des phases II et III.
- **Vocabulaire** : plus de « parer » (`blocks` en phases I et III, `dodges` en phase II, `blockSuccess`, `DMG_BLOCK`, bouton « Bloquer » en phases I et III, « Blocages » en fin de partie). Les appels flottants passent `'CLANG'` directement (plus de mots d'annonce, même cachés).
- Tests : `tests/input.js ch1`, `tests/ch1-bot.js` (comparaison avant / après sur la même graine : 540 parties identiques).

## Audio commun (session `engine/audio`, 28 octobre)
- Le contexte audio, `bgAudio` / `unlockAudio` et les réglages Son / Musique sont passés à `LB.audio` (`shared/js/12-audio.js`). `tone(f,d,type,v,slide)` et `noise(d,v,f0,f1)` restent ici, avec leur enveloppe d'origine, et appellent `LB.audio.tone` / `noise` ; la musique (`64-music.js`) se branche sur le bus `LB.audio.mus`. `prefs` ne garde que `help`.
- **Avancement** : fait = rebranchement, test `tests/audio.js`. Reste à faire : écoute sur téléphone (pause / reprise, contexte en `playback`).

## Veilleur dessiné commun (session `engine/watcher`, 1er novembre)
- `drawWizard`, `drawLantern`, `drawScepter` n'existent plus ici : `drawPlayer` (phase I), `drawHero2` (phase II), `drawHero3` (phase III), `drawBarrier` (`LB.drawBlock`), l'outro (`watcher` : `opt.flat` ; Veilleur de dos face au phare : `opt.ink`) et l'intro (`LB.drawWatcherSil`) appellent le module commun. Chaque phase garde sa chorégraphie (`heroPose`, `heroPose3`, `heroFin`, `heroFlee`, estoc, prise) et la passe en options : bâton planté (`staff`) en phase I, corps réduit (`body:{dy:44,s:.8}`) et sceptre (`sa`, `L:80`) en phase II, sceptre (`sa`, `L:76`) en phase III.
- **Respiration** au repos seulement (pose `idle`) : phase I hors intro et hors prise, phase III en combat ; pas en phase II (chute, pans au vent inchangés).
- Menu : fond dessiné par `js/61-menu-scene.js` (canvas `#mscene`, réglages dans `MS_T`) : décor et Veilleur du jeu, Colosse deviné devant la lune, calculés une fois au premier affichage ; brume et yeux animés seulement menu ouvert, figés en mouvement réduit. L'ancien SVG et la silhouette `shared/svg/watcher-menu.svg` ne servent plus ici (le Chapitre II l'utilise encore).
- Preuve d'identité : `tests/visual-shots.js --no-breath` contre `main` : 126/126 identiques.

## Phase II au fond de la Fonderie, vraie fin partout (session `ch1/foundry-floor`, 1er novembre)
- **Décor fixe** : plus de défilement ni de traits de chute. Le Veilleur se tient sur un bloc du pont tombé sur le rebord (`QH`, pieds à `QH[1]+44`) ; le rebord est `DG.drop` plus bas (`QFLOOR`), la lave juste dessous (`QLAKE`), à droite de `QEDGE`. Mur, équerres, chaîne rompue, anneau et petite lanterne orange (section G : posée sur le rebord, x = 150, lueur faible, pulsation lente `Q.time*1.3`) sont dessinés pendant tout le combat (`drawLake(false)`). Hotte du grand four (`qHood`) en haut à droite.
- **Aléatoire inchangé** : `Q.streaks`, `Q.debris`, `Q.scroll`, `Q.speed` sont encore mis à jour dans `qStep` (mêmes tirages, donc mêmes parties du bot) mais ne sont plus dessinés.
- **Fin** : `lakeY()` n'est plus un niveau dessiné, c'est l'horloge de la fin (le plongeon a lieu au même instant qu'avant). `qDive()` fait descendre le Colosse vers la lave (dessin seulement) ; la lave passe devant lui une fois englouti, puis il s'envole vers la hotte. La passerelle et sa phrase sont supprimées ; `Q.landed` n'existe plus.
- **Défaite** : le Veilleur tombe du bloc sur le rebord (`DG.drop` plus bas) et reste couché ; plus de chute dans le vide.
- **Esquive** (session `ch1/dodge-side`, 1er novembre) : pas de côté du Chapitre II (pose `dodgeSide`, image rémanente) sur le bloc, à la place de la plongée ; réglages de dessin dans `DG.side` (0,38 s, recul de 18 px vers la gauche, limité par le bloc, inclinaison autour des pieds). La pose suit l'appui (`Q.sideT`, `qSideK`) ; un arrêt réussi ne la coupe pas, un coup reçu l'interrompt. `p.ox`/`p.oy` (décalage figé de la plongée) n'existent plus. `DG.drop` reste (rebord, défaite) ; `dodgeDown` reste dans le module commun, inutilisée. Contre sur la tête et Finish : le Veilleur reste au sol, seul le rayon vise. Estoc : pas en avant de 28 px (au lieu de 60) et sans saut, pour rester sur le bloc ; les dégâts ne dépendent pas de la position du Veilleur. Voir `docs/decisions/2026-11-01-ch1-esquive-pas-de-cote.md` (à valider : amplitude du pas de côté réduite par la largeur du bloc).
- **Facile** : plus de fuite ni de fausse fin (`R.mode` `flee`/`fake`, `FLEE`, `heroFlee`, `fleeBoss` supprimés). À 1 PV, la foudre mène directement à la vraie fin (`startFinale`), sans seconde vie ; `rEnd` (mode `space`) écrit `lb-ch1-end` et déverrouille l'Épreuve du feu et le Chapitre II comme en Normal.

## Cinématiques communes (session `engine/cine`, 1er novembre)
- L'intro (`CINE`) et l'outro (`OUTRO`) passent par `LB.cine` (`shared/js/24-cine.js`) : boîte, canvas, légende, bouton « Passer », fondus, clavier et drapeau `lb-ch1-intro` sont dans le module ; le chapitre ne garde que ses scènes (`DRAW`), ses cartons et durées (`SC`), ses sons (`CUE` : tintement du carton 3, braise et rugissement du carton 4 ; `ENTER` de l'outro) et le titre `LB.title` (« LUMEN » `#ff7a2b`, mi-carton 5). Les dessins de l'outro reçoivent l'état de lecture (`sTowers`, `sSea` : quatrième argument `st`).
- Le style et le balisage de `#cine` ont quitté `page/style.css` et `page/body.html` (créés par le module, mêmes règles). `UIT` garde `#cineSkip` (sans effet tant que la boîte n'existe pas).
- Preuve : `tests/visual-shots.js` (126/126 hors Chapitre II) et `--cine` (63/63 cartons du Chapitre I, titre compris) identiques au pixel contre `main`.

## Cadre commun (session `menu/common`, 1er novembre)
- Menu, écran de démarrage, cartes, pause, entrées, HUD, aide et plein écran viennent de `shared/js/28-ui.js` (voir `shared/NOTES.md`), alimentés par `CHAPTER` (`js/02-core.js`). Le chapitre garde : `CARD1`, `LORE`, ses cartes de fin (`showEnd`, `qEnd`, `rEnd`, `deathCard(o)` : objets passés à `LB.card.show`), `runTable` (lignes du tableau de l'Épreuve), `setPhaseUI` (sourcil, bouton, frise par `LB.hud`), `hud` (`LB.hud.player`, `LB.hud.boss`, repères `LB.hud.marks(rageHp(DIFF, phase))`).
- **Identique au pixel** sauf les sous-titres des difficultés (« À la loyale », « Sans pitié » ; en anglais provisoire « Fair and square », « No mercy »). Le balisage des barres est gardé tel quel (nom en texte nu devant le compteur : une balise autour du nom décalait de 42 pixels l'anticrénelage).
- **Aide** : `LB.help` ; plus de `noHelp` (case disponible en Difficile), désactivée en Épreuve ; 3ᵉ défaite en Facile : « Activer l'aide visuelle » et sa phrase (`CHAPTER.help.offer`). Repère : `LB.cue` (`drawHints`, `drawHints2`, `drawHints3`), même dessin qu'avant.
- `mk1`, `mk`, `mkR` retirés de `DIFFS` (repères calculés par `rageHp`, mêmes cases) ; `prefs`, `deaths`, `updNext`, `updBest`, `trialMenu`, `hintBar`, `HINT_LEAD` n'existent plus (`LB.menu.update`, `LB.help`, `LB.cue`, `LB.CUE_T.lead`). `__t` de la copie de test : `showEnd`, `setPause` en plus.
- 2026-11-02 (engine/next-card) : le dernier carton de l'outro n'a qu'un appel `LB.nextCard` (rendu commun, `LB.NEXT_T`) ; ne pas y redessiner « LUMENBELL · CHAPITRE » (garde dans `tests/cine.js`).
- 2026-11-02 (engine/brand-colors) : « LUMEN »/« BELL » (titre d'intro, carton « à suivre », menu) suivent `LB.BRAND` : « LUMEN » couleur du chapitre, « BELL » crème ; aucune couleur en dur pour ce mot dans le chapitre (garde dans `tests/cine.js`).

- 2026-11-02 (`menu/common-ui`) : lien « chapitre suivant » et carte de défaite / de fin communs (`shared/js/28-ui.js`) ; `CHAPTER.next` = `{n, title, open?}` (couleur dérivée de `LB.CH_COL`), cartes avec `onMenu` au lieu de `go2` « Menu ». Décision : `docs/decisions/2026-11-02-menu-common-ui.md`.

- 2026-11-02 (`menu/crown` A, `shared/` seulement) : ouvert depuis le hub (`site/chN/index.html?from=hub`), le chapitre n'a pas d'écran de démarrage et son menu montre « Retour » vers le hub ; ouvert seul, écran de démarrage et plus de lien en bas du menu (« chapitre suivant » retiré). `CHAPTER.next` retiré (2 novembre, `hub/cleanup`). `dist` reconstruit (seuls les morceaux communs changent).
- 2026-11-02 (`menu/crown-fixes`, session moteur) : bouton plein écran retiré de l'en-tête et du menu ; mouvement réduit lu par `LB.motion` (réglage du hub, sinon le système) ; lien du menu « Chapitres » ; ouvert depuis le hub, la carte de la vraie fin (hors Épreuve) porte « Chapitres » et ramène au hub (`LB.hubEnd`). Voir `docs/decisions/2026-11-02-hub-fixes.md`.

## Phase II, direction artistique (PR #151, 27 novembre)
- Décor : monde de la maquette 1230 x 692 posé sur l'écran (`FD.ZW`) ; rebord sur `QFLOOR`, lave sur `QLAKE`, bord sur `QEDGE`, bloc sur `QH`. Calques en cache créés une fois ; par image : tracés seulement (pas de `filter`, de `shadowBlur`, ni de canvas créé).
- Colosse : `COLOSSE.draw` (masse dans le dos, boule en bandoulière, griffes aux deux mains, queue pilotée par `o.qP`). Tout lissage de ce fichier passe par `fdE` (`es` du jeu n'est pas borné).
- La riposte dépend de l'attaque initiale (`QR.kind`) : griffes = éclat à bout portant, ailes = croissant de lumière, débris = éclats de pierre emportés par le rayon. Jamais de riposte propre à la queue.
- Fin de rage : `Q.cn.rg` (logique, `qCounter`) vaut 1 ou 2 pour la riposte qui termine la 1re ou la 2e rage, 0 sinon (le dernier assaut garde la sienne). `DG.rip` donne l'éclat de dégât et la fin de ces deux ripostes (temps réel, 5,5 s) ; `QR.cr` garde l'état du creuset (0 plein, 1 vide à un seul câble, 2 absent) jusqu'à la fin de la phase.
- Coup de chaîne (27 novembre) : la boule frappe directement en phases I (`ballHit`, état `release`) et III (`drawWhipGlow`, `drawSpikeBall`) ; plus d'agrippement (`lift`/`hold`/`slam` supprimés). `colReact` ajoute un balancement amorti (`wob`).
- Effets (27 novembre) : `lanternBeam` (`24-hero-draw.js`) dessine un coin de lumière en aplats pour les trois phases ; `drawFx2` (phases II et III) utilise étoiles et `COLFX.flamme`, sans dégradé. Charte : section « Effets, impacts et rayons ». Phase III : ombres portées propres encore à auditer.
- Vie de la phase II (27 novembre) : `fdBossFx` (entrée, chute, sortie), idle dans `fdPose`, contres par attaque et coup ultime dans `drawCnFx` ; voir `docs/decisions/2026-11-27-vie-phase-ii.md`.
- Clocher, lot 4 (28 novembre) : grêle, bombes, pierres, boule de feu et cri de la maquette `clocher-pluie.js` ; poses `col3Pluie` (54), dessins `drawHits3a` (56), coups ice/bomb/rock/fire/fall seulement, en temps de pose (`a.pt`, `h.at - a.off`). `drawBombs` et `drawIce3` retirés. Voir docs/decisions/2026-11-28-clocher-pluie.md.
- Sons par scène (29 novembre, `engine/sons-hors-page`) : les `.mp3` sont rangés par dossier dans `sounds/` (`menu`, `intro`, `phase1`, `phase2`, `phase3`, `outro` ; la racine = commun : les 22 bruitages qui servent dans plusieurs scènes) ; le build en tire un `.js` par groupe à côté de la page (`site/ch1/sounds/`), plus aucun son dans `index.html`. `64-music.js` : `sceneNow` (intro, outro, menu, sinon phase du jeu ; fin du combat et plan large = `outro`), `sceneAhead` (scène suivante en avance ; depuis le menu : la partie reprenable et l'intro tant qu'elle n'est pas vue, sinon phase1), `sceneTick` (appelé par `musTick`, aussi sans contexte audio : ouverture par `?fin=1`), `whenSound` (▶ Intro / ▶ Outro du menu attendent la bande son, 2 s au plus). Un nouveau son : le ranger dans le dossier de la seule scène qui s'en sert, à la racine s'il sert dans plusieurs ; `tests/audio.js` relit les dossiers. Décision : `docs/decisions/2026-11-28-charger-par-scene.md`.

## Fiche du boss et de la phase III (venue de `BIBLE.md`, 18 déc. 2026)

Référence C1 déplacée telle quelle ; le tableau des difficultés vit dans `shared/js/18-boss-diff.js` (règle 7).

**Épreuve du feu** : les trois phases d'affilée, 4 PV au départ, tous les PV rendus entre les phases, une mort ramène à la phase I. Normal et Difficile.

### Le Colosse de braise
- **Silhouette** : le `COLOSSE` (`chapters/ch1-ember-bridge/src/js/26-boss-body.js`), dessiné une seule fois et partagé par les trois phases (direction artistique du 2026-11-27 : `docs/decisions/2026-11-27-direction-artistique.md` ; phase III : `docs/decisions/2026-11-27-clocher.md`).
- **Équipement** : bandoulière de chaîne, épaulettes en enclume, boule hérissée à la chaîne (la boule enchaînée), marteau à deux mains, queue. En phase III, marteau rangé dans le dos et boule en bandoulière hors de leurs attaques.
- **Boule enchaînée** : la chaîne du torse ne se déroule plus, dans aucune phase ; en phase III, il décroche la boule de sa bandoulière, la fait tournoyer et la lance (attaque « La boule enchaînée » ; en Difficile « Double lancer », « Quatre lancers »).
- **Blessures (phase III)** : à la première foudre, la grande enclume de l'épaule cède (le bec tombe, cassure de braise) ; à la foudre qui le ramène à la vie, les ailes sont rongées (trous au liseré de braise, membrane déchirée, os à nu) et retombent ; à la première foudre de la seconde vie, la grande corne (à droite de l'écran) se brise et tombe. Tout reste brisé jusqu'à la fin ; fissures de braise ; la scène de fin coupe ensuite les ailes. Les ailes sont les mêmes en phases I et III.
- **Rages** : Râle d'agonie, Fureur, Embrasement ; en Difficile : Fureur de braise, Danse des chaînes, Embrasement final.

### Les trois phases
| Phase | Décor | Fin de phase |
|---|---|---|
| I | Le pont de pierre | Il plonge par la brèche dans la fonderie cachée sous l'arche ; le Veilleur saute à sa poursuite |
| II | La Fonderie (chaînes, lac de lave) | Le grand four engloutit le Colosse ; ravivé, il s'envole par la cheminée |
| III | Le sommet du Clocher | Scène de fin |

Textes exacts : `docs/textes/ch1.md`.

### Les contres de la phase III
**Le physique se contre à la cloche, la distance avec des comètes, les armes avec le rayon du sceptre, la rage avec la cloche puis la foudre.**

| Famille | Contre du Veilleur | Attaques concernées |
|---|---|---|
| Physique | La grande cloche sonne : ses ondes roulent jusqu'à sa tête, KO auditif mains sur la tête (1,3 s), sans étoiles ni éclats d'impact (le son étourdit) | Griffes ; charge, piétinement, geyser ; cri (Difficile) |
| Distance | Cinq comètes de lumière, de la lanterne à son cœur | Grêle de braise, chute de pierres, souffle de flamme, ondes d'ailes |
| Armes | Le rayon du sceptre frappe le marteau qui retombe sur un faux coup de plus et le repousse, il encaisse ; la boule enchaînée, cueillie au sol, lui est renvoyée en plein torse | Marteau de guerre, combo, boule enchaînée |
| Rage | La cloche l'étourdit dans sa furie, puis la foudre s'abat (tête et cœur ; la grande corne à la première foudre de la seconde vie) | Toutes les rages |

Rage : il se ramasse, pousse son cri (ondes et éclats de braise au sol, la nuit rougit), fissures de braise et flammes jusqu'à la foudre, comme en phase I.

Le Colosse a deux armes : la boule hérissée à la chaîne et le marteau à deux mains ; les noms affichés « marteau » sont corrects. Le nom affiché d'une attaque doit toujours correspondre à l'arme et au contre réellement utilisés.

### La scène de fin
1. Le Colosse lève sa masse. 2. La grande cloche répond et le désarme. 3. Un tir de lanterne dans chaque aile. 4. Coup final, effondrement, cloche, fondu, invitation à appuyer sur Espace. Puis l'outro (cartons) : le Colosse est une statue de pierre noire face à la cloche, les Flèches répondent, le Phare Noyé reste muet, le Veilleur part vers la côte. La musique suit la séquence.

### Réglages sensibles (ne pas toucher sans validation)
- Fenêtre de blocage du souffle de flamme : 0,2 s ; préparation du souffle phase III Normal : 0,9 s ; phase I inchangée en Normal.
- Garde en phase III : 0,333 s avec 0,06 s de grâce.
- 18 déc. 2026 · Lot 5 VFX : réglages de dessin des sorts dans `VFX` (`10-effects.js`), outils `fxNuit`, `fxBlesse`, `fxEtincelles` communs aux trois phases ; les impacts de la phase I passent par `k3contact` (phase III). `G.wound` n'est plus allumé (contre du souffle au torse).
- 19 déc. 2026 · C1 plus dynamique : `DYN_T` et `DYN` (`10-effects.js`) pour les pauses habitées (chaine, vol, garde) et la caméra des temps forts (`LB.fx.temps`) ; `T.wait` = pause du pont Facile et Normal (0,8-1,4 s) ; `col3Charge` : poses PRESSE et LEVE autour du geyser. Piège : `tests/boss-diff-static.js` refuse tout champ écrit `u:0` dans le chapitre.
- 19 déc. 2026 · Difficile au rythme du Normal (docs/decisions/2026-12-19-difficile-c1.md) : `DIFFS.hard` n'a plus `t`, `waitMin/waitMax`, `chain` ; `QAH`, `ALLKH`, `swq`, les états `sw3*` et le souffle enchaîné sont retirés ; table `FEU` (`02-core.js`) pour la boule de feu, `Q_T` (Fonderie). Code mort des variantes `a.h` du Clocher (bombes, bélier, double charge) retiré le 19 déc. (`a.h`, `chargeXH`, `heroFlip`, `col3Stab`, `k3bombes`, `drawMarteauOnde`). Reste : `aq` du souffle, cas `sw3*` de `tests/ch1-bot.js`, `RATKH` (vivant), son `bombe` (inutilisé).
- 19 déc. 2026 · Facile : seconde vie du Clocher (`DIFFS.easy.cut3` = coups gardés par sort, râle seul ; PV communs) ; la ligne « Facile : sans seconde vie » plus haut est caduque.
