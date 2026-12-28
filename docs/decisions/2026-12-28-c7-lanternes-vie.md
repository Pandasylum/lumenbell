# C7, phase I : six lanternes à la place de la barre du boss

Demande de Kevin, 28 décembre 2026 : « hum, non, remplace la barre de vie dans ce cas par les lanternes, mais bien adapté ». Image validée par Kevin le 28 décembre (« ok, durant le code alors »), avec les deux retouches ci-dessous.

- **Où** : la largeur et l'alignement de la barre du boss, montées à la hauteur du nom. Le nom « La tour se souvient » ne s'affiche plus en combat (Kevin, 28 décembre : « enlever La tour se souvient : monter le bloc en haut ») ; il reste sur les cartes et pour le lecteur d'écran. Phase I du C7 seulement ; phases II, III et autres chapitres : barre inchangée.
- **Quoi** : une lanterne par géant, pendue à une tringle. Éteinte : fer gris, verre noir. Gagnée : monture dorée, verre et flamme à la couleur de la tour du géant.
- **Retouches** : la quatrième (givre) passe au bleu franc et la cinquième (cendre) au gris fumé, pour ne plus se confondre ; chaque lanterne allumée porte un halo doux de sa couleur. C'est une exception voulue à la règle « seule la lanterne du Veilleur garde son halo » (`docs/DA-REGLES.md`).
- **Quand** : elle s'allume au salut du fantôme, sur le bruit de lanterne qui existait déjà, et non au coup porté.
- **Compte** : « 6/6 » disparaît de l'écran. Le lecteur d'écran dit « Lanternes allumées : 2 sur 6 ».
- **Passages** : elles restent en place et se balancent pendant la montée. Mouvement réduit : aucune animation.
- **Décor** : les petites lanternes sous la frise des phases sont retirées (`tools/c7_montee.py`).

Planche : `docs/planches/c7-lanternes-vie.jpg`. Code : `chapters/ch7-the-first-bell/src/js/27-lanternes.js`, styles `.lants` dans `src/page/style.css`.
