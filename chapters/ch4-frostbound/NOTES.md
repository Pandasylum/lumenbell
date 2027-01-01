# Chapitre IV · journal

- Créé depuis `tools/modele-chapitre/` (`python3 tools/nouveau_chapitre.py`).
- 22 déc. 2026 · Base et phase I. Le monde avance (`S.f.cam`), le Veilleur reste à x 250. Chaque coup a son instant (`th`) ; l'allure est une suite de fondus (`F.m`), `camA(t)` prédit la place de la terrasse à l'impact : ne jamais changer l'allure sans passer par `allure()`.
- Une brèche ne s'ouvre qu'après un contre (`cede`), jamais posée d'avance : sinon des temps morts de plusieurs secondes.
- Bandes du décor : seule la part visible est copiée (`bande`). 2,8 Mpx et 18 Mo en phase I, 43 ms par image sur le serveur sans carte graphique (planche : 42,9 ms, 28,7 Mo). Pas mesuré sur le Redmi.
- En temps simulé (`horloge.js`), la scène du menu continue de tourner derrière le combat : mesurer avec `squelette.js`, pas avec le crochet `__lbTest`.
- 22 déc. 2026 · Mise à genoux : `b.gen` (0 debout, 1 à genoux) avance à vitesse bornée (`P1T.genou`), sinon le Frère saute d'une pose à l'autre en se relevant.
- 22 déc. 2026 · Phase II. Tout est dans `S.g` : une liste de scènes (suite, rage, entrée), temps comptés depuis leur départ ; l'image et les poses de l'armure s'en tirent entièrement, comme dans la planche. Plusieurs scènes vivent ensemble le temps que leurs effets finissent.
- Un appui sur un leurre crée un coup de plus (`retour`) et décale les suivants : toute durée passe par `b.t`, jamais par un compteur.
- Entrée : une pièce cuite par image, écran noir de 0,7 à 0,8 s sur le serveur (image la plus longue 0,17 s), puis plus rien. Les vitres entières sont libérées quand la rosace est tombée.
- 915 x 412, serveur sans carte graphique : 23 ms, 2,5 Mpx, 21 Mo (limite 20, signalé). En pixels doublés : 33 ms, 50 pendant la ronde. Pas mesuré sur le Redmi.
- Le cumul des images d'essai via `reessaie()` garde les calques : pour mesurer l'entrée, passer par `entre(2)`.
- 22 déc. 2026 · Phase III. Tout est dans `S.g3` : un tour (`sg`) est une figure de la planche, avec ses coups (`beats`), leur instant `b.t` et le contre. L'image et la logique lisent le même tour. Déplacer un coup : `P3.renvoie` ou `P3.perdu`, qui recalculent les poses ; ne jamais changer `b.t` à la main sans `refait`.
- Phase III, 915 x 412, serveur sans carte graphique : 20 ms par image chez le Scribe, 1,8 Mpx, 13 Mo (`squelette.js`). Temps simulé, menu dessiné derrière compris : 32 à 57 ms selon les tours, le plus lourd est la marée ; 40 Mo quand les deux décors se croisent. Image la plus longue de l'entrée : 0,13 s. Pas mesuré sur le Redmi.
- Le décor de la partie suivante se cuit à partir de 2 PV du boss (`P3T.avance`), dans les moments sans coup, une pièce par image.
- 22 déc. 2026 · Films. Les pièces sont composées sur 1300 unités fixes (`CI`, E = 170) ; celles de la terrasse suivent l'écran (`K4.E`) : ne pas mélanger les deux largeurs, la lune se décale. `CI.plan` rend et cuit au début de chaque plan, image noire. Intro 5 : `ds.voute` et `ds.mats` de `P1D.decor` déplacent la lune et les réverbères pour ce plan seulement.
- Menu fermé pendant un film revu (`revoir`, `96-loop`) : de 26 à 58 images par seconde sur le serveur.
- 22 déc. 2026 · Phase I : le saut chargé n'a plus de vortex, `chargeP1` appelle `LB.fx.neigeSaut` (derrière puis devant le Veilleur). Décision `docs/decisions/2026-12-22-saut-charge.md`.
- 22 déc. 2026 · Hauts faits : `4-glisse` (`tombeDans`), `4-bond` (`relacheP1`), `4-douze` (contre de la ronde), `4-copie` (naissance du Grand Blanc), `4-mordu` (aucun coup pris au Grand Blanc, `G.recu`) ; ratés déclarés par `LB.feats.spoil('feinte')` et `spoil('souvenir')`. Les tests ch4-p1, p2 et p3 les vérifient.

- 22 déc. 2026 : textes harmonisés (docs/decisions/2026-12-22-style-ecriture.md).
- 22 déc. 2026 : indices du lore (docs/decisions/2026-12-23-indices-c4.md) : `page4` porte l'en-tête et la signature ; le Frère de l'entrée s'arrête à 46 (et non 78) pour que sa main reste lisible.

- 23 déc. 2026, leçons alignées sur le C1 : aucune à « Réessayer la phase » (P1) ; le souvenir d'apprentissage de la P3 ne vient plus en Épreuve. `squelette.js statique` contrôle les phrases de leçon.

- 23 déc. 2026 : leçon du mur (P1) alignée sur la recette commune (docs/decisions/2026-12-23-lecons.md).

- 23 déc. 2026 : défaites des trois phases (docs/decisions/2026-12-23-c4-defaites.md). `FIN1`, `FIN2`, `FIN3`. Au Grand Blanc, `calque` compare les valeurs montrées (`SEUIL`) avant de redessiner ; `pose1` peint une feuille posée une seule fois : une scène rejouée en arrière vide ces calques (`sols`). Un coude calculé fait le tour quand la main passe devant l'épaule : le guider là (`brasPres`).

- 23 déc. 2026 : entrées des trois phases (docs/decisions/2026-12-23-c4-entrees.md). `ENT1`, `ENT2`, `ENT3`. `cadreX(c)` donne ce que la caméra montre : s'en servir pour ne pas dessiner hors champ. `finEntree` mène une entrée passée à sa fin. Mesurer deux pages en alternance : jeter la première passe après un changement de page (environ 7 ms de trop).

- 23 déc. 2026 : blessures de la Sentinelle et des Frères (docs/decisions/2026-12-23-c4-blessures.md). `PL4`, `FB`. Tout ce qui s'accroche au buste de la Sentinelle passe par `PL4.P` (il plie). Une pièce cuite nouvelle se range par `range()` et se rend par `PL4.allege`. `marque(n,t)` blesse tous les Frères présents et ceux à venir.

- 23 déc. 2026 : orbites et vrais tenirs (docs/decisions/2026-12-23-c4-orbites.md). `ORB`, `FEU4`, `RON`, `TOUR3`. En phase III, ce qui passe derrière le Veilleur mais devant le boss s'empile dans `X.back`. Un tenir neuf : `P3T.de`, son avance dans `LEAD`, ses bruits comptés depuis le début (troisième valeur à 1).

- 23 déc. 2026 : combat des Frères et du Scribe (docs/decisions/2026-12-23-c4-combat-p1-p3.md). `RET`, `GE1`, `NS1`, `GE3`, `NS3`. `FEU4` a son fichier (`12-feu.js`). La pose d'un Frère sort de `GE1.frere`, celle du Scribe de `GE3.pose` : plus de clés dans `sg.keys` pour lui. Les planches c4-gestes et c4-sorts ne se rebâtissent plus sur le jeu pour les phases I et III. Pour comparer deux pages image par image : fixer `Math.random`, `performance.now` et `gt` au même départ.

- 23 déc. 2026 : combat de la Sentinelle (docs/decisions/2026-12-23-c4-combat-p2.md). `GE2`, `NS2`. `poseP2()` rend la pose nue (point de départ d'une scène), `poseP2(true)` celle qu'on dessine : souffle, chocs, posture de blessée. `PL4.P` n'existe plus : un point du buste se place par `place(st)`. Tout changement de `s.b` ou de `s.th` demande `s.K=SE4.cles(s,s.de)`.

- 23 déc. 2026 : intro et outro (docs/decisions/2026-12-23-c4-films.md). `CT4` porte les pistes ; un cadrage passe par `CI.cadre(c, cam, lt)`, borné au dessin. Un meuble neuf se dessine par `M4` (`salle5`, `incline`, `tab5`), jamais à l'œil. La planche c4-films ne se rebâtit plus sur le jeu. Pour cuire une pièce de gros plan : `kM(finesse, agrandissement du plan)`.

- 23 déc. 2026 : tenirs et vortex (docs/decisions/2026-12-23-c4-tenirs.md). `CASSE`, `VTX4`, `LB.flot`. États : `S.brise` (dôme brisé), `S.serre` (le sort se referme), `S.passe` (un sort tenu l'a touché et passe encore), `S.amb` (alerte de fatigue). Ce qui tourne autour de lui multiplie son rayon par `pinceC4()`. La boule d'un vortex se compte depuis `b.T0`, le coup d'origine : `b.t` bouge quand on relâche.

- 23 déc. 2026 : tenirs, trois restes trouvés par `tests/tenirs.js` (docs/decisions/2026-12-23-controle-tenirs.md). `perduC4` : étoile ou ombre que personne n'absorbe, l'appui en retard fait éclater le dôme. `leveC4(…, 'charge' | 'boule')` : bouton gardé en avance, le vortex se forme. Boule jamais relâchée : `cedeC4` puis `romptP2` ou `rompt3`. `P3T.debut` : 1 s de calme en phase III.

- 24 déc. 2026, rythme commun (`docs/decisions/2026-12-24-rythme-commun.md`) : pont, `presse(b)` rattrape le recul après un raté, jamais plus vite que `P1T.presse.pas` fois la marche. Phase III, `pose` serre les coups de `P3T.serre` ; un souvenir et les copies (`SEUL`) gardent leur place entière.

- 24 déc. 2026, répit du Facile (`docs/decisions/2026-12-24-facile-repit.md`) : phase III, une figure raccourcie (`f` de `SORTS3`/`PARTIES`) garde après un raté la queue de la figure entière (`sg.entier`, lu par `P3.perdu`).

- 24 déc. 2026, combos tirés (`docs/decisions/2026-12-24-c4-combos.md`) : `tirage(Q, T, tailles, n, va)` garde ses tirages dans `Q` ; la file des Frères est placée d'avance, elle relit le même tour. Un test qui veut un sort précis remplit `Q.L`.
- 24 déc. 2026, pauses vif / moyen / lourd (`docs/decisions/2026-12-24-pauses-par-sort.md`) : `LOURD1` (Frères ; la pause d'après un lourd se lit dans la place du Frère suivant, `range`), `LOURD2` (Sentinelle), `POIDS3` (phase III).

- 24 déc. 2026, spectacle (`docs/decisions/2026-12-24-c4-spectacle.md`) : `LUX`, `SCN4`, `GC4`, `FS4`, `NV`, `PONT`, `GU`, `SC5`. Tout contre de `GC4` se compte depuis son départ (`sg.contre.t`, `s.c.t`), jamais depuis la mort : le mode change au coup. `NV.pont` et `NV.pe` disent l'état du ponton, déduits du tour (`ponton(sg,t)`). Une entrée finie rend l'image en douceur (`SCN4_T.sortie`). Un éclat au hasard rend deux images du même instant différentes : pour comparer deux versions, mesurer d'abord l'écart de l'image avec elle-même.

- 25 déc. 2026, défauts visibles (`docs/decisions/2026-12-25-c4-visibles.md`) : `DF` (`26-p1-cassures`) se dessine avant `gaps` ; `TOU` dans `49-p3-scenes` ; `GT` et `GF` dans `82-cine-intro`. Pour juger l'ultime de la Sentinelle, jouer d'abord la rage 1, sinon ses pièces arrachées semblent flotter.

- 25 déc. 2026, contres finaux (`docs/decisions/2026-12-25-c4-contres-finaux.md`) : `CF4` (`29-contres-finaux`) dit quel contre se joue (`CF4.k`) et depuis quand (`CF4.u`) ; tout le dessin en dépend, une scène par nom. Le même esprit posé deux fois dans une image passe par `ESP.encore`, jamais par un second `ESP.corps`. La clarté de la lune est un calque posé sur le ponton : tout ce qui creuse le ponton doit y échapper (`CF4.horsTrou`), sinon le trou paraît rebouché. Appuis de l'esprit : `pas` dans chaque fiche `E`, sauf la rage 2 du Grand Blanc, dont le saut a son propre `corps(u)`. Le dernier coup de la phase III continue dans la mort : `CF4.finU`, `CF4_T.raccord`.

- 26 déc. 2026, relecture en images : un voile plein écran se dessine de -260 à 1220 (les ailes du téléphone, image penchée comprise), sinon il s'arrête net au 16:9 dès que la caméra penche (`LB.ailes` n'élargit pas un aplat penché). Dans une cinématique, un effet de bord part de `-LB.cine.wing()`.

- 26 déc. 2026 : la tour V et sa plaine (`o4`, `83-cine-outro`) viennent du commun (`33-tour5.js`, `33-lointains.js`), partagées avec le C5 ; `lisse` et `forme` aussi (`LB.vol.trace`).
- 26 déc. 2026, tenirs (docs/decisions/2026-12-26-tenirs-image-du-coup.md) : `colleC4` compte un dôme levé après la dernière casse comme neuf.
- 26 déc. 2026, tenirs, second lot (docs/decisions/2026-12-26-tenirs-14-sorts.md) : `serreC4` referme sur lui ce qui tourne, `porteC4` dit ce que le dôme porte ; taille ratée = `b.perce` et pose `perce` ; `coulee` et `happeFlanc` passent par `LB.flot`.
- 26 déc. 2026, relecture en images (docs/decisions/2026-12-26-relecture-c4-c6.md) : 14 défauts de rendu corrigés, gestes et temps inchangés.
- 27 déc. 2026, volume (docs/decisions/2026-12-27-tours-cour-clocher-en-volume.md) : `ouvre4` et `contref4` (81-cine-tour) creusent la tour ; `t4c` et `pontC` sont les mêmes pièces à contre-jour, l'intro ne copie que ce qui se voit.
- 27 déc. 2026, mains (docs/decisions/2026-12-27-mains-personnages.md) : `gantelet` (`34-p2-boss.js`) ; `poing` reçoit le coude `E` pour tourner le poignet du bon côté : le passer dans tout geste neuf.
- 28 déc. 2026, lumière commune (docs/decisions/2026-12-28-lumiere-commune.md) : `rayons` = `LB.matiere.gerbes` ; lumière de la porte posée depuis `P1D.SEUIL` ; `darde` des ripostes ; la rature éclaire la glace.
- 28 déc. 2026, salles (docs/decisions/2026-12-28-c4-salles.md) : pierre, bois, arcs et chaînes viennent de `K4` et des pièces communes ; pour un meneau ou une nervure, `K4.membre`, jamais un trait arrondi à filet clair.
- 29 déc. 2026, chaînes (docs/decisions/2026-12-29-chaines-epaisses.md) : `P1D.entrave` (acier de la Sentinelle) et `P1D.chaine` (porte, intro, fanal), 11-terrasse.js, maillons cuits.
- 29 déc. 2026, Sentinelle (docs/decisions/2026-12-29-sentinelle-membres.md) : `joint` = rainure de l'armure, `breche` = tôle fendue (34-p2-boss.js) ; poses dans `B` (34-p2-gestes.js), une main libre par `L`/`f` (avant) et `M`/`g` (fond) ; le buste cuit se plie à la taille (`moitie`).
- 29 déc. 2026, glaçons (docs/decisions/2026-12-29-c4-tour-glace.md) : `K4.glacons` prend `bord(x)` sous une arête courbe ; dans `tourIV`, `t4g` et `t4` partent de `t4z` déjà cuit.
- 1er janv. 2027, combos (docs/decisions/2027-01-01-combos-un-sort-a-la-fois.md) : les sorts tirés restent séparés (espace en phase I, '|' en phase III) pour que le signe de l'un vienne après le dernier coup du précédent ; phase II : `suiteP2`.
