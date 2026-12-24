# Chapitre III : le décor de la phase I se prépare au menu

Constat : après « Commencer », la première image du combat cuisait tout le décor d'un bloc, écran figé. Mesuré en temps réel sur le serveur, vue téléphone : 0,4 s. (Le « 1,6 s » de `2026-12-24-saccades-cadence.md` venait de l'horloge simulée du banc.)

## Ce qui change
- Au menu, sans combat à reprendre et l'intro déjà vue, `phaseQuiVient(1)` prépare le décor avec `LB.prep`, comme sous les cartes de victoire. Ce qui manque quand le joueur appuie est fini à l'entrée, comme avant.
- `LB.prep.lance` accepte un temps par image : 5 ms au menu (`LB.PREP_T.menu`), 10 ms sous une carte.
- Les grands calques du décor (`13-decor.js`) se peignent en étapes (`function*`, `yield`) : une préparation s'arrête entre deux arbres. Hors préparation, tout se peint d'un trait, comme avant.
- Le décor préparé est rendu si un film est lancé (ensemble `c3-fond-av`).

## Mesures (serveur sans carte graphique, rien sur Redmi)
- Première image du combat : environ 0,4 s avant, 0,1 s après.
- Menu : préparation finie environ 1,7 s après l'ouverture de la page ; pendant ce temps les images les plus longues font 57 à 66 ms, contre 45 à 55 ms sans préparation. Rien ensuite.
- Mémoire des calques : menu 32 Mo avant, 43 après (toutes surfaces) ; au combat 50 Mo avant, 51 après. Le sommet ne monte pas : le menu porte plus tôt ce que le combat aurait porté.
- Image : phases I, II et III, 100 images comparées avant et après, toutes égales.

## Limite relevée
`tests/squelette-ecarts.json` : calques du menu du C3 à 32 Mo (limite 20, 19 avant). « intro » passe à 33 parce que la mesure se prend au retour au menu ; pendant le film, la mémoire est la même qu'avant.

## Chapitres I, II et IV
Première image : 0,05 s, 0,14 s et 0,09 s. Rien à préparer.

## Reste
La toute première partie du chapitre joue l'intro avant le combat : le décor s'y cuit encore d'un bloc à la fin du film.
