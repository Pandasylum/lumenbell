# Voix de la Veilleuse (29 décembre 2026)

Kevin : « la veilleuse a un cri d'homme ».

Relevé : un seul son du joueur contient une voix, `encaisser-c1` (le coup reçu : choc 841274 + grognement d'homme 547209), commun aux sept chapitres via `LB.SON_HERO.touche`. Les autres sons du joueur sont des bruits (`veilleur-blocage`, `-esquive`, `-touche`, `-chute`, `bloquer`, `esquiver`). Les cris des boss, la Voix du C2 (voix de femme), les égarés du C3, `fredonne` (meneur du C3) et les anciens du C7 ne sont pas le joueur : inchangés.

Fait :
- `encaisser-c1-f.mp3` : même choc, grognement remplacé par un vrai enregistrement de femme, CC0 (Freesound 464673, BranndyBottle, 0,35 s, lu sur la page) ; voix au même niveau que celle de l'homme, volume total et durée alignés ;
- `LB.audio.play` joue `encaisser-f` à la place de `encaisser` quand `LB.heroine()` : un seul endroit, aucun code de chapitre changé ; chaque `chapter.json` déclare `encaisser-f` comme `encaisser` ;
- licence : `tools/son/cc0/credits.json`, table des licences ; test : `tests/voix-veilleuse.js`.

Pas de voix à ajouter : saut, effort, mort et cinématiques du joueur sont muets.
