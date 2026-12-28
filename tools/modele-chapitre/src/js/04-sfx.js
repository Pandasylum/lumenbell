/* ---------- bruitages : des enregistrements listés dans chapter.json, jamais de son fabriqué, aucune réverbération ----------
   Un moment du jeu = une ligne : [nom du son, volume, hauteur]. Un son commence sur son image et finit avec elle. Le volume se règle ici, nulle part ailleurs. */
const SFX={
  casse:['bouclier-brise',.8,1],riposte:['riposte',.7,1],impact:['impact',.8,1],
  foudre:['foudre',.9,1],annonce:['lancer',.5,1],rage:['cri-rage',.8,1],chute:['cri',.8,1],
  ting:['clochette',1,1.2],cloche:['cloche',1,1]};
const son=(k,v,r)=>{if(LB.SON_HERO[k])return LB.sonHero(k,v,r);const s=SFX[k];return LB.audio.play(s[0],{vol:s[1]*(v==null?1:v),rate:s[2]*(r||1)})};
