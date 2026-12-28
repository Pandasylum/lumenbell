/* ---------- langue et texte ----------
   Choix mémorisé (lb-lang) prioritaire ; sinon la langue de l'appareil (français si elle commence par « fr »), sinon anglais.
   LB.LANGS : ordre des boutons de langue (celui du Chapitre I). */
LB.LANGS=['en','fr'];
LB.lang={cur:'en',change:[],   /* change : à rappeler quand la langue change dans les réglages (menu du chapitre, hub) */
  init(){let l='en';try{const nl=(navigator.languages&&navigator.languages[0])||navigator.language||'';if(/^fr/i.test(nl))l='fr'}catch(e){}
    const v=LB.store.get(LB.key('lang'),null);if(LB.LANGS.includes(v))l=v;return LB.lang.cur=l},
  set(l){if(!LB.LANGS.includes(l))return;LB.lang.cur=l;LB.store.set(LB.key('lang'),l);LB.lang.change.forEach(f=>f())}};
LB._=(en,fr)=>LB.elle(LB.lang.cur==='fr'?fr:en);
/* La Veilleuse (Kevin, 28 déc. 2026) : si le joueur l'a choisie (LB.heroine), son nom et les accords suivent dans tous les textes, qui passent tous par LB._.
   Son nom, partout : le, du, au Veilleur ; l'ordre (« les Veilleurs », « une armure de Veilleur ») ne bouge pas. Les phrases où d'autres mots changent : LB.elle.mots([[avant, après], …]), dans chaque chapitre (03-veilleuse.js). */
LB.elle=(()=>{const M=new Map(),NOM={Le:'La Veilleuse',le:'la Veilleuse',du:'de la Veilleuse',Du:'De la Veilleuse',au:'à la Veilleuse',Au:'À la Veilleuse'};
  const f=s=>typeof s!=='string'||!LB.heroine()?s:M.get(s)||(s.includes('Veilleur')?s.replace(/(^|[^A-Za-zÀ-ÿ])([LldDaA][eu]) Veilleur(?![A-Za-zÀ-ÿ])/g,(t,a,b)=>a+(NOM[b]?NOM[b]:b+' Veilleur')):s);
  f.mots=L=>{for(const [a,b] of L)M.set(a,b)};return f})();
