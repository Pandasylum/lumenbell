/* ---------- bruitages : des enregistrements listés dans chapter.json, jamais de son fabriqué, aucune réverbération ----------
   Un moment du jeu = une ligne : [nom du son, volume, hauteur]. Un son commence sur son image et finit avec elle. Le volume se règle ici, nulle part ailleurs. */
const SFX={
  arret:['veilleur-blocage',.5,1],touche:['veilleur-touche',.8,1],riposte:['riposte',.7,1],impact:['impact',.8,1],
  foudre:['foudre',.9,1],annonce:['lancer',.5,1],rage:['cri-rage',.8,1],chute:['cri',.8,1],
  ting:['clochette',1,1.2],cloche:['cloche',1,1],
  /* phase I : le Veilleur */
  elan:['veilleur-esquive',.35,1],bond:['grand-elan',.4,1],charge:['charge',.4,1.1],vide:['chute-siffle',.45,1],pasNeige:['pas-neige-c4',.5,1],
  /* phase I : les Frères */
  murmure:['murmure',.6,.85],colere:['egares-rage',.6,.8],lanterne:['verre-brise-c23',.8,1.05],porte:['porte-pierre-c4',.9,1],chaine:['chaine-c1',.7,.9],
  /* phase I : la glace, la neige, les pages */
  gel:['givre-court-c4',.9,1],lance:['epine-lance',.5,.9],eclat:['glace-lance-c4',.8,1],boule:['neige-roule-c4',.95,1],mur:['glace-dresse-c4',1,1],pages:['pages-c4',1.2,1],
  souffle:['souffle-givre-c4',1,1],bloc:['glace',.7,.8],vague:['neige-roule-c4',1.1,.7],dalle:['dalle-c4',.8,1],
  /* phase II : l'armure (cuir et acier gelés), la rosace, le givre */
  ombre:['souffle-c1',1.9,1],acier:['epee',1,.9],pointe:['glace-lance-c4',.9,1.1],fauche:['givre-court-c4',1,1.15],fend:['livre-glace',.8,1.1],eclats:['verre-brise-c23',.6,1.15],couperet:['glace-dresse-c4',.8,1.25],brise:['bouclier-brise',.45,1],
  plante:['impact-lourd-c1',.95,.9],vagueG:['neige-roule-c4',1.1,1.1],rampe:['masse-dechire',.8,.8],ronde:['ronde-tourne',.45,.85],plaque:['chaine-c1',.6,.75],
  fracas:['fracas-c1',1.1,1],pluie:['pluie-verre',.5,1],armure:['bouclier-brise',.5,.8],colere2:['cri-rage',.7,.75],dresse:['glace-dresse-c4',1.1,.9]};
const son=(k,v,r)=>{const s=SFX[k];return LB.audio.play(s[0],{vol:s[1]*(v==null?1:v),rate:s[2]*(r||1)})};
