# Pubs de la démo CrazyGames (29 décembre 2026)

Décidé avec Kevin : deux fichiers de démo, au même contenu. itch.io sans SDK, CrazyGames avec (`LB_DEMO=1 LB_CRAZY=1`).

- Aucune pub les 4 premières minutes de jeu.
- Ensuite une pub possible à la défaite (au plus une toutes les 4 minutes) et une à chaque changement de phase.
- Jamais pendant un combat ; son coupé et jeu arrêté pendant la pub ; pub absente ou refusée : le jeu continue.
- Durées : `LB.PUB_T` (`build/crazy/pubs.js`). « Rien aux deux premières défaites » : réglage `sansDefaites`, éteint.

Règles CrazyGames (lues le 29 décembre) : une pub au plus toutes les 3 minutes (ils refusent les autres, le jeu continue) ; bouton plein écran interdit (réglage « Affichage » retiré) ; lien vers une boutique sur PC seulement, au menu ou en fin de démo (caché sur téléphone).
