# La petite fille du rempart et la cour accordée à sa lumière (26 déc. 2026)

Demande de Kevin (10 h 43 UTC) : au tutoriel, une petite fille au bord de la rambarde balance ses jambes, rigole quand le novice rate, applaudit quand il réussit ; clin d'œil à la Voix du C2 par la couleur de sa tenue. Puis : le chaton joue avec elle, la profondeur et la perspective vérifiées, les couleurs de toute la cour accordées à la DA. Planche `docs/planches/entrainement-fillette.html` validée à 11 h 26 (« tuto ok »).

## Règles
- Clin d'œil muet : le violet, la capuche en pointe, les plis et le mantelet de la Voix, la glace de son œil. Aucun texte, `docs/LORE.md` n'est pas touché.
- Raté : elle s'inquiète, puis rit. Réussi : elle applaudit. Personne n'appuie : elle ne réagit pas. Le jeu passe avant le chaton.
- Elle est au fond, derrière tout le jeu ; elle ne change ni les temps ni les gestes.
- Le chaton s'assoit près d'elle : sa ronde dure 7,4 s de plus. Sa taille suit la distance.
- Teintes de la cour : ni vert, ni orange vif, ni jaune ; lumière pêche de la lune, ombre violette. Le bleu du novice et du mannequin, Vharos, la pierre et le ciel n'ont pas changé.
- Appuis corrigés : la botte du haut posée sur celle du fond, ombres de la botte du chat et des poteaux parties de la lune, ombre de la meule vers nous, touffes à la taille de leur distance, pierre du chaton dégagée du lierre.

## Dans le code
- `site/src/js/09-cour-fillette.js` : `FI` (dessin), `RIEUSE` (place, réactions, temps dans `FT`), calque redessiné 30 fois par seconde au plus, vidé à la sortie de la cour.
- `09-cour-chats.js` : `cal(t)` (ronde avec la pause `DU`), `etat(t)`. Teintes et appuis dans `09-cour-decor.js`, `-mannequin.js`, `-jeu.js`, `-chats.js`.
- Test : `tests/cour.js`, partie 5.

## Mesures
Dessin de la petite fille, sur serveur : 1,45 ms par image à 60 Hz et 0,77 à 120 Hz, contre 2,6 sur la planche. Pas mesuré sur le Redmi. Elle est sans son.
