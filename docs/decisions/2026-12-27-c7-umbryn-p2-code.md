# C7, phase III, partie 2, lot 1 : le Premier se bat à nos côtés (27 décembre 2026)

La deuxième partie se joue en Normal d'après la planche validée `docs/planches/c7-umbryn-partie2.html` (« Ok, tu gères bien l'animation fluide, beau raccord mais ça semble bien », Kevin, 27 décembre). Elle suit la première sans carte. Tour VII toujours fermée.

## Appliqué (déjà décidé)
- Sept sorts : la main d'ombre, la nuée de fils, le souffle des têtes, puis sa main qui se change en bête : l'ancre (tour II), la plume (tour IV), la masse (tour V), le Dragon (tour VI, seulement si elle a été sacrifiée au chapitre VI). Dessin, gestes, temps et contres de la planche, fabriqués par `tools/c7_umbryn2.py`.
- Le Premier prend le premier choc, nous finissons le geste. Aucun contre ne le touche. Chaque contre ouvre une plaie sur l'Umbryn, qui reste ouverte.
- Suites de la planche, deux sorts au plus en Normal, jamais deux bras de bête à la suite ; un seul sort par tour en Facile.
- Raté : le dôme se brise, puis le sort touche. Contrôlé en image : sans dôme, trop tôt, trop tard, souffle pas martelé, point faible manqué.
- Texte de défaite : « Ils tombent côte à côte, et plus rien ne barre la route. »

## Corrigé depuis la planche (docs/planches/src-c7-p3/A-CORRIGER-AU-CODAGE.md)
- La vague de l'ancre est la vague commune, teintée par un voile au lieu d'un filtre à chaque image : six fois moins lourde.
- Les lambeaux arrachés sont en chair sombre, sans bord orange.
- Ses toiles de travail couvrent tout l'écran d'un téléphone large.
- Relecture de la Direction : derrière le bras qui se change en bête, son corps reste plein et opaque, seulement un peu moins contrasté ; la queue du Dragon sort de ses reins par des tendons et suit son corps ; la glace de la plume est faite des cristaux communs (`LB.matiere.cristal`).
- Un sort raté rentre plus vite (sa main est revenue 1,05 s après la fin du sort, 1,9 s sur la planche), pour que le suivant ne la fasse pas sauter.

## Proposé, à valider en jouant
- La défaite : nous tombons tout de suite (chute commune), puis le Premier, revenu à côté de nous, met le genou à terre dans sa pose de vaincu de la phase II. Pas de coup de grâce. Relue par la Direction.
- Un point faible reste ouvert 0,9 s, comme en première partie ; manqué, ni PV perdu ni contre.
- Un souffle repoussé en avance recule plus vite : la suite part sans attendre.
- L'entrée : du noir, elle crie, et le combat repart.

## Provisoire
- Le Difficile joue les mêmes suites que le Normal.
- À 0 PV, le dernier contre finit la phase, tant que l'ultime et la partie 3 n'y sont pas.
- Le kit commun aux trois parties est recopié (0,2 Mo) : à réunir une seule fois, après les trois parties (accord de la Direction).

## Pas fait
Rages 1 et 2, ultime, la voûte qui s'ouvre, le passage vers la partie 3, les suites du Difficile.
