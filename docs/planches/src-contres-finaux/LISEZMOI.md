# Planche `contres-finaux.html`

Avant / après des contres de rage et d'ultime du C3 et du C4, avec la fin de chaque boss.
`build.py` glisse les nouveaux contres dans les vraies pages `site/ch3` et `site/ch4` d'avant le codage : le lancer depuis le commit 8193c8b. La page du Grand Blanc a besoin de `src-c4-spectacle/` (branche `claude/project-thread-j7kuae`) à côté.
Au codage du C4 : `contres4.js`, `accroches4.py` (Sentinelle), `accroches5.py` (Grand Blanc) ; `outils.js` est devenu `shared/js/27-grands-contres.js` (`LB.grands`), mêmes noms sauf `tete_`, devenu `tete`.
Fissures (Kevin, 24 déc. : « mal positionnées et qui chevauchent sur le mur ») : `fissures4.js` remplace au codage `SO4.MUR`, `SO4.FISS`, `SO4.fend` et `P2D.fissures` ; le défaut est aussi dans le jeu actuel. Seule la page 4 de la planche a été rebâtie.

## Le décor garde les coups (Kevin, 24 déc. 2026)
Un ultime assez gros pour casser le décor y laisse sa marque, jusqu'à la fin de la scène et dans les phases qui suivent.
- `degats3.js` (C3), `CFK.deg` : 1 après le Chef (arbres rompus, feuillage ouvert, couronne de la tour entamée, muret percé), 2 après la Souche (sol et troncs brûlés, braise dans les joints), 3 après le Cerf (tour éventrée, éboulis, deux arbres de plus). Les calques du décor sont peints une fois par état ; seules les chutes se dessinent en direct.
- `fissures4.js` (C4) : `breche`, `dalles`, `rosace` après l'ultime de la Sentinelle, le lustre reste au sol.
- La page 3 se bâtit sur le jeu d'avant le codage du C3 (`8193c8b`).
