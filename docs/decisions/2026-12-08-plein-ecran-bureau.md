# 2026-12-08 · Écran de combat à l'échelle de la fenêtre et bouton plein écran (bureau)

Demande de Kevin, après un retour de testeur (embed itch.io : barres de vie hors de vue quand Bloquer apparaît).

## Décidé
- **Mise à l'échelle** (`LB.fit`, `shared/js/28-ui.js`, commun C1/C2/C3) : le bloc de combat garde sa mise en page de 960 px et un zoom CSS (`--fit`) l'ajuste à la fenêtre, proportions gardées, sans défilement. Mobile (paysage, portrait) : mise en page inchangée, cibles tactiles ≥ 44 px ; zoom seulement en filet si le bloc dépasse.
- **Bouton plein écran** (`#fsBtn`, à côté de « Menu ») : **écran large avec souris seulement** (jamais sur mobile ni APK), « Plein écran » / « Fullscreen », « Quitter le plein écran » une fois actif.
- Ce bouton **revient sur la décision du 2026-11-01** (`menu-common`, plein écran retiré des chapitres). Le hub n'en a toujours pas. `tests/hub.js` autorise `#fsBtn` dans les chapitres.

## À surveiller
- Le canvas reste en 960 × dpr : un peu plus doux en grand plein écran (le monter coûterait en perf mobile).
