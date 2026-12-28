# C7, phase I : les contres finaux et les morts (planche)
Page : `docs/planches/c7-contres-finaux.html`. Demande de Kevin (27 déc. 2026) : « ça manque de puissance et de spectaculaire, le dragon c'était Meh », « leurs animations de mort défaite que ça soit stylé ». **Dragon validé le 28 déc. (« Dragon Parfait ») : il sert de modèle. Colosse et Désenchaînée animés, à juger ; Ancien, Cerf et Scribe à animer. Rien dans le jeu.**
Construire : `python3 build.py [sortie] [--muet]`. Rien n'est recopié : la page des combos du Dragon et ses vraies pièces, avec des crochets.

| Fichier | Contenu |
|---|---|
| `contre6.js` (`C6B`) | le Dragon : `I` les instants, `E` notre esprit (`K` 2.55, aussi grand que lui), `agonie` son corps, harpon et chaîne (`LB.chaine`), `apres` et `avant` les effets, `cam`, `secs`. `GS.version(0 ou 1)` : avant, après |
| `moule.js` (`MOULE`) | ce que les autres salles partagent : version d'avant et d'après, secousses, éclats, cratère, chute lourde |
| `contre1.js`, `contre5.js` | le Colosse, la Désenchaînée : mêmes champs que le Dragon, `noms` les moments de la barre |
| `salle.py` | une salle et ses crochets ; `python3 salle.py N sortie.html --muet` pour l'essayer seule |
| `cles.js`, `cles/N.jpg` | les images clés des cinq autres : `build_cles.py N page.html`, image prise 1,6 s après le départ du contre (2,75 s pour le Colosse, deux coups) |
| `crochets.py` | les crochets communs aux deux |
| `page.py` | la page : un cadre par géant, le code commun rangé une fois ; les idées qui restent |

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
