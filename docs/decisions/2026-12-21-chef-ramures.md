# Nouveau chef aux ramures, C3 phase II (21 déc. 2026)

Validé par Kevin sur la planche `docs/planches/c3-chef-ramures.html` (« valide »). Sources : `docs/planches/src-c3-chef/`, à appliquer sur le commit a25b8e8, avec celles des égarés et des fonds du C3. Lot de la refonte (`2026-12-21-refonte-da.md`) : corps, masse, entrée, sorts, contres, rage 1. Référence de rendu : la Voix du C2.

## Ce qui est retenu
- Le chef est greffé sur un tronc de racines. Une seule matière partout, la ronce (`RAM.rz`) : masse, liens, fouet, racines, boule, bras.
- Crâne à trois plans, ramure et bâton sculptés, cape en grandes lames. Os de longueur constante ; cape, mousse et cloche suivent avec du retard.
- Entrée : une racine prend chaque égaré à la ceinture et le hisse vers le tronc, du plus proche au plus loin. Personne ne croise personne, aucun n'est tourné comme une image.
- Rage 1 : des faisceaux de racines tressées à griffes sortent de la masse et se plantent.
- Le fouet reste celui du bâton pendant son contre. La ronce jetée part de la vraie main d'un égaré, toujours un de la gauche de la masse. La boule tourne au bout de sa liane avant le lancer.
- Le même chef se réveille au début de la phase III.

## Ce qui ne change pas
Gestes, instants, fenêtres, dégâts, PV, sons, textes. Rien dans `shared/`.

## Refusé ou corrigé en route
- Première entrée (Kevin) : égarés « dans tous les sens », « plats comme des feuilles ». Première rage 1 : racines « pas belles ».

## Fluidité
Le tas (souche, égarés, ronces) se peint dans deux calques à sa taille, au lieu de copier deux fois l'écran entier. En combat, sans coup ni geste d'égaré, un calque sur deux est repeint à chaque image ; sous 36 images par seconde, les deux le sont (`TAS`, `36-chef-masse.js`). Le chef, ses sorts et ses contres sont redessinés à chaque image.

## Mesures (serveur sans carte graphique, téléphone 915 × 412, médiane avant → après, pages en alternance ; pas mesuré sur le Redmi)
- Rage 1, fond actuel : 50,6 → 47,2 ms.
- Sur le nouveau fond du C3 : repos 29,1 → 26,9 ; entrée 47,8 → 41,2 ; rage 1 36,4 → 31,9 ; rage 2 37 → 30,5.
- Calques en phase II, fond actuel : 31 → 36 Mo au repos, 31 → 38 Mo en rage 1.
