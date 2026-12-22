# Hub en affiche sur grand écran, ciel et nuages repeints (22 déc. 2026)

Kevin (22 déc.) : « Améliorer le Hub graphique PC pour avoir un affiche plus jolie », puis « juste LumenBell en haut et bouger haut fait ? », puis « tu peux coder ». Planche : `docs/planches/hub-affiche.html`, sources `docs/planches/src-hub-affiche/` (elles se construisent sur le hub d'avant ce lot, commit 8b2af4e). Complète `2026-12-21-hub-menus.md`.

## Grand écran (largeur / hauteur ≥ 1,3 et plus de 520 px de haut : `HUB_T.affiche`)
- Veilleur à gauche sur un bastion rompu, lune immense derrière les tours, tour I au premier plan. Même ordre des tours, même modèle, même point VII au centre.
- En haut : LumenBell seul, à gauche, et la roue. Hauts faits passe en bas à droite, avant Tutoriel. Son panneau ne couvre jamais le titre.
- Toutes les tours sont à droite du Veilleur : il ne se retourne pas. Le demi-tour reste sur téléphone.

## Partout, téléphone compris
- Nuages en grandes masses, éclairés du seul côté de la lune, base perdue dans la brume ; ciel brossé autour de la lune. Sur téléphone, mise en page inchangée.
- Le fond derrière le Veilleur est repeint une image sur trois et recopié entre-temps.
- Une tour qui vient d'être finie s'allume après la première image affichée, plus pendant le chargement.

## Mesures (serveur sans carte graphique, avant puis après)
| Écran | Temps par image | Calques | Préparation à l'ouverture |
|---|---|---|---|
| 1920 x 1080 | 29 puis 43 ms | 27 puis 37 Mo | 0,5 puis 0,9 s |
| 915 x 412 | 16 puis 15 ms | 12,5 puis 13,4 Mo | 0,3 puis 0,4 s |

Temps par image et calques : mesurés sur la planche. Pas mesuré sur un vrai PC ni sur le Redmi, à juger sur APK.
