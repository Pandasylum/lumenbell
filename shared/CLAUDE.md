# Commun à la série (fiche)

Règles : `AGENTS.md`. Journal et table des fichiers : `NOTES.md`. Un changement ici change tous les chapitres.

## Principe
Pas de modules : `shared/js/` (ordre de `parts.txt`) est collé dans l'IIFE de chaque chapitre à la ligne `@shared`. Un seul nom ajouté : `LB`.

## Contenu
- Moteur : `00-lb`, `04-store`, `04-journal` (`LB.journal` : dernières erreurs gardées sur l'appareil ; une erreur avalée par un try/catch s'y inscrit), `05-access` (`LB.access` : accessibilité), `08-lang`, `09-mem` (calques libérés hors écran), `10-loop`, `11-prep` (`LB.prep` : la phase suivante cuite pendant la carte de victoire), `12-audio`, `14-quality`.
- Héros et Veilleur : `16-hero`, `20-watcher`, `20-saut` (`LB.saut`), `20-chute` (`LB.chute` : sa défaite). Difficulté : `18-boss-diff` (PV, seuils, rages). Mains : `19-mains` (`LB.mains`, une seule main, une peau par personnage). Symbole sur un tissu : `19-tisse` (`LB.tisse`).
- DA et ciné : `22-da-kit`, `23-fx-kit` (`LB.fx`, temps forts `LB.fx.temps`), `24-cine`, `25-scene` (`LB.scene` : scènes de phase), `41-scene-musique` (leur musique), `26-foudre`, `27-impact`, `27-grands-contres` (`LB.grands` : contres de rage et d'ultime), `28-esprit` (`LB.esprit` : l'esprit de lumière du Veilleur, et le Veilleur qui le guide), `28-elements` (`LB.elements` : eau, corps éclairé, approche de la vue des grands contres), `29-tenir` (`LB.tenir` : dôme brisé, coup compté, pour tout chapitre neuf ; C2 à C4 ont leur code, mêmes suites, `tests/tenirs.js`), `39-vortex` et `39-flot` (la boule, le souffle qui passe sur le dôme), `27-contre` (`LB.contre` : garde, dôme, arrêts, rayon, corps du Veilleur qui bloque ; appels du jeu inchangés : `LB.drawBlock`, `LB.drawDome`, `LB.domeCrush`, `LB.lanternBeam`, `LB.parfait`), `39-flot` (`LB.flot` : un souffle qui passe par-dessus le dôme), `32-ailes` (`LB.ailes` : décor jusqu'aux bords de l'écran), `33-volume` (`LB.vol` : peinture en volume, calques rognés), `34-menu-scene` (`LB.menuScene` : cadre commun des scènes de menu). UI : `28-ui` (menu, cartes, HUD, frise `LB.cue`), `29-parfait`, `30-tuto`, `31-feats` (hauts faits), `40-cloches` (`LB.cloches` : leurs cloches), `35-charte` (`LB.charte` : aspect des boutons, panneaux et titres), `36-ecran` (`LB.ECRAN_CSS` : menu et combat au PC et au téléphone en paysage ; `LB.consigne` : phrases des leçons), `37-touches` (`LB.touches` : choix des touches), `38-affichage` (`LB.affichage` : plein écran ; `LB.liste` : menu déroulant de réglage), `39-manette` (`LB.manette`).
- `sounds/` : tous les sons du jeu (un seul dossier, sans doublon) ; chaque chapitre liste les siens dans `chapter.json`. `css/`, `svg/` : coque commune.

## Tests
Calque pré-rendu ajouté ou déplacé : `tests/calques.js` (vide tous les calques, vérifie qu'ils reviennent). Les chapitres (`smoke.js ch1`, `smoke.js ch2`, `ch3-p1/p2/p3.js`, `ch4-p1/p2/p3.js`) + `tests/keys.js` + `tests/audio.js` ; PV et rages : `tests/boss-diff-static.js`.

## Pièges
- Tout fichier de `shared/js/` doit figurer dans `parts.txt`.
- Un son de `shared/sounds/` ne part que dans les chapitres dont `chapter.json` (`sounds`) le liste ; groupe `commun` = toujours chargé.
- Calque : `LB.cacheLayer` ou `LB.ailes.layer` (réparé d'office si le téléphone le vide), sinon un ensemble `LB.mem`, sinon `LB.mem.onLost`. Dessin fait à partir de grands calques de travail : `{jet:true}` + `onLost`, sinon la recette les garde en mémoire.
- Régénérer `site/` après changement.
