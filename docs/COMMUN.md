# Éléments communs entre les chapitres

Version allégée le 13 décembre 2026. L'audit d'octobre (tableaux d'écarts C1 / C2, plan de sessions moteur, tout appliqué depuis) est archivé : `archives/docs/COMMUN-audit-2026-10-28.md`. Principes à garder : `docs/PRINCIPES.md`. Détail de l'API : `shared/NOTES.md`.

## Où vit le commun (`shared/js/`, collé dans chaque chapitre à la ligne `@shared`)
| Fichier | Rôle |
|---|---|
| `00-lb`, `04-store`, `08-lang` | espace `LB`, clés `lb-…`, langue `_('en','fr')` |
| `10-loop` | boucle unique `LB.loop`, `LB.still` (scène figée en pause) |
| `12-audio` | contexte audio unique, groupes de sons, musiques en fichiers |
| `14-quality` | lueurs adaptatives, compteur `?fps=1` |
| `16-hero`, `18-boss-diff` | états du Veilleur (`LB.HERO_T`, tenir / relâcher), PV, seuils et rages par difficulté |
| `20-watcher`, `22-da-kit`, `26-foudre`, `27-impact` | dessin du Veilleur, outils de calques, foudre, coup porté des contres simples |
| `24-cine`, `28-ui`, `30-tuto` | cinématiques, menu / cartes / pause / HUD / aide, tuto |

## Règle
Un besoin commun se code dans `shared/` une fois ; le chapitre qui le reprend supprime sa copie locale. Un besoin qui touche le moteur ou le Veilleur depuis une session de chapitre : l'écrire dans `DEMANDES.md`.
