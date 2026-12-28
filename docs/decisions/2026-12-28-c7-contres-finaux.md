# C7, phase I : les contres finaux et les morts des cinq autres géants

**Validés par Kevin le 28 décembre 2026** (« oui comme ça et on valide »). Planche : `docs/planches/c7-contres-finaux.html`, sources `docs/planches/src-c7-contres/`. Le Dragon : `2026-12-28-c7-contre-dragon.md`.

- **Principe** : le pouvoir du géant se retourne contre lui. Montée, arrêt, un seul choc qui emplit l'écran, puis le calme. Le grand geste d'abord, les débris ensuite.
- **Colosse** : la crosse sur le crâne, à deux mains ; il porte encore pendant que son feu part à la voûte, puis la pile cède.
- **Ancien** : notre esprit sonne sa cloche, sa propre vague emplit la salle, son cœur est la dernière lumière, l'eau se retire.
- **Cerf** : le bâton planté réveille la forêt, un arbre jaillit sous elle et la porte à la voûte, tout fleurit, l'arbre reste.
- **Scribe** : idée validée, un contre de givre. Son souffle lui revient, il devient une statue de glace, un seul coup la brise. Remplace le livre géant (« le scribe me fait peur »). Film validé (« yup, je te laisse gérer les petits correctif mais ça me plait ») ; les pages gelées restent raides (« ils sont gelé ici »).
- **Désenchaînée** : sa masse arrachée, tournoyée, abattue ; l'aube entre, ses chaînes éclatent, elle se redresse et part en cendre debout.
- L'instant du choc ne change pas : rien ne bouge pour le joueur. La suite après le choc dure un peu plus longtemps.
- **Dans le jeu** : `tools/c7_montee.py` pose les six contres de la planche dans `10-montee.js` ; les anciens contres et leurs armes de lumière en sortent. « Animations réduites » : ni secousse ni caméra.
- Remplace les cinq fins validées le 26 décembre (PR 679).
- **Halos** : plafond de `10-montee.js` porté de 249 à 259 (accord de la Direction). Toutes les lueurs des contres passent par la petite lueur cuite commune (`MOULE.lueurs`). Restent dix traits et rayons de lumière (onde de cloche, bulle, racines, soleil d'épées, chaîne d'or) : les retirer changerait l'image validée.
- **Copie de la masse du C5** : `tests/squelette-ecarts.json`, ligne « 10-montee.js = ch5/10-desenchaine.js » portée de 106 à 131 (accord de la Direction). Le contre de la Désenchaînée montre la masse actuelle du Chapitre V, que `tools/c7_montee.py` recopie dans le fichier fabriqué comme le reste des géants. À reprendre dans la chasse aux doublons.
- **Mémoire** : rien de cuit ne dépend plus de la caméra du contre. Ajout pendant le contre, avant puis après : Colosse 76 puis 48 Mo, Ancien 39 et 39, Cerf 39 et 38, Scribe 83 puis 40, Désenchaînée 92 puis 30, Dragon 383 puis 45 (mesuré à 960 × 432).
- **Marques au sol** : sous le Colosse et la Désenchaînée, les dalles cassées ne glissent plus avec le géant qui recule.
- **Sons** : le second grand choc et la chute ont le leur, à l'instant de l'image (`P1C`), pris parmi ceux déjà dans le jeu.
