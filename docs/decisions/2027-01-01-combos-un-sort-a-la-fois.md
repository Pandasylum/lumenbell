# 2027-01-01 · Dans un combo, un sort à la fois

Kevin, 1er janvier : « Bug : des fouets invisibles et qui enchaînent directement sur un autre sort sans pause », « si je renvoie la boule et qu'un autre combo se lance, ça enchaîne de suite et le vortex / boule disparaît », « je reçois la vague et une boule en même temps », « faut que ça soit général ».

- Le premier signe d'un sort vient quand le précédent est fini à l'image (dernier coup passé, boule renvoyée arrivée sur le boss), sans attente en plus. Règle commune : `LB.combo.apres`. Tout le sort glisse : son rythme ne change pas.
- Réponses des clones de la Voix : placées contre leur propre sort ; le sort suivant les attend.
- La boule renvoyée finit toujours sa course, série réussie ou non.
- Fouet invisible : après un fouet contré il restait caché jusqu'au contre suivant ; dans un combo, le sort suivant le coupait.
- Appliqué au C2 et au C3. C5, C6, C7 jouent déjà leurs sorts l'un après l'autre. Rages et derniers assauts : inchangés.
- Contrôle : `tests/enchainements.js`.
