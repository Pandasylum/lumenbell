# Chapitre VII · sons

- Liste : `chapter.json`. Bruitages : table `SFX` de `src/js/04-sfx.js`. Musiques : `src/js/64-music.js`.
- Enregistrements seulement (CC0 ou domaine public), jamais de son fabriqué, aucune réverbération, sous la musique. Un son commence et finit avec son image.
- Musiques : menu, six salles de la montée et phase II, les validées. Intro (50 s) et entrée de la phase I (18 s) : les leurs, calées sur les plans. Les trois fins : la leur (88, 79 et 71 s), validées le 27 déc., calées sur les plans et lancées à leur première image ; après un arrêt de la page, le film se remet sur elles. Changer la durée d'un plan = recaler sa musique.
- Bruits des fins : `sons` de chaque plan (`FINS`, `80-cine.js`), groupe « outro » ; le vent dure tout le film, la mer le temps de son plan.
- Signature du studio, après « Fin » : `signature-pandasylum`, groupe « outro ». Seul son en partie calculé et avec un peu de salle, voulu : la marque du studio, la même partout (docs/decisions/2026-12-30-signature-pandasylum.md).
- Scènes de passage : `musique-s-<k>` (p1out, p2in, p2out, p3in, p3mid1, p3in2, p3mid2), validées le 27 déc. Aux entrées II et III la piste attend que le décor soit prêt (`LB.scene.attend`, `64-music.js`).
- Phase I : `P1S` (bruits de chaque combo, calés sur le contact) et `P1V` (voix du géant, choc de l'esprit), `P1C` (la suite du contre : second grand choc et chute, calés sur les instants de la planche), `21-p1-tables.js`. Rien que des sons déjà dans `shared/sounds/`.
- Phase II : les bruits des sorts sont ceux de la planche (`IMP_.SONS`, dans `11-premier.js`), au volume `P2V` (`31-p2-tables.js`). Les sons communs aux phases I et II sont dans le groupe « heurts ».
- Voix du Premier : `shared/sounds/voix-c7-approche` (prise validée, `docs/planches/src-c7-voix/`, sans son silence de départ), en français dans les deux langues, légende traduite ; à l'entrée de la phase II. `voix-c7-tenir`, même recette : au final, septième attaque, une fois la nuit rompue (`P3F.voix`) ; la musique baisse pendant la phrase (commun : `shared/js/12-audio.js`, `VOIX`).
