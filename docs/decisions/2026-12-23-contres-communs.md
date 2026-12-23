# Contres communs repeints et animés (23 décembre 2026)

Demande de Kevin (13 h 02) : reprendre les effets de contre dans le style des nouvelles animations. Planche `docs/planches/contres-communs.html` validée le 23 décembre (« ok valide »), codée pour tous les chapitres et le tutoriel.

- Garde simple : des lames de verre bleu se déploient depuis la lanterne, plient sous le coup, renvoient sa force et se replient. Le Veilleur encaisse des jambes et du dos, ses bottes raclent.
- Garde parfaite : la garde passe à l'or, l'éclat part vers le boss, un cristal d'ambre va se ranger au-dessus de la lanterne. Toute la série parfaite : les cristaux partent avec le contre.
- Dôme : il monte lame par lame ; la fatigue le fait passer à l'ambre et le fissure ; il se brise en éclats qui retombent au sol.
- Mode daltonien : la fatigue reste violette, éclats compris.
- Rayon de la lanterne, grande foudre et impact sur le boss : même matière. L'impact arrache des éclats de la matière du boss (`LB.impact.T.mat`, une palette par boss).
- Aucune durée, fenêtre ni règle changée. La garde reste dessinée 0,42 s au plus après un coup arrêté, dessin seulement.

Code : `shared/js/27-contre.js`. Les chapitres gardent leurs appels. L'éclat d'un arrêt est toujours sur la face de la garde ; les étincelles propres à chaque chapitre au même endroit sont retirées (C1, C2, C3), la braise au sol, la ride d'eau et la sève restent.
