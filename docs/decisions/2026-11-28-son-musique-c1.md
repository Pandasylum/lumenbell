# 2026-11-28 · Son : musiques du Chapitre I (branche `son/ch1-musique`)

## Décision

Les musiques synthétisées du menu et du combat, et les sons synthétiques de l'intro et de l'outro, sont remplacés par 9 fichiers MP3 mono fournis (`chapters/ch1-ember-bridge/sounds/musique-*.mp3`, posés sans réencodage). Sont gardés tels quels : la musique de la fin du combat (`finaleScore`), le plan large (`spaceStep`) et les montées des rages (synthétisées). `shared/` n'est pas modifié.

## Boucles

Chaque fichier = un tour + 3 s de queue. Pas de `loop` : le tour suivant est programmé à la période exacte (`LB.audio.play` avec `when`), la queue se superpose. Périodes (s) : menu 29,090896 ; phase I 19,2 ; phase II 17,142857 ; phase III 15,483871 puis 13,521127, 12,8 et 12.

- Phases I et II : une boucle chacune, tempo fixe.
- Phase III : `p3-1` au début, `p3-2` après le regain de vie, `p3-3` puis `p3-4` aux deux rages suivantes (mêmes conditions que les anciens paliers : `R.healed`, `R.u5`, `R.u55`), fondu de 0,25 s au changement.
- Volumes de départ (table `MVOL`, à régler à l'oreille) : combat 0,6 ; menu 0,45 ; intro et outro 0,7. L'atténuation des paliers hauts est supprimée : les niveaux entre paliers sont dans les fichiers.
- Les fichiers de menu et de combat passent directement au bus musique (ni compresseur ni écho, déjà mixés). Les montées des rages gardent leur chaîne synthétique (bus `rise`, gain 0,6 au lieu de 0,7 / 0,56 / 0,5).
- Pause, onglet masqué, Musique ou Son coupés, changement d'écran : les sources programmées sont arrêtées (arrêt net sur silence, fondu sur changement de piste) ; la reprise repart du début d'un tour.
- Fichier pas encore décodé : le menu et le combat réessaient à chaque passage (90 ms) jusqu'à ce qu'il le soit.
- Aucune musique de menu, de combat ni de plan large pendant l'intro et l'outro.

## Intro et outro

`bandeSon` : le fichier (`musique-intro`, `musique-outro`, toute la bande son) démarre au début de la séquence (réessai pendant 1 s au plus s'il n'est pas décodé), s'arrête à la fin et sur « Passer ». Anciens sons synthétiques retirés (tintement et rupture de la lanterne, rugissement du plan 4 de l'intro, accord de cloche de l'outro). Les fichiers durent 37,0 s (intro, = 6 + 7 + 7 + 9,5 + 7,5) et 46,5 s (outro).

## Code supprimé et tests

Retirés de `64-audio-music.js` : `musStep`, `menuStep`, les partitions `MCH`, `MLEAD`, `MCH3`, `MLEAD3`, `MHORN3`, `MAMB`. Exports de `build/build_test.py` mis à jour (`musStep`, `menuStep`, `MLEAD3`, `MCH3` retirés). `tests/audio.js` : les contrôles de la musique du Chapitre I comptaient des oscillateurs ; ils vérifient maintenant qu'un tour de fichier est programmé (`MUS.tr`) en utilisant le son de test sous les noms `musique-menu` et `musique-p1`.

## À valider

- Volumes de départ et fondu de 0,25 s au changement de palier.
- Poids : voir le rapport de session (`site/ch1` avant / après).
