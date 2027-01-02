# Grammaire des sorts

Un geste = une lecture à l'image, la même dans tous les chapitres (Kevin, 23 déc. 2026). À lire avant de dessiner ou de coder un sort. Valeurs de difficulté, annonces, rages et parfait : `docs/PRINCIPES.md`, pas recopiés ici.

## Ce que l'image dit de faire
| À l'image | Geste | Réussi |
|---|---|---|
| Ça vole droit, ça claque, ça tombe | **Taper** : un appui bref au contact | le coup s'arrête sur la garde |
| Ça tourne autour du Veilleur, ou un souffle éclate autour de lui, ou ça pèse sur lui | **Tenir** jusqu'à la fin | le dôme tient, le sort s'épuise |
| Ça balaie d'un bord à l'autre (rayon, vague, roue, tempête) | **Tenir** le temps que ça passe | le sort monte sur le dôme, passe par-dessus et continue |
| Ça entoure et ça se laisse absorber : un vortex se forme | **Tenir, puis relâcher** quand la boule est pleine et tremble | la boule repart |
| Des flammes, de la brume ou de la sève l'entourent, une boule se forme (C3) | **Tenir, puis relâcher** quand la boule est pleine | la boule part dans la tête du boss |
| Ça arrive au ras du sol | **Sauter** : un appui ; mur ou grosse boule (C4 phase I), tenir puis relâcher, sans vortex | il passe par-dessus |
| Un reflet, un leurre, un souvenir | **Ne rien faire** | il s'efface |
| Ça pousse longtemps vers lui, rayon ou souffle (C6 et C7) | **Marteler**, jamais pour ce qui entoure | il bute devant le bouclier ; un appui le repousse d'un coup, il revient cran par cran (`LB.marteler`) ; raté : le bouclier se fend, puis se brise comme le dôme |
| Un point faible s'ouvre (C5 à C7) | **Un appui** frappe | le boss est touché |

- Le geste se devine à l'image avant de se faire, même quand il change à l'intérieur d'un sort. Un même signe ne demande jamais deux gestes.
- Le visuel dure autant que le geste : ni appui sans image, ni image sans appui.

## Deux façons de montrer un tenir
Kevin, 23 déc. 2026, 22 h 33. Chaque sort tenu en suit une, et une seule ; deux sorts qui se ressemblent prennent chacun la leur (encre du requin : elle passe dessus ; étoile volée : elle tourne).
- **Il tourne autour de lui** : vraiment, en deux passes, derrière lui plus petit et plus sombre, devant lui plus grand. Jamais un cercle posé à plat, jamais de modèle 3D. Orbites déjà faites : `10-orbite.js` et `39-vortex.js` (C4), `CER.anneau` dans `48-p3-fx.js` (C3).
- **Il passe par-dessus le dôme** : il monte sur la courbe dès qu'il en touche le **bord**, jamais à partir de la moitié, coule de l'autre côté et continue sa route. Déjà fait : `49-sur-dome.js` (rayons et vagues du C2), `LB.flot` (`shared/js/39-flot.js`, un souffle qui sort du boss : l'encre du C4, le brame et la charge du cerf au C3).

Une goutte ou une étoile qui s'arrête devant lui ne dit rien : il faut que ça l'entoure et que le dôme se lève.

## Le dôme
Les mêmes suites partout (Kevin, 23 déc. 2026, 20 h 03 à 21 h 37).

| Le joueur | À l'image | PV |
|---|---|---|
| tient jusqu'à la fin | le sort ne s'arrête jamais net, il ne rentre jamais dans le dôme | 0 |
| ne fait rien | le sort traverse le Veilleur et le touche | -1 |
| relâche trop tôt, garde un vortex sans jamais relâcher, ou fatigue | le dôme se brise **toujours**, là où le sort pesait ; le sort retombe et touche 0,14 s après | -1 |
| appuie trop tard | le coup est déjà compté ; l'appui lève un dôme qui éclate aussitôt, rien ne se tient | -1, un seul |

- Éclats de la couleur du dôme : bleus, ambre si l'alerte de fatigue était commencée.
- Un sort tenu rate donc de façon fluide : le même sort continue, jamais un effet à part. Ce qui tourne se referme sur lui ; une boule qui cède retombe sur lui en 0,2 s.
- Bouton gardé en avance : le dôme se lève dès que le tenir est le prochain coup.
- Un tenir réussi est un arrêt simple : ni parfait, ni série rompue.

## Vortex, toujours la même suite
1. Le sort l'entoure ou passe sur le dôme. 2. Je tiens. 3. Le sort est absorbé, morceau par morceau : la boule grossit avec ce qu'elle prend, jamais d'un coup. 4. Pleine, elle tremble : elle dit « relâche ». 5. Je relâche : renvoyée ou non. Relâchée avant d'être pleine : le dôme se brise. Renvoyée comme dernier geste d'un sort, elle part dans la **tête** du boss ; les contres de rage et d'ultime ont chacun leur image, la foudre seulement là où elle va avec le combat (Kevin, 24 déc. 2026).

Un seul code pour la boule (`LB.vortex` ; au C4, `VTX4` y conduit les brins), seule la matière change : celle du sort, telle qu'elle est dessinée en jeu.

## Temps d'un tenir
- Il commence quand le sort est sur lui, sans attente. 0,3 s de grâce seulement si le sort l'**entoure** déjà sans le toucher ; aucune pour ce qui frappe ou qui passe.
- Un court temps de lecture avant, ni nul ni long (0,35 s aux cloches-pièges du C2).
- Même durée en Normal et en Difficile, plus courte en Facile seulement.
- À l'appui, le dôme se lève dès que le tenir est le prochain coup, jamais avant le début visible du sort ; la fatigue démarre et repart à chaque tenir réussi.
- Marge en Difficile : appuyer environ 0,2 s tôt et relâcher un peu tard ne casse pas ; un tenir simple dure donc 1,6 s au plus (`2026-12-28-regles-communes.md`).
- Entre le coup précédent et le contact du tenir : au moins 1,4 s en Normal, 1,5 s en Difficile, le temps de recharger.
- Début de combat : 1 s de calme avant la première attaque.
- Relâcher : dès que la boule est pleine, soit la garde du relâcher commun avant le coup (`LB.hero.dur('dodge').act` : 0,67 s en Facile, 0,33 en Normal, 0,25 en Difficile).

## Rythme commun
Le même dans tous les chapitres et toutes les difficultés (`2026-12-24-rythme-commun.md`) : signe suivant selon le type du dernier sort, toujours la même pause pour un même sort (`LB.RECUP`, `2026-12-24-pauses-par-sort.md`) : après l'impact du contre, vif 1,95 s, moyen 2,4 s, lourd 2,85 s ; après un raté, 1,2 s, lourd 1,65 s (Facile : 3 s et 1,8 s, lourd 3,45 s et 2,25 s) ; 0,9 s au plus entre deux coups à taper ou à sauter d'un même sort (`LB.ECART`) ; un coup à taper s'annonce 0,7 s au moins ; le contre part sans attente, sa durée suit son animation.

## Combos, point faible, bouton (Kevin, 28 décembre 2026)
- Chapitre I : aucun combo, dans aucune difficulté. Ses rages et derniers assauts suivent une suite fixe.
- Du C2 au C7, un seul tirage (`LB.combo`) : un sort au premier tour d'un combat ; Facile 1 ; Normal et Difficile 1 ou 2 avant la rage, 2 après ; 3 seulement en Difficile, partie 2 d'un boss en deux parties, après sa rage 2, une fois sur quatre. Les sorts pas encore vus passent d'abord.
- Un sort à la fois : le suivant se montre après le dernier coup du précédent. Boule renvoyée au milieu d'un combo : elle vole jusqu'au boss pendant que le suivant s'annonce, le contre ne vient qu'à la fin (`2027-01-01-combos-un-sort-a-la-fois.md`).
- Coups au plus, percer hors compte : Facile 2 par sort, 3 en rage, 4 au dernier assaut ; rages et derniers assauts : 8 en Normal, 10 en Difficile.
- Percer un point faible : ouvert 1,3 s en Facile, 1 s en Normal et Difficile (`LB.PERCER`).
- Blocage et coup reçu : les sons du Veilleur au niveau du C1 (`LB.SON_HERO`). Touche R : recommencer, partout.

## Exceptions validées
| Où | Quoi | Décision |
|---|---|---|
| C1, souffle de feu | sort rapide : garde aux 9/10, sans grâce ; bouclier brisé si l'appui est un peu trop tôt | `2026-12-24-rythme-commun.md` |
| Pont du C4, Sentinelle | après un contre, l'enchaînement reste plus rapide que 2,4 s | `2026-12-24-rythme-commun.md` |
| C4 phase I | saut chargé sans vortex : rien n'est renvoyé | `2026-12-22-saut-charge.md` |
| C4, grande taille et grand feuillet | 0,6 s d'appui dans les trois difficultés | `2026-12-23-c4-orbites.md` |
| Encre du requin (C4), brame du cerf (C3) | sans dôme, touché 0,1 s après le contact, pas à la fin du sort | `2026-12-23-c4-tenirs.md`, `2026-12-23-c3-tenirs.md` |
| C3, charge du cerf | garde prise trop tard : le dôme cède au choc des bois, pas à l'appui | `2026-12-23-c3-tenirs.md` |
| C4 phase III | appuyer sur un souvenir rend 1 PV au boss | `2026-12-21-c4-p3-sorts.md` |
| C2 | des tenirs, aucun vortex | `2026-12-21-refonte-da.md` |
| C2, Voix et Ancien | le bouton lève un dôme si une vague est le prochain coup, sinon il esquive ou bloque | `2026-12-23-c2-tenirs.md` |

## Avant de coder un sort
Planche avant / après avec la barre des temps sous l'image (annonce, geste, contact, récupération), validée par Kevin. Temps dans les tables du chapitre. Commun : `LB.tenir` (quand le dôme se brise, quand le coup compte), `LB.vortex` (la boule), `LB.flot` (ce qui passe par-dessus le dôme), `LB.hero` (gardes, fatigue, relâcher), `LB.contre`.

Sorts des Chapitres V, VI et VII : leurs planches sont nées avant cette page ou à côté d'elle. Avant de les coder, relire chaque tenir et chaque vortex de la planche face aux tableaux ci-dessus ; un écart se montre à Kevin, il ne se code pas.

## Contrôle automatique
`tests/tenirs.js`, lancé par la CI à chaque chapitre modifié. Un robot joue le vrai combat dans les trois difficultés et prend chaque tenir de six façons : il tient, ne fait rien, relâche trop tôt, appuie trop tard, donne un appui bref, va au bout de la fatigue ; un vortex, il le garde aussi sans jamais relâcher. Échec si :
- un tenir réussi coûte un PV, ou un raté en coûte autre chose qu'un seul ;
- le dôme ne se brise pas à l'instant du raté, ou le coup n'arrive pas 0,1 à 0,3 s après ;
- sans dôme, un sort qui passe dessus touche plus de 0,2 s après le contact, ou un sort qui tourne ne laisse pas le temps de réagir ;
- la première attaque d'une phase arrive avant 1 s ;
- un tenir joué n'est pas déclaré dans `CHAPITRES` avec sa lecture, « dessus » ou « autour ».

Un chapitre neuf naît conforme : le modèle (`tools/modele-chapitre/`) porte un sort de chaque lecture et un vortex, déjà branchés sur `LB.tenir`. `tests/plan.js --verif` refuse un chapitre sans sa ligne `tenirs.js chN`.
