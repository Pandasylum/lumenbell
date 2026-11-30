# 2026-11-30 · Chapitre II, Voix Creuse : un contre unique par sort

Branche `c2/bloc-retours` (PR 216). Classe logique + visuel. Remplace les contres précédents (laser, laser ricochant, flash de l'apothéose). Réglages : table `FRZ` (`44-counters-help-frame.js`), tous PROVISOIRES.

## Règles de lisibilité (prioritaires)
Ambre seulement (le violet est aux attaques) ; une forme simple et un seul mouvement principal par contre ; rien qui masque une attaque en approche ni qui ressemble à un projectile à esquiver ; aucun flash plein écran, aucun voile qui assombrit la salle (la charge à la lanterne de l'ancien code est retirée pour la Voix ; `chargeFx` et `apotheoseFx` restent pour l'Ancien de Rouille).

## Inchangés
Dégâts (1 PV), fenêtres (`CNT2`), durées (`R_CNT`), instant d'impact (k = 0,38 de la riposte), conditions de réussite, règle des séries mêlées (le contre suit `T.spell`, calculé comme avant). Aucun texte, aucun son ajouté. Rien dans `shared/`.

## Les six contres
1. **Volée** (plus de laser) : chaque orbe ou reflet esquivé devient une grosse perle d'ambre vif à liseré clair (rayon 12) qui tourne en anneau autour du Veilleur (large : elle ne cache ni lui ni une attaque en approche). Au contre, l'anneau se resserre un instant puis part d'un bloc vers la Voix avec une traînée épaisse (arrivée à l'instant d'impact) et éclate sur son masque. Échec de la série : les perles s'éteignent.
2. **Pluie** (plus de laser ricochant) : chaque éclat esquivé file vers la lanterne du bâton, qui se charge ; au contre, une gerbe d'étincelles ambre (5 + 3 par éclat, 18 au plus) jaillit du bâton vers elle.
3. **Plainte** : la clochette sonne, son écho monte vers la Voix en grandissant et étouffe ses pleurs. Le contre existant disait déjà cela (ambre, un mouvement) : conservé tel quel.
4. **Le Cri** : la flamme de la lanterne enfle en dôme d'ambre (un demi-cercle qui s'élargit), puis la grande arche derrière la Voix se fêle (fissures ambre).
5. **Échos** : le reflet du Veilleur dans l'eau (silhouette ambre) se dresse hors de l'eau, passe sous la salle et frappe la vraie Voix par-dessous ; les deux fausses se dissolvent en étincelles.
6. **Danse des miroirs / contre ultime** : le trait ricoche de miroir en miroir, un segment par miroir, chaque rebond allume son miroir (éclat, anneau) et reste lisible 0,25 de la riposte, puis touche la Voix.

## Simplifications à signaler
- La danse ne tenait pas dans le temps d'avant : le trait ne partait qu'à k = 0,22 et devait faire quatre rebonds en 0,17 s. Il part maintenant à k = 0,02 (le temps avant l'impact était vide) et rebondit sur **3 miroirs au lieu de 4** (4 segments d'environ 90 ms). L'instant d'impact ne bouge pas.
- Tous les contres qui précèdent l'impact tiennent entre k = 0 et 0,38, soit environ 0,4 s : le collier, la gerbe, le dôme et le reflet sont donc des mouvements courts et simples.
- Le dessin du contre ultime (dernier coup de la Voix) reste celui de la danse : la dernière frappe enchaîne directement l'animation de fin, sans riposte avant, comme avant.

## Escalier du décor de la phase I
Déjà refait dans la même PR (dalles fines en porte-à-faux, corbeaux, vide entre les marches, deux volées, rampe de fer rompue, dessus ambre) : voir 2026-11-30-decor-phase1.md. Rien de plus dans cette tâche.

## Code supprimé
Ancien `counterVolley` à laser et trois orbes, ancien `counterRain` (éclats qui se plantent), `frzPiece` et les éclats dorés suspendus, `ECHO_K`, `chargeFx` / `apotheoseFx` côté Voix (échos, danse, Cri), fissure sur le visage de la Voix.

## Effet spectaculaire des contres de rage (Cri, Échos, danse)
Ajout (même PR) : gerbes de rayons et anneaux d'ambre locaux (`rayBurst`, table `SPEC`), jamais de flash plein écran ni de voile, et seulement une fois la série close (aucune attaque en l'air ; la pause avant la suivante est de 1,45 s). Les effets durent jusqu'à k = 0,88 de la riposte, dans sa durée.
- **Cri** : anneaux de choc qui traversent la salle depuis le dôme ; à l'instant d'impact, fissures de la grande arche, gerbe de rayons qui jaillit d'elle et gerbe sur la Voix.
- **Échos** : cercles sur l'eau au départ, images rémanentes du reflet sur sa course, colonne d'ambre qui monte sous la Voix, gerbe sur elle ; les fausses se dissolvent en gerbes plus petites.
- **Danse** : étoile et gerbe à chaque rebond, le chemin entier reste allumé puis s'estompe, grande étoile sur la Voix.
- **Contre ultime** : à signaler : au dernier assaut, la série réussie enchaîne directement l'animation de fin (`VOICE_FX.direct`), il n'y a donc **aucune riposte à habiller** (le contre de la danse ne s'affiche jamais en pratique). Le spectaculaire de la fin appartient aux cinématiques, non touchées ici.

## Mise en conformité avec la DA générale (charte du 27/11 et sorts du Chapitre I)
Les contres de la Voix sont redessinés avec les seules primitives de la charte, copiées de `COLFX` / `lanternBeam` du Chapitre I (le Chapitre II n'a pas `COLFX`) : **aplats nets, ni dégradé, ni flou, ni ombre portée** ; un halo est un disque plat. Couleurs : or `#ffe9a0`, crème `#fffbea`, halo `rgba(255,214,110,.55)`, ombre d'or `#dcae5c`, clair `#fff6d8`, or moyen `#ffd66a` (table `GOLD`). Remplacés : les halos radiaux `glowC` par des disques plats, les rayons tracés en traits lumineux par des triangles, le trait du contre par un coin de lumière (halo, or, crème), les éclats par des triangles découpés, les impacts par des étoiles à branches. Le « bleu jamais sur un impact » et le « pas de flash plein écran » sont respectés. Le contre de l'Ancien (`chargeFx` / `apotheoseFx`) n'est pas touché.
Reste hors du périmètre : le dégradé radial du halo chaud du mur de gauche (décor fixe) et les halos `glowC` du reste du Chapitre II, qui relèvent du décor et d'autres sorts.
