# Chapitre III · Hollow Roots (notes du dossier)

Référence : `docs/decisions/2026-11-25-ch3-sorts-rages-difficile.md`. Recettes : `docs/RECETTES.md`. **Relié au hub tour III** (accord de Kevin, 7 déc. soir) : phase III verrouillée (`unlocked()`, clé `lb-ch3-unl`, `READY = 2`) tant que la I n’est pas finie.

- Lot 1 (squelette) : coque et menu de la série, boucle, `DIFFS` sur `LB.BOSS_DIFF` (aucun override), tables `PULSE`, `DG`, `SP` (`js/06-tables.js`). Héros et sons : du commun, jamais d'une copie locale.
- Écart assumé : `page/style.css` reste la coque C1/C2 copiée (palette changée) ; `shared/css/` ne porte que `gate.css`.
- Lot P1 (7 déc.) : `js/12-da.js` décor et contres (planches validées), `js/24-p1-boss.js` la bande (planche `docs/archive/planches/c3-boss-p1.html`), `js/20-p1-logic.js` sorts, séries, rages, gestes (état S, tables SP.p1 et DG), `js/28-p1-render.js` dessin de la phase, `js/74-flow.js` flux, `js/96-loop.js` boucle. Décision : `docs/decisions/2026-12-07-c3-p1-en-jeu.md`. Test : `tests/ch3-p1.js`.
- Lot P2 (8 déc.) : `js/34-p2-boss.js`, `js/38-p2-render.js`, SP.p2, sorts dans `30-p2-logic.js`, flux `74-flow.js`. Test : `tests/ch3-p2.js`. Décision : `docs/decisions/2026-12-08-c3-p2-agglomerat-en-jeu.md`.
- Sons : tous en CC0 depuis la PR 407 (voir `SONS.md`).
- 18 déc. Lot 11 : fichiers rangés dans l'ordre d'exécution (fiche CLAUDE.md), coupe P1 / P2, `70-texts`. Voir docs/decisions/2026-12-18-lot11-c3-deplacements.md.
- 18 déc. 2026 : écorce, épine, liane, ronce du sentier (phase I) et ronces de la masse, ronce jetée, fouet, boule (phase II) redessinés dans la DA du bois (RONCE_FX et brin(), 26-fx.js), décision docs/decisions/2026-12-18-sorts-decor-c3.md. Aucun timing changé.
- 19 déc. Finition des boss (lot 8 VFX) : `25-boss-fin.js` (kit `FIN`, égaré, chef), retouche des sprites P3 (`decorate`). Voir docs/decisions/2026-12-19-boss-c3-finition.md.
- 19 déc. Entrées, sorties, transitions des boss : `49-transitions.js` (kit `TRZ`), `FIN.egare` avec `o.mo` (0 = villageois, 1 = égaré), temps dans `06-tables.js`. Voir docs/decisions/2026-12-19-boss-c3-transitions.md.
- 19 déc. Décor refait en volume et vivant : `13-decor.js` (`DV`, table `DV_T`, états par phase) ; `12-da.js` ne garde que les pièces validées (`DEC.kit`) et `BRANCH`. Voir docs/decisions/2026-12-19-decors-c3-vivants.md.
- 19 déc. Pauses habitées et temps forts : table `DY3_T` (`06-tables.js`), module `DY3` (`26-fx.js`), accroches dans `bossOv`, `drawScene`, `D2.draw`, `stumpLife`, `stag`. La base de la souche ne bouge jamais. Voir docs/decisions/2026-12-19-c3-dynamique.md.
- 19 déc. Difficile ramené au rythme du Normal (`DG.hard`, `combo.hard`, `rest.hard` à 0, éléments par sort), une signature par boss. Voir docs/decisions/2026-12-19-c3-difficile.md.
- 19 déc. Creux des sorts : `DY3_T.creux` (`06-tables.js`), `creux(t)` et facteur `c` dans `DY3` (`26-fx.js`), `DY3.souffle` dans `stumpLife`. Voir docs/decisions/2026-12-19-temps-morts-sorts.md.
- 20 déc. Lissage (docs/decisions/2026-12-20-lissage-personnages.md) : `LIS3` (44-p3-boss.js) : `mass` sans pair-impair ni calque, `cw`, `clair`, pied de la souche `SP.pied` fixe au sol, `LIS3.pied`/`hw` pendant la sortie de terre.
- 20 déc. Perf décor (fil « Alléger le décor du C3 P1 ») : vignette posée 1:1 à la finesse de l'écran (`vigDev`, 12-da.js, ensemble LB.mem `c3-vig`) ; cortège peint déjà retourné, seul son rectangle (`DV_T.cort.box`) effacé, teinté et posé (13-decor.js). Rendu identique (écarts d'anticrénelage dans le cortège seulement). Banc sans GPU : décor P1 −2,5 ms (11 → 8,3 avec la PR 417). Reste : frondaisons 1,9 ms et brume 1,2 ms (rééchantillonnées car elles bougent), calques 1:1 de la PR 417 ~6,5 ms en vue téléphone.
- 20 déc. Pré-rendu P2 : `FIN.PCE`/`pce` (25-boss-fin.js, égarés, `o.pc` passé par drawEg en combat), `DV.DEVL`/`dev` (13-decor.js, calques fixes 1:1) ; décision docs/decisions/2026-12-20-boss-pre-rendus.md.
- 21 déc. Vortex des relâchers (docs/decisions/2026-12-21-c3-vortex-relachers.md) : P3 porteurs = matière `flame` dans `releaseFx` (th.vy posé en 20-p1-logic.js, dessin seul), cerf = `chargeVortex` (matière `petal`) ; P1/P2 = `miniVortex`/`walkerVortex` (28-p1-render.js), boule P2 dans 38-p2-render.js.
- 21 déc. 2026 · Vortex C3 dans la DA du C1 : noyau commun NOY (26-fx.js), petites boules pour les renvois, grosses pour l'absorption, ramure du cerf happée puis refleurie (décision 2026-12-21-c3-vortex-relachers).
- 21 déc. 2026 · Menu refait (`61-menu-scene.js` sur `LB.menuScene`) : cerf devant la lune, forêt en volume. Option `noBoss` du décor (12-da.js, 13-decor.js) plus utilisée par le menu. Décision `docs/decisions/2026-12-21-hub-menus.md`.
- 21 déc. 2026 · Brame du cerf, Difficile : `SP.p3b.brame.hard` = rafales 1,35 / 1,8 / 2,25, grande à 3,15 (tenue 1,8 s, sous la fatigue de 2 s) ; décision 2026-12-21-c3-brame-difficile.
- 21 déc. 2026 · `up()` (74-flow.js) ne fait rien tant qu'aucun combat n'a commencé (`S.pl` absent) : plus d'erreur en relâchant ou en quittant l'appli au menu ; vérifié par `tests/ch3-p1.js`.
- 21 déc. 2026 · Souche et cerf redessinés (décision 2026-12-21-c3-souche-cerf) : `45-p3-corps.js` (BN : brins `rub`, pièces presque immobiles en calques `tenu`, `naissance` = transition, table `SP.p3a.naiss`), `47-p3-sorts.js` (SORTS3, branché à la fin de 48), `44-p3-boss.js` réduit aux outils et aux poses. Au galop, le torse est posé en tranches (`torseGal`). Brame : `sig` = avance du signal du tenir (son et frise), la règle garde `hs`.
- 22 déc. 2026 · Fonds, intro et outro refaits (décision 2026-12-22-c3-fonds-cines) : `13-decor.js` réécrit (DV : un seul jeu de calques, refait si l'échelle ou la phase change ; ne jamais dessiner deux échelles dans la même image), `14-villageois.js` (PERSO), `80-cine.js`. `96-loop.js` ne dessine pas l'arène sous un film. Voile des rages : table `RV`.
- 21 déc. 2026 · Égarés de la phase I redessinés (docs/decisions/2026-12-21-egares.md) : `EG` (25-egares-corps.js), `VI` (26-villageois.js, villageois du combat dans les trois phases ; décor et cinés : `PERSO` ; brume arrondie par paliers, sinon une pièce cuite à chaque image), `29-egares-bande.js` (gestes du corps entier `elan`, transformation `TF`, chute, réseau de racines, `relais` : égarés du fond repeints une image sur deux au repos), `29-egares-sorts.js` (`SO`). Pièces cuites d'avance par `prepare` (`PREP.ms` par image, `EG.amorce`). `FIN.egare`, `egareG`, `VCL` et `miniVortex` ne servent plus qu'à la phase II.
- 21 déc. 2026 · Nouveau chef aux ramures (P2) : `35-chef-corps` (corps, bâton, `RAM.kit`, pièces cuites `bake`, ensemble `c3-ch`), `36-chef-masse` (souche, égarés hissés, `RAM.tas` = le tas en deux calques), `37-chef-sorts` (sorts, contres, bras de la rage 1, vortex). `38-p2-render` garde les poses, les instants et l'ordre du dessin. L'ancien kit `25-boss-fin.js` (FIN) est supprimé. Décision docs/decisions/2026-12-21-chef-ramures.md.
- 22 déc. 2026 · Effets repeints (décision 2026-12-22-effets-peints) : `LB.foudre`, `LB.fx.orage`, `LB.fx.onde` ; tons `OND_A`, `OND_V`, `OND_G`, `LAM_A` dans `26-fx.js`.
- 22 déc. 2026 · Menu fait des pièces du combat : `DV.pieces` (`13-decor.js`), `BN.masque` et `ORB` (`45-p3-corps.js`) ; onde des cinés = `LB.fx.onde`. Décision `docs/decisions/2026-12-22-coherence-menus-cines.md`.
- 22 déc. 2026 · Musiques à vrais instruments : `64-music.js`, `PER` = période de chaque boucle (43,2 s), `groups` et `fight` = groupes de sons à décoder selon l'écran (palier en cours et suivant). Test `tests/ch3-musique.js` (après `build/build_site.py`). Décision docs/decisions/2026-12-22-c3-musiques.md.
- 22 déc. 2026 · Son : effets `hum` (voix qui fredonne) et `gust` (rafale contrée) dans `84-sfx.js`. Décision `docs/decisions/2026-12-22-controle-sons.md`.
- 22 déc. 2026 · Menu : la bête réduite à son ombre, `OMB` dans `61-menu-scene.js`. Décision `docs/decisions/2026-12-22-menus-boss-ombre.md`.
- 22 déc. 2026 · Sorts lisibles : `roseRend` (`20-p1-logic.js`) décale la suite d'une rose touchée (`ti0` = temps d'origine, `pause` = bras levé jusque-là) ; test `tests/ch3-rose.js`. Décision `docs/decisions/2026-12-22-c3-sorts-lisibles.md`.

## 22 déc. 2026 · Brume au pied de l’arche de branches
`BRUME_ARCHE` (`38-p2-render.js`, rage 1 de la P2) : profondeur sous l’arche, rien sur la tête du chef. Décision `docs/decisions/2026-12-22-accessibilite.md`.

## 22 déc. 2026 · Fluidité
`phaseQuiVient` (`74-flow.js`) cuit la phase suivante pendant la carte (`LB.prep`). Les cerfs de la harde se cuisent un par image (`hardeIm`, `hardeVient`, `47-p3-sorts.js`). Le tas du chef (`RAM.tas`) reste le plus lourd du chapitre : tout ce qui l'allégerait encore se verrait.

## 22 déc. 2026 · Blessures des rages
Égarés : `P1.casse`, `S.ble`, `cassees(t)` (`29-egares-bande.js`). Chef : `P2.ramure`, `ramureT` (`38-p2-render.js`) ; la phase III commence bois arraché (`brk:2`, `48-p3-fx.js`). Décision `docs/decisions/2026-12-22-blessures-rages.md`.

- 22 déc. 2026 : textes harmonisés (docs/decisions/2026-12-22-style-ecriture.md).

## 23 déc. 2026 · Mort du Cerf
`FC` (`45-p3-corps.js`) : poses et corps, tout est fonction du temps depuis le contre. `FIN_` (`48-p3-fx.js`) : scène, caméra, Veilleur. Instants : `SP.p3b.ultc.f`. Piège : un sprite cuit par `BN.spr` est rendu à 0 quand la phase libère sa mémoire, vérifier sa largeur avant de le garder. Décision `docs/decisions/2026-12-23-c3-cerf-fin.md`.
- 23 déc. 2026 : leçon du Promeneur alignée sur la recette commune (docs/decisions/2026-12-23-lecons.md).

- 23 déc. 2026 : défaites des phases I et II (docs/decisions/2026-12-23-c3-defaites.md) ; `BDS` (29-fin-egares.js) est relevé au dessin : à refaire si un geste ou un corps change.

## 2026-12-23 · Blessures v2 (Égarés, chef)
- `EB` (dans `25-egares-corps.js`) : écorce arrachée, chemise, visage, racines, posture, choc ; niveau `EB.nb(k)`, `o.nb` le force (cuisson d'avance). `EB.nr` : à la défaite, seules les racines déjà perdues en rage manquent, les autres tombent avec `FIN1`.
- `RAM.CB` (dans `35-chef-corps.js`) : pièces blessées selon `o.brk` ; défaite et réveil de la phase III compris. Cuites pendant l'arrivée (`chauffe`, `36-chef-masse.js`).
- Ni PV, ni timing, ni sort changés. Remplace les anciennes racines coupées (`CASSE`, `P1.casse`).

## 2026-12-23 · Sorts, gestes et contres
- `CTN` (28) : corps des Égarés et du chef aux contres, Marcheur derrière le flanc. `GES` (48) : corps de la souche et du cerf à chaque sort. `LEC` (48) : liane, essaim, fumée, ronde, souffle, charge ; `LEC.dos` = passe derrière le Veilleur. `RVT` (48) : boule renvoyée.
- `TENIR` (06) : vrai tenir ; `th.vx` ne naît que si la garde est prise avant `th.hs + grace`. Troisième valeur de `ronde.H` et `luc.E`, quatrième de `ves.G` : début de la tenue.
- Piège : le corps de la phase III se peint après le calcul de la scène ; un état propre à une scène se lit au calcul.

## 2026-12-23 · Rages et derniers assauts
- `CTN.pend`, `voute`, `pluieF`, `appelle` (28) : ronce de la rage 1 pendue à la voûte (`P1.rage1.coil` garde les instants). `tj3` (40) : charge tenue jusqu'au choc (`rage1c`, `ultc`) ; `ultc.stomp` n'existe plus.

## 2026-12-23 · Entrées
- `ENT1` (29-egares-bande), `ENT2` (38-p2-render), `ENT3` (48-p3-fx) : tout est fonction du temps depuis `S.cineT0`. Instants maîtres dans 06-tables (`P1.intro`, `P2.intro`, `p3a.reveil`), poses clés à côté du dessin. Sons : `ENT1L`, `ENT2L`, `ENT3L` (84-sfx), déduits des mêmes instants.
- `VI.villageois` accepte `lp` (buste), `tt` (tête), `mN` et `mF` (mains). `arrivalOf` ne sert plus qu'aux renforts.
- 23 déc. 2026 : `44-p3-boss.js` et `45-p3-corps.js` sont aussi assemblés dans le C2 (dernier plan de son outro, `CERF3`). Une nouvelle dépendance de ces deux fichiers à une autre table du C3 casse le C2 : l'ajouter dans `81-cerf-ouvre.js` du C2.

## 2026-12-23 · Naissance du cerf
- `BN.naitre` (45) : la bête et la souche ; `NAI` (48) : caméra, secousses, poussière, Veilleur. Instants : `SP.p3a.naiss` ; sons : `NAISL` (84-sfx). `TRZ.emerge` et `ults.split`, inutilisés, retirés.

## 2026-12-23 · Intro et outro
- `80-cine.js` : plans dans `intro[0..4]`, `outro[0..5]` ; `suite` (poses), `cam`, `foulee` (le pied posé ne glisse pas). `PERSO.vill` accepte `o.P` {lean, k (genoux), g (main), r} et `o.vide` ; `PERSO.sonneur` : `lean`, `tete`, `leve` ; `DEC.draw` : `o.perso`, peint derrière les bornes.

## 2026-12-23 · Calques du tas
- `36-chef-masse.js` : `TAS.marge` et `TAS.trop` ; le canvas peut être plus grand que le dessin, la taille utile est `L.w`, `L.h`.

## 2026-12-23 · Tenirs sur la même base (docs/decisions/2026-12-23-c3-tenirs.md)
- `S.choc` : coup en attente après la casse du dôme ; le bruit du coup l'attend aussi (84-sfx). `S.amb` : la fatigue prévient. `th.pa` : souffle qui passe sur lui, marge `TENIR.passe` ; `th.vu` : un dôme a tenu, même un instant.
- `CER` (48) : `anneau` pour ce qui tourne, `flot` pour ce qui passe par-dessus ; la passe de derrière se dessine dans `mid` par `CER.dos`. Les deux gardent leurs éléments par difficulté : une clé par scène.
- `CHB` : où s'arrêtent les bois du cerf. `TB` (38) : la boule du chef relancée ; avant, `ballAt`.
- Un seul IIFE : une fonction du même nom ailleurs dans le chapitre l'emporte sans erreur. Chercher le nom avant d'en créer un.

24 déc. 2026 : les dernières annonces encore en dur (écorce, fouet, racine, étreinte, glands, dernier assaut des Égarés) sont dans `06-tables.js` (`lead`, `annonceFin`), valeurs inchangées ; tous les sorts comparés avant et après, identiques.

24 déc. 2026, rythme commun (`docs/decisions/2026-12-24-rythme-commun.md`) : `DG.*.pause` supprimé, `reprise(t,ser)` (`20-p1-logic.js`) vise la pulsation la plus proche ; `plan` ajoute 0,25 s et arrondit au-dessus, d'où ce qu'elle retire.

24 déc. 2026, ouverture (`docs/decisions/2026-12-24-c3-ouverture.md`) : `paintSky`, `paintFar`, `paintWood`, `paintTower`, `paintTrees`, `paintGround`, `paintDebout` sont des `function*` ; à appeler par `yield*` dans un `lay`, jamais seules (rien ne se peindrait).
- 24 déc. 2026, pauses vif / moyen / lourd (`docs/decisions/2026-12-24-pauses-par-sort.md`) : `POIDS` (`06-tables.js`), `poidsC3` prend le dernier sort de la série ; 0,45 s = la pulsation.
- 24 déc. 2026, sorts de la souche repris par le cerf (`docs/decisions/2026-12-24-c3-cerf-sorts-souche.md`) : `semisSc`, `vesSc` dessinent le sort pour les deux corps (`cerf` = 1) ; gestes `GES.semisC`, `GES.vesC` ; `fondu` (48) passe d'une pose de cerf à une autre.
- 24 déc. 2026, contres sans foudre (`docs/decisions/2026-12-24-c3-contres-finaux.md`) : `GC3` (`29-contres-rage.js`), temps `GC3_T` (06), sons `GC3S` (84). `GC3.quel(t)` dit quel contre se joue ; il commence en mode `play` et finit en `ko` ou `trans`, d'où `S.cfx.t0` et non `S.koT`. `F.net` (48) : ni orage ni stroboscope. `corps` peint le boss à part : `X` y est échangé le temps du dessin.

- 25 déc. 2026, C3 spectaculaire (`docs/decisions/2026-12-25-c3-spectacle.md`) :
  - `film3(t)` (55) dit quelle scène se joue ; `drawScene` lit ses crochets (`pose`, `tout`, `fond`, `corps`, `hero`, `apres`, `over`, `vg`, `fin`). `tout` = la scène peint l'image entière, le reste du dessin est sauté.
  - `LIEU` (12) déduit l'état du lieu de `S` seul ; un calque que l'état change porte `#état` (`SUJET`). État imposé : `LIEU.dans(e, fn)`.
  - `LIEU.avance()` part au contre de l'ultime et cuit l'état suivant avant l'impact ; `lieu()` dans `phaseQuiVient` (74) fait de même entre deux phases. Un état de plus : l'ajouter aux deux, sinon l'image se fige au choc.
  - `ZE` (24) : zoom que les égarés ignorent pour choisir leur finesse ; sans lui, un gros plan recuit leurs neuf corps (0,5 à 0,7 s d'arrêt sur le serveur).
  - `S.flashHit` ne redescend pas hors du combat : une scène qui rend la lumière elle-même le remet à zéro, sinon le combat reprend sombre.
  - Coût (serveur, sans carte graphique, 915 px) : phase II 37 ms par image au lieu de 34, Cerf 26 au lieu de 19 ; la forêt en fait l'essentiel (`bandes`, 13 : on ne cuit que les bandes où elle peint). Rien mesuré sur le Redmi.

- 25 déc. 2026, défauts visibles (`docs/decisions/2026-12-25-c3-visibles.md`) :
  - Bras-racines : `k` va de `-F` (pied dans le sol) à 1 (griffe) ; `RAM.brasPied` donne le pied et `F`. `SORTIE.liens` repeint les ronces de la masse devant les pieds, avec la même sève et la même ombre (`SORTIE.masse`) : sans cela, un raccord se voit.
  - `ONDEF.arriere` se peint avant les égarés, `bouclier` et `onde` après.

- 25 déc. 2026, contres de rage et d'ultime (`docs/decisions/2026-12-25-c3-contres-finaux.md`) :
  - `CF3` (`29-contres-finaux.js`) : horloge, fond, fondu de fin (`passe`). Une scène par nom dans `29-contres-rages`, `-ultimes`, `-voute`, `-muret`. `GC3` ne garde que ses pièces encore utiles. Sons : `GC3S` (`84-sfx.js`).
  - Le Cerf (`45-p3-corps.js`) est aussi assemblé dans le C2 pour son dernier plan : tout nouvel objet qu'il appelle doit y avoir son remplaçant (`81-cerf-ouvre.js` du C2), sinon `tests/cine.js` échoue.
  - `ctx.filter` posé à chaque tracé coûtait 200 ms par image : peindre à part, filtrer d'un coup (`CF3.pend.noir`).
- 26 déc. 2026, scène de fin, plan 4 : le Sonneur est plus grand (1,26) et la caméra finit plus bas et plus à droite, vers lui (avis de Kevin, `docs/decisions/2026-12-26-ailes-c1-fins-c2-c3.md`). Rien d'autre ne change dans la fin.
- 26 déc. 2026, tenirs (docs/decisions/2026-12-26-tenirs-image-du-coup.md) : `margeC3(h)` = quand le coup compte sans dôme ; `CER.ferme(st,t)` 0 à 1, ce qui entoure se referme sur lui ; `TENIR.reste` = le dôme s'efface après un tenir réussi.
- 26 déc. 2026, tenirs, second lot (docs/decisions/2026-12-26-tenirs-14-sorts.md) : `CER.etau` se dessine devant le Veilleur (dernier argument à 1) quand les racines se referment sur lui, derrière sinon.
- 26 déc. 2026, relecture en images (PR 695), image seule, aucun geste ni temps changé : le morceau de souche de la rage 1 est couché derrière le chemin des villageois (`PROT`, `PSOL`, 45-p3-corps.js) ; les épines parées retombent à plat (`thornLand`, 28-p1-render.js). Coup raté : sans garde levée, il passe le point de blocage dans ses 0,09 dernières secondes et touche quand la blessure compte (`rateG`, `versLui`, 26-fx.js ; `rateH`, `VES_J`, 48-p3-fx.js), comme au C1.
- 27 déc. 2026, mort du Cerf (`29-contres-ultimes.js`, docs/decisions/2026-12-27-c3-cerf-trois-coups.md) : trois tirs différents (`E.cles`, `E.pas` de l'ultime), `AIM` = le poitrail déjà repoussé, `LV` et `T` = hauteur et durée du Cerf soulevé à chaque coup ; `arc(…, TL)` : la flèche se forme à la corde et s'enfonce par la pointe. La rage 1 garde son arc. `CF3.plaies` (`TROUS`) : entrée sur l'épaule, sortie sur la cuisse, posées après l'épaule dans les deux dessins du corps (combat et fin). En Difficile, la corne tombée à la rage 2 glisse au sol au troisième coup (`boisTombe`, 48-p3-fx.js), elle ne vole plus. Heures des coups et sons inchangés.
- 27 déc. 2026, volume (docs/decisions/2026-12-27-tours-cour-clocher-en-volume.md) : `ouvre3` (13-decor) creuse la baie, la meurtrière et la porte murée de la tour.
- 27 déc. 2026, mains (docs/decisions/2026-12-27-mains-personnages.md) : mains des villageois et du sonneur = `LB.mains`. Bougeoir : `porte` partie 1 avant la coupelle, partie 2 (le pouce) après ; l'autre main reste derrière le manteau et ne sort que pour saisir.
- 28 déc. 2026, lumière commune (docs/decisions/2026-12-28-lumiere-commune.md) : onde sur le dôme (`rideD`), taille dorée du relâcher (`relFx`).
- 28 déc. 2026, salles refaites (docs/decisions/2026-12-28-c3-salles.md), image seule : `12-pieces.js` (`PIECES3`, `OUTILS.pi`, `DV.pieces(…).pi`) ; `rangsMur` = les pierres du muret, partagées avec la rage 2 du Cerf ; `paintPieds` redessine le pied des trois troncs proches devant le parvis (mêmes graines que `tronc`).
- 29 déc. 2026 · Défauts de l'œil neuf : `EG.seve` (25) = sève dans de vraies fentes (racines, bras, ronces, écorce lancée) ; `fentes` (29-contres-rages) = bois fendu, charbon, braise ; écorce lancée = une seule plaque décollée de l'avant-bras, tenue jusqu'au lâcher, arc plus haut pour les égarés de derrière (mêmes instants) ; pièce `taille` du chef (35) sous la ceinture.

- 1er janvier 2027 : fouet invisible et boule renvoyée corrigés ; combos un sort à la fois (FINI, plan) ; même décision.
- 1er janvier 2027 : sorts refaits (`29-flammes.js`, `29-brume.js`, sève dans `48-p3-fx.js`) ; anneau `CER.anneau`, boule `RVT` ; flammèches cuites (`D3.VFEU`) ; docs/decisions/2027-01-01-c3-refonte-sorts.md.
