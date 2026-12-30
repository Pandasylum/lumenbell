/* ---------- textes ----------
   Mots du Chapitre VI validés par Kevin (docs/decisions/2026-12-22-lore-c6.md, § 3), repris tels quels. Aucune phrase de défaite (décision du 23 déc.). */
const RIEN=()=>'';
const TXT={
  1:{eye:()=>_('Phase I','Phase I'),boss:()=>_('The Prior','Le Doyen'),
    entree:()=>_('I must open this door. Go back where you came from, child.',"Cette porte, je dois l'ouvrir. Retourne d'où tu viens, petit."),fin:()=>_('Yes… I hear you.',"Oui… je t'entends."),dit:()=>_('Move! Let me open this door!',"Pousse-toi ! Laisse-moi ouvrir cette porte !"),mort:RIEN},
  2:{eye:()=>_('Phase II','Phase II'),boss:()=>_('Vharos, the Spectral King','Vharos, le Roi Spectral'),
    entree:()=>_('Be quiet! … No. Speak. Tell me what to do.',"Tais-toi ! … Non. Parle. Dis-moi quoi faire."),fin:()=>_('Rise, beast! Your master calls.',"Lève-toi, bête ! Ton maître t'appelle."),mort:RIEN},
  3:{eye:()=>_('Phase III','Phase III'),boss:()=>'Nocthrys',boss2:()=>_('Vharos, the Spectral King','Vharos, le Roi Spectral'),boss3:()=>_('Vharos, the Devoured','Vharos, le Dévoré'),
    entree:()=>_('The king has fallen silent. Above the ruins, something ancient opens its eyes.',"Le roi s'est tu. Au-dessus des ruines, quelque chose de très ancien ouvre les yeux."),passage2:()=>_('Take whatever you want from me. Just open it! Give it to me! Give me everything!',"Prends ce que tu veux de moi. Mais ouvre-la ! Donne ! Donne-moi tout !"),
    fin:()=>_('The obsidian falls away, and the voice goes silent. All that is left is an old man on his knees, and his lantern has gone out.',"L'obsidienne tombe, la voix se tait. Il ne reste qu'un vieil homme à genoux et sa lanterne éteinte."),mort:RIEN}};
function applyLang(){document.documentElement.lang=LB.lang.cur;$('retryBtn').textContent=_('Retry','Réessayer');$('skip').textContent=_('Skip ›','Passer ›');LB.wardSym();if(S.mode!=='menu')vies()}
