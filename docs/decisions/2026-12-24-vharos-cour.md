# Vharos jeune dans la cour d'entraînement (24 déc. 2026)

Idée de Kevin (24 déc.) : « il lui faut bien un prof ». Le Doyen Vharos, plus jeune, surveille le novice dans un coin de la cour. Cela explique le « petit » de sa réplique au Chapitre VI, inchangée. Planche validée le 24 déc. (« parfait, valide et fusionne ») : `docs/planches/entrainement-vharos.html`, sources `docs/planches/src-entrainement-vharos/`.

## Règles
- Clin d'œil : il ne parle pas, rien n'affiche son nom. `docs/LORE.md` n'est pas touché.
- Sa place : au pied de la tour, à gauche. Il ne cache ni les chats, ni la porte, ni la bannière.
- Geste réussi : il hoche la tête. Raté : il ferme les yeux et soupire. Trois réussis de suite ou une série parfaite : la main à la barbe. Trois ratés de suite : la main au visage. Aucun appui : il ne juge pas.
- Il ne sursaute jamais (« bizarre pour un doyen ») : quand le novice prend un coup, il plisse les yeux, sans hâte.
- Il vit entre les gestes : souffle, appuis, regard, petites manies une à la fois, étoffes. Mouvements réduits : immobile, sans réaction.

## Dans le code
- `site/src/js/09-cour-vharos.js` : `VJ` (dessin, calques cuits) et `VEILLE` (place, réactions, manies, temps dans `VT`). Vidé à la fermeture de la cour.
- Étoffes, mains et ferrures viennent du dessin du C6 (`docs/planches/src-c6-persos`). Au codage du C6 : les mettre dans `shared/` et les prendre là des deux côtés.
- Test : `tests/cour.js`, partie 5. Les sources de la planche se construisent sur le site d'avant ce lot (`build.py` insère Vharos lui-même).

## Mesures
Au repos, 1,2 ms par image contre 2,5 sur la planche (manches cuites), même image à l'œil, sur serveur sans carte graphique. Pas mesuré sur le Redmi.
