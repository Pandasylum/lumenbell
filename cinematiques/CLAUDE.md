# Cinématiques filmées (fiche)
Les dessins d'origine et la musique des scènes que le jeu joue en vidéo (`shared/videos/video-cN-<scène>.mp4`, `LB.film`). Ce dossier ne va jamais dans `site/`, donc ni dans l'APK ni dans le .exe. Décision : `docs/decisions/2026-12-24-cinematiques-video.md`.

- `cN/*.js` : un dessin par scène, déclaré dans `LB.film.dessins` ; ordre : `cN/parts.txt`. Les instants et les bruitages restent dans le chapitre (`FP`, `FF`, `FIN`, `E1` à `E3`, `SC`).
- `cN/sons/`, `cN/sons.txt` : la musique mêlée à chaque vidéo.
- `outils/` : `page.py` (page de tournage), `filme.js` (images), `encode.sh` (vidéo).

## Refilmer une scène
Obligatoire dès que son dessin, ses instants, sa musique, le boss, le Veilleur ou un décor du chapitre change : sinon la vidéo montre l'ancienne image.
1. `python3 cinematiques/outils/page.py ch1` : `build/out/tournage-ch1.html`, qui se joue aussi à la main.
2. `node cinematiques/outils/filme.js ch1 p1out <dossier>` : le maître, 3 à 8 min.
3. `sh cinematiques/outils/encode.sh ch1 p1out <dossier>` : la vidéo du jeu.
4. `python3 build/build_site.py`, puis `node tests/films.js`.

Chaque version d'une vidéo reste dans l'historique du dépôt : ne commiter que la bonne.

## Pièges
- Jamais d'interface dans une vidéo : ni vies, ni boutons, ni textes, ni titre (le jeu les pose, en deux langues).
- Une vidéo est la même pour tous : ni option « Secousses », ni animations réduites pendant la scène.
- Une fin de phase part de la pose du combat, jamais d'une autre : sinon le fondu montre deux boss l'un sur l'autre. C1 : `DEPART` (`27-fins-kit.js`) amène le combat à la première image ; la changer ici, c'est changer aussi ses clés là-bas. La fin III commence dans le geste même du contre.
- Un chapitre neuf : ses dessins ici, `"videos"` dans son `chapter.json`, un fichier comme `49-films.js`, sa ligne dans `PLANS` (`filme.js`).
