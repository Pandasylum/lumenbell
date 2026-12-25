# C7 : dessins communs (fantômes, géants en ombre, esprits)

Un seul dessin de chacun, pour la P1, la P2 et les trois parties de la P3. Ne pas les recopier ni les redessiner : prendre ces fichiers tels quels.
Planche : `docs/planches/c7-fantomes-esprits.html`. Construire : `python3 build.py [sortie]`. Aucun code du jeu n'est modifié.

Ordre dans la page : voir `js` dans `build.py` (chaque sorte y est lue dans ses sources : boss du jeu et des planches C5 et C6, portraits, Premier, salle, `LB.esprit`). Tout dépend du temps donné, sans mémoire : on peut s'arrêter, revenir, ralentir. Une planche voisine peut importer ce `build.py` et remplacer seulement `palier.js` (décor d'essai) et `scenes.js`.

`g` : secondes par rapport au coup (de -1,25 à 1,3), `null` au repos. Le fantôme et son géant prennent le même `g`. `x, y` : les pieds. Tous regardent à gauche.

| Dessin | Appel |
|---|---|
| Géant en ombre, k de 0 à 5 | `GO.geant(c,k,x,y,t,{lev,g,casse,hit,de,dey,al,s})`. `lev` 0 à 1 : il sort du sol. `casse` : secondes depuis qu'on l'a brisé, `hit` : point touché dans son repère. `de, dey` : pieds du fantôme, d'où part son ombre. Rend `touche` (où tombe son coup), `coeur`, `det`, `s`. |
| Fantôme | `FA.fantome(c,k,x,y,t,{g,libre,ok,plie,al,s,mir,vers,tend})`. `libre` : sa lanterne se rallume. `ok` 0 à 1 : il nous valide. `vers, tend` : il pose la main sur ce point. Rend `lan`, `main`. |
| Sortir du tableau, y rentrer | `FA.sort(c,k,{x,y,s},t,u,{a:{x,y},...})` : `u` de 0 à 1, puis de 1 à 0. `FA.toile(c,k,{x,y,s},t,{la,lum})` : le tableau, plein ou vide, lanterne peinte éteinte ou vivante. |
| Esprit blanc du Premier | `EB.esprit(c,x,y,t,{lev,g,noir,arr,prise,eteint,al,s,mir,vers,tend,chaine})`. `noir` : l'ombre le gagne. `arr, prise` : elle est arrachée vers ce point. |
| Le Premier, même geste | `EB.homme(c,x,y,t,{g,...options de PR.premier})` |
| Esprit du héros, sept couleurs | `E=EN.fiche({x,sol,K,cles,ne,part,n,q,pt})`, puis `EN.corps(c,u,E)`. `n` couleurs reçues, `q` celle qui entre, `pt` la main posée. `EN.passe(c,A,Z,i,k,t)` : la couleur qui passe. `EN.COUL` : les sept, dans l'ordre des tours. |

Ordre des plans : décor, géant, notre esprit, fantôme, Veilleur, éclats. Au sommet : esprit blanc, notre esprit, le Premier, Veilleur. L'esprit ne couvre jamais le Veilleur.
Chaque scène complète est dans `scenes.js` : `combat(k)` (P1), `blanc` (P2), `sept` (P3), avec ses instants dans `T`, `S7_`, `E1`, `E2`.

Profondeurs (P1, `ZV ZF ZE ZG` dans `scenes.js`) : Veilleur et fantôme sur la même ligne (478 ; le fantôme fait une fois et demie le Veilleur), notre esprit (462), géant au fond (446), très grand (`TG`), coupé par le haut si besoin. Pieds, ombre et lueur au même point. `jour:1` sur `GO.geant` : la lune dans son dos.
Coup du Colosse : `COL` dans `fantomes.js` (buste, tête et ceinture basculent ensemble, `sx, sy` avance l'épaule, bras tendu à l'impact, appui sur le manche pour se relever). Les cinq autres reprennent la même piste, ramenée à leur épaule et à leur bras ; `AJ` retouche chacun.
Impact : un par boss, `IMPACT` dans `scenes.js` (fentes, fumée, traits, lueur, pierre, et `C` pour ce qui perce la dalle : ronces, givre, obsidienne).
Esprit blanc : l'épée est sa lanterne ouverte en lame (`lame`, clé `la` de `GE` pour l'angle). `noir` monte par étapes : 0,25 bras de la chaîne, 0,56 moitié de la lame et épaules, 0,76 corps, 1 tout sauf le visage. `puits` : d'où part l'ombre. `reste` : ce qui demeure après notre contre.
La planche montre les six fantômes et l'esprit blanc ; les sept couleurs et les côte à côte sont masqués par le filtre à la fin de `PLANS`, dans `scenes.js`.

Apparitions : rien ne monte d'un bloc. Le géant (`SOR`, `flaque`, `appuis` dans `geants.js`) sort de l'ombre du fantôme main par main ; mains et pieds sont donnés par rapport à la dalle, `D` dit de combien le corps est encore enfoncé. Chacun a sa piste : l'Ancien plante son ancre, se hisse couché dessus, pose un pied puis l'autre, et sa cloche se redresse en dernier (`s2`), le Cerf pose ses sabots et bondit (`s3`), le Scribe plante sa plume et se déplie (`s4`), le Désenchaîné jaillit par un bras, s'appuie dessus, tire sa boule, pose un pied puis l'autre et arrache sa masse en dernier (`init5`), le Dragon sort le museau et le cou, plante une patte, s'arrache en deux battements d'ailes, la queue en dernier (`s6`). Ce qui prouve la sortie (main, patte, bois) n'est jamais caché par le fantôme, et la flaque est là avant lui. `sol:1` (Ancien, Désenchaîné, Dragon) : pieds et corps sont donnés à part, dans la salle ; le dessin ne descend plus d'un bloc. `APP` : les instants et les places où un appui touche la dalle. Le fantôme (`SO`, `sort` dans `fantomes.js`) prend le cadre, enjambe, saute, se reçoit ; au retour, le même chemin à l'envers. L'esprit blanc se relève d'un genou, appuyé sur son épée.

Jambes de notre esprit : `marche.js`, `E.corps=MA(E,{ar,av,iy,pousse})`, réutilisable par tout contre. Dans le jeu (C1 et C2), `LB.esprit` penche le corps d'un bloc (`lean`) et le fait glisser, bottes figées ; ici le buste bascule depuis les hanches (`q`), chaque botte reste posée entre deux pas. À porter dans `shared` si Kevin le valide, avec la retouche du Veilleur qui guide (`esprit()` de `build.py`).

À savoir
- Le Cerf est lu dans le C3 du jeu avec un `CF3` neutre (`geants.py`) : si un chapitre gagne une nouvelle dépendance, la page se fige. Après toute fusion de main, reconstruire et cliquer chaque bouton de la page livrée.
- Au codage, porter dans `shared/js/28-esprit.js` deux retouches faites ici à la construction (`esprit()` de `build.py`) : la teinte par fiche, et la marge de la boîte. Sans la marge, la lanterne de l'esprit est tranchée net quand le bâton est à plat.
- Le coude des fantômes est donné clé par clé, jamais calculé : sinon l'avant-bras se retourne. Tout nouveau geste s'ajoute dans `Gk`.
- L'épée du Dragon se tient pointe en bas et se plante : levée pointe en haut, la main se retournait.
- Coût : 30 à 150 ms par image sur serveur sans carte graphique, à alléger au codage. Jamais mesuré sur le Redmi.
- Fluidité : `piste` (`ombre.js`) traverse les clés sans s'arrêter ; pour une sortie du sol, donner `{net, ret, fin}` : `net` les membres qui frappent la dalle, `ret` ce qui suit en retard (tête, boule, queue). Mesurer ce qui change d'une image à l'autre : ni creux à zéro, ni pic d'une seule image.
- Coût : au repos, géant et fantôme sont repeints une image sur deux, en décalé ; brisé, le géant est figé et chaque morceau découpé une seule fois ; le mur est cuit à la taille de l'écran. `page.html` peint d'avance une image de chaque moment avant de jouer une scène.
- L'Ancien garde la main sur son ancre au repos (sinon son bras sautait en une image).
- Les sept couleurs (`sept`) : `pas3` fait marcher un Veilleur en trois pas, bottes plantées ; `DON` et `LEVE` sont les gestes de notre esprit (il ploie, se redresse, puis dresse sa lanterne blanche). Le Premier ouvre la main (`o.ouverte`) quand sa lame s'est éteinte ; `o.al` règle sa présence.
