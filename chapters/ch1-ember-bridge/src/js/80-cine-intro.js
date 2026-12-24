/* ---------- cinématique d'introduction (cadre commun LB.cine, shared/js/24-cine.js ; drapeau « vue » lb-ch1-intro) ----------
   Image et musique : une vidéo (LB.film, shared/js/42-film.js) ; dessin d'origine : cinematiques/c1/intro.js. Ici : les textes et ce qui reste dans la langue du joueur. */
const CINE=(()=>{
  LB.cine.mount();
  const SC=[
    {d:6,en:'For a thousand winters, the mountain has burned beneath its stone.',fr:'Depuis mille hivers, la montagne brûle sous sa pierre.'},
    {d:7,en:'In the valleys below, the villages sleep, kept safe by a single stone bridge. Beneath its arch lies a foundry forgotten by all, even by those who keep watch.',fr:"Dans les vallées, les villages dorment, à l'abri d'un unique pont de pierre. Sous son arche dort une fonderie oubliée de tous, même de ceux qui veillent."},
    {d:7,en:'On the bridge, a lone silhouette: the Watcher, a member of an order sworn to protect the Bound Spires. His lantern lives with him.',fr:"Sur le pont, une seule silhouette : le Veilleur, membre d'un ordre qui protège les Flèches liées. Sa lanterne vit avec lui."},
    {d:9.5,en:'Tonight, a chain gives way beneath the mountain. The Ember Colossus climbs toward the light.',fr:"Cette nuit, une chaîne cède sous la montagne. Le Colosse de braise remonte vers la lumière."},
    {d:7.5,en:'If the Watcher falls, the fire will reach the villages.',fr:'Si le Veilleur tombe, le feu atteindra les villages.'}
  ];
  const TITRE=4.4;   /* le titre se lève dans le dernier plan (s) */
  SC[4].draw=(p,t,lt,st,c)=>LB.title(c,lt,TITRE,{col:LB.CH_COL[1],sub:_('CHAPTER I · EMBER BRIDGE','CHAPITRE I · EMBER BRIDGE')});
  return LB.cine.create({key:'intro',film:'intro',scenes:SC});
})();
