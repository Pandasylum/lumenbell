# Bible du jeu – LumenBell

Référence : si une conversation la contredit, c'est la conversation qui se trompe. Ne contient que ce qui vaut pour tous les chapitres. Lore : `docs/LORE.md`. Vocabulaire : `docs/GLOSSAIRE.md`. DA et rendu : `docs/DA-REGLES.md`. Principes communs : `docs/PRINCIPES.md`. Boss et phases du C1 : `chapters/ch1-ember-bridge/NOTES.md`.

## Pitch et identité
- **Série** : *LumenBell* est le nom du jeu et de la série. À la fin de l'intro il s'affiche en grand ; « Chapitre I – Ember Bridge » marque seulement le début du premier chapitre.
- **Chapitres** : I Ember Bridge (le Veilleur contre le Colosse de braise), II Silent Bells, III Hollow Roots, IV Frostbound (codé, encore fermé au hub). Menu commun (hub).
- **Format** : HTML5 canvas 960 × 540, itch.io puis Android (Capacitor, `com.lumenbell.game`, nom d'app *LumenBell*), peut-être Google Play et iOS.
- **Langues** : anglais et français, chaque texte dans les deux via `_('anglais','français')`.

## Univers et ton
- **Principe directeur** : le jeu se comprend par l'image et la voix ; le texte est un renfort. Si ça peut être montré, ça l'est ; si c'est montré, ce n'est pas redit.
- Ouverture du chapitre I : « Le Colosse a atteint le pont. Derrière le Veilleur, il n'y a plus que la route des vallées. Une seule règle : ne pas reculer d'un pas. »
- Ton grave et sobre, pas d'humour. **Aucun mot d'annonce à l'écran** : aucune onomatopée non plus (décision du 30 novembre 2026, harmonisé sur le Chapitre I : le retour passe par le son, les particules et les secousses) ; seuls restent les titres de phase. Les phrases descriptives ne servent qu'au lecteur d'écran.
- Le Veilleur ne parle pas. Les boss rugissent, ils ne s'expliquent pas.
- **Propriété intellectuelle** : aucun nom, citation, plan fidèle, musique ou icône tirés d'une œuvre existante.
- **Épuré** : ce qui se déduit du combat reste déduit ; pas de texte qui explique ce que l'image montre.

## Le Veilleur et ses règles
- **Un seul bouton** : Espace, flèche haut, Z ou W, ou toucher l'écran. P pause, R recommencer.
- Le même bouton bloque ou esquive selon le moment : jeu de timing.
- **Le sceptre-lanterne** est son seul outil ; tous ses contres viennent de lui.
- Le nom affiché d'une attaque doit toujours correspondre à l'arme et au contre réellement utilisés.

## Pointeurs
- **Difficulté** : PV, seuils, rages communes dans `shared/js/18-boss-diff.js` (règle 7 d'`AGENTS.md`). Rien en dur dans un chapitre.
- **DA et son** : tout est dessiné par le code (canvas) ; bruitages en vrais enregistrements CC0, musiques d'origine (Earshot et synthèse), embarqués. Voir `docs/DA-REGLES.md`, `docs/decisions/2026-11-27-charte-graphique.md`, `docs/decisions/2026-11-27-son-et-onomatopees.md`. Polices Alegreya SC et Alegreya Sans (OFL), intégrées, aucun appel à Google Fonts.
- **Lore** : `docs/LORE.md`, jamais modifié sans demande explicite. Mots à ne pas employer et noms validés : `docs/GLOSSAIRE.md`.
