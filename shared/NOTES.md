# Commun à la série (notes du dossier)

Version compressée le 29 novembre 2026 ; copie intégrale : `docs/archive/notes/shared-NOTES-2026-11-29.md`. Les décisions datées sont dans `docs/decisions/` (index dans `DECISIONS.md`).

## Principe
- Pas de modules JS. Les morceaux de `shared/js/`, dans l'ordre de `shared/parts.txt`, sont collés par `build/assemble.py` à la ligne `@shared` du `src/parts.txt` de chaque chapitre, **dans l'IIFE du chapitre**, juste après `js/00-open.js`. Un seul nom ajouté à la portée du chapitre : `LB`.
- Le chapitre appelle `LB.setup({…})` en tête (`js/02-core.js`), **avant toute lecture de clé ou de texte**.
- Un changement ici change tous les chapitres : `python3 build/build_site.py`, commit de `site/`, tests de `shared/CLAUDE.md`.

## Contenu
| Fichier | Contenu |
|---|---|
| `js/00-lb.js` | `const LB={}` ; `LB.FONT` (`display` : Alegreya SC, `body` : Alegreya Sans, piles de repli des canvas) ; `LB.coarse`, `LB.dpr` (plafond tactile `LB.DPR_COARSE_MAX`), `LB.$`, `LB.cacheLayer(w,h,draw,{k,y0,round})` |
| `js/04-journal.js` | `LB.journal.note/liste/vide/texte` (clé `lb-journal`, 20 lignes) |
| `js/04-store.js` | `LB.COMMON`, `LB.OLD_KEYS`, `LB.key(nom)`, `LB.store.get/set`, `LB.endSeen()`, `LB.setup({id, old, oldPrefix})` |
| `js/08-lang.js` | `LB.LANGS` (EN, FR), `LB.lang.cur/init/set`, `LB._(en, fr)` |
| `js/10-loop.js` | `LB.LOOP_T`, `LB.loop` (`add(fn)`, `remove(id)`, `hz`, `capped`) : l'unique `requestAnimationFrame` de la série ; au plus une image toutes les 10,5 ms quand l’écran mesure 100 Hz ou plus (60 par seconde à 120 Hz), fréquence native sinon ; chaque abonné calcule son dt (aucune logique par image) |
| `js/11-prep.js` | `LB.PREP_T`, `LB.prep` (`lance(écran, tâches)`, `point`, `sans`, `toile`, `actif`) : la phase suivante se cuit un peu par image pendant la carte de victoire ; rien en mémoire réduite |
| `js/12-audio.js` | `LB.audio` : contexte unique, réglages Son / Musique, suspension en arrière-plan, fichiers son (`play`, `add`), groupes |
| `js/14-quality.js` | `LB.QUALITY_T`, `LB.quality` (`attach(ctx)`, `watch(ms, paused)`, `level`) : qualité adaptative des lueurs, mêmes seuils dans les deux chapitres ; `LB.FPS_T`, `LB.fps` (compteur, seulement avec `?fps=1`) |
| `js/16-hero.js` | `LB.HERO_T`, `LB.HERO_DIFF`, `LB.diff` (`apply`, `use`, `cur`), `LB.hero`, `LB.drawRecoveryBar`, `LB.DENY_COL` |
| `js/20-watcher.js` | `LB.WATCHER_T`, `LB.WATCHER_POSES`, `LB.drawWatcher`, `drawWatcherBody`, `drawLantern`, `drawScepter`, `lanternBeam`, `drawBlock`, `watcherLanternCol`, `WATCHER_SIL`, `drawWatcherSil` |
| `js/24-cine.js` | `LB.CINE_T`, `LB.CINE_CSS`, `LB.cine`, `LB.TITLE_T`, `LB.title`, `LB.rgba`, `LB.CH_COL`, `LB.BRAND`, `LB.NEXT_T`, `LB.nextCard` |
| `js/28-ui.js` | `LB.MENU_T`, `LB.UI_CSS`, `LB.tx`, `LB.menu`, `LB.card`, `LB.pause`, `LB.motion`, `LB.hubEnd`, `LB.input`, `LB.hud`, `LB.help`, `LB.helpOffer`, `LB.CUE_T`, `LB.cue`, `LB.settings` / `LB.SETTINGS_T`, `LB.HUB`, `LB.fromHub`, `LB.toHub`, `LB.VERSION` |
| `js/31-feats.js` | `LB.FEATS`, `LB.feats.unlock(id)`, `.add(compteur,n)`, `.state()`, `.gesture(geste)`, `.toast(id)`, `.busy`, `.tours(n)` (chapitres ouverts), `.pause(oui)`, `.liste() .lit() .rang() .paliers() .titre() .avance() .compte() .sonne()` : hauts faits (table des textes, conditions, état `lb-feats`, cloche en combat) ; son commun `shared/sounds/haut-fait.mp3` |
| `js/40-cloches.js` | `LB.cloches` : `sprite(f,{on,nue,pal,neige,k,jet})`, `pose(c,sp,x,y,s,ang,rel)`, `PG` (couleurs par page) : les cloches des hauts faits, en volume, gravure comprise |
| `js/18-boss-diff.js` | `LB.BOSS_DIFF` (PV et seuils des boss), `LB.BOSS_OVERRIDE`, `LB.BOSS_RULES`, `LB.rageState`, `LB.healFor` (règles de `CLAUDE.md` « Difficulté et chapitres ») |
| `css/gate.css` | Source unique de l'écran de démarrage et du voile de premier rendu : injecté par `build/assemble.py` (`@gate`, `@gate-js`) ; ne jamais recopier ces règles à la main (le build échoue) |
| `svg/watcher-menu.svg` | Silhouette du Veilleur des menus (hors `parts.txt` : ligne `@svg watcher-menu.svg <encre>`, `{ink}` = encre du décor) |

## Clés de sauvegarde
- `LB.key('lang'|'snd'|'mus'|'help')` → `lb-lang`, `lb-snd`, `lb-mus`, `lb-help` (communes) ; tout autre nom → `lb-<id>-<nom>` (`lb-ch1-intro`, `lb-ch2-unl`…).
- Lecture : la nouvelle clé, sinon les anciennes dans l'ordre : `LB.OLD_KEYS` (`lb-lang` ← `pn-lang`, `eb-lang` ; `lb-snd` ← `db-optSnd` ; `lb-mus` ← `db-optMus` ; `lb-help` ← `db-optHelp`), puis `old` du chapitre, puis `oldPrefix` ; la première trouvée est recopiée. **Les anciennes clés ne sont jamais effacées ni écrites.** `LB.setup` migre tout au démarrage, puis fixe la langue.

| Chapitre | `id` | `old` | `oldPrefix` |
|---|---|---|---|
| I | `ch1` | `lb-ch1-intro` ← `eb-intro`, `lb-ch1-end` ← `eb-end` | `lb-ch1-best-` ← `eb-best-` |
| II | `ch2` | `lb-ch2-unl` ← `db-unl` | `lb-ch2-best-` ← `db-best-` |

## Langue
- Choix mémorisé (`lb-lang`), sinon langue de l'appareil (`navigator.languages[0]` en « fr » → français), sinon anglais. Le chapitre lit `LB.lang.cur`, appelle `LB.lang.set(l)` au clic d'un bouton de langue, puis son `applyLang()`. `const _=LB._;` en tête du chapitre.

## Audio (`LB.audio`)
- **Un seul `AudioContext`** (`LB.audio.ctx`, créé par `ensure()` au premier geste ou premier son, recréé s'il est fermé, `latencyHint:'playback'` : `interactive` craquait sur téléphone). Chaîne : sources → bus `sfx` / `mus` → `master` → sortie. `LB.audio.dest` = sortie brute. Les chapitres n'ont ni `AudioContext` ni `.destination` (`tests/audio.js`).
- **Niveaux par chapitre** : `LB.setup({…, audio:{master,sfx,mus}})`, 1 par défaut (valeurs : `02-core.js` de chaque chapitre). Son coupé → bus `sfx` à 0 ; Musique coupée → bus `mus` à 0.
- **Aucun son fabriqué** (22 déc.) : `tone`, `noise` et le bruit blanc sont retirés, tout son est un fichier ; un fichier absent ou pas encore décodé se tait. Les bruitages se décodent à 24 kHz (`BRUIT_HZ` : moitié moins de mémoire, rien au-dessus de 8 kHz dans les fichiers), les musiques à la fréquence de l'appareil.
- **Réglages** : `LB.audio.sound` / `music` lus par `LB.store` ; `setSound(on)` / `setMusic(on)` les écrivent, règlent les bus, relancent le contexte (seules fonctions appelées par les cases).
- **Arrière-plan** : `visibilitychange`, `pagehide` / `pageshow`, `blur` / `focus` suspendent puis relancent ; en arrière-plan ni son ni geste ne relance. Premier geste (`click`, `pointerup`, `mousedown`, `touchend`, `keydown`) : crée / relance le contexte, joue un son muet d'amorçage (iOS). Si la page est visible, `ensure()` remet le drapeau d'arrière-plan à faux.
- `LB.audio.now()`, `.state`, `.bg`, `.stat` (`made`, `file`, `dec`, `free`, `pack`) pour les tests.
- **Fichiers son** : `.mp3` **mono** dans `shared/sounds/` et `chapters/<id>/sounds/` (chapitre prioritaire à nom égal) ; nom = fichier sans `.mp3`, en `a-z 0-9 _ -` ; stéréo ou illisible : le build échoue ; ≈ 10,7 Ko par seconde à 64 kbps mono.
  - `LB.audio.play(nom, o)` : `o.vol` (1), `o.bus` (`'sfx'`, `'mus'` ou nœud ; un nœud ne suit que l'arrière-plan), `o.when`, `o.rate` (2 = octave plus haut), `o.loop`, `o.loopStart` / `o.loopEnd` (s ; `loopEnd` négatif = depuis la fin). Renvoie `{stop(when)}` (fondu 15 ms) ou `null` (nom absent, pas encore décodé, illisible, bus coupé, arrière-plan).
  - Décodage une fois, au premier geste (ou à `add`) ; cache vidé si le contexte est recréé. `add(nom, base64|ArrayBuffer)`, `has(nom)`, `names()`.
  - Outils communs (C1 et C2) : `LB.audio.limiter()` → `fire(clé, écart)` (écart minimal par son, au plus 6 départs en 0,1 s) ; `LB.audio.tours(tr, nom, P, avance)` (musique en fichier, un tour par période, sans `loop`) ; `LB.audio.sceneIf(scène, avance)` (`scene()` seulement au changement).
  - `LB.audio.prime()` : décode sans geste dans la page ; depuis le hub (`LB.fromHub`), `LB.menu.mount` l'appelle au lieu de `ensure()` seul.
- **Groupes de sons** : sans groupe déclaré, tout est décodé au premier geste. `group(nom, motifs)` (nom exact ou préfixe en `*`), `common(motifs)` (toujours gardé ; un son hors de tout groupe aussi), `scene(courante, enAvance)` (libère les tampons des autres ; le fichier brut reste), `preload(groupes)`, `groups()`, `loaded()`, `ungroup()`. Un son pas encore décodé reste muet (jamais en retard) ; un décodage dont la scène a changé est jeté ; un son `add` suit la scène courante. Appeler `preload` / `scene(…, suivante)` assez tôt (début de la scène précédente).
- **Sons hors de la page** (`engine/sons-hors-page`) : sources `sounds/<groupe>/*.js` générés ; les `.mp3` à la racine de `sounds/` forment le groupe `commun` (nom réservé). Un seul niveau de sous-dossier ; même nom dans deux groupes, nom hors `a-z 0-9 _ -`, mp3 stéréo : le build échoue ; dans un même groupe, `shared/` puis le chapitre (le chapitre l'emporte).
  - Build : `build/build_chapter.py` écrit `<sortie>/sounds/<groupe>.js` (`(window.LB_SNDG=window.LB_SNDG||{})["groupe"]={…};`) et met `window.LB_PACKS=[…]` en tête du script de la page. Aucun son : sortie identique (Chapitre II). `build/build_site.py` recopie dans `site/chN/sounds/`, supprime les fichiers non produits, les met dans `build/out/lumenbell-site.zip` et dans l'empreinte ; l'APK copie `site/` en entier (`android.yml`) ; balise script relative, CSP `script-src 'self'` suffisante, hors ligne. Le hub garde ses sons dans la page (`window.LB_SND`).
  - Moteur : `commun` chargé dès le départ ; `scene` / `preload` demandent les `<script src="sounds/<groupe>.js">` ; `pack(g)`, `packs()` = `{groupe: 'loading'|'ok'|'fail'}`. Fichier absent ou illisible → groupe `fail`, sons muets, un nouvel appel le redemande.
  - Chapitre I et Chapitre II : scènes `menu`, `intro`, `phase1`, `phase2`, `phase3`, `outro` (voir `chapters/ch1-ember-bridge/NOTES.md`). Test : `tests/audio.js`.

## Veilleur (`LB.hero`)
- **Une seule machine** pour les trois phases des deux chapitres : `ready` → `act` → `recover` → `ready`, `hurt`, `deny` (appui refusé, 0,25 s). Un appui n'agit qu'en `ready` ; pendant l'action ou la récupération il ne fait que poser `deny`. L'attaque est jugée à l'impact (`stops`) : arrêtée si le Veilleur est en action ou dans la grâce de sa récupération, ce qui le renvoie à `ready` (`stopped`).
- **Gestes** (`LB.HERO_T`) : `block` (grâce 0,06 s), `dodge` (0,05 s), `hold` (0,06 s ; garde tenue tant que le bouton l'est, endurance `drain` / `regen`, `broken` 0,9 s). Action 0,333 s × `m`, récupération 0,7 s × `rm`, parfait 0,13 s partout. `LB.HERO_DIFF` : `easy` {6 PV, m 2, rm 0,72}, `normal` {4, 1}, `hard` {3, 0,75, rm 1,2}, `trial` {4 PV, rendus en entier à chaque phase}. Phases : Chapitre I = `block`, `dodge`, `block` ; Chapitre II = `dodge`, `block`, `hold`.
- **Difficulté** : `LB.diff.apply(nom, difficultéDuChapitre)` fusionne (une fois pour chaque entrée de `DIFFS` ; l'Épreuve prend la base de Normal ou de Difficile) ; `LB.diff.use(d)` fixe celle que lit `LB.hero` (`applyDiff` au Chapitre I, `fresh` au Chapitre II).
- **Réglages d'attaque** (jamais dans le Veilleur) : `stops(p, {win, grace, graceAdd})`, `hurt(p, écart, {dur, min, g})`.
- **Dessin** laissé aux chapitres : lanterne rouge `LB.DENY_COL` quand `p.deny > 0` ; `LB.drawRecoveryBar(ctx, x, y_pieds, p)` seulement pendant `recover` et si « Aide » est cochée. Les chapitres lisent `p.s`, `p.t`, `p.rd`, `p.rk`, `p.deny`, `p.stam`. Un état d'animation propre au chapitre (prise, riposte, coup de lanterne, mort `down`) n'est pas dans `LB.hero`.

## Veilleur dessiné (`LB.drawWatcher`)
- Un seul Veilleur pour la série (celui du Chapitre I). Repère : pieds à l'origine, x vers l'adversaire ; épaule (23, −78).
- `LB.drawWatcher(ctx, x, y, pose, t, opt)` ; `t` = horloge du chapitre ; `opt.k` = avancement (0 à 1). Poses (`LB.WATCHER_POSES`) : `idle`, `block`, `dodgeSide`, `dodgeDown`, `hold`, `raise`, `hurt`, `down`, `cast`, `counter`, `victory`, `fall`, `walk` ; poses orbe, élan, bague, halo exposées. **Tout champ de `opt` remplace la pose** (`dx`, `dy`, `rot`, `rot2`, `sx`, `sy`, `scale`, `body`, `shoulder`, `armR`, `hand`, sceptre : `staff` [talon, lanterne] ou `sa` + `L` ou `staffA` ; `glow`, `lanternCol`, `lamp`, `aura`, `beam`, `white`, `fl`, `breath`, `staffAlpha`, `inFrame`). Renvoie `{lx, ly}` (centre de la lanterne).
- **Respiration** (`LB.WATCHER_T.breath`) : par défaut pour `idle` seulement ; `opt.breath` force ou coupe.
- **Lanterne** : `glow` (0 à 1), `lamp` (cinématique, 1 = intacte), `LB.watcherLanternCol(p, lit)` : rouge pendant `deny`, allumée, ambre en récupération, repos. Couleurs dans `LB.WATCHER_T.lantern` : jaune neutre au repos, tirs jaune-blanc à cœur `#fffaee` (ne pas les changer sans demande) ; bouclier, dôme de garde et barres d'aide restent bleus.
- **Bouclier** `LB.drawBlock(ctx, x, y, t, act, {plain})` ; **silhouettes** `opt.flat`, `opt.ink`, `LB.drawWatcherSil(ctx, encre, {sway, k, r, s})`, `svg/watcher-menu.svg`.
- **Piège** : le dessin ne doit jamais tirer `Math.random` (bots et captures comptent sur la graine).

## Cinématiques (`LB.cine`, `LB.title`)
- **Un seul cadre** pour intro et outro : canvas 960 × 540 plein écran (`#cine`, `#cineC`), légende HTML (`#cineCap`), bouton « Passer › » (`#cineSkip`). Boîte et style (`LB.CINE_CSS`) créés par `LB.cine.mount()` au premier `create`.
- `LB.cine.create({key, scenes, onStart, onTick, onEnd})` → `{play(done), replay(done), seen(), playing(), skip(), step(dt, dessiner)}`. Cartons `{d, en, fr, draw}` ; `txt()` peut rendre le texte déjà traduit (Chapitre II : `_()` dans le chapitre, relu par `tests/texts.js`) ; `col` teinte la légende ; `enter(st)` au début ; `cue:[[p, fn]]` une fois quand l'avancement dépasse `p`. `draw(p, t, lt, st, cx)`.
- **`LB.CINE_T`** : fondu au noir 0,8 s à chaque bout ; légende 0,5 s après le début, en 0,6 s ; carton 6 s minimum ; pas borné à 0,1 s ; touches Échap, Entrée, Espace. Durées dans la table du chapitre (Chapitre I `SC[i].d` ; Chapitre II `CINE_D`).
- **Drapeau** : `key` → `LB.key(key)` (`lb-ch1-intro`, `lb-ch2-intro`), écrit à la fin ou au passage ; `play` ne le lit pas (le chapitre décide avec `seen()`) ; sans `key` (outros) : aucun drapeau. Depuis le hub, la vraie fin n'enchaîne l'outro qu'une fois (`lb-chN-outro`).
- **Clavier** : un seul `keydown` en capture sur `window` ; pendant la lecture il avale toutes les touches sauf Échap, Entrée, Espace. **Horloge** : `requestAnimationFrame` du module ; `LB.cine.manual = true` (copies de test) : `LB.cine.step(dt, dessiner)` fait avancer.
- **`LB.title(ctx, t, t0, {col, sub})`** (`LB.TITLE_T`) : « LUMEN » couleur du chapitre + « BELL » crème, 96 px, halo (opacité 0,85, flou 30), espacement 4 ; ligne du chapitre Big Shoulders 26 px (opacité 0,88), capitales ; apparition 1,75 s ; ligne de base du nom y = 118, du chapitre y = 160 (plus bas si les boîtes l'exigent, 8 unités d'écart minimum) ; nom réduit s'il dépasse 840 unités.
- **Couleur du titre** : `LB.BRAND.bell` (crème) est la seule source (`TITLE_T.cream` et `NEXT_T.cream` n'existent plus) ; lue par le titre d'intro, le carton « à suivre » et le menu (`<h2><span>Lumen</span><i>bell</i></h2>`) ; ne pas écrire le crème en dur (garde dans `tests/cine.js`). `LB.BRAND.lantern` : jaune lanterne du hub. Nom affiché « LumenBell » (B majuscule), menu en capitales « LUMENBELL ».
- Le Chapitre I passe ses scènes, sons (`cue`, `enter`) et durées. Le Chapitre II dessine ses plans dans le canvas du module (`cineScene`, `74-flow.js` : `ctx` échangé le temps du dessin ; `gt` calé sur le module seulement quand la boucle du jeu est arrêtée).
- **Carte « à suivre »** : `LB.nextCard(ctx, s, {n, name, col, decor})` (« LUMENBELL · CHAPITRE N+1 », réglages `LB.NEXT_T`) ; couleurs dans `LB.CH_COL` (aucune valeur en dur dans les chapitres). Chapitre I : carte de fin teintée turquoise ; Chapitre II : dernier carton de l'épilogue.

## Cadre commun : menu, cartes, pause, entrées, HUD, aide (`js/28-ui.js`)
- **Table `CHAPTER`** (une par chapitre ; `docs/archive/docs/COMMUN-audit-2026-10-28.md` § 3.1) : `n`, `id`, `title`, `color`, `color2`, `rgb`, `menu` {`bg`, `glowA`, `titleA`, `particles` : `embers` / `spray`, `t`}, `trial` {`name`}, `player`, `boss`, facultatifs `tag`, `how`, `help.offer` ; fonctions `trialOpen()`, `endSeen()`, `best(n)`, `fmt(t)`. Un texte est une fonction qui rend la chaîne traduite (`_()`, relue par `extract_texts.py` et `ch2-texts.js`) ou `{en, fr}` (`LB.tx`). `CHAPTER.next` (`{n, title, open?}`) retiré des deux chapitres, plus lu (couleur du lien suivant dérivée de `LB.CH_COL`).
- **Fixe pour toute la série** : `LB.TRIAL_RULES` (note de l'Épreuve) ; `LB.VERSION` (affichée « v… » sous les difficultés) ; `LB.MENU_T` : `cardW` (`min(94vw, 580px)`), `nextW`, `nextFs`, `btnFs`, `raiseMinH` (700), `tinyH` (340), `tagH` (42), `howH` (18), `btnH` (44), `btnHLow` (34), `raise` (−9vh), `raiseLow` (−4vh), `glow` 3,2 s, `glowMin` (0,55 ; Chapitre II 0,5), `blink` 5 s, `top`, `back`, `embers` (26, 5 + 7 s, avance 10 s, 2 + 3 px, dérive 160 px, montée −80vh), `spray` (34, 7 + 8 s, avance 12 s, 1,5 + 2,5 px, dérive 120 px, montée −45vh). Test : `tests/menu-layout.js`.
- **`LB.menu.mount(CHAPTER, {onDiff, onIntro, onOutro, onResume, onLang, onStart})`** : la page ne garde que `<div class="ov menu" id="menu" hidden>` et sa scène SVG (`.mscene`) ; le module ajoute particules (`#mEmbers` / `#mSnow`, `Math.random` tiré à l'appel : appeler `mount` là où le chapitre créait ses particules), « ▶ Intro », « ▶ Outro » (si `endSeen()`), langues `#langs`, puis `.mcard` (`h2` « **Lumen**bell », `#mEye`, `.tag`, `#mResume`, `#mphM` (Facile, Normal, Difficile, Épreuve), `#mphT`, `#trialNote`, `.how`, `.ver`, `.mfoot`). Épreuve verrouillée (`trialOpen()` faux) : « 🔒 », « À débloquer ». `update()` : records, verrou, « ▶ Outro ». `show(reprendre)` : focus sur Reprendre ou Normal. Depuis le hub : écran de démarrage masqué, `LB.audio.prime()` puis `onStart` ; `#mHub` (« Retour ») seulement depuis le hub.
- **Textes communs** (dans `28-ui.js`) : sous-titres Facile « Respire », Normal « À la loyale », Difficile « Sans pitié », Épreuve « Challenge ultime » (anglais provisoire Breathe, Fair and square, No mercy, Ultimate challenge, à valider) ; Retour, Reprendre, plein écran retiré. Propre au chapitre : nom de l'Épreuve, note, ligne du chapitre.
- **Style** : `LB.UI_CSS(CHAPTER)` ajouté au `<head>` après le style de la page ; zones sûres `env(safe-area-inset-*)` ; les animations propres à une scène restent dans la page du chapitre.
- **`LB.card`** (`mount`, `show(o)`, `hide`, `visible`, `go`, `setGo`, `el`) : `{eye, title, stats, table, desc, how, go, onGo, onMenu, go2, onGo2, clear}` ; couleurs `--chc`, `--chc2`, `--chr` ; focus sur `#go`. Carte de défaite / de fin communes : `onMenu` au lieu de `go2` « Menu » ; `LB.hubEnd(o, n, trial)` : dernière carte d'une vraie fin depuis le hub, hors Épreuve (« Chapitres »). **`LB.pause`** (`mount`, `bind({onResume, onMenu})`, `show`, `hide`, `visible`, `resume`) ; « Menu » ouvre directement « Quitter le combat ? ».
- **`LB.settings` / `LB.SETTINGS_T`** : roue de réglages du menu (Musique, Bruitages, Aide visuelle) ; plus de cases dans les chapitres.
- **`LB.input.bind({press, release, pause, retry, skip})`** : action = Espace, flèche haut, w / W, z / Z, `pointerdown` sur `#c` ou `#ward` ; relâchement = touche relâchée, `pointerup` / `pointercancel` / perte de capture, `blur` ; P / Échap = `pause()` ; R = `retry()` ; Entrée / Espace reprend la pause, lance Normal au menu, presse le bouton principal d'une carte ; écran de démarrage et case focalisée : rien ; `skip(e)` vrai si le chapitre prend la touche. Une touche maintenue n'agit pas.
- **`LB.hud`** : `pips`, `player(n, max)`, `boss(n, max, repères)`, `marks(rages, final)` (`final` = 1 par défaut, `null` sans dernier assaut), `set({boss, player, head, ward})`, `track(n, {trial, unl})` (frise masquée en Épreuve ; phases au-delà de `unl` fermées).
- **`LB.help`** (`mount`, `on`, `use(d)`, `defeat(facile)`, `enable`) : décochée par défaut (`lb-help`) ; **verrouillée (Off, `lb-help` intact, aucun repère) en Difficile et en Épreuve** ; `defeat` vrai à la 3ᵉ défaite en Facile sans aide. **`LB.cue(ctx, {x, y, cx, cy, r, tt, act, easy})`** : barre en Normal / Difficile (`LB.CUE_T.lead`), cercle en Facile ; `LB.cue.ring`.
- **`LB.motion`** : mouvement réduit = préférence du système seule ; classe `.lb-rm` sur `<html>` (règles en `.lb-rm …`, jamais `@media (prefers-reduced-motion)`) ; `LB.motion.reduced()`.
- **Verrou de défilement** : html/body `overflow:hidden`, `overscroll-behavior:none`, `touch-action:none`, `position:fixed`, `100dvh` (hub et chapitres) ; panneaux défilants (`.ov`, `.hsbox`) en `contain` + `pan-y`. Contrepartie à valider : en portrait très petit, un chapitre plus haut que l'écran est rogné.
- `LB.gate` retiré le 5 novembre 2026 (chapitres sans écran « Commencer » ; le hub garde son `#gate`). `LB.fs` (plein écran) retiré le 2 novembre.

## Hub (`site/NOTES.md` pour le détail)
`LB.HUB` (chemins et paramètres), `LB.fromHub`, `LB.toHub(n)`, `LB.hubIcon()` / `LB.HUB_ICON`. Fond sonore du hub : variante c « nébuleuse » (`HUB_T.bed`). Tests : `tests/hub.js`, `tests/hub-site.js` (job CI « Hub »).

## Tests
- `tests/menu-layout.js`, `menu-title.js`, `trial.js`, `input.js`, `help.js`, `announce.js` : menu et écran de démarrage, Épreuve, entrées, aide, aucun mot d'annonce (les deux chapitres).
- `tests/audio.js` (CI) : contexte unique sur les deux chapitres, suspension / reprise, bruitages, musiques, réglages `lb-snd` / `lb-mus`, fichiers son (`tests/fixtures/audio-test-bip.mp3`, jamais intégré), groupes ; `errs []` attendu.
- `tests/keys.js` (CI) : clés communes et migration, langue par défaut, clés `eb-…`, aide mémorisée, écriture dans les seules `lb-…`.
- `tests/title.js` (titre de fin d'intro, de 360 px au bureau ; la CI le lance sans argument pour les deux chapitres), `tests/cine.js` (touches de passage, drapeau, outro sans drapeau, rejeu, garde `LB.BRAND`).
- `tests/visual-shots.js` (jamais par défaut ; `--poses`, `--no-breath`, `--cine`, `--hub`) ; `tests/ch1-bot.js` (bots du Chapitre I).

## Journal

- 18 déc. 2026 : habit du Veilleur validé (docs/decisions/2026-12-18-hub-revu-vfx.md) appliqué dans `shared/js/20-watcher.js` : tracés B9 (mant, mantLit, hem, tab, tabSh, fold, buckle) et teintes PAL.n ; ornements de laiton (B9.tabEdge, tabChev, robeHem, clasp ; PAL.n.orn…) tracés seulement en palette nuit (PAL.n, PAL.f), jamais en blanc ni en silhouette (flat). Tête (hood, trim, visor) intacte.
- 2026-12-18 · Coup reçu (PR 376, demande de Kevin) : plus de tassement (`anim.hurt.sy` 0, `damp` 11, pose `hurt` sy 1). Recul, buste, cape et lanterne gardés.
- 19 déc. 2026 · `LB.fx.temps()` (`23-fx-kit.js`) : temps forts communs (caméra resserrée au coup et au cri de rage, gerbe de braises) ; réglages `LB.fx.TEMPS` ; branché au C1 (`DYN.cam`), à brancher au C2 et au C3.
- 19 déc. 2026 · `LB.parfait` (`29-parfait.js`) : parfait et critique lisibles (étoile à rayons, éclats gardés, second coup du critique) ; un chapitre appelle `init` une fois, `arret` à chaque arrêt réussi, `fin` si la série casse, `contre(crit)` au coup porté, `draw(c)` après les personnages, `reset` à chaque phase. `LB.hud.boss` retarde la seconde case d'un critique (`LB.parfait.hud`). `LB.fx.temps().tape(k)` : resserrement sans gerbe ; `LB.fx_tf` = les temps forts de la page.
- 19 déc. 2026 · `LB.LAND_T` / `LB.LAND_CSS` (`28-ui.js`) : paysage bas, arène 16:9 entière sur toute la hauteur (`--aw`), vies et phases posées dessus (centres en part de `--aw`), Menu en haut à droite, ligne Pause/Réessayer cachée (`#mRetry` dans `LB.menu`), bouton d'action rond taillé. Toute nouvelle pièce de l'écran de combat doit y trouver sa place.
- 20 déc. 2026 · `LB.ailes` (`32-ailes.js`) : paysage bas, le canvas de l'arène s'élargit à tout l'écran (X unités par côté, fixé au chargement). Chaque chapitre construit ses calques de décor pleine largeur avec `LB.ailes.layer` et prolonge vraiment son dessin de `XL` à `XR` (pas de miroir : refusé par Kevin). Les calques se posent comme avant (`drawImage(c,0,0,W,H)` ou par morceaux), la correspondance est faite par un patch de `drawImage`. Aplats pleine largeur et vignette couvrent les ailes ; `#c` rend toujours la taille de l'arène au chapitre. Copie du canvas sur lui-même : `LB.ailes.rw(c)` (largeur réelle) et `LB.ailes.E` (ailes de l'écran). X = 0 hors paysage bas : dessin inchangé.
- 20 déc. 2026 · `LB.cine` (`24-cine.js`) : paysage bas, canvas de ciné élargi de E unités par côté (`LB.cine.wing()`), image pleine hauteur, ailes = bord reflété et assombri (`CINE_T.land`), vignette étirée (`LB.da.vign`), légende posée sur le bas de l'image. Hors paysage bas : inchangé.
- 20 déc. 2026 · `LB.audio` : teinte par chapitre (`LB.setup({audio:{teinte:{grave,aigu,lp}}})`) : bus sfx → étagères → passe-bas → compresseur doux (`TEINTE_COMP`) → master ; sans teinte (hub), lien direct. Fichiers fondus hors ligne par `tools/son/fonte/fonte.py`.
- 20 déc. 2026 · `LB.cine` v2 (`24-cine.js`, `22-da-kit.js`) : plus de reflet. En paysage bas, les aplats pleins cadre et la vignette de chapitre (image à centre transparent) sont élargis aux ailes ; `stars`, `ridge`, `mist` du kit prolongent le décor (`LB.cine.wing()`) ; un fond étiré assombri ne comble que le vide.
- 20 déc. 2026 · `LB.audio.play(...).stop(quand, fondu)` : constante de fondu en option ; `LB.feats` : un coup de cloche court par balancement (`FT.ring`).

- 20 déc. soir : aide visuelle proposée à la 3e défaite en Normal (LB.HELP_AFTER), à chaque défaite en Facile ; bouton centré ; réglage Volume (25/50/75/100 %, lb-vol) dans la roue des chapitres et du hub.
- 21 déc. 2026 · `LB.mem` : réparation commune des calques vidés par le navigateur (`repair`). Un calque de `LB.cacheLayer` garde sa recette et est redessiné sur place ; un cache hors ensemble se déclare par `LB.mem.onLost(fn)` ; `{jet:true}` pour un calque de travail. Avant : décor et boss du C2 P1, décor du C3 P2 et lueurs du C1 restaient vides. Mémoire des calques inchangée (mem-probe avant et après). Contrôle : `tests/calques.js`.

## 21 déc. 2026 · Refonte, lot 1
`22-da-kit.js` : `LB.da.matiere`, `cumulus`, `banc`, `nappe`. `23-fx-kit.js` : `LB.fx.jet`, `langue`, `ruban`, `trainee`, `filet`, sans tableau créé par image ; `LB.lowMem` coupe fumée et langues détachées.
`20-watcher.js` : Veilleur redessiné (articulé, cape simulée dans la mémoire de l'appel, `id` ou position). Options ajoutées : `vit`, `far` (bras du fond au bâton), `dos` ; retirées : `flat`, `white`, `staffAlpha`, `shoulder`, `armR`. `body` réduit le Veilleur entier, prise de la pose comprise.

## 21 déc. 2026 · Refonte, hub et menus
`33-volume.js` : `LB.vol` (peinture en volume ; `decoupe`, `visible`, `serre`, `pose` : les parties vides ou cachées d'un calque ne sont jamais dessinées). `33-tour5.js` : `LB.vol.tour5`, la tour V (C4, C5). `33-lointains.js` : crêtes, nuées, mer de nuages, plaine grise. `34-menu-scene.js` : `LB.menuScene(id, A => scène)`, réglages `LB.MENU_SCENE_T` ; scène `{build, libere, draw}` ou `{build, libere, lent, vif}` (le `lent` est repeint par bandes). Calques rendus 3 s après la fermeture, image fixe en mouvement réduit. `max` : prolongement que le décor sait couvrir (menu C1 : `LB.ailes.X`, 0 sur ordinateur ou téléphone chargé en portrait) ; sans lui, bandes noires sur les côtés en écran large. Piège : `drawImage` à 9 arguments sur un calque `LB.ailes` ajoute seul la marge gauche (`LB.vol` s'en charge). Décision `docs/decisions/2026-12-21-hub-menus.md`.

## 21 déc. 2026 · Charte des boutons et des textes
`35-charte.js` : `LB.CHARTE_CSS()` ajoutée en fin de `LB.FRAME_CSS` (préfixe `:root `, donc plus forte que les règles d'avant), `LB.charte` (`pose` : trois textures neutres `--ch-tx`, `--ch-tl`, `--ch-tp` ; `titre` : grain et lueur sur un titre HTML ; `lettres`, `filet`, `ligne`, `legende` : canvas des cinés). `24-cine.js` : `LB.CLOCHE` (cloche séparée du filet), `LB.nomPhase`. Nouveau bouton ou panneau : réutiliser les classes d'aujourd'hui, la charte s'applique seule.

## 22 déc. 2026 · Effets peints
`23-fx-kit.js` : `onde`, `brisure`, `orage`, `eclair`, `gerbe`, `etoile`, `virgule`, `lames`, `foyer`, `coulee`, `goutte`, `manteau` (nappe de lave sur un corps), `eclabousse`. `26-foudre.js` réécrit avec elles (même interface, départ `d` en plus) ; `27-impact.js` et le halo du Veilleur (`20-watcher.js`) aussi.
- 22 déc. 2026 · `12-audio.js` : `PLAFOND`, plafond doux entre le master et la sortie (signal inchangé sous −2,5 dBFS).

## 22 déc. 2026 · Écrans PC et téléphone, consignes, touches
`36-ecran.js` : `LB.ECRAN_CSS()` ajoutée en fin de `LB.UI_CSS` (chapitres, jamais le hub), réglages `LB.ECRAN_T` et `LB.pc` dans `00-lb.js` ; `LB.consigne(id)` à appeler à chaque image tant que la leçon attend. `37-touches.js` : `LB.touches.est(geste, e)` remplace toute liste de touches en dur (`LB.input.ACT` n'existe plus). `LB.pause` : Réessayer et Options ajoutés. `38-affichage.js` : `LB.affichage` (plein écran, redemandé au premier geste de chaque page) et `LB.liste` (menu déroulant d'une ligne de réglage, type 'liste'). Pièges : `--wc` est la charge du bouton d'action ; `#menuBtn` et `#retryBtn` restent dans la page, cachés au PC, car Réessayer et des tests passent par eux.

## 22 déc. 2026 · Manette et son hors de la fenêtre
`39-manette.js` : `LB.manette` rejoue les événements du clavier (rien à brancher dans un chapitre) ; hors combat, un panneau nouveau par-dessus le jeu s’ajoute à `COUCHES`. `12-audio.js` : `blur` coupe le son, un geste ou le retour du focus le relance.
`05-access.js` : `LB.access` (get/set, voile(), foudre()) ; une secousse ou un éclair plein écran nouveau passe par là, un signal lu à la seule couleur prend `LB.access.T.violet` en mode daltonien. Sous-panneau : `page:'acc'` sur une ligne de `LB.SETTINGS_T`. `LB.input.bind` accepte `tenue()` et `tenu()`.

## 22 déc. 2026 · Fluidité sur mobile
`11-prep.js` : `LB.prep`. Un dessin à blanc ne doit rien laisser derrière lui : toute mémoire vivante (ressort, compteur d'images, finesse retenue, son) se garde par `if(!LB.prep.actif())`, sinon l'image d'entrée change.
`09-mem.js` : `LB.mem.attend(écran)` (calques de l'écran qui vient, gardés jusqu'à son entrée), `legue:[écrans]` dans `LB.mem.set` (libéré après `MEM_T.idle` au lieu d'à l'entrée). `24-cine.js` : `LB.cine.guette(fn)`, rappel au début et à la fin d'un film ; `34-menu-scene.js` s'arrête sous un film. Décision `docs/decisions/2026-12-22-fluidite-mobile.md`.

## 22 déc. 2026 · Hauts faits refaits
Un haut fait neuf : une ligne dans `LB.FEATS` (`grp` = page, `h` phrase, `c` comment le gagner, `q` paliers, `s` secret), une gravure dans `40-cloches.js`, une condition dans `CHF`, `PHF`, `RIRE` ou un `LB.feats.unlock(id)` au chapitre. L'id commence par le numéro du chapitre : il n'existe que si sa tour est ouverte (`LB.feats.tours`, appelé par le hub). « Let’s-a go! » vient de `LB.hero.saute()`. Décision `docs/decisions/2026-12-22-succes.md`.

## 22 déc. 2026 · Scènes de phase

`LB.scene` (`25-scene.js`) : `joue(k, passe, trial)`, `fin()`, `coupe()`, `passe()`, `touche(e)`. Le chapitre ne tient aucun drapeau de scène.

## 23 déc. 2026 · Musique des scènes

`41-scene-musique.js` enveloppe `LB.scene.joue` / `coupe`, `LB.menu.show`, `LB.pause.show` ; la musique d’un chapitre appelle `LB.scene.tais()` dès qu’elle joue. Test `tests/scene-musique.js`.

## 23 déc. 2026 · Interface masquée et entrées de phase

Classe `lb-scene` sur `<html>` pendant une scène (posée par `LB.scene`). `LB.scene.plan(c, cam, k)` recadre et pose les bandes, `cle2` interpole une table de cadrage, `nom` écrit le nom du boss. Un test qui clique la frise pendant une scène passe par `e.click()` (bouton masqué).

## 23 déc. 2026 · Contres communs (`LB.contre`, 27-contre.js)

Suivi par l'image d'avant : `LB.parfait.arret` appelle `note(x, y, sol, parfait)`, `LB.parfait.draw` appelle `finit(c)` (repli de la garde que le chapitre ne dessine plus, éclats des arrêts). Un chapitre qui n'appelle pas `LB.parfait.draw` n'a ni repli ni éclat. (0, 0) = point par défaut de la garde ; un point fourni à droite du Veilleur est ramené sur la face de la garde. `corps` s'ajoute au corps du Veilleur dans `LB.drawWatcher`, sauf `anim:false`, `ink`, `dos`, `tour`, mouvement réduit. `corpsTir(t)` n'est pas automatique : à passer en `opt.anim` par un contre. Matière du boss touché : `LB.impact.T.mat` (palette ou fonction).

## 23 déc. 2026 · Une seule fenêtre à la fois

`LB.scene.passe()` ferme la pause avant de mener la scène à sa fin ; `LB.pause.show()` ne fait rien quand le menu est ouvert (perte de la fenêtre en combat). Contrôlé dans tous les chapitres par `tests/squelette-page.js` (`regles`, cas « déjà vue »).

## 23 déc. 2026 · Calques rendus sans attendre le navigateur

`LB.menuScene` suit les calques de `A.calque` et `A.lisere` (`LB.mem.tracker`) et les vide avec la scène : une scène de menu ne garde aucun de ces calques après `libere()`. `LB.charte.mots` : ensemble `titres` de `LB.mem`, libéré après le dernier dessin ; un titre seulement préparé (`LB.prep`, ou u <= 0) n'est pas rendu.

## 23 déc. 2026 · Tenirs : `LB.tenir`

`29-tenir.js` : règle pure, sans dessin de sort. `pas()` rend les tenirs finis, le chapitre compte. Temps dans `LB.TENIR_T`. Le relâcher d'un vortex s'ouvre à `b - LB.hero.dur('dodge').act`. Un tenir raté sans dôme garde sa place jusqu'à `b` : l'appui en retard doit encore faire éclater un dôme, la série ne se ferme donc qu'à `b`. Utilisé par le modèle ; C2, C3, C4 gardent leur code, contrôlé par `tests/tenirs.js`.

## 24 déc. 2026 · Cour d'entraînement
`LB.heure()` remplace l'horloge directe dans `27-contre`, `29-parfait` et `20-watcher` : la cour peut suivre son propre temps. `LB.contre.novice(on,{terre})` et l'option `jeune` de `LB.drawWatcher` changent le dessin, jamais les temps ; `novice(false)` en sortant. `LB.tuto.ouvert(id)` dit si un geste est appris.
## 24 déc. 2026 · Rythme commun
`LB.RECUP` (par `LB.recup(k, poids)`, vif, moyen ou lourd) et `LB.ECART` (`18-boss-diff.js`) : à lire dans tout chapitre neuf, jamais recopiés. `LB.hero.part` (`16-hero.js`) : part de la garde contre l'attaque en cours, 1 partout sauf le souffle du C1.
- 24 déc. 2026 : `LB.card` ignore un appui pendant que la carte s'efface (`LB.fx.glide` la laisse cliquable le temps de la sortie) ; un double appui sur « Commencer » ramenait le C1 de la phase III à la phase I. Contrôle : `tests/smoke.js ch1`.
- 24 déc. 2026 · Saccades à 120 Hz : `LB.loop` compte le temps écoulé, plus une image sur deux (`tests/cadence.js`) ; `LB.charte.prepare` fait les calques d'un nom de boss un par image avant qu'il paraisse ; `LB.audio` déballe les sons par parts de 4 ms.
- 24 déc. 2026 : `LB.cine` `play(done, lien)` : raccord sans noir avec l'arène (début et fin) ; tant que `LB.cine.dessous()` rend quelque chose, le chapitre dessine la même image dessous. Option `bas` de `LB.card.show`. Sans `lien`, rien ne change.
- 24 déc. 2026 · `LB.prep.lance(écran, tâches, ms)` : temps par image facultatif, 5 ms au menu (`LB.PREP_T.menu`) ; un calque peut se peindre en étapes (`function*`), voir `lay` au C3.
- 24 déc. 2026 · `LB.phases` (`19-phases.js`) : phases ouvertes par difficulté, clé `lb-chN-phases`, écrite par `LB.feats.won`. `LB.menu` : une difficulté ouvre `#mphP`, puis `onDiff(dk, n)` ; un chapitre donne `lieux(n)`, le nom de ses phases. `LB.libre()` : vrai seulement dans la version d'essai (`shared/essai/essai.js`). Décision `docs/decisions/2026-12-24-choix-phase.md`, contrôle `tests/phases.js`.
- 24 déc. 2026 · Réglages (`#lbSet`, `#hset`) : c'est le voile qui défile, sans barre, pas `.hsbox` (ses cadres en pseudo-éléments ne couvraient que la partie visible). Règle dans `LB.FRAME_CSS`, hub compris.
- 24 déc. 2026 · `LB.menu` `onChoix(n)` et `LB.prep.finit(fn)` : la phase choisie au menu se prépare avant de partir, 1,2 s d’attente au plus, menu animé. Décision `docs/decisions/2026-12-24-depart-phase.md`.
- 24 déc. 2026 · `LB.grands` (`27-grands-contres.js`) : outils des grands contres (feu, bois, braises, rais, corps éclairé dans sa silhouette, air qui plie). `brume` peint le flou en petit puis l'agrandit (cinq fois moins cher). Dans l'arène élargie, passer par `corps` et `plie` : ils tiennent compte des ailes.
- 25 déc. 2026 · `LB.esprit` (`28-esprit.js`) : l'esprit de lumière des grands contres, mode d'emploi en tête du fichier, modèle au C1 (`29-contres-pont.js`). `LB.esprit.guide(fn)` branche le Veilleur sur le geste de l'esprit. `LB.drawWatcher` : option `visage`, retour `prise`. Au-delà de `PIXELS`, l'esprit est peint plus petit : le coût d'un géant reste borné.
- 25 déc. 2026 · `LB.elements` (`28-elements.js`) : eau (jets, gouttes, écume), corps du boss éclairé dans sa silhouette, approche de la vue ; sorti de la planche des contres finaux, employé au C2, prévu pour le C3 et le C4.
`20-saut.js` : `LB.saut(e, d, h, o)`, le saut du Veilleur ; donner le résultat à `LB.drawWatcher` (`opt.saut`), ne jamais lever le corps à la main. Temps dans `LB.SAUT_T`.
- 26 déc. 2026 · `LB.tisse` (`19-tisse.js`) : tout symbole posé sur un tissu passe par là, mode d'emploi en tête du fichier. `LB.tisse.etoffe` lit le `{L,U,V}` que rend `etoffe()` dans les chapitres. Un relief trop fort déforme le symbole : rester vers .3. Tabard du Veilleur : `panTab` (`20-watcher.js`), une seule écriture pour les deux poses.

## 26 déc. 2026 · Hauts faits du C5 et du C6
`LB.feats.vu(id,fin,fins)` : une fin vue parmi celles du chapitre (servira aux trois fins du C7). Genres de coups : C5 `hold`, `saut`, `baton`, `tap` ; C6 `hold`, `bouge`, `mou`, `tap`. Partie de phase sans être touché : on compare `LB.feats.hits()` au nombre relevé au début de la partie (`S.recu2` au C5, `S.recu` et `PROPRE` au C6). « Je connais le kung-fu » suit la liste `GESTES` : un geste neuf s'y ajoute. Onglets du hub : ils se resserrent tout seuls quand un chapitre s'ajoute. Tests : `tests/feats.js`, et `tests/succes.js` dans chaque phase des C5 et C6.
- 26 déc. 2026, raccords (docs/decisions/2026-12-26-raccords-c5-c6-bis.md) : `33-bati.js` : `HT` = dessus de la terrasse, tout ce qui se dresse sur la tour part de là ; `cleMuette6(c,PX)` = deux Veilleurs muets aux départs de l'arc et leur ancien à la clé ; `crochet6`, `anneauMur6`, `anneauSol6` = fer forgé scellé, sans cerne.
- 26 déc. 2026, `LB.flot(X,Y,R,D,passe)` : `passe` facultatif, secondes pour aller du bord du dôme au Veilleur quand rien ne l'arrête (C3).
- 26 déc. 2026 · `LB.chute` (`20-chute.js`) : défaite du Veilleur, pose `chute` de `LB.drawWatcher`, temps dans `LB.CHUTE_T`. Le temps part du début de la pose, le son aussi. Pièges : un reflet (`id` à part) a sa propre mémoire ; l'horloge d'un plan peut repartir de zéro en pleine chute (C6), la pose continue ; sur un bloc étroit, `opt.bord` fait pendre la cape. Décision `docs/decisions/2026-12-26-defaite-veilleur.md`.
- 26 déc. 2026, effets communs (docs/decisions/2026-12-26-effets-communs.md) : `29-matiere.js` = `LB.matiere` (`nuage`, `masse`, `foyer`, `flammes`, `souffle`, `langue`, `boom`, `bouffee`, `poussiere`, `eclats`, `etoile`, `rais`). Couleurs : `LB.matiere.rampe([tons])` ; sol du chapitre : `LB.matiere.sol`. Caches bornés (le test `squelette.js` les surveille) : `TMAX` images d'explosion, deux formes de petite flamme par ton, voiles en demi-définition. `LB.voiles` : plus d'option `traine`, un voile n'est jamais dressé.
- 26 déc. 2026, marteler lisible (docs/decisions/2026-12-26-marteler-lisible.md) : `LB.marteler.BRAS` (temps des crans), `arme`, `bras`, `force`, `bouclier` ; `LB.domeCrush` accepte `profil` pour briser le bouclier avec la casse du dôme ; `LB.leconBouton(on, bat)` fait battre le bouton.
- 26 déc. 2026, effets communs, lot 2 : `LB.matiere` s'étend par fichiers (`29-matiere-eau.js` : `vague`, `jaillit`, `flot`, `trajet` ; `-glace.js` : `cristal`, `haleine`, `bise`, `bris` ; `-plante.js` : `ronce` ; `-foudre.js` : `foudre`, `arc` ; `-vortex.js` : `boule`, `bouleDessus`, `bras` ; `-nappe.js` : `nappe`, `petale`). `nappe(c, trajet(X,W,k0,k1), t, rampe, {v, al, sd, petales, nb})`. Piège : `LB.matiere.flot` peint une coulée le long d'un trajet, `LB.flot` donne le chemin autour du dôme. `LB.vortex.make()` ne prend plus de réglage.
- 26 déc. 2026, effets au niveau des C5 et C6 (docs/decisions/2026-12-26-effets-niveau-c5-c6.md) : `29-passe.js` = `LB.passe` (souffle sur le dôme des C5 et C6) ; `29-matiere-lumiere.js` = `lueur` (choc, cri), `coule` (lumière dans une tige ou un joint), `file` (vers une gueule), `clarte` ; `LB.fx.gamme(tons)` tire une rampe de tons existants. Piège : une bande de flammes fine remplace les bandes simples de son ton (`cuit`, `rends`, `menage` dans `29-matiere.js`).
- 27 déc. 2026 : hauts faits du C7 (`31-feats.js`, `40-cloches.js`). Sorts des C5 et C6 : `LB.feats.spoil('s-<id>')` à chaque coup reçu. « Carillon de nuit » : compté dans `10-hub.js` `open()`.
- 27 déc. 2026, volume (docs/decisions/2026-12-27-tours-cour-clocher-en-volume.md) : 33-bati : `ranger6`, `ecart6`, `maison6`, `cypres6`, `rue6`, `sente6`, `herbe6` ; `phare6` peint sa lueur dans la surface des baies.
- 27 déc. 2026, mains du Veilleur (docs/decisions/2026-12-27-mains-veilleur.md) : `19-mains.js` = `LB.mains` (`prise` sur une hampe, `libre` au bout du bras). Main du fond : `part` 1 avant la hampe, 2 après. Piège : `mir` pour une figure qui regarde à gauche, le pouce s'en déduit. Autre peau : `LB.mains.ton(nom, …)` puis `o.ton`, jamais une main recopiée ; `porte` : main ouverte sous une coupelle.
- 28 déc. 2026, lumière commune (docs/decisions/2026-12-28-lumiere-commune.md) : `29-matiere-vraie-lumiere.js` ajoute à `LB.matiere` `eclaire`, `choc`, `cercle`, `pousse`, `gerbes`, `couchee`, `darde`, `tenu`, `lame`, et y remplace `etoile` et `rais`. Pièges : `jet` est déjà le jet d'eau ; sur un ciel bleu l'or en « screen » seul vire au gris (il se pose d'abord en plein) ; plusieurs `gerbes` d'un ou deux rayons au même endroit se surexposent ; une rampe propre au C7 (`lum7`) se passe en tableau, elle n'est pas dans `LB.matiere.R`.
- 27 déc. 2026 : `LB.vol.lune` : le liseré est un croissant qui s'affine (33-volume.js). `LB.vol.mont` (venu du C1) et `LB.vol.rocher` dans 33-lointains.js. `LB.pierre` : options `grain` et `libre` (sans découpe au bord, moins cher), `vif` (netteté des arêtes, 1 par défaut).
- 29 déc. 2026 : cinq hauts faits de plus (page Veillées, 120 en tout) : « Si près du but » (`lost(chap,n,{bossHp})`, chute au dernier assaut), « C’est pas de l’acharnement… » (`finish`, chapitre déjà fini), « Fan club » et « Pas la lumière à tous les étages » (`LB.feats.cour('bravo'|'non')`, cour du tutoriel), « Vous êtes ici » (`LB.feats.carte(n)`, carte ouverte avec la septième tour ; cachée comme Carillon de nuit, `tardif`). Un chapitre qui meurt passe `{bossHp:S.bossHp}` à `lost`.
