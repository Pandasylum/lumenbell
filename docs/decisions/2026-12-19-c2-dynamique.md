# C2 plus dynamique sans être plus dur (19 déc. 2026)

Suite de `2026-12-19-c1-dynamique.md` (pauses habitées et temps forts pour tous les chapitres). Validé par Kevin sur la planche jouable `docs/planches/c2-dynamique.html` (v4, sources `src-c2-dynamique/`). Dessin seul : aucune fenêtre, aucun instant de coup, aucun dégât, aucune valeur de difficulté ne change. Les reprises courtes restent propres au C1.

## Ce qui change
1. **Pauses habitées** (`DYN_T`, `DYN`, `10-effects.js`). Entre deux séries (ni série ni riposte en cours) chaque boss fait quelque chose de lui, et tout s'éteint en glissant dès qu'une série part.
   - Voix : elle glisse vers le Veilleur et descend, griffes qui se ferment, tête penchée, lambeaux au vent ; ses éclats de miroir tournent plus vite.
   - Ancien : mécanisme, pas de souffle. Il se remonte cran par cran : la tête tourne vers le Veilleur, le buste descend, le cœur claque à chaque cran, les crans du repos s'amplifient. Pieds fixes.
   - Phare : la tour ne bouge pas ; ses trois tentacules enroulés ondulent un peu plus.
   - Sans-Fond : une simple respiration, plus ample qu'au repos. Elle ne se déplace pas.
2. **Temps forts** : le commun `LB.fx.temps` (caméra resserrée au PV perdu et au cri de rage, gerbe au contre). Le petit zoom de riposte propre au C2 (`RIPOSTE_FX.punch`) lui cède la place ; il ne revient qu'en mouvement réduit ou si le commun est coupé.

## Refusé sur la planche
- Phare qui se penche (pièce par pièce : « elle se démonte » ; d'un bloc : remplacé par les tentacules, idée de Kevin).
- Sans-Fond qui enfle par battements, descend et tend ses tentacules : « elle bouge trop, une simple respiration aurait suffi ».

## Règles tirées
- Une pause habitée reste sobre : pour un boss déjà animé, amplifier son repos suffit.
- Une tour ou un mécanisme ne déplace jamais ses pièces les unes par rapport aux autres hors d'un sort.

## Reste ouvert
- La gerbe du contre garde la couleur braise du commun. Teinte par chapitre : à décider par Kevin.
