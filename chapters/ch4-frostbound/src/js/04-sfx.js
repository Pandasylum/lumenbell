/* ---------- bruitages : des enregistrements listés dans chapter.json, jamais de son fabriqué, aucune réverbération ----------
   Un moment du jeu = une ligne : [nom du son, volume, hauteur]. Un son commence sur son image et finit avec elle. Le volume se règle ici, nulle part ailleurs. */
const SFX={
  arret:['veilleur-blocage',.7,1],touche:['veilleur-touche',.8,1],riposte:['riposte',.7,1],impact:['impact',.8,1],
  foudre:['foudre',.9,1],annonce:['lancer',.5,1],rage:['cri-rage',.8,1],chute:['cri',.8,1],
  ting:['clochette',1,1.2],cloche:['cloche',1,1],
  /* phase I */
  evite:['veilleur-blocage',0,1],elan:['veilleur-esquive',.6,1],bond:['grand-elan',.7,1],charge:['charge',.6,1.1],vide:['chute-siffle',.8,1],lanterne:['verre-brise-c23',.8,1.05],mur:['glace',.8,.8],porte:['chaine-c1',.8,.9]};
const son=(k,v,r)=>{const s=SFX[k];if(!s[1])return;return LB.audio.play(s[0],{vol:s[1]*(v==null?1:v),rate:s[2]*(r||1)})};
