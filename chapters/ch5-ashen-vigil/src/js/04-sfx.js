/* ---------- bruitages : des enregistrements listés dans chapter.json, jamais de son fabriqué, aucune réverbération ----------
   Un moment du jeu = une ligne : [nom du son, volume, hauteur]. Un son commence sur son image et finit avec elle. Le volume se règle ici, nulle part ailleurs. */
const SFX={
  riposte:['riposte',.7,1],impact:['impact',.8,1],
  casse:['bouclier-brise',.8,1],ting:['clochette',1,1.2],cloche:['cloche',1,1],saut:['veilleur-esquive',.6,1],fend:['lancer',.55,.86],
  /* les films */vent:['vent-froid',.5,1],lampe:['lampe-eteinte',.6,1],tourL:['tour-lumiere',.6,1],pas:['pas-neige-c4',.5,1],
  /* bois et fer : le bâton, la chaîne */
  elan:['grand-elan',.55,1],plante:['baton-plante',.9,1],pose:['coup-sourd',.5,1.2],tend:['chaine-arme',.6,1],fouet:['chaine-lance',.7,1],chaine:['chaine-c1',.6,1],lourd:['impact-lourd-c1',.6,1],
  /* cendre et dalle */
  cendre:['neige-roule-c4',.7,.82],appel:['descente',.6,.8],lache:['orbe',.6,1],choc:['coup-sourd',.8,1],sillon:['roche-arrache',.55,1.1],
  /* le géant sous la dune */
  gronde:['grondement-c1',.8,1],poing:['poing-sol',.9,1],brise:['fracas-c1',.8,1],arrache:['roche-arrache',.8,.9],pave:['chute-bloc',.8,1],
  /* les contres : la lanterne se charge, le feu part, la pierre tombe */
  charge:['surcharge',.45,1],feu:['feu-preparation',.6,1],foyer:['embrasement',.9,1],jet:['feu-jet',.7,.9],couve:['braises',.5,1],verre:['verre-brise-c23',.6,1],eboule:['dalle-c4',.8,1],bloc:['chute-bloc',.8,.9]};
/* blocage et coup reçu : la table commune aux sept chapitres (LB.SON_HERO, shared/js/16-hero.js) */
const son=(k,v,r)=>{if(LB.SON_HERO[k])return LB.sonHero(k,v,r);const s=SFX[k];return LB.audio.play(s[0],{vol:s[1]*(v==null?1:v),rate:s[2]*(r||1)})};
