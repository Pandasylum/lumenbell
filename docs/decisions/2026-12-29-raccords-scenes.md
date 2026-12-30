# Entrées, fins et jointures des scènes, C1 à C7 (29 et 30 déc. 2026)

Kevin : « les entrées et fin de scènes aussi ont été surveillé ? », « Le soucis c'est de caler des chargement si besoin », « faut que ça soit fluide partout, utiliser les écrans textes pour charger ? », « Si besoin de les decalers pour t'en servir proposes. Exemple avant la scène d'entrée plutôt que après », puis « On unifie, et je t'autorise, ça ne change pas grande chose pour un gain de fluidité » et « peut être créer un petit fond de chargement avec la lanterne en bas comme pour la carte ? ». L'ordre, la durée et le dessin des plans, les textes, la musique, les temps des sorts et les PV ne changent pas.

## Le texte d'une phase passe avant sa scène d'entrée, dans les sept chapitres
- Carte de victoire (ou menu) → texte de la phase sur le fond à la lanterne → scène d'entrée → combat, sans coupure.
- C1, première partie : son intro finit dans l'entrée (PR 816). Au tout premier lancement le texte vient donc avant l'intro : texte, intro, entrée, combat. Intro passée en route : pas de second texte. Intro déjà vue : texte, entrée, combat, comme partout.
- « Réessayer » et l'Épreuve : aucun écran de plus.
- Les deux cartes de texte du C1 qui suivaient l'entrée des phases II et III sont devenues ces textes, mot pour mot.

## Le fond à la lanterne (`LB.fondTexte`, `shared/js/28-fond-texte.js`)
- Une carte montrée avec `plein:true` ouvre le fond ; `prepare()` lance ce qui se prépare dessous : le combat d'abord, puis la scène. Passer la scène mène donc à un combat déjà prêt.
- « Commencer » est retenu tant que tout n'est pas prêt : la lanterne finit de grandir, 6 s au plus. Un second appui ne relance rien.
- La lanterne est celle de la carte du monde (`LB.veilleuse`), une seule pièce, un tiers plus petite sur téléphone. Images : `tools/fond-texte.js`.
- Tant que le texte est là, l'arène cachée n'est pas dessinée.

## Une seule règle de passage : le fondu commun (`LB.fx.efface`, 0,4 s)
- La dernière image s'efface sur la suivante : scène passée, défaite reprise, film et menu dans les deux sens. Le menu qui part reste entier dessous.
- Le nom du boss encore à l'écran quand l'entrée finit s'efface avec elle.
- Après un film, l'effacement attend que le décor du menu soit revenu (1,5 s au plus).

## Préparé d'avance
- C7 II : le manteau du Premier se posait d'un trait à l'ouverture du combat ; il se pose par petits pas sous le texte (`tiede`) et sa pose de départ est gardée pour « Réessayer ».
- C7 I : les nuages du film d'entrée se bâtissent un par un sous le texte.

- Films de fin : C4 et C5, préparés sous la carte de victoire. C3 et C6, le film reprend des calques du combat : le combat est rendu d'abord, puis le film se prépare derrière le fond à la lanterne, sans texte (`LB.fondTexte.film`).
- C7 : le film de fin se prépare derrière la même lanterne, à la fin du jeu comme depuis le menu ; avant, l'attente se voyait en noir (`depart7`, `FILMS7.finP`).
- C7 : le sommet se bâtit une pièce à la fois (`sommetDe().peu`) : pendant la mort du sixième géant, et pendant la fin de la première partie de la phase III. La troisième partie garde son noir voulu, où elle se bâtit déjà pièce par pièce.
- C1 : les deux premiers plans du film de fin se préparent un peu par image pendant que la caméra s'approche (`FIN.doux`), au lieu d'un seul bloc. La carte finale n'est pas touchée : l'arrêt vient après l'appui, au retour du menu.
- `LB.prep` : `yield 'attend'` quand il n'y a rien à faire avant l'image suivante (une image qui se charge), au lieu de tourner à vide.

## Contrôle (outils, rien n'échoue, à juger à l'œil)
- `tools/scenes-bandes.js` : bandes d'images de chaque jointure, telles que le joueur les voit.
- `tools/scenes-chemins.js` : lancement direct de chaque phase, texte et scène passés tout de suite ; pire image, vie au moment d'avoir la main.
- `tools/scenes-arrets.js` : arrêts pendant les fins de phase. `tools/scenes-raccords.js` : coupes, noirs, sauts, en temps simulé.
- Rien n'est mesuré sur le Redmi.

## À valider par Kevin
Le jeu lui-même, sur l'exe de test, avant toute fusion.
