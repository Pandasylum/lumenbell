# Fonderie (C1, phase II) : mur du fond et four refaits, flammes ajoutées retirées (19 décembre 2026)

Validé par Kevin sur planche jouable (« parfait ») : `docs/archive/planches/c1-fonderie-fond.html` (sources `docs/archive/planches/src-c1-fonderie/`, boutons Avant / Après / Décor seul / Combat).
Suite de `2026-12-18-decors-c1-vivants.md`, qui laissait le mur du fond et le four à leur ancien dessin. Même méthode.

## Ce qui change en jeu
- **Flammes retirées** (demande de Kevin : « enlève juste les effets de flamme ajoutés en C1/P2, je garde le reste ») : plus de flammes animées dans la gueule du four ni dans les ateliers. Braises, gouttes, wagonnet, reflets, roue dentée gardés. Ne pas en remettre.
- **Fond fixe refait** (`36-p2-decor.js`, objet `FDN`, réglages `DK.T.p2.fond`, cuit dans `FD.back` par `fdBuild`) : point de fuite du rebord ; au loin, une nef à doubleaux et son canal de lave vus par un grand portail centré ; mur du fond avec galerie haute, quai à arcades, escalier taillé, deux ateliers (forge, enclume, pinces), passerelle en treillis qui passe sur leur toit ; haut fourneau en volume (socle de pierre, contreforts, gueule à claveaux et herse relevée, cuve ronde cerclée de fer, plate-forme du gueulard, cheminée de tôle, conduit du vent) ; pont roulant en treillis sur piliers à socle ; mur de la chaîne maçonné jusqu'à la voûte ; voûte sur deux plans.
- **Appui du Veilleur** (demande de Kevin : « quelque chose qui ne le décroche pas du décor », validé sur la même planche, bouton « Bloc ») : le cube devient un tronçon du pont de la phase I (tablier dallé, bandeau, départ d'arche à claveaux, cassure à gauche), relié au sol par un éboulis, dalles fendues sous lui, pierre prise dans la lumière de la lave. `FDN.reb` (`36-p2-decor.js`) remplace `FDV.reb`. Place et hauteur du Veilleur inchangées.
- Tout ce qui bouge reste aux mêmes endroits. Aucune valeur de jeu touchée.

## Écarts et points à connaître
- Le troisième atelier (à droite) disparaît au profit du grand portail.
- La gueule du four est un peu plus petite qu'avant et porte une herse ; la lueur qui découpe le Colosse est inchangée.
- Les sources de la planche patchent l'ancien `site/ch1` : elles ne se reconstruisent plus après cette PR (la planche livrée reste lisible telle quelle).
- Coût mobile : un seul calque remplacé, rien de plus par image. Non mesuré sur appareil.
