/* ---------- LB.access : réglages d'accessibilité, communs à tous les chapitres et au hub (Kevin, 22 déc. 2026 ; docs/decisions/2026-12-22-accessibilite.md) ----------
   Chaque réglage est une clé lb-<nom> (0 ou 1). bg : son quand la fenêtre n'est plus active ; shake : secousses de l'écran ; flash : éclairs réduits ;
   deux : tenir en deux appuis ; dalton : mode daltonien (une seule couleur, le violet, pour les signaux lus à la couleur). */
LB.access=(()=>{
  const DEF={bg:false,shake:true,flash:false,deux:false,dalton:false},memo={};
  const get=k=>k in memo?memo[k]:(memo[k]=LB.store.get(LB.key(k),DEF[k]?'1':'0')==='1');
  return{T:{violet:'#7a2cff',violetRgb:'122,44,255',voile:.3,foudre:.55},
    get,set(k,v){memo[k]=!!v;LB.store.set(LB.key(k),v?'1':'0')},
    voile(){return get('flash')?LB.access.T.voile:1},      /* facteur des voiles et éclairs plein écran */
    foudre(){return get('flash')?LB.access.T.foudre:1}};   /* facteur des foudres */
})();
