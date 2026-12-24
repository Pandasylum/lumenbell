# Cinématiques du C1 en vidéo (24 déc. 2026)
Demande de Kevin : soulager les vieux téléphones, ne pas leur faire charger et dessiner des étapes inutiles. Après un essai, « Tout le C1 » : intro, outro, trois entrées, trois fins de phase.

## Décidé par Kevin
- Tout hors connexion : les vidéos sont dans le jeu.
- Un seul dossier, comme les musiques : `shared/videos/`, chapitre et scène dans le nom (`video-c1-intro.mp4`).
- Filmées sans interface. La musique de la scène est dans la vidéo.
- Une seule version légère pour téléphone et PC : 1440 x 598, 60 images par seconde.
- Les animations d'origine et leurs musiques restent dans le dépôt, à part (`cinematiques/`), jamais dans l'APK ni le .exe.

## Mise en place
- `LB.film` (`shared/js/42-film.js`), commun : la vidéo est sous le canvas et donne l'heure de la scène ; bruitages, sous-titres, titres, nom du boss, « Passer » et pause restent au jeu.
- Vidéo absente ou illisible : la scène est passée, le jeu continue.
- Épreuve : comme avant, la chute seule entre deux phases, sans musique.
- Pendant une entrée, le décor et le boss du combat se préparent sous la vidéo.

## Écarts assumés
- Fin de phase I : 0,55 s de plus entre le dernier rocher paré et la scène, le temps que le Colosse se redresse (pas en Épreuve).
- L'option « Secousses » et les animations réduites n'agissent plus pendant ces huit scènes.
- Tout changement du Colosse, du Veilleur, d'un décor ou d'un instant de ces scènes oblige à refilmer (`cinematiques/CLAUDE.md`).
- Le combat lui-même ne gagne rien.
- C2 à C4 : pas décidé.
