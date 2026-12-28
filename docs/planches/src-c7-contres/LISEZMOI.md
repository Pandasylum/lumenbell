# C7, phase I : les contres finaux et les morts (planche)
Page : `docs/planches/c7-contres-finaux.html`. Demande de Kevin (27 déc. 2026) : « ça manque de puissance et de spectaculaire, le dragon c'était Meh », « leurs animations de mort défaite que ça soit stylé ». **Dragon validé le 28 déc. (« Dragon Parfait ») : il sert de modèle. Les cinq autres validés par Kevin le 28 déc. (« oui comme ça et on valide ») ; le Scribe en givre aussi (« ça me plait »). Dans le jeu par `tools/c7_montee.py`, qui lit `contre1.js` à `contre6.js`, `moule.js`, `crochets.py` et `salle.py` : changer ici, puis refabriquer.**
Construire : `python3 build.py [sortie] [--muet]`. Rien n'est recopié : la page des combos du Dragon et ses vraies pièces, avec des crochets.

| Fichier | Contenu |
|---|---|
| `contre6.js` (`C6B`) | le Dragon : `I` les instants, `E` notre esprit (`K` 2.55, aussi grand que lui), `agonie` son corps, harpon et chaîne (`LB.chaine`), `apres` et `avant` les effets, `cam`, `secs`. `GS.version(0 ou 1)` : avant, après |
| `moule.js` (`MOULE`) | ce que les autres salles partagent : version d'avant et d'après, secousses, éclats, cratère, chute lourde |
| `contre1.js` à `contre5.js` | Colosse, Ancien, Cerf, Scribe, Désenchaînée : mêmes champs que le Dragon, `noms` les moments de la barre |
| `masse5.js` | la masse du Chapitre V à jour (PR 749), copiée telle quelle ; à retirer quand `geants.py` lira le chapitre |
| `salle.py` | une salle et ses crochets ; `python3 salle.py N sortie.html --muet` pour l'essayer seule |
| `cles.js`, `cles/N.jpg`, `build_cles.py` | les premières images clés, dépassées, gardées pour mémoire |
| `crochets.py` | les crochets communs aux deux |
| `page.py` | la page : un cadre par géant, le code commun rangé une fois |

## La recette
Un seul mouvement : coup, décor qui réagit, arrêt, rupture, ce qui reste. L'esprit est aussi grand que le géant et ne s'en va qu'une fois le géant brisé. L'instant du choc (`DC`) ne bouge jamais : rien ne change pour le joueur.
## Pièges
- Mains et bâton jamais devant la visière : `hy` entre -50 et -92, ou au-dessus de la tête (-140).
- La cape dépend des images d'avant : filmer en continu, pas des instants isolés.
- La boîte du calque du Dragon est élargie à gauche (`B` -600), sinon son aile traînée est coupée.
- Il ne se relève pas après l'écrasement (relecture de la Direction) : seul le cou bouge. Le palier creusé (`cratere`) reste jusqu'à la fin.
- Le fantôme passe derrière notre esprit avant le lancer (`GS.EC.t0` négatif).
- Le Colosse prend deux coups : son corps joue dès le premier (`GS.T0`). Ses pieds cèdent d'abord, la tête en dernier (`te`, `salle.py`).
- La Désenchaînée debout sort du cadre : elle recule de deux pas en se redressant (`s` de .9 à .74).
- La caméra pivote près du haut de l'image quand un géant touche le bord, sinon sa tête est coupée.
- Méthode acceptée par Kevin (28 déc.) : montée, arrêt, UN choc qui emplit l'écran, calme. Le grand geste d'abord, les débris 0,2 s après.
- Ce qui se peint dans `avant` passe sous la brume : l'arbre du Cerf se peint dans `chute`, juste avant elle.
- Ancien : sous l'eau, il est peint une deuxième fois par-dessus la teinte (`dedans`), sinon on le perd.
- Scribe : la statue est cuite une fois (`statue` : glace de derrière, lui, glace de devant), à sa pose de 1,5 s ; elle ne bouge plus. Ses morceaux sont découpés dans cette cuisson. Le livre géant (essai du 28 déc.) est refusé par Kevin (« le scribe me fait peur, plutôt un contre de givre ? »).
