# C7, phase II : le combat contre le Premier

Planche : `docs/planches/c7-p2-premier.html`. Construire : `python3 build.py [sortie]`. Aucun code du jeu n'est modifié.
Les dessins viennent de `src-c7-premier/` et `src-c7-communs/`, lus sans être recopiés ; `retouches.py` y ajoute, à la construction seulement, les blessures, la pose libre de l'esprit blanc et le décor peint une fois. À reporter dans les dessins communs au codage.

| Fichier | Contenu |
|---|---|
| `kit2.js` | lumière et ombre, éclats, pierres, sol abîmé (`sol`), blessures (`US`), corps du Premier (`corps`, `premier`), Veilleur et ses gestes (`veilleur`), défenses |
| `manteau.js` | sa marche et ce qui pend : pieds posés en profondeur (`pied`), bassin porté par les jambes, manteau, chaîne et lanterne simulés une fois au chargement puis relus (`peint`, `ombre`) |
| `entree.js` | levée du trône, marche, arrêt au sceau, arrivée : temps dans `T_`, dessin `EA.peint(c,t,a)` |
| `sorts.js` | chaîne, éclats, rayon, cloche de lumière, leur contre et leur raté ; `pareC` : il pare (Difficile) ; pauses `PAUSE`, `PAUSEF` |
| `contres.js` | l'esprit du Veilleur dans les contres des sorts, de la parade (`NS`) et du marteler (`espritM`) ; ce qu'il renvoie : pierre, éclats, boule, lumière dans la faille |
| `rages.js` | esprit blanc au combat : `deroule` (la liste des gestes d'une rage), `rage('fei','r1','r2','ult')`, nos trois contres (`NE`) |
| `finir.js` | ce qui conclut : vortex d'encre, cape, marteler, point faible, percer |
| `impacts.js` | ce que ses coups laissent : dalles soulevées, poussière, secousse, bruits (`SONS`) |
| `effets.js` (`EF`) | choisit les tons, ne dessine rien : feu, explosion, poussière, éclats = `LB.matiere` ; coup reçu par lui = `LB.contre.coup` ; `flot` = la coulée du C6 (`bandeC`), lue dans son source. `boule`, `bras`, `traine` = le vortex commun (29-matiere-vortex.js, qui a besoin de 29-matiere-foudre.js) |
| `scenes.js` | `suite([...sorts],mode,{us,contre})` : un sort ou un combo ; entrée, blessures, défaite, passage vers la III ; `PLANS` : les boutons |
| `page.html` | page, barre des timings, musique et voix |

Tout dépend du temps donné, sans mémoire : on peut s'arrêter, revenir, ralentir. Les pieds sont des places au sol (`av`, `ar` : `[place,[départ,pose,place,levée],...]`) ; une botte posée ne glisse pas, le corps suit les pieds.

Noirceur de l'esprit blanc (`noir`) : rage 1 de .12 à .54, rage 2 de .34 à .74, ultime jusqu'à 1 (seul le visage reste blanc). Elle repart de ce que notre contre a laissé (`RE`).
Blessures (`us`) : 1 la manche, 2 la cape ; `vo` : dos ployé. En Facile et Normal, pas de rage 2 : la cape s'ouvre à l'ultime.
26 déc. 2026 : le sommet refait en temple est REFUSÉ par Kevin (« ma salle parfait ç changé ») ; la salle est celle de `src-c7-premier/salle.js`, inchangée. Levée, marche et arrivée redessinées : le dos plie (`ec`, `dos()` dans retouches.py), pas de procession. Chaîne repeinte partout (`filP`, fer sombre sans double contour).
Il longe le sceau par derrière sans y poser le pied (`CH`). `EA.garde(P,pas,len)` : le nouveau corps debout à sa place de combat, déjà employé par « Il nous éprouve », à reprendre pour les sorts.
26 déc., 2e retour (perspective, effets, chaîne, démarche, poteaux) :
- Chaîne : une seule, du poing au collier (`o.fil`, `F.mou` : son mou ; tendue après `AC`). Dos peint sous le bras, devant le manteau ; plus de bout libre ni de lueur dans ce corps.
- Pas : `allure(t)` donne ploie, monte, tw, rl ; `AC` la chaîne l'arrête, `TI` il tire.
- Trajet `CH` : une seule diagonale vers nous. Ombre couchée vers nous (`ombre`), traîne en éventail (`traine`).
- Poteaux : `SL.voyage(v)` pendant un voyage de caméra, chaque plan glisse selon sa distance (`plans`, `glisse`), zéro en combat. `piles` : mur plein entre deux baies, derrière chaque colonne (on voyait le ciel au travers). Rien d'autre ne change dans la salle.
26 déc., 3e retour : la chaîne sautait au repos (maillons coincés sur l'arête des marches) ; `pente` lisse l'estrade pour elle, vitesse bornée. Tabard simulé (`tabard`, `MA.pan`) : chaque lisière a une longueur fixe, tend jusqu'à son genou, puis pend ; mesuré de 0 à 34 s, elle ne change jamais. Emblèmes du tabard et des drapeaux : `LB.tisse` (commun), chaque point pris dans l'étoffe.
Musique : phase II validée (note c7-musique). Voix : `src-c7-voix/premier-1-approche.mp3`.
Deux cadres : téléphone et PC en 16:9 (`VUE.pc`, boutons dans la page). Sur PC, la caméra va chercher le Premier sur son trône (`vise`, `sur`) à l'entrée et à la défaite ; le trône et le cadre du téléphone ne bougent pas.
Ultime : la lanterne de notre esprit frappe l'esprit blanc en pleine poitrine (la fiche proposait un choc front contre front).

## Sa hallebarde (26 déc. 2026, arme choisie par Kevin)
`armes.js` (`ARM`). Il la prend en se levant, plantée dans la marche ; la fente reste. La lanterne pend à l'anneau de sa ceinture et garde son pouls. Il s'appuie dessus un pas sur deux, le talon posé ne glisse pas. L'épée et la masse, dessinées d'abord, rappelaient trop le Désenchaîné (C5).

Au combat : un sort qui a des `clesH` se joue avec le nouveau corps (`EA.combat`) et la hallebarde ; champs de pose `an`, `ap`, `gl`, `dm`, `p2`, `tw` (B0, dans kit2.js). Les temps, les pas et les gestes du joueur ne changent pas. Tout y est passé : sorts, contres, parade, combos, rages, ultime, blessures, défaite, passage à la phase III.

Poids de l'arme (27 déc. 2026, kit2.js) : `HACHE(h,d,o)` est le seul coup de hache (h le coup, d l'élan, o les écarts) ; `RET` décale les champs d'une pose, hanches d'abord, tête en dernier ; `pl` dit de combien le talon est planté à droite de sa place en garde ; la garde est à deux mains, `dm:0` pour en libérer une. `acheve` dessine le dernier coup, planche et jeu.
Usages : talon sur la dalle (cloche), taille (éclats, défaite), pointe tendue (rayon, parade), appui (chaîne, rages, genou à terre).
Son bras lointain passe derrière son flanc, seule la main revient devant (Kevin, 26 déc. : le coude « lui rentre dans le flan ») ; à deux mains, la hampe passe devant lui (`DV`, retouches.py).
Esprit blanc : la même hallebarde, première rage (`ARM.esprit` ; `la` : où regarde la pointe) ; il frappe ensuite des poings, comme avant.
Cape ouverte : trois lés manquent dans l'étoffe simulée (`DI`, `DJ`, `reste`, manteau.js), les deux pans vivent chacun de leur côté.

## Taille et nouveaux sorts (Kevin, 26 déc. 2026)
Taille : « entre le haut et le bas qui pivote mal ». Le bassin prend 34 % de l'inclinaison (`taille`, manteau.js), le ventre plie le reste sur une vraie hauteur (`US.VE`, `US.g`, `US.G`), jamais sur la ligne de la ceinture. Le haut du tabard est une étoffe plissée qui passe sur la ceinture (`US.tabard`, kit2.js) ; le pan du bas part du même angle et change de largeur sans saut. `ec` arrondit le dos, négatif vers l'avant.

Sorts : « bien plus stylé et adapter au premier », « sentir sa puissance », « avec 2 actions par sort au moins ». Les quatre sont dessinés, validés le 26 déc. Temps comptés depuis le début du sort (une seconde de plus dans la scène) :
| Sort | Table | Déroulé et gestes |
|---|---|---|
| Cloche de lumière | `CL_` | il plante la hallebarde, les dalles se soulèvent en houle : sauter (1,8). Silence, il frappe la grande cloche (2,8), une cloche de son descend autour du dôme : tenir (3,42), relâcher (5) |
| Chaîne | `CH` | il fauche au ras du sol : sauter (1,2). La chaîne arrache un pan de balustrade et le fait tourner autour de nous : tenir (jusqu'à 2,78). Le trou reste ; le bloc aussi, au sol (`reste`, `pose_`) : ensuite il reprend toujours le même (`suite(...,{deja:1})`) |
| Éclats | `EC` | deux tailles, deux éclats portés chacun par un Veilleur d'avant : bloquer (1,2 ; 1,85). Les éclats plantés se rallument, se lèvent (2,37) et tournent autour du dôme : tenir (3,37), relâcher (4,65) |
| Rayon | `RY` | il ouvre la lanterne de sa ceinture, le sommet s'éteint, la lumière coule sur le dôme : tenir (1,42 à 2,62). Il fend le sol, une faille court dans les vraies dalles, la lumière en jaillit (`faille`) : sauter (3,92) |

Outils d'un sort : `cam(u)` ([zoom, X, Y]), `vent(u)` (drapeaux et nuages), `ba(u)` (grande cloche), `sec` (secousses), `reste(c,u)` (dégât du décor qui ne revient pas), `apres` (attente avant le contre), `rate` : voir « Contrôle des tenirs », `rate.tombe` (le sort retombe entre le dôme brisé et le choc). `son()` : ruban de lumière qui vibre, commun à la cloche et au rayon. `F.nuC` : son corps seul, pour son ombre au mur. `EA.points().ceint` : la lanterne de sa ceinture.
Dans un combo, la boule relâchée se dissout (`X.court`), seul le dernier sort est renvoyé.
Le contre d'un sort tenu part de la lanterne levée : première clé de `contre.H`, sinon elle retombe d'un coup.
Ce qui le frappe se brise sur lui en éclats et rubans clairs (`brisure`), jamais en gerbe dorée. Un ruban `son` prend `fi` pour s'effiler : un courant n'a jamais de bout droit.
Le bloc (`MOR`, `morceau`) a les profils et les tons de `balustre` (salle.js), jamais une photo agrandie du décor.

## Les rages (gestes validés par Kevin, 26 déc., 13 h 31 UTC)
Rage 1 : bloquer, feinte, tenir, sauter, percer le poignet. Rage 2 (Difficile) : sauter, tenir et relâcher, bloquer, feinte, tenir, percer le dos. Ultime : bloquer, tenir, feinte, sauter, tenir et relâcher sa cape, percer la poitrine ; en Difficile, il rattrape la boule et on martèle avant de percer. Facile : aucune feinte, pas de rage 2. Percer s'ajoute toujours aux autres gestes. Tout part de `deroule` : une ligne par geste.

## Le fond vivant (`vivant.js`, demande de Kevin du 26 décembre)

La salle et le ciel gardent leur dessin. `SL.C0` ne contient plus que la nuit, les étoiles et la lune ; `VIF` pose par-dessus la mer de nuages (trois rangs qui défilent sans couture, éclairés autour de la lune), les bancs qui passent devant la lune, les fanaux des tours, une étoile filante rare. Dans la salle : ombre des nuages sur les dalles, gravier qui tombe de la voûte ouverte, rafales dans les drapeaux, rayons plus faibles quand un banc couvre la lune. Une seule brise pour tout, réglée dans `RG` et `BA`.
Coût mesuré sans carte graphique, 1440 x 810 : 50 ms par image avant, 63 après. Le mélange d'un rang n'est refait que tous les deux points de dérive.

## La feinte (`rages.js`, plan `fei`)

`image(t,d)` : une image transparente de l'esprit frappe et nous traverse ; lui ne bouge pas. Ni ombre au sol, ni secousse. Vrai coup : l'encre prend toute l'arme (`G.arme`), lueur violette (`feuO`), ombre sur la dalle (`ombreA`). Bloquer l'image coûte 1 PV. Dans une rage : `['feinte', t, d]` dans la liste `L`.

## Les effets (Kevin, 26 déc., 13 h 45 et 14 h 03 UTC)
« Onde, fissure, etc. bien intégré dans le décor » : un coup soulève les vraies dalles, découpées dans l'image du sol ; elles se reposent en 5 s. « Tous les effets pareils partout », sur le modèle des nouvelles explosions du C5 et du C6 : `choc` et `traits` (kit2.js) passent par `M6`. Vortex : `LB.vortex` ; étoile du point faible : `LB.fx` ; poussière : `LB.voiles` ; rayon de la lanterne, garde, dôme : `LB.contre`. Propres au Premier : ses cristaux, sa chaîne, sa cape, le rayon et la cloche de lumière.

## Relecture de la Direction (26 déc., 14 h 17 UTC), corrigée
Sa cape : `drapO` la fait partir de ses épaules, peinte derrière lui ; son corps ne porte plus la sienne pendant ce temps (`sansCape`). Une dalle de devant bascule sur son bord proche, profondeur et coupe propres (`devant`), et reste cassée. L'éclat du contre reste où il a touché. Chaîne sur notre bâton : `PR.filP`. Tenir trop tard : le dôme se lève, se brise, puis le sort touche. Le flot quitte le dôme avant qu'on le lâche.

## Contrôle des tenirs (Kevin, 26 déc. 2026, 16 h 22 UTC : « cette fois fait bien gaffe à tout ça sur le C7 »)
Référence : `docs/GRAMMAIRE-SORTS.md`. Les boutons montrent chaque cas ; `m.rate` : 0 réussi, 1 il ne fait rien, 2 dôme lâché trop tôt, 3 dôme trop tard, 4 boule jamais relâchée. Un seul endroit décide des instants : `rater` (kit2.js).
- Sans dôme : le sort traverse et touche (`touche` après le contact) ; ce qui tourne se referme sur lui (`ronde`, `serre`), le courant va droit (`courant`), le bloc va sur lui (`chute_`).
- Trop tôt, jamais relâché : le dôme cède (`tot`), le même sort retombe, touche 0,14 s après, 0,2 s pour une boule (`lache`), à la taille qu'elle avait.
- Trop tard : le coup compte d'abord ; 0,2 s plus tard le dôme se lève et éclate. Un seul coup.
- La boule ne grossit que de ce qui y entre (`bouE`, `bouR`, `rayV`) ; dernier geste d'un sort, elle part dans la tête.
- Deuxième rage : le raté montré est celui du vortex d'encre ; ailleurs, le dernier tenir.
- Chaînes : fer validé du C6 (`11-chaine.js`, lu à la construction), pas fixe par `filP`.
- Le dôme se brise là où le sort pèse : `ca` (angle du contact) et `ca3` (pris trop tard) sur chaque tenir ; une boule, au sommet.
- Facile : tenirs à raccourcir au codage (docs/decisions/2026-12-25-c7-combats.md).

## Pièces communes (26 déc. 2026)
- Marteler : `LB.marteler` tel quel (bouclier de profil, bras de fer, bottes, recul). `MA_.etat` (finir.js) refait les mêmes pas depuis le début : une image demandée seule est toujours la même.
- Saut du Veilleur : `LB.saut`, 78 de haut ; mêmes instants qu'avant.
- Choc sur le Veilleur : bref et ramassé (`moi`, effets.js), on doit toujours voir le corps qui l'encaisse.
- Manteau : la doublure porte le galon de l'ourlet, le bord de devant descend jusqu'à lui ; la ligne d'or ne s'interrompt pas du talon à la traîne.
- `src-c7-communs/geants.py` : liste commune complétée comme dans la PR 679, même ligne.
- L'ombre qui déferle (`nappeM`) : une coulée d'encre en voiles, une moitié devant le dôme, l'autre derrière, son ombre au sol ; jamais dans le dôme.
- La cloche de lumière (`lumiereCloche`) : un corps moulé sur le galbe (`S(z, a)`), l'intérieur dans l'ombre, des voiles qui coulent dedans, l'épaule et la lèvre pleines. Aucun cercle tracé.

27 déc. 2026, codage : `rages.js` se joue aussi en direct. `rage(k,{d,v})` lit dans `v` ce que fait le joueur (voir l'en-tête de `rage`) ; sans `v`, la page est inchangée. `lambeaux` est refait en étoffe (`K6.etoffe`, `K6.galon`) et ne passe jamais devant son visage. La page n'a pas été reconstruite. Le jeu prend ces fichiers par `tools/c7_premier.py`.
27 déc. 2026, lot 3 : `regle('F'|'N'|'D')` (sorts.js) donne aux sorts leur durée par difficulté ; sans appel, la page est inchangée. `mart` et la parade se jouent aussi en direct (`v.m`, `X.rp`). `scenes.js` partage avec le jeu l'éclat de l'entrée (`EPR`) et la fin (`VT`, `VP`, `versFond`, `versMil`). La page n'a pas été reconstruite.
27 déc. 2026, contres : un contre a en plus `dos` (l'esprit, entre le Premier et le Veilleur), `arrets`, `bruits`, `h0`, `ba`. La page n'a pas été reconstruite.
27 déc. 2026, bras du Premier : `bras.py` remplace ses anciens bras par ceux de `../src-c7-premier/bras7.js`, en dernier, sur le code assemblé par `build.py`. Une retouche de ses bras se fait dans ces deux fichiers.
