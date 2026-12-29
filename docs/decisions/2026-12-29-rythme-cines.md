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
- La carte revient à CHAQUE entrée depuis le Hub (Kevin, 29 déc. : « On pourrait la garder à chaque fois »), tour déjà commencée comprise : chemin déjà tracé, dépliage plus court, elle se range seule dès que le menu est prêt. Jamais en démo ni en Épreuve. Tour VII : le Hub ne transmet que des mesures.
- Le bruit de soie part avec la première image du dépliage, après 0,4 s de calme (« y a le bruit d'ouverture de la carte avant la carte », « faudrait un petit délais sinon ? »).
- Attente de plus de 0,3 s : la lanterne du Veilleur (`LB.watcherBaton`, pièce du jeu) s'allume en bas à droite selon l'avancement réel (« faudrait une animation de charement en bas ? »). Ni barre, ni texte.

## Ultime du C1, phase II (Kevin, 29 déc. : « le colosse fait des petits téléportation »)

- Pas une lenteur : à 60 images par seconde parfaites, une main qui frôlait son épaule faisait tourner le bras d'un demi-tour en une image (97 px), le pouce passait d'un bord à l'autre de la main, et les maillons de la bandoulière se redistribuaient d'un coup.
- La main contourne l'épaule (`GS.detour`, 27-ultimes-kit.js, ultimes II et III), le pouce traverse la paume, la bandoulière garde son nombre de maillons (26-boss-body.js, et sa copie du C7). Instants des coups inchangés.

## Raccord des ultimes du Colosse (Kevin, 29 déc. : « c'est surtout le raccord qui est pas bon : on dirait une cinématique qui se lance en décalé »)

- Cause : le corps du combat et celui du sort étaient deux images fondues l'une dans l'autre, et feu, ailes et secousse repartaient de zéro.
- Le sort part de la pose exacte du corps (`GST.prise`, `m.prend`) et la rend au combat (`m.rend`) : contre, raté et défaite compris. Au Clocher, il décroche le marteau de son dos et l'y range. Un coup raté n'emmène plus la caméra vers la cloche.
- Phase II : d'un sort au suivant, la pose glisse en 0,3 s au lieu de sauter. Temps des sorts, coups et contres inchangés.

## Accord (Kevin, 29 déc., 20:58 UTC)

- À la question « Si le raccord te va, je fusionne tout. Avec ça, 21 images du C1 changent très légèrement (maillons de la chaîne, doigts, jambes, flammes). Ton accord vaudra aussi pour elles. », avant et après joints, Kevin répond : « Ok ». Il vaut pour le raccord de l'ultime, les 21 images de référence du C1 et la fusion.
