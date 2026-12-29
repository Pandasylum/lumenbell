# Cinématiques : plus d'arrêt puis de saut (29 déc. 2026)

Kevin, sur PC : l'intro du C1 « ne s'enchaîne pas bien », le deuxième plan reste noir longtemps, puis tout se dérègle. Aux deux passages.

## Cause (mesurée dans Chromium, serveur)
Chaque plan peignait tout son décor dans sa première image, encore noire (fondu). Le film s'arrêtait, puis sautait d'un coup pour rejoindre la musique. Arrêts : 0,77 s au plan 2, 0,48 s au plan 4, encore deux d'environ 0,25 s en pleine action. Même défaut sur 1734e326 et 297da7f : ce n'est pas une PR du jour. La cadence de l'écran n'y est pour rien : le jeu est plafonné dès 100 Hz et suit le temps réel.

## Ce qui change
- `LB.cine` : `amorce` = instants du film dessinés à blanc avant le départ, sous le menu (`film.prepare`), et `film.pret(départ)` attend la fin, 8 s au plus, le menu restant affiché.
- `LB.cine` : un arrêt isolé ne fait plus sauter le film ; il reprend où il était et rattrape la musique à 8 % près. Un appareil lent, dont toutes les images sont longues, garde son temps entier.
- `LB.prep.lance(…, true)` : chaque calque est peint pour de bon pendant la préparation. `LB.drawWatcher` : un dessin à blanc a sa propre mémoire de cape.
- C1 : les calques des cinq plans sont gardés jusqu'à leur passage ; l'écran du film s'appelle « intro » comme aux autres chapitres ; pont et Colosse y restent en mémoire.

## Mesures après
Deux passages : plus aucun arrêt aux changements de plan. Plus longue image 0,15 s (plan 4, serveur sans carte graphique). Préparation : environ 3 s sous le menu. Calques au plus fort : 96 Mo sur ordinateur, 129 Mo sur téléphone simulé. Rien mesuré sur le PC de Kevin ni sur le Redmi.
