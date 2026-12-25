/* ---------- bruitages : des enregistrements listés dans chapter.json, jamais de son fabriqué, aucune réverbération ----------
   Un moment du jeu = une ligne : [nom du son, volume, hauteur]. Un son commence sur son image et finit avec elle. Le volume se règle ici, nulle part ailleurs. */
const SFX={
  /* le Veilleur */arret:['veilleur-blocage',.7,1],touche:['veilleur-touche',.8,1],casse:['bouclier-brise',.8,1],saut:['veilleur-esquive',.6,1],relache:['relache',.7,1],renvoi:['lancer',.7,.9],
  riposte:['riposte',.7,1],impact:['impact',.8,1],appel:['surcharge',.6,1],foudroie:['impact-lourd-c1',.9,1],embrase:['embrasement',.7,1],braises:['braises',.5,1],verre:['verre-brise-c23',.6,1],
  /* L'Argenté */fend:['lancer',.55,.86],plante:['baton-plante',.9,1],souffle:['souffle-c1',.5,1],vague:['maree',.7,.8],avale:['tintement-c1',.4,.8],pose:['lanterne-vibre',.6,.9],fissure:['roche-arrache',.5,1.2],
  chaine:['chaine-c1',.5,1],lancechaine:['chaine-lance',.7,1],arrache:['chaine-arme',.9,.8],
  /* le géant endormi */gronde:['grondement-c1',.8,1],roche:['roche-arrache',.7,.9],poing:['poing-sol',.8,1],
  ting:['clochette',1,1.2],cloche:['cloche',1,1]};
const son=(k,v,r)=>{const s=SFX[k];return LB.audio.play(s[0],{vol:s[1]*(v==null?1:v),rate:s[2]*(r||1)})};
