# C7 : une seule copie de chaque morceau de dessin répété

Demande de Kevin, 29 décembre 2026 (« Fait maintenant, opus vu que sensible »). Rien ne change à l'écran ni au jeu. À intégrer après son essai de l'APK.

- Les huit fichiers de dessin du chapitre répétaient mot pour mot 323 morceaux, jusqu'à quatre fois. Chacun est maintenant écrit une fois, dans `09-pieces7.js` (`C7C.nom(ce qu'il cite)`), fabriqué par `tools/c7_doublons.js`.
- Seul le texte est partagé : chaque appel rend un exemplaire neuf, avec ses calques et son état. Rien ne passe d'une salle, d'une partie ou d'un film à l'autre.
- L'outil ne prend un morceau que si tout ce qu'il cite est déjà fait à cet endroit et ne change plus. Il déplie ensuite sa sortie et la compare à l'entrée : un mot d'écart l'arrête.
- `c7_kit.py`, `c7_films.py` et `c7_menu.py` l'appellent à la fin. Pour retoucher un fichier à la main : `--deplie`, retoucher, relancer.
- `c7_montee.py` est gelé : il échouait déjà, et `10-montee.js` porte des retouches faites à la main qu'il perdrait.

## Mesures (main 28173ff, puis ce lot)
| | Avant | Après |
|---|---|---|
| Les dessins (fichiers sources) | 4,46 Mo | 3,82 Mo |
| La page du chapitre | 5,12 Mo | 4,53 Mo |
| La page compressée | 1,96 Mo | 1,75 Mo |
| Chargement (processeur ralenti 4 fois, médiane de 7) | 2,44 s | 2,29 s |
| Images en mémoire, salles I, IV, VI, Premier, Umbryn | 38,7 / 34,2 / 37,9 / 32 / 45,5 Mpx | les mêmes |

Images : environ 7 000 comparées au point près, toutes identiques (horloge et hasard figés) : les six salles, leurs quatorze combos réussis et ratés, l'entrée, le Premier, l'Umbryn (trois parties, rages, ultimes, défaites), l'intro, les trois fins, le menu.

## Plafonds des contrôles
`09-pieces7.js` reçoit les plafonds de ce qu'il contient, ceux des autres fichiers baissent. Halos du chapitre : 454 avant, 409 après ; tracés cernés : 47, puis 23. Aucun dessin neuf.

## Reste
- Environ 300 Ko de texte répété laissés sur place : ces morceaux citent quelque chose qui se fait plus tard ou qui change en cours de jeu, les partager demanderait de les réécrire.
- Les géants des Chapitres I à VI recopiés dans la montée : la page du C7 en a besoin, les partager avec leur chapitre n'allègerait rien pour elle et toucherait aux Chapitres I à VI.
- La traînée de la hallebarde, affinée chez le Premier, a gardé son ancien texte dans les fichiers de l'Umbryn, mais aucune de ses scènes ne la peint : rien à voir à l'écran, rien à trancher. Gardé tel quel (crochet dans `c7_kit.py`).
