/* ---------- bruitages : des enregistrements listés dans chapter.json, jamais de son fabriqué, aucune réverbération ----------
   Un moment du jeu = une ligne : [nom du son, volume, hauteur]. Un son commence sur son image et finit avec elle. Le volume se règle ici, nulle part ailleurs.
   Un plan (19-plans-p1.js) cite ses bruits par leur clé : sons:[[clé, instant, volume, 1 si seulement quand le contre part]]. */
const SFX={
  arret:['veilleur-blocage',.7,1],touche:['veilleur-touche',.8,1],casse:['bouclier-brise',.8,1],riposte:['riposte',.6,1],impact:['impact',.8,1],elan:['veilleur-esquive',.7,1],
  foudre:['foudre',.7,1],rage:['cri-rage',.6,.8],pousse:['contre-leger',.5,1],annonce:['lancer',.5,1],chute:['cri',.8,1],
  chaine:['chaine-c1',.6,1],lanceC:['chaine-lance',.6,1],feu:['embrasement',.6,1],brulot:['feu-jet',.55,1],souffle:['souffle-c1',.55,1],
  cle:['porte-pierre-c4',.6,1.1],dalles:['roche-arrache',.6,1],fracas:['fracas-c1',.7,1],etoffe:['liane-fouet-c3',.55,1],claque:['liane-claque-c3',.6,1],murmure:['murmure',.6,1],yeux:['yeux',.55,1],
  porte:['coup-sourd',.95,1],lourd:['impact-lourd-c1',.85,1],explose:['explosion',.6,1],surcharge:['surcharge',.45,1],verre:['verre-brise-c23',.6,1],pluie:['pluie-verre',.5,1],montee:['montee',.5,1],decharge:['decharge',.6,1],elanG:['grand-elan',.7,1],
  bois:['bois-craque-c3',.6,1],planches:['planches',.8,1],braises:['braises',.45,1],boit:['ronde-tourne',.6,.9],tinte:['tintement-c1',.6,1],bloc:['chute-bloc',.7,1],
  grondement:['grondement-c1',.6,1],siffle:['chute-siffle',.5,1],tonnerre:['tonnerre',.5,1],froid:['vent-froid',.6,1],foudreC:['foudre-c1',.8,1],arme:['chaine-arme',.65,1],garde:['garde-claque',.6,1],cloche:['cloche-felee',.6,1],claire:['cloche',1,1],rayon:['rayon',.6,1],racines:['racines',.6,1],gronde:['grondement-c1',.7,1],ailes:['ailes',.65,1],vent:['vent-froid',.55,1],obsi:['verre-brise-c23',.45,.8],lampe:['lampe-eteinte',.6,1],tour:['tour-lumiere',.65,1],porte2:['porte-pierre-c4',.65,1],onde6:['contre-onde',.75,1],roche:['roche-arrache',.65,.85],mue:['transformation',.6,1],
  /* l'intro et la fin (80-cine.js) */
  tremble:['flamme-baisse',.6,1],grondeI:['grondement',.6,1],poing:['poing-sol',.8,1],oeil:['yeux',.5,1],tourL:['tour-lumiere',.6,1],vibre:['lanterne-vibre',.4,1],eteint:['lampe-eteinte',.7,1],
  /* les voix : le Doyen, puis le Doyen et l'Umbryn sous lui (docs/planches/src-c6-scenes/voix) */
  doyen1:['voix-c6-porte',1,1],doyen2:['voix-c6-petit',1,1],doyen3:['voix-c6-entends',1,1],doyen4:['voix-c6-pousse',1,1],
  doyen5:['voix-c6-lanterne',1,1],
  roi1:['voix-c6-taistoi',1,1],roi2:['voix-c6-parle',1,1],roi3:['voix-c6-dismoi',1,1],roi4:['voix-c6-levetoi',1,1],roi5:['voix-c6-appelle',1,1],
  prends1:['voix-c6-prends',1,1],prends2:['voix-c6-ouvre',1,1],prends3:['voix-c6-donne',1,1],prends4:['voix-c6-tout',1,1]};
/* le blocage et le coup reçu sonnent à deux voix, comme aux Chapitres I à III : le son commun du chapitre I (bloquer, encaisser) sous celui du Veilleur ; volumes réglés pour que le total égale celui des C2 et C3 (blocage .5 + .3 = .8, coup reçu .55 + .4 = .95) */
const SFX2={arret:['bloquer',0.1],touche:['encaisser',0.15]};
const son=(k,v,r)=>{const s=SFX[k],d=SFX2[k];if(d)LB.audio.play(d[0],{vol:d[1]*(v==null?1:v),rate:r||1});return LB.audio.play(s[0],{vol:s[1]*(v==null?1:v),rate:s[2]*(r||1)})};
