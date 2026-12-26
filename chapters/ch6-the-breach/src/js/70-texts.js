/* ---------- textes ----------
   Mots du Chapitre VI validés par Kevin (docs/decisions/2026-12-22-lore-c6.md, § 3), repris tels quels. « À ÉCRIRE » : phase III, pas encore codée. Aucune phrase de défaite (décision du 23 déc.). */
const VIDE=()=>_('TO WRITE','À ÉCRIRE'),RIEN=()=>'';
const TXT={
  1:{eye:()=>_('Phase I','Phase I'),boss:()=>_('The Prior','Le Doyen'),
    entree:()=>_('I must open this door. Go back where you came from, child.',"Cette porte, je dois l'ouvrir. Retourne d'où tu viens, petit."),fin:()=>_('Yes… I hear you.',"Oui… je t'entends."),dit:()=>_('Move! Let me open this door!',"Pousse-toi ! Laisse-moi ouvrir cette porte !"),mort:RIEN},
  2:{eye:()=>_('Phase II','Phase II'),boss:()=>_('Vharos, the Spectral King','Vharos, le Roi Spectral'),
    entree:()=>_('Be quiet! … No. Speak. Tell me what to do.',"Tais-toi ! … Non. Parle. Dis-moi quoi faire."),fin:()=>_('Rise, beast! Your master calls.',"Lève-toi, bête ! Ton maître t'appelle."),mort:RIEN},
  3:{eye:()=>_('Phase III','Phase III'),boss:()=>'Nocthrys',entree:VIDE,fin:VIDE,mort:RIEN}};
function applyLang(){document.documentElement.lang=LB.lang.cur;$('retryBtn').textContent=_('Retry','Réessayer');$('skip').textContent=_('Skip ›','Passer ›');LB.wardSym();if(S.mode!=='menu')vies()}
