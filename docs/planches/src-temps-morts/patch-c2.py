# C2 : l'Après est dans le jeu (DYN, DYN_T.creux : 10-effects.js, 34-p2-boss.js) ; « Avant » = DYN_T.creux.k à 0 (bar.js).
# Reste le comparateur : sort forcé (rien de cela ne va dans le jeu)
rep("pick(stage?p1:p0)();return fin();","(window.__tm&&{harpoon,sweep,surge}[window.__tm.sort]||pick(stage?p1:p0))();return fin();")
rep("else comboOf(stage?p1:p0,comboSize(1,stage)).forEach(fn=>fn());","else{const F=window.__tm&&{spike,kwave:()=>kwave(),bolt:()=>bolt(),chunk}[window.__tm.sort];if(F)F();else comboOf(stage?p1:p0,comboSize(1,stage)).forEach(fn=>fn())}")
