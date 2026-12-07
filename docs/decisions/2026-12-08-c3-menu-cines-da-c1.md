# 2026-12-08 · C3 : menu, intro et outro dans la DA du C1

**Validé par Kevin** le 8 déc. 2026, 0 h 23 (« c'est beau, c'est ce que j'attends ») sur la planche `docs/planches/c3-cine-da.html` (sources dans les fichiers du projet, `planches/src-c3-cine-da/`).

## Ce qui change
- Menu : la ramure de cerf se découpe nette sur la lune mate, floue plus bas, mangée par la brume (modèle : le Colosse devant la lune au menu du C1). Plus de halo vert. Regards dans le bois.
- Intro et outro 1 à 4 : mêmes plans, mêmes durées (`CINE3_D`), mêmes légendes ; décor du combat (PR 281) ; égarés et Sonneur à contre-jour ; une touche chaude (bougies, lanternes) en petit sprite ; ondes en traits fins ; plus de rayons ni de halos.
- Veilleur à l'échelle du combat partout : échelle 1, x 230, pieds y 432. Villageois 0,42 au pied de la tour, de 0,42 à 1,3 sur le chemin dallé (le cortège monte le chemin, intro B).
- Outro 5 (le nord) et 6 (carton « à suivre ») inchangés.

## Technique
- `06-da.js` (DEC) : options de scène `o.far`, `o.back`, `o.noCortege`, `o.noSonneur`, `o.noVig` et `DEC.front(c)` (vignette posée après les personnages). Combat inchangé (aucune option passée).
- `60-da-scenes.js` : `SC3` (aides de la planche), `FX3` réduit à ce que gardent l'outro 5 et le carton.
- Temps dans `CT` (lus par les sons de `64-sfx.js`) ; seul changement de temps : marche du cortège B 2,8 s → 3,2 s, gerbe 0,5 s → 0,4 s après l'arrivée (planche).
- Halos (`tests/da-static.js`) : menu et cinématiques passent de 27 à 6.

## À valider
- `06-da.js` compte 2 halos (halo de la lune du décor validé, PR 281) pour un plafond de 0 : le cliquet échoue tant que le plafond n'est pas relevé par Kevin (décision à écrire), ou le halo de lune repeint autrement.
