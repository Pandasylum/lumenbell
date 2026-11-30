# 2026-11-30 · DA générale des sorts : règle pour le Chapitre II et les chapitres à venir

Décision de Kevin : **tous les sorts ET tous les contres du Chapitre II et des chapitres à venir respectent la DA générale** (charte du 27/11, `docs/decisions/2026-11-27-charte-graphique.md`, et les sorts du Chapitre I, référence).

## La règle
- **Aplats nets** : ni dégradé, ni flou (`shadowBlur`, `filter`), ni ombre portée, ni halo radial. Un halo est un **disque plat** `rgba(255,214,110,.55)`.
- **Lumière du Veilleur et contres** : or `#ffe9a0`, crème `#fffbea`, ombre d'or `#dcae5c`, clair `#fff6d8`, or moyen `#ffd66a`. Rayon = coin de lumière (halo, or, crème) ; impact = étoile à branches ; éclats = triangles découpés ; vague = croissant ; feu = flammes découpées à quatre tons.
- Le violet (Chapitre II) est aux attaques, jamais à un contre ; le bleu est réservé au bouclier et à l'esquive, jamais à un impact. La lanterne reste la seule lumière chaude propre au joueur. Aucun flash plein écran.
- Références de code : `COLFX` et `lanternBeam` (`chapters/ch1-ember-bridge/src/js/28-boss-body.js`, `24-hero-draw.js`) ; copie locale dans le Chapitre II : `GOLD`, `fpoly`, `fetoile`, `fdisque`, `fhalo`, `fanneau`, `fcoin`, `feclats` (`44-counters-help-frame.js`).

## État du Chapitre II (relevé, à convertir)
Conforme : les six contres de la Voix (voir 2026-11-30-contres-voix.md).
Non conforme (halos radiaux `glowC` / `glow`, dégradés, `shadowBlur`), nombre d'appels relevés : attaques de la Voix `64-prologue.js` (38 halos, 14 dégradés) et `36-boss-hollow-voice.js` ; Ancien `32-boss-rust-king.js` (9, 6, 6 ombres) et ses contres ; Phare / Sans-Fond `40-boss-drowned-beacon.js` (19), `41-beacon-da.js` (18 dégradés), `56-form2-render.js` (13), `68-form2-logic.js` (9) ; contres de l'Ancien (`chargeFx`, `apotheoseFx`). Les corps des boss et le décor viennent des maquettes validées (A13 à A19, dégradés et ombres compris) : à traiter à part, sur décision de Kevin, car c'est de la direction artistique du décor et non des sorts.

## Pour les chapitres à venir
Le Chapitre II n'a pas `COLFX` : pour que tout chapitre suivant n'ait rien à recopier, les primitives (`COLFX`, `lanternBeam`, palette `GOLD`) devraient vivre dans `shared/` (deux chapitres, `keys`, `audio` à tester ; accord de Kevin requis, rien dans `shared/` sans lui). En attendant, la règle est écrite dans `CLAUDE.md`.
