# Jambes de l'esquive : sources de la planche
`python3 build.py <racine du dépôt> <sortie.html>` : avant = `veilleur-avant.js` (copie de `shared/js/20-watcher.js` au commit b760289), après = `shared/js/20-watcher.js`. Décors : deux images du jeu sans le Veilleur.
Pas, places des bottes et petits appuis : table `LB.WATCHER_T.pas`, courbe `pasA`. Seuls le Chapitre I phase II, le Chapitre II phase II et la vignette du Tutoriel se servent de cette pose.
Contrôle : botte posée, glissement d'une image à l'autre 0,4 px au plus (avant : 8,6). Coût médian par image identique (serveur, Chapitre II : 4,8 ms avant et après). Pas mesuré sur téléphone.
Corrigé au passage : l'image rémanente partageait la mémoire du Veilleur, son tabard partait à l'horizontale ; au Chapitre I, la poussière sortait à la taille ; au Chapitre II, l'ombre ne le suivait pas.
