# Réglages d'accessibilité (Kevin, 22 déc. 2026) · planche docs/planches/accessibilite.html

- « Son hors de la fenêtre » dans les réglages, Non par défaut.
- Sous-panneau « Accessibilité » : aide visuelle, secousses de l'écran (Oui), éclairs réduits, tenir en deux appuis, mode daltonien.
- Mode daltonien : pas de filtre ni de forme nouvelle, une seule couleur adaptée, le violet (#7a2cff) : lanterne au refus, flèche des rochers (C1 P2), dôme fatigué.
- La fumée de la lanterne au refus vaut aussi sans le mode daltonien.
- Tenir en deux appuis : seulement quand le geste qui vient est une tenue ; les appuis simples ne changent pas.
- Corrigé au passage : au Chapitre III la lanterne ne signalait pas le refus.

Code : `shared/js/05-access.js`. Test : `tests/access.js`.
- Aiguilles des échos (C2 P1), validées par Kevin après planche (`docs/planches/lisibilite-aiguilles-dome.html`) : traînées plus larges, cœur de verre clair, teinte inchangée, pour tous. En mode daltonien, le dôme fatigué se remplit de violet.
- Refusé (Kevin, 22 déc.) : une brume forte derrière l’arche de branches du C3 P2 ; les branches se découpent trop d’un coup. Validé ensuite : brume au pied des racines, plus dense en bas, rien sur la tête du chef (`BRUME_ARCHE`, `38-p2-render.js`, planche `docs/planches/lisibilite-arche-c3.html`).
- Chapitre IV branché avant la fusion : secousses, tenir en deux appuis, lanterne violette au refus (les éclairs et le dôme passaient déjà par `shared/`).
