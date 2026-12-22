# C3 : menu, intro, outro (validés par Kevin le 7 déc.)
- Maquette : docs/archive/planches/c3-menu-intro-outro.html. Mêmes mécaniques que C1/C2 : `LB.cine.create`, `LB.title`, `LB.nextCard` (un seul « à suivre »), fond de menu `#mScene` (boutons et titre du menu de base).
- Intro 5 plans (forêt, cortège, cloche puis Sonneur, nuit/transformation, titre), jouée au premier lancement avant l'intro de P1 ; outro 6 plans, le dernier = carte « à suivre ».
- Paroles chantées : légende `song` (italique, ♪), ajout dans shared/js/24-cine.js.
- `LB.CH_COL[4]` = #9fd2f0 (bleu glace, proposition). Titre du C4 : « Frostbound » (Kevin).
- Provisoire : `endSeen:()=>true` dans 02-core.js pour ouvrir ▶ Outro tant que P2 et P3 n'existent pas ; à restaurer.
- Cortège du décor (06-da.js) : villageois retournés et ralentis (ils marchaient à l'envers).
- Pas de son (la musique arrive ensuite). C3 toujours non relié au hub.
- À trancher (Lore) : texte de la berceuse, « les égarés redeviennent villageois », bleu du C4.
