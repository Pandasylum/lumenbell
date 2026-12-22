# Boss pré-rendus : l'Ancien (C2 P2), les égarés et le décor (C3 P2)

Validé par Kevin le 20 déc. 2026 (planche `docs/archive/planches/boss-pre-rendus.html` : partie 1 sur carte, partie 2 « si le résultat est bon, ça me va »).

But : que ces deux combats ne rament plus sur téléphone, sans changer leur dessin.

- **Ancien (C2 P2, `34-p2-boss.js`)** : `put(c,clé,fn)` cuit chaque pièce rigide une fois dans son repère, avec à part son calque d'ombre (tout ce qu'elle pose en source-atop sur les pièces déjà posées). Le calque ne travaille que dans le rectangle des pièces ; les deux textures de rouille en une ; liserés peints dans le calque ; ombre portée du bras à l'ancre cuite par pièce (coupée quand `LB.quality` coupe les lueurs, comme avant). `SPR.on=false` redonne le dessin vectoriel.
- **Égarés (C3 P2, `25-boss-fin.js`, `FIN.PCE`)** : jambes, tunique et plaques, crâne, arcade, mains et chaque racine du dos cuits une fois (par égaré, brume, finesse d'écran) ; mains et racines tournent sur leur base pour suivre leur mouvement ; bras, mèches, mâchoire, yeux, veines restent dessinés à chaque image. En rage, les racines repassent en dessin direct. Combat seulement (`o.pc`), ni fusion ni chute.
- **Décor C3 (`13-decor.js`, `DV.DEVL`)** : ciel, bois, tour avec arbres et sol peints une fois à la finesse exacte de l'arène et posés pixel pour pixel ; pendant une secousse, un zoom ou hors de l'arène, les calques d'avant.
- Rendu : écart moyen 0,2 à 0,6 sur 255. Banc (même partie rejouée, PC sans carte graphique) : scène C2 P2 55 → 39 ms par image, C3 P2 51 → 38.
- Hors lot, à signaler : sur l'Ancien, `farUp` et `farLowA` appellent le `seg` global ; les deux segments du bras lointain ne sont pas dessinés (déjà avant).
