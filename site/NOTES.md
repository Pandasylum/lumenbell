# Site (hub + chapitres) – notes du dossier

- **Contenu** : `index.html` (hub, construit), `ch1/index.html` et `ch2/index.html` (copies exactes des `dist`), `src/` (source du hub, jamais publiée).
- **Build** : `python3 build/build_chapter.py <id>` pour chaque chapitre, puis `python3 build/build_site.py` (assemble `src/parts.txt` avec `shared/` comme un chapitre, polices de `build/fonts.css`, copie les `dist`, zip `build/out/lumenbell-site.zip` sans `src/`). Reproductible : la CI (job `smoke`) vérifie `git diff site/`.
- **Réglages** : `src/js/10-hub.js`, tables `HUB_CH` (un chapitre de plus = une entrée ; `CHAPTERS` dans `build_site.py` pour copier son `dist`), `HUB_T` (figure `fig`, rythmes, carte, son `snd`), `SETTINGS_T` (panneau de la roue : un réglage de plus = une entrée) et `RESET_T` (clés effacées par « Réinitialiser la progression »). Aucune valeur de réglage en dur dans `src/page/style.css` (variables posées par le JS) ; cadres : `LB.FRAME_CSS` posé par le JS, jamais recopié.
- **Son** : fichiers `src/sounds/*.mp3` (mono, sans réencodage ; intégrés par `build_site.py` dans `window.LB_SND`, comme un chapitre) ; musique et vent en boucle (bus musique), cloches par tour (`HUB_CH[].bell` : vitesse, niveau, passe-bas), souffle, bouton ; table `HUB_T.snd`. Plus de fond synthétisé (décision `docs/decisions/2026-11-28-hub-en-jeu.md`).
- **Dessin** : canvas `#hcv` ; scène dans `src/js/09-hub-scene.js` (`HB`) : décor lent repeint par tiers, Veilleur, tour en feu, étincelle et oiseaux à chaque image, image entière quand un état change ; chaque tour a un bouton transparent `.tw` posé sur son dessin. **Carte d'entrée** : `placeCard()` + `HUB_T.card` (dessous, dessus, puis côtés ; en ligne `.row` si besoin ; jamais sur une tour ni le centre). **Polices** : `build/fonts.css` (Alegreya), aucune capitale forcée.
- **Interdit** : le nom de la figure (nom secret du lore) n'apparaît nulle part, ni à l'écran ni dans les libellés ; `build_site.py` et `tests/hub.js` le vérifient.
- **Sauvegarde** : lue `lb-ch1-end` (et l'ancienne `eb-end`), `lb-ch2-end`, `lb-lang` ; réglages `lb-mus`, `lb-snd` (mouvement réduit : préférence du système seule, plus de clé) ; `lb-hub-lit` (localStorage : tours déjà fêtées). La réinitialisation efface `RESET_T`, garde langue et réglages.
- **Tests** : `tests/hub.js`, `tests/hub-site.js`, `tests/fonts-offline.js` (hub compris), garde de couleurs dans `tests/cine.js`, captures `node visual-shots.js --hub <dossier>`.
- Décisions : `docs/decisions/2026-11-02-hub-site.md`, `docs/decisions/2026-11-02-hub-fixes.md` (correctifs après l'essai sur téléphone), `docs/decisions/2026-11-02-hub-fixes-2.md` (carte ancrée, états, centrage, fonds graves)., `docs/decisions/2026-11-28-hub-en-jeu.md` (mise en jeu de la maquette).

## 21 déc. 2026 · Hub refait
Dessin sorti de `10-hub.js` vers `src/js/09-hub-scene.js`. Le fil suit la courbe des nouvelles tours. Décision `docs/decisions/2026-12-21-hub-menus.md`.

## 22 déc. 2026 · Musique du hub
`src/sounds/musique.mp3` : vrais instruments, boucle de 58,18 s (deux tours), mono 64 kb/s ; table `HUB_T.snd` inchangée. Décision `docs/decisions/2026-12-21-c4-musiques.md`.

## 22 déc. 2026 · Demi-tour du Veilleur
`09-hub-scene.js` : `LB.drawWatcherTour` remplace le retournement sec ; `HB.cote()` donne le côté de la lanterne. Décision `docs/decisions/2026-12-22-veilleur-demi-tour.md`.

## 22 déc. 2026 · Hub en affiche
Grand écran : `HUB_T.affiche`, `affiche()`, `placeTitre()` (`10-hub.js`), `bastion()` (`09-hub-scene.js`). Nuages : `amas`, `bandeN`, `bancN`. Décision `docs/decisions/2026-12-22-hub-affiche.md`.
- 22 déc. 2026 · Chapitre en chantier : son entrée du hub (`if(HUB_ESSAI)`, `10-hub.js`) reste fermée aux joueurs. `LB_ESSAI=1 python3 build/build_site.py` (case « essai » du workflow Android) l'ouvre, pour un APK d'essai seulement ; `site/` commité est toujours construit sans.
- 22 déc. 2026 · Polices dans `site/fonts.css`, sons communs à plusieurs chapitres dans `site/sons.js` (`dedoublonne()`, `build_site.py`). Décision `docs/decisions/2026-12-22-doublons-site.md`.

## 22 déc. 2026 · Écran Tutoriel
`src/js/09-tuto.js` (`TUTO` : panneau, scènes `SC`) ; entrées, textes et mémoire dans `shared/js/30-tuto.js`. Images `src/img/*.webp`, recopiées dans `site/img/` par le build. Test `tests/tutoriel.js`. Décision `docs/decisions/2026-12-22-tutoriel.md`.

## 22 déc. 2026 · Écran des hauts faits
`src/js/09-carillon.js` : `carillon(box)` → `open`, `close`, `layout`, `texts`, `fleche`. Une page par groupe, fond cuit par page, un bouton transparent par cloche (clavier et lecteur d'écran). Tailles dans `MES` (téléphone, PC, debout) et planchers dans `PLANCHER`. `10-hub.js` donne le nombre de tours ouvertes à `LB.feats.tours`. Décision `docs/decisions/2026-12-22-succes.md`.

## 24 déc. 2026 · Terrain d'entraînement
`src/js/09-cour.js` : `ENTRAINE.ouvre(id)`, `ferme()`, `ouvert()`, `vers(id)` ; ouvert, le hub ne dessine plus et se tait. `09-cour-jeu.js` (`COUR` : règles, temps dans `T`), `-decor` (`COUR_D`), `-chats`, `-mannequin`, `-jeune`, `-son` (`COUR_SON`). Sons dans `src/sounds/cour/`, paquet `site/sounds/cour.js` chargé à l'ouverture. Changer de geste garde le temps de la cour (chats, corbeau). Test `tests/cour.js`. Décision `docs/decisions/2026-12-24-entrainement.md`.

## 24 déc. 2026 · Bouton « Commencer » gris au chargement
Le cadre du bouton (`LB.FRAME_CSS`) n'est posé qu'à la fin du script : le filet CSS de `#gate` passe de 0,8 à 10 s pour ne plus le montrer avant. Chargement normal inchangé (`lb-fonts`).

## 24 déc. 2026 · Vharos jeune dans la cour
`src/js/09-cour-vharos.js` : `VJ` (dessin) et `VEILLE` (`peint(c,J,t,fixe)`, appelé par `COUR.peint` juste après le décor ; `libere()` à la fermeture ; `dit` = dernière réaction, pour le test). Il lit `J.res` et `J.res2`, ne change rien au jeu. Décision `docs/decisions/2026-12-24-vharos-cour.md`.

## 24 déc. 2026 · Aperçu des réglages d'accessibilité
`shared/js/42-apercu.js` (`LB.apercu.lie(row,S)`, appelé par `setRows` et par `LB.settings.mount`). Décision `docs/decisions/2026-12-24-apercu-accessibilite.md`.
## 2026-12-24 · Musique du hub dès « Commencer »
Sons décodés dès l’écran de démarrage (`LB.audio.prime`), montée de l’ambiance 5 s → 0,8 s (`HUB_T.snd.fade`). Mesuré : départ 13 à 30 ms après l’appui au lieu de 310 à 345 ms.
## 2026-12-24 · Version d'essai « Tout ouvert »
`LB_ESSAI=1` ouvre toutes les tours, les phases et l'Épreuve ; réglage « Tout ouvert » (hub et chapitres), absent du jeu publié. « Réinitialiser la progression » referme aussi les phases (`lb-chN-phases` = `{}`).
## 2026-12-25 · « Entraîne-toi » dans la cour
Dixième choix : trois gestes au hasard puis un petit final (`09-cour-combo.js`). Sur téléphone, sous 950 px, un geste fermé n'affiche que son chapitre. Décision `docs/decisions/2026-12-25-entraine-toi.md`.
## 2026-12-26 · Petite fille du rempart, teintes de la cour
`09-cour-fillette.js` (`FI`, `RIEUSE`) ; la ronde du chaton passe près d'elle. Décision `docs/decisions/2026-12-26-entrainement-fillette.md`.
- 26 déc. 2026, marteler lisible (docs/decisions/2026-12-26-marteler-lisible.md) : la cour garde ses temps (`TG.hammer`) ; `brasFer` y accorde les crans de `LB.marteler.bras`, le dernier juste avant la casse.

- 27 déc. 2026 · Hub : les grandes flammes de la tour I sont peintes dans un calque (FEU, 09-hub-scene.js) et repeintes une image sur trois, même dessin. Depuis la PR 699 elles pesaient 20 points de charge et le hub s’ouvrait quatre fois plus lentement sur appareil lent.
- 27 déc. 2026, volume (docs/decisions/2026-12-27-tours-cour-clocher-en-volume.md) : la cour reprend `tourelle6`, `maison6`, `LB.bois` et `LB.cloches` ; palette `RC`, vue `OEIL`.

- 27 déc. 2026 · Hub, septième tour (`09-hub-septieme.js` : `RV` la scène et ses temps `RV_T`, `SEPT` les dessins ; planche `docs/planches/hub-septieme.html`). Tour VII derrière `HUB_ESSAI` : le jeu public garde six tours. Scène due quand le VI est fini et que `lb-hub-sept` manque ; la clé s'écrit à la fin ou sur « Passer », une scène coupée se rejoue. `lb-feats-suite` = 1 tant que la VII reste à montrer : ses hauts faits se cachent et la dernière cloche attend. Sons de la scène à part : `site/sounds/nuit.js`, retirés avec `ch7/` des versions publiées. Piège : la boucle avale une image qui échoue (écran à moitié peint sans erreur) ; `geo.towers[6]` n'existe pas dans le jeu public ; `tests/hub-septieme.js` signale ces erreurs.
- 27 déc. 2026, décors du Hub et de la cour repris coin par coin : `09-hub-pierre.js` = `HUB_P` (bloc, pavé, moulure, baie, cloche, tirés de `LB.pierre` et `LB.cloches`) ; nuages = `amas` (09-hub-scene.js, `HB.amas`, repris par la cour) ; rochers = `LB.vol.rocher`. La boucle du Hub avale une erreur de dessin : photographier ordinateur, téléphone et portrait après chaque retouche. `tools/tuto-fonds.js` recuit le fond d'une leçon depuis le vrai décor (pour l'instant `pont`).
- 28 déc. 2026 : le sac de l’esquive est à part, `09-cour-sac.js` (`SAC.dessine`), cuit une fois ; `09-cour-jeu.js` garde ses mouvements et ses temps.

## 28 décembre 2026 : carte des Flèches
- `site/src/js/08-carte.js` (écran), `site/src/carte/` (image, brume, noms, assemblés en `site/carte.js`), ouverture et dettes dans `10-hub.js` (`lb-chN-carte-du`, clé vue `lb-ch1-carte`). Test : `tests/carte.js` ; les autres tests du Hub posent `window.LB_SANS_CARTE`.
- 30 déc. 2026 : `depart.html` (sources `src/depart/`) = signature courte de Pandasylum, ouverte par le PC et l’APK seulement, puis le Hub. Le Hub ne la connaît pas : les tests et le web ouvrent `index.html` comme avant. Décision `docs/decisions/2026-12-30-signature-pandasylum.md`, test `tests/depart.js`. Depuis le 31 déc. la signature est un film (`signature-courte.webm`, dans la page), plus de worker : `docs/decisions/2026-12-31-signature-film.md`.
