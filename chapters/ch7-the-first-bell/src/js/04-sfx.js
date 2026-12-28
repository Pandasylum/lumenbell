/* ---------- bruitages : des enregistrements listés dans chapter.json, jamais de son fabriqué, aucune réverbération ----------
   Un moment du jeu = une ligne : [nom du son, volume, hauteur]. Un son commence sur son image et finit avec elle. Le volume se règle ici, nulle part ailleurs. */
const SFX={
  arret:['veilleur-blocage',.7,1],touche:['veilleur-touche',.8,1],casse:['bouclier-brise',.8,1],riposte:['riposte',.6,1],impact:['impact',.8,1],
  foudre:['foudre',.9,1],annonce:['lancer',.5,1],rage:['cri-rage',.8,1],chute:['cri',.8,1],
  ting:['clochette',1,1.2],cloche:['cloche',1,1],
  /* la montée (21-p1-tables.js) : chaque géant reprend les bruits de son chapitre */
  chaine:['chaine-c1',0.6,1],fouet:['chaine-lance',0.6,1],montee:['montee',0.5,1],souffle:['souffle-c1',0.6,1],explose:['explosion',0.6,1],braises:['braises',0.5,1],
  etoffe:['grand-elan',0.5,1],lourd:['impact-lourd-c1',0.8,1],eteint:['lampe-eteinte',0.6,1],poing:['poing-sol',0.8,1],dalles:['roche-arrache',0.6,1],maree:['maree',0.6,1],
  planches:['planches',0.7,1],tourne:['ronde-tourne',0.6,1],ancre:['ancre-c2',0.7,1],glas:['glas-court',0.7,1],glasS:['cloche-sourde-c2',0.6,1],rouille:['surcharge',0.45,0.8],
  corne:['corne-brume',0.6,1],fleurs:['contre-petales',0.6,1],cerfs:['cerf-souffle',0.6,1],essaim:['essaim',0.5,1],pietine:['cerf-pietine',0.7,1],bois:['bois-craque-c3',0.6,1],
  brame:['cerf-brame',0.7,1],ronces:['racines',0.6,1],feuilles:['pas-feuilles-c3',0.7,1],encre:['masse-molle',0.6,0.8],pages:['pages-c4',0.7,1],glaceD:['glace-dresse-c4',0.7,1],
  glaceL:['glace-lance-c4',0.6,1],serre:['chaine-arme',0.65,1],bloc:['chute-bloc',0.7,1],fer:['garde-claque',0.6,0.8],vent:['vent-froid',0.55,1],gronde:['grondement-c1',0.65,1],
  cassure:['fracas-c1',0.7,1],ailes:['ailes',0.65,1],obsi:['verre-brise-c23',0.5,0.8],souffleD:['feu-jet',0.6,0.85],dragon:['creature',0.6,0.8],fantome:['orbe',0.4,1],
  portail:['portail-c7',.9,1],pas:['pas',.5,1],lanterne:['allumage',0.6,1],perce:['rayon',0.6,1],coupF:['foudre-c1',0.7,1],coupL:['contre-onde',0.75,1],pousse:['contre-leger',0.5,1],elan:['veilleur-esquive',0.7,1],
  /* les trois fins (80-cine.js) */
  grosse:['grosse-cloche',.8,1],reponse:['fin-reponse',.4,1],felee:['fin-felee',.5,1],fendue:['fin-fendue',.7,1],mer:['fin-mer',.5,1],lourdF:['fin-lourd',.8,1],grondeF:['fin-gronde',.5,1],chaineF:['chaine-c1',.42,1],braisesF:['fin-braises',.35,1],
  eteintF:['fin-eteint',.4,1],allumeF:['fin-allume',.4,1],pose:['baton-plante',.45,1],ferme:['fin-ferme',.5,1],tombe:['fin-tombe',.5,1],coeur:['fin-coeur',.55,1],sourd:['sourd-profond',.7,1],
  /* la voix du Premier, à son entrée */premier1:['voix-c7-approche',1,1],/* et au final, quand il nous a donné sa lumière */premier2:['voix-c7-tenir',1,1]};
/* le blocage et le coup reçu sonnent à deux voix, comme dans les autres chapitres */
const SFX2={arret:['bloquer',.1],touche:['encaisser',.15]};
const son=(k,v,r)=>{const s=SFX[k],d=SFX2[k];if(d)LB.audio.play(d[0],{vol:d[1]*(v==null?1:v),rate:r||1});return LB.audio.play(s[0],{vol:s[1]*(v==null?1:v),rate:s[2]*(r||1)})};
