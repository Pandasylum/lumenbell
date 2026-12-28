# 28 décembre 2026 : des règles communes aux sept chapitres

## Mots de Kevin
- « si j'appuie en avance trop tôt, c'est un problème de timing de ma part, donc la fatigue c'est mon problème non ? » (11 h 34 UTC)
- « il faut pouvoir avec une petite marge avant et après en difficile quand même, légère mais existante » (11 h 35 UTC)

## Tenir (Kevin)
- À l'appui, le dôme se lève dès que le tenir est le prochain coup, jamais avant le début visible du sort ; la fatigue démarre. Même règle du C2 au C7. Elle repart à chaque tenir réussi.
- En Difficile, on peut appuyer environ 0,2 s tôt et relâcher un peu tard sans casser. Mesuré sur tous les tenirs du C2 au C7 : un tenir simple accepte 0,2 s de chaque côté ; un vortex accepte l'appui 0,2 s tôt, et le relâcher sur 0,25 à 0,35 s à partir de la boule pleine, rien après le départ du sort.
- Pour garder cette marge sous la fatigue de 2 s : « relâcher » (C7 I) et la cape (C7 II) durent 1,6 s en Difficile.

## Autres règles (proposées par la Direction, validées par Kevin)
Kevin, 28 décembre 2026, 20 h 12 UTC : « Oui », à la question « Oui à tout ? » sur les points ci-dessous.

- Blocage et coup reçu : une seule table de sons, au niveau du Chapitre I (`LB.SON_HERO`).
- Point faible : ouvert 1,3 s en Facile, 1 s ailleurs, aux C5, C6 et C7 (`LB.PERCER`, niveau du C5).
- C7, phase I : la pause après un raté est la pause commune.
- Saut du Veilleur : même durée à l'image partout (`LB.saut.duree`), étirée en Facile.
- Touche R sur la carte de défaite : son bouton principal, dans tous les chapitres.
- Combos : pas de combo au tout premier tour d'un combat, et les sorts pas encore vus passent d'abord. Là où 3 sorts sont permis, ils sortent une fois sur quatre.

## Chapitre I : aucun combo (Kevin)
Kevin, 28 décembre 2026, 20 h 13 UTC : « Pas de de combo en C1 on est d'accord ? » Aucun, dans aucune difficulté ; les règles de combo valent du C2 au C7. Vérifié : le C1 n'emploie pas `LB.combo` et lance un sort par tour. Ses rages et derniers assauts enchaînent des sorts dans une suite fixe, déjà décidée (`2026-12-27-c1-ultimes-rages-fixes.md`) : ce ne sont pas des combos.

## Après une défaite : partie 1, partout (Kevin)
Kevin, 28 décembre 2026, 21 h 09 UTC : « Non, on est censé reprendre partie 1 partout » ; 21 h 11, phases en trois parties comprises : « Partie 1 partout ».
- Une phase en plusieurs parties reprend à sa première partie, dans toutes les difficultés (C3 III, C5 III, C6 II et III, C7 III ; C1 et C2 le faisaient déjà). PV, rages et blessures repartent comme à l'entrée de la phase. Les textes de défaite restent ceux de la partie où l'on est tombé.
- Exception gardée (Kevin, 22 décembre) : au C4, battu par le Grand Blanc 1 ou 2, on reprend au Grand Blanc 1.
- Remplace : le choix « à la partie atteinte » du C6 (`2026-12-26-percer-marteler-c6-corrections.md`, PR 658), la reprise en partie 2 du C5 III (`2026-12-26-c5-p3-code.md`), la reprise en partie 3 du C7 en Facile (`2026-12-25-c7-reponses.md`), et le point 1 de `2026-12-26-relecture-oeil-neuf.md` pour ces chapitres.

## Mesure du squelette : tirage imposé (choix de la Direction, 28 décembre 2026)

`tests/squelette-page.js` (`TIRAGE`) rejoue, au C4 II et au C5 I, les sorts que la fenêtre de mesure jouait avant le tirage commun. Limites et marges inchangées : C4 II 22 Mo de calques (limite 20), C5 I 4,0 Mpx (limite 3).

Vrais pics, **qu'aucun test ne couvre plus**, à regarder sur le Redmi et à alléger dans un lot à part :
- C4 phase II : 24 Mo de calques, quand s'enchaînent dans la fenêtre l'estoc puis balayage (`e`), l'estoc puis leurre (`v`), puis le combo l'ombre + leurre (`o`, `l`).
- C5 phase I : 5,6 Mpx par image, avec la Vague puis la Cendre rassemblée (`vague`, `rassemblee`).

Ces pics ne viennent pas du tirage commun : `main` (72812234), à qui on impose les mêmes sorts, donne exactement 24 Mo et 5,6 Mpx. Son hasard de mesure tombait seulement sur des sorts plus légers.
