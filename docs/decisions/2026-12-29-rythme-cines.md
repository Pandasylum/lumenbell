# Cinématiques : plus d'arrêt puis de saut (29 déc. 2026)

Kevin, sur PC : l'intro du C1 « ne s'enchaîne pas bien », le deuxième plan reste noir longtemps, puis tout se dérègle. Aux deux passages.

## Cause (mesurée dans Chromium, serveur)
Chaque plan peignait tout son décor dans sa première image, encore noire (fondu). Le film s'arrêtait, puis sautait d'un coup pour rejoindre la musique. Arrêts : 0,77 s au plan 2, 0,48 s au plan 4, encore deux d'environ 0,25 s en pleine action. Même défaut sur 1734e326 et 297da7f : ce n'est pas une PR du jour. La cadence de l'écran n'y est pour rien : le jeu est plafonné dès 100 Hz et suit le temps réel.

## Ce qui change
- `LB.cine` : `amorce` = instants du film dessinés à blanc d'avance, dès l'ouverture du menu (`film.prepare`), par petites tranches. `film.pret(départ)` n'attend que les `debut` premiers ; la suite se cuit pendant le film, 9 ms par image (`LB.PREP_T.film`).
- `LB.cine` : un arrêt isolé ne fait plus sauter le film ; il reprend où il était et rattrape la musique à 8 % près. Un appareil lent, dont toutes les images sont longues, garde son temps entier.
- `LB.prep.lance(…, {reste})` : chaque calque est peint pour de bon pendant la préparation. `LB.drawWatcher` : un dessin à blanc a sa propre mémoire de cape.
- C1 : les calques des cinq plans sont gardés jusqu'à leur passage ; l'écran du film s'appelle « intro » comme aux autres chapitres ; pont et Colosse y restent en mémoire.

## Mesures après (`node tools/rythme.js chN`)
Deux passages : plus aucun arrêt aux changements de plan. Attente avant le film : 0,57 s si on lance à l'instant où le menu paraît, 0,05 s après 1,5 s de menu. Téléphone simulé, processeur ralenti quatre fois : 0,15 et 0,2 s. Calques au plus fort : 96 Mo sur ordinateur, 129 Mo sur téléphone simulé. Rien mesuré sur le PC de Kevin ni sur le Redmi.

## Entrée dans une tour (Kevin, 29 déc. : « il faudrait que je rentre dans la tour, puis après que la carte s'ouvre, le jeu pourrais charger à ce moment la »)

- `LB.seuil` (`shared/js/27-seuil.js`) : « Entrer » ouvre la page de la tour sur un fond fixe. À la première entrée, la carte s'y déplie (même code qu'au Hub, `site/carte-vue.js`, bruit de soie compris) ; quand elle est immobile, la scène du menu et toute l'intro se préparent, et la carte reste jusqu'à la fin de ce travail. Un appui l'amène à sa fin.
- Entrées suivantes : le menu se prépare derrière le noir de la transition ; il ne paraît que peint. Plus rien ne se prépare sous un menu qui bouge.
- Une fois par tour, jamais pour une tour déjà commencée, jamais en démo. Tour VII : le Hub ne transmet que des mesures.

## Ultime du C1, phase II (Kevin, 29 déc. : « le colosse fait des petits téléportation »)

- Pas une lenteur : à 60 images par seconde parfaites, une main qui frôlait son épaule faisait tourner le bras d'un demi-tour en une image (97 px), le pouce passait d'un bord à l'autre de la main, et les maillons de la bandoulière se redistribuaient d'un coup.
- La main contourne l'épaule (`GS.detour`, 27-ultimes-kit.js, ultimes II et III), le pouce traverse la paume, la bandoulière garde son nombre de maillons (26-boss-body.js, et sa copie du C7). Instants des coups inchangés.
