/* ---------- bruitages : des enregistrements listés dans chapter.json, jamais de son fabriqué, aucune réverbération ----------
   Un moment du jeu = une ligne : [nom du son, volume, hauteur]. Un son commence sur son image et finit avec elle. Le volume se règle ici, nulle part ailleurs.
   Un plan (19-p1-plans.js) cite ses bruits par leur clé : sons:[[clé, instant, volume, 1 si seulement quand le contre part]]. */
const SFX={
  arret:['veilleur-blocage',.7,1],touche:['veilleur-touche',.8,1],casse:['bouclier-brise',.8,1],riposte:['riposte',.6,1],impact:['impact',.8,1],elan:['veilleur-esquive',.7,1],
  foudre:['foudre',.7,1],rage:['cri-rage',.6,.8],pousse:['contre-leger',.5,1],annonce:['lancer',.5,1],chute:['cri',.8,1],
  chaine:['chaine-c1',.6,1],lanceC:['chaine-lance',.6,1],feu:['embrasement',.6,1],brulot:['feu-jet',.55,1],souffle:['souffle-c1',.55,1],
  cle:['porte-pierre-c4',.6,1.1],dalles:['roche-arrache',.6,1],fracas:['fracas-c1',.7,1],etoffe:['liane-fouet-c3',.55,1],claque:['liane-claque-c3',.6,1],murmure:['murmure',.6,1],yeux:['yeux',.55,1],
  porte:['coup-sourd',.95,1],lourd:['impact-lourd-c1',.85,1],explose:['explosion',.6,1],surcharge:['surcharge',.45,1],verre:['verre-brise-c23',.6,1],pluie:['pluie-verre',.5,1],montee:['montee',.5,1],decharge:['decharge',.6,1],elanG:['grand-elan',.7,1],
  bois:['bois-craque-c3',.6,1],planches:['planches',.8,1],braises:['braises',.45,1],boit:['ronde-tourne',.6,.9],tinte:['tintement-c1',.6,1],bloc:['chute-bloc',.7,1],
  gronde:['grondement-c1',.7,1],ailes:['ailes',.65,1],vent:['vent-froid',.55,1],obsi:['verre-brise-c23',.45,.8],siffle:['chute-siffle',.5,1],lampe:['lampe-eteinte',.6,1],tour:['tour-lumiere',.65,1],rayon:['rayon',.6,1],porte2:['porte-pierre-c4',.65,1],onde6:['contre-onde',.75,1],roche:['roche-arrache',.65,.85],mue:['transformation',.6,1],
  /* les voix : le Doyen, puis le Doyen et l'Umbryn sous lui (docs/planches/src-c6-scenes/voix) */
  doyen1:['voix-c6-porte',1,1],doyen2:['voix-c6-petit',1,1],doyen3:['voix-c6-entends',1,1],doyen4:['voix-c6-pousse',1,1],prends1:['voix-c6-prends',1,1],prends2:['voix-c6-ouvre',1,1],prends3:['voix-c6-donne',1,1],prends4:['voix-c6-tout',1,1]};
const son=(k,v,r)=>{const s=SFX[k];return LB.audio.play(s[0],{vol:s[1]*(v==null?1:v),rate:s[2]*(r||1)})};
