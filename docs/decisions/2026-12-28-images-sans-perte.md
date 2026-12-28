# Images de référence : un instant jugé sans compression (28 décembre 2026)

Outillage seulement : rien ne change dans le jeu, aucune image validée n'est reprise.

**Constat.** `ch4/p2-fin-1_5` était refusée ou acceptée selon la machine, pour le même code. Un processeur avec AVX-512 et un sans donnent la même image à 29 pixels près, d'un seul ton sur 255. La compression webp en faisait 13 blocs « changés ».

**Correction.** Cet instant garde aussi sa photo sans perte (`.png`, clé `brut` de `tests/references.json`). Le contrôle compare photo à photo, sans compression. Une seule référence vaut pour toutes les machines, pas de variante.

**Ce qui garde le contrôle strict.**
- La photo sans perte, recompressée, doit redonner l'image validée à l'octet près. Vérifié à chaque passage, et à l'inscription (`--brut`), qui refuse sinon.
- Seuil plus sévère sans compression : un seul bloc qui bouge de plus de 2 tons suffit, au lieu de 3 blocs de plus de 6. Au seuil des autres images, un petit trait clair sur fond clair passait.
- Mesure : un trait pâle de 24 × 3 pixels posé à 60 endroits est vu 60 fois sur 60, comme avant. Écart dû au processeur : 0 bloc.
- Injecté dans le jeu à cet instant, ce trait fait échouer le contrôle.

Les autres images restent jugées comme avant. À n'inscrire en `brut` que si le même écart apparaît d'une machine à l'autre. Le journal du contrôle écrit maintenant le processeur.

**Ajout du même jour.** Deux sorts du C1, `p3-grele-0_1` et `p3-boule-1`, refusés dans la CI sur un processeur sans AVX-512 (3 blocs, juste au seuil) et acceptés ailleurs. `--brut` accepte maintenant un sort comme une scène ; seuils et images validées inchangés. Contrôle : un trait pâle de 24 × 3 pixels, ajouté à la photo, est vu dans les deux.

**Ajout du même jour (2).** Trois sorts du C3, `p1-foret-0`, `p2-etreinte-0` et `p3-poings-0` : même refus sans AVX-512 (5 à 12 blocs), acceptés avec, pour le même code. Inscrits en `--brut` ; seuils et images validées inchangés.

**Ajout du même jour (3).** Un quatrième sort du C3, `p3-reveil-0` : même refus sans AVX-512 (16 blocs), accepté avec, pour le même code. Inscrit en `--brut` ; seuils inchangés, photo reprise à l'identique du jeu, sous l'accord des lueurs du parfait.

**Ajout du même jour (4).** Deux sorts du C4, `p1-vagues-0` et `p2-nuit-0` : refusés sans AVX-512 (3 et 8 blocs), acceptés avec, pour le même code, dans la même PR. Inscrits en `--brut` ; seuils inchangés.
