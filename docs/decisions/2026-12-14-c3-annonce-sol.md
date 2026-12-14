# C3 : annonce des attaques qui sortent du sol (14 déc. 2026)

Règle de Kevin : un sort doit être lisible et anticipable, pas « paf dans ta gueule », et pas « 10 000 annonces » superposées. Les éléments de rage (nuit, voile, voûte de ronces, harde) sont l'ambiance : on n'y touche pas. L'annonce d'un coup est le signe qui dit quand agir : un seul par coup.

- Principe repris du C1 (geyser de la phase III, `k3boue`), adapté à la matière du C3 : une poche de sève s'ouvre dans la terre à l'endroit où ça sort, grandit et s'éclaircit sans à-coup pendant une pulsation (`RGT.tell.lead` = 0,45 s), son cœur pâlit au dernier tiers, elle crève quand la racine ou la ronce jaillit (`RGT.grow` = 0,12 s), pic pile au coup.
- Une seule poche à la fois : dans une série, l'annonce d'un coup commence au coup précédent (`RG.lead`).
- Son : un seul grondement par coup, au début de la poche ; le jaillissement porte le coup.
- Retiré : secousse, fente en étoile, mottes, battement de lueur, sève qui court sous terre, terre qui éclate sous la main de l'égaré, second signal sur les égarés, son de la main.
- Rose de la rage 1 (ne rien faire) : pas de poche, sa tige monte pendant la pulsation et elle éclot au coup, avec son propre son.
- Cerf : l'onde du sabot qui court jusqu'au Veilleur est le seul signe (la poche en double est retirée).
- Concerne : rage 1 et Semis (P1), racines de l'ultime (P2), racines des rages de la souche et pousses du Semis (P3), sabots du cerf. Temps d'impact inchangés.
- Remplace la PR 329.

## Rage 1 de la phase I : la ronce en colimaçon (validée par Kevin, 14 déc. 2026, planche planches/c3-annonces-avant-apres.html)
- Idée de Kevin : au début de la rage, l'égaré frappe le sol une fois et une seule ronce sort de terre, plantée au sol devant les égarés. Elle est faite de deux tiges tressées, au pinceau des ronces du jeu, et monte en colimaçon pendant la préparation.
- À chaque coup, une épine (ou la rose : ne rien faire) se pose sur sa tête, puis vole une pulsation (0,45 s) et arrive pile au coup. Un seul projectile en vol à la fois. Plus d'annonce au sol pour cette rage.
- Tirs espacés d'une demi-pulsation (`P1.rage1.step` 0,45 → 0,675 s, demande de Kevin) : la ronce grimpe entre deux tirs. Écart plus large qu'avant, aucun plancher du C1 franchi.
- Sons : la main de l'égaré au sol (une fois), puis un son de lancer par épine ou par rose.

## Retour APK du soir (14 déc. 2026)
- Semis de la souche : la pousse grandit de nouveau depuis son gland (0,55 s, comme avant la PR 332), sans poche. « C'était mieux quand elles grandissaient. »
- Sillons de sève remis comme avant la PR 332 : ultime P2 (du bâton à la racine, `RGT.furrow`) et rage 1 de la souche (du poing planté au Veilleur, sève qui descend le bras). « On voyait venir. » La poche de sève reste au bout du sillon.
- Règle ajoutée à docs/PRINCIPES.md : une attaque du sol s'annonce par un sillon visible ou une pousse qui progresse jusqu'à l'impact, jamais par un surgissement.
