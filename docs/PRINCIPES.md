# Principes communs à garder pour les prochains chapitres

Règles données par Kevin et mesures de l'audit du 13 décembre 2026. Elles ne se redemandent pas : un nouveau chapitre les applique d'office. `AGENTS.md` reste la loi courte ; ce fichier en est le détail.

## Cohérence
- Le Chapitre I fait foi : valeurs de jeu, rythme des attaques, rendu, technique. Tout écart est écrit dans `docs/decisions`.
- Ce qui est commun reste dans `shared/`. Une mutualisation supprime les anciennes copies locales ; on ne corrige pas chapitre par chapitre.
- Une planche ne fait pas foi pour les valeurs communes. Le Veilleur se place comme au C1 (échelle 1, pieds sur le sol du décor, x 230). Un audit d'alignement couvre placements, échelles, sol et HUD, pas seulement le code partagé.
- Aucune accélération par difficulté ni par rage. Seule exception : la durée d'un contre suit son animation.
- Rage : elle se relance tant que le boss n'a pas été touché. Une rage déjà validée ne se retouche pas sans Kevin.
- Tenir / relâcher : commun à tous (`LB.HERO_T.release`). Le visuel du sort porte le timing (condensation puis éclatement) ; fatigue 3 / 2,5 / 2 s par difficulté.

## Sorts, rages, contres, rendu
- Un sort vient du boss, un geste = une chose qui arrive. Le joueur doit comprendre vite s'il faut taper, tenir ou relâcher, par l'image et par le son.
- Attaque qui sort du sol : elle s'annonce par un sillon visible ou une pousse qui progresse jusqu'au point d'impact et culmine au coup (on la voit venir), jamais par un surgissement d'un coup (Kevin, 14 déc. 2026).
- Aucune aide ajoutée : pas de halo, d'arc, d'anneau, de repère sur le Veilleur ou sa lanterne. Le signal est porté par le sort lui-même.
- Un contre joli et lisible par sort, dans la DA (ambre = Veilleur). Les rages sont ce qu'on rend spectaculaire.
- L'échec d'un « tenir » est la continuité du sort en cours, jamais un effet ajouté.
- Fluidité (Kevin, 15 déc. 2026, tous les chapitres) : tout doit être fluide et agréable, de l'arrivée du sort au contre.
  - Le dessin réagit au geste du joueur, au moment du geste (heure réelle du blocage ou du relâcher), jamais à l'heure prévue du contact ; il lit l'issue réelle (bloqué, manqué, raté).
  - Un projectile suit un trajet continu (jamais d'échantillons qui sautent) et touche pile à l'impact : il accélère vers le coup, il n'arrive pas avant pour attendre devant le Veilleur.
  - Un coup reçu ne surgit pas sur le Veilleur : il part du point de blocage et glisse jusqu'à lui (≈ 0,14 s), l'impact le suit. Un coup bloqué repart loin de lui.
  - Ce qui annonce le moment d'agir (boule pleine, contact) arrive exactement à l'ouverture de la fenêtre, ni avant ni après.
  - Une tenue garde le temps de recharger : au moins le garde-fou du villageois (1,4 s Normal, 1,5 s Difficile) entre le coup précédent et son contact.
- Rythme (Kevin, 19 déc. 2026, tous les chapitres, `docs/decisions/2026-12-19-c1-dynamique.md`) : un boss n'attend jamais debout.
  - Pauses habitées : entre deux attaques, et entre deux coups d'une même attaque, le boss prépare ou porte le coup (arme, vol, posture). Dessin seul, éteint en glissant avant l'annonce ; des pieds posés ne glissent pas.
  - Temps forts communs (`LB.fx.temps`) : caméra resserrée quand le boss est touché et pendant un cri de rage, gerbe de braises au contre.
  - Pause entre deux attaques en Facile et Normal : 0,8 à 1,4 s (C1, les trois phases). Dynamiser ne touche jamais fenêtres, annonces ni dégâts.
- Parfait et critique (Kevin, 19 déc. 2026, `docs/decisions/2026-12-19-parfait-critique.md`) : ils se voient et s'entendent sans un mot (`LB.parfait`). Un parfait laisse un éclat gardé en l'air ; une série entière en parfaits les envoie frapper le boss une seconde fois (2 PV). Une leçon ne compte jamais comme parfait.
- Tout visuel nouveau : planche validée par Kevin avant le code (un lot par session). Vérifier à l'œil contre le C1, la salle des miroirs C2 et le décor C3 validé.
- Aucun texte d'aide à l'écran. Tout texte en deux langues.

## Performance (ce qui a été mesuré le 13 déc. 2026)
Aucune fuite sur les trois chapitres : tas stable (~5 Mo) après 8 minutes dans un même écran, canvas, intervalles et écouteurs constants. La lenteur d'une fenêtre laissée ouverte venait de ce qui se redessine pour rien. Règles :
1. Une seule boucle `requestAnimationFrame` (`LB.loop`). Rien ne tourne caché ; un menu fermé arrête sa scène et libère ses calques.
2. Pause affichée : la scène est figée (`LB.still`, `shared/js/10-loop.js`). Un nouveau chapitre l'appelle dans sa boucle et le remet à zéro quand le canevas est redimensionné.
3. Calques pré-rendus : créés une fois, libérés quand ils ne servent plus ; jamais de canvas créé dans une boucle d'image.
4. Coût de dessin de référence (Mpx copiés par image, mesuré au bureau) : menu C1 1,3 ; menus C2 et C3 environ 7 à 11 ; combats 5 à 14. Un menu ne doit pas coûter plus que celui du C1 : voir `docs/decisions/2026-12-13-audit-perf.md`.
5. Sons hors de la page, un seul contexte audio, lectures programmées à l'avance, plafond de voix. Les `setInterval` ne sont permanents que pour la musique.
6. Mesurer sans console : `node tests/mem-probe.js ch1|ch2|ch3` (boucles menu/phases), `node tests/soak-probe.js ch3 3 150` (un écran, longue durée), `node tests/pause-still.js` (pause figée). À lancer sur tout nouveau chapitre et à comparer au C1.
7. Budget d'un nouveau chapitre (décidé le 14 déc. 2026, PR 323) : menu et combat proches du C1, soit environ 20 Mo de calques et moins de 3 Mpx recopiés par image (`node tests/draw-cost.js chN menu|1|2|3`). Les couches statiques d'un décor sont fondues et pré-rendues (ciel, puis bandes : tout ce qui est au-dessus des éléments vivants en un seul calque, comme `bandes` dans `42-p3-da.js`) ; seuls les éléments vivants sont redessinés, jamais cinq calques plein cadre par image. Un calque plein cadre n'est créé que s'il sert ; les variantes se construisent à la demande. Tout changement de ce genre se prouve par une comparaison d'images avant/après (`node tests/da3-compare.js`, écart moyen sous 0,05 sur 255).
9. Mémoire des calques (décidé le 21 déc. 2026) : tout lot visuel remesure la mémoire des calques avant fusion (`DPR=2 LOOPS=1 node tests/mem-probe.js all`, Mo de canvas par phase, avant et après) et donne le chiffre dans son rapport. Un calque que le navigateur vide est refait tout seul (`LB.mem.lost`) : tout calque cuit passe par `LB.cacheLayer`, un ensemble `LB.mem` ou `LB.mem.onLost`. Contrôle : `node tests/calques.js [ch1|ch2|ch3|hub]`, lancé par la CI.
8. Calques qui ne servent qu'à un écran (phase, menu, cinématique) : un ensemble `LB.mem` (`shared/js/09-mem.js`), libéré hors de son écran et reconstruit à l'accès (décision du 14 déc. 2026, `docs/decisions/2026-12-14-memoire-calques.md`). Un module garde un accesseur, jamais une référence ; le menu ouvert pendant un combat garde les calques du combat. Preuves : `node tests/mem-ab.js` (empreintes avant/après), `node tests/mem-roundtrip.js` (allers-retours rapides).

## Façon de travailler
- Un lot = une session = une PR ; fil neuf pour le lot suivant. Pas de polling CI.
- Kevin teste sur APK (Redmi Note 13 Pro) : ne jamais lui demander console ni DevTools. Grouper les correctifs visuels avant un build Android.
- Texte, lore, design : proposer avant de modifier. Écrire « conforme » seulement pour un élément réellement comparé.

## Où vit le commun
Détail de l'API : `shared/NOTES.md`. Audit d'octobre archivé : `docs/archive/docs/COMMUN-audit-2026-10-28.md`.

### Où vit le commun (`shared/js/`, collé dans chaque chapitre à la ligne `@shared`)
| Fichier | Rôle |
|---|---|
| `00-lb`, `04-store`, `08-lang` | espace `LB`, clés `lb-…`, langue `_('en','fr')` |
| `09-mem` | calques d'un écran libérés hors de lui (`LB.mem`) |
| `10-loop` | boucle unique `LB.loop`, `LB.still` (scène figée en pause) |
| `12-audio` | contexte audio unique, groupes de sons, musiques en fichiers |
| `14-quality` | lueurs adaptatives, compteur `?fps=1` |
| `16-hero`, `18-boss-diff` | états du Veilleur (`LB.HERO_T`, tenir / relâcher), PV, seuils et rages par difficulté |
| `20-watcher`, `22-da-kit`, `23-fx-kit`, `26-foudre`, `27-impact` | dessin du Veilleur, outils de calques, feu et temps forts (`LB.fx`), foudre, coup porté des contres simples |
| `24-cine`, `28-ui`, `29-parfait`, `30-tuto`, `31-feats` | cinématiques, menu / cartes / pause / HUD / aide visuelle, parfait et critique, tuto, hauts faits |

### Règle
Un besoin commun se code dans `shared/` une fois ; le chapitre qui le reprend supprime sa copie locale. Un besoin qui touche le moteur ou le Veilleur depuis une session de chapitre : l'écrire dans `DEMANDES.md`.
