# 23 déc. 2026 · Sons des sorts, contres et rages recalés (C1 à C4)

Demande de Kevin (audit, 23 déc.) : les sorts ayant été refaits, chaque son doit être présent et tomber sur sa nouvelle image. Contrôle par rejeu des douze phases en temps simulé (Difficile), sons et images relevés ensemble ; sans oreille, le choix final se juge sur téléphone. Aucune règle ni aucun temps de jeu ne change. Aucun enregistrement nouveau : seulement des sons déjà dans le jeu.

- **Limiteur** (`shared/js/12-audio.js`) : 6 départs par 0,1 s au lieu de 4. À quatre, des sons de sort étaient refusés quand un coup, un blocage et un contre tombaient ensemble (C2 et C3).
- **Muets corrigés** : préparation du feu au C1 phase II (nom inconnu), grondement de rage des Égarés au C4 phase II (rangé dans le groupe de la phase I).
- **C1** : le son part avec le geste et non plus au début de l'annonce (`SPELL_G`), l'élan s'entend juste avant le coup (`SPELL_A`) ; les pas suivent la table des pas du Colosse.
- **C2** : les vagues sonnent l'eau, pas le vent (`SFX_EAU`) ; la lame de fond gronde en montant puis se brise. Les rayons de la Sans-Fond partent quand on les voit (`SFX_AVANT`). La queue des contres du Phare ne gonfle plus après le coup.
- **C3** : un sort qui entoure le Veilleur sonne quand il se met à tourner (`LAUNCH3`, 3e et 4e valeurs) ; un blocage sonne la matière du sort (`BLOC3`) ; le brame de la première rage du Cerf s'entend.
- **C4** : le trait de feu des contres a sa flamme ; chaque contre de la phase III part avec le son de sa matière (`CONTRE3`) ; le miroir est en glace.
- **Nouveaux tenirs** (PR 573 à 575 reprises ; Kevin, 23 déc., 21 h 48 UTC : « les sons avec les nouveaux sorts, faudra check non ? ») :
  - Dôme brisé : le même bris de bouclier aux Chapitres II, III et IV. Au C4 il sonnait comme un simple coup d'épée ; la lame de glace qui s'abat, elle, ne sonne plus comme un dôme qui cède.
  - C2 : la vague tenue se brise au bord du dôme, puis coule par-dessus (`EAU_SUR`).
  - C3 : la boule du chef siffle quand elle repart, puis le vortex se remplit et crépite comme en phase III ; la charge du cerf souffle ses pétales, plus la harde.
  - C4 : l'encre jaillit et coule sur le dôme, l'étoile éclate au sol puis tourne, l'ombre glisse puis tourne, le long flot de pages s'entend tout le temps du tenir.
- **Test** : `tests/audio.js` vérifie au C4 que chaque son est chargé dans sa phase, et au C1 que chaque nom des tables de sorts existe.
- Non fait : le tutoriel n'a aucun son (à proposer). Musiques et scènes : recalées à part, non touchées.
