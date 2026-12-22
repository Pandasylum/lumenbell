# Menus et combat adaptés au PC et au téléphone, consignes des leçons, choix des touches (22 déc. 2026)

Kevin : « la diff PC et Mobile devient folle », puis sur la planche v2 : « parfait ». Planche : `docs/planches/menus-combat.html`, sources `docs/planches/src-menus-combat/` (elles se construisent sur le commit 8b2af4e). Après la planche, Kevin a retiré Menu, Pause, Réessayer et la roue du combat au PC (voir plus bas).

## Menu d'un chapitre (PC et téléphone en paysage)
- Titre, sous-titre et boutons centrés sur un seul axe. Les deux phrases du Chapitre I (accroche, mode d'emploi) sont supprimées ; `CHAPTER` n'a plus `tag` ni `how`.
- Épreuve : règles, Normal, Difficile, puis Retour à la place de Chapitres. Ni Intro, ni Outro.
- Refusé (v1) : titre décalé à gauche, boutons dans les coins.

## Combat au PC (`LB.ECRAN_T.pcMq`)
- L'arène 16:9 entière prend l'écran, dans son cadre ; vies au-dessus des personnages, phases au centre. Titre du chapitre caché.
- « retire pause et ressayer et menu en fait, on a echap » : aucun autre bouton. Échap (ou P) ouvre la fenêtre de pause, et la referme : Reprendre, Réessayer, Options (les réglages, par-dessus), Menu (avec la confirmation d'avant). Essai refusé : Échap ouvrait directement le menu du chapitre (« pas du tout ce que je voulais »). En plein écran aussi : là où le navigateur sort du plein écran, la sortie vaut un Échap.
- Pas de bouton d'action : un clic n'importe où dans l'arène, ou la touche. Une tablette tactile garde le bouton rond, Menu et la roue.
- Téléphone : bouton rond, Menu et roue gardés.
- Haut fait : en bas à droite (coin au PC, à gauche du bouton rond au téléphone).

## Consignes des leçons : la seule exception à « aucun texte d'aide à l'écran »
Kevin : « mettre ces textes pour toute les phases de tuto. Même mobile. […] On m'a reprocher de pas en mettre, ça sera l'exeption ». Complète `2026-12-19-tuto-difficulte.md` (« sans texte »).
- `LB.consigne('block' | 'hold' | 'release')` (`shared/js/36-ecran.js`) : au premier coup à bloquer du C1, au premier coup à tenir du C2, au premier relâcher du C3, tant que le coup attend.
- Difficile : rien n'attend. La phrase s'affiche jusqu'au premier geste réussi (liste de `LB.tuto`), puis plus jamais. Épreuve : jamais.
- Mots de la souris et du clavier (avec la touche choisie) ou du doigt. Au PC, « Bloquer » est validé mot pour mot ; les cinq autres phrases sont à confirmer par Kevin.

## Choix des touches
Réglages des chapitres et du hub, à la souris seulement (`LB.touches`, `shared/js/37-touches.js`, clé `lb-touches`) : Action, Pause, Réessayer. Échap ouvre toujours la pause. Une touche déjà prise : les deux s'échangent. Le clic agit toujours. Réinitialiser la progression garde les touches.

## Affichage
Kevin : « dans réglages PC : option menu déroulant : plein écran / fenetrer / fenetré sans bordure ? et retirer celui du menu ». Ligne « Affichage » des réglages (chapitres et hub, souris seulement) : Plein écran ou Fenêtré, gardé d'une page à l'autre (`LB.affichage`, `shared/js/38-affichage.js`, clé `lb-ecran`). Fenêtré sans bordure n'existe pas dans un navigateur : à ajouter avec la version de bureau. Plus de bouton au menu.

## Mesures (serveur sans carte graphique, prises sur la planche, avant puis après)
| PC 1920 x 1080 | Temps par image | Calques |
|---|---|---|
| C1 combat | 21 puis 37 ms | 13 puis 27 Mo |
| C2 combat | 24 puis 28 ms | 32 puis 32 Mo |
| C3 combat | 45 puis 68 ms | 45 puis 75 Mo |

Le dessin est plus fin (`LB.ECRAN_T.pc.net` : 1,5 ; à 2, le C1 monte à 55 ms). C1 au téléphone : pas d'écart. Pas mesuré sur un vrai PC ni sur le Redmi.
