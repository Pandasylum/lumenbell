/* ---------- LB.mem : mémoire des calques pré-rendus, un jeu de calques par « ensemble », libéré hors de son écran ----------
   Un ensemble (« set ») regroupe des calques qu'un module construit à la demande et garde en cache (décor, boss, scène de menu).
   Il déclare les écrans qui s'en servent (uses) et une fonction free() qui REND LE MODULE RECONSTRUCTIBLE : après free(), le premier accès reconstruit
   (le module appelle LB.mem.use(nom) à chaque accès). Aucun calque libéré n'est donc jamais dessiné vide.
   - LB.mem.set(nom,{uses:[écrans],free:fn}) : déclare l'ensemble.
   - LB.mem.use(nom) : à appeler à chaque accès à l'ensemble (le construit s'il n'existe pas encore : c'est le module qui le fait).
     Hors de ses écrans, l'usage est « de passage » : l'ensemble est libéré quand plus personne ne s'en sert depuis LB.MEM_T.idle ms.
   - LB.mem.enter(écran) : l'écran courant change ; les ensembles construits qui ne servent pas à ce nouvel écran sont libérés tout de suite.
   - LB.mem.canvas() / LB.mem.zero(c) : créer un calque suivi (libérable) / en libérer les pixels (taille 0). Les références faibles évitent de retenir les calques jetables.
   - LB.mem.stat() : {nom:{built,screens}} pour les sondes (tests/mem-probe.js).
   Rien ne tourne en continu : un seul setTimeout par ensemble, seulement pendant un usage de passage. */
LB.MEM_T={idle:1500};   /* ms sans usage avant de libérer un ensemble utilisé hors de ses écrans */
LB.mem=(()=>{
  const sets=new Map();let scr=null;
  const zero=c=>{if(c){c.width=c.height=0}};
  const mkTrack=()=>{
    let refs=[];
    return{
      add(c){if(refs.length>=256)refs=refs.filter(r=>r.deref());refs.push(new WeakRef(c));return c},
      free(){for(const r of refs){const c=r.deref();if(c)zero(c)}refs=[]}}};
  function free(s){if(!s.built)return;s.built=false;if(s.timer){clearTimeout(s.timer);s.timer=0}s.free()}
  function arm(s){
    if(s.timer)return;
    const go=()=>{s.timer=0;const left=LB.MEM_T.idle-(performance.now()-s.last);
      if(left>5){s.timer=setTimeout(go,left);return}
      if(s.built&&!s.uses.has(scr))free(s)};
    s.timer=setTimeout(go,LB.MEM_T.idle)}
  return{
    set(name,o){sets.set(name,{name,uses:new Set(o.uses||[]),free:o.free,built:false,last:0,timer:0});return name},
    use(name){const s=sets.get(name);if(!s)return;s.built=true;if(!s.uses.has(scr)){s.last=performance.now();arm(s)}},
    enter(screen){if(screen===scr)return;scr=screen;sets.forEach(s=>{if(s.built&&!s.uses.has(screen))free(s)})},
    screen:()=>scr,
    tracker:mkTrack,zero,
    stat(){const o={};sets.forEach((s,n)=>{o[n]={built:s.built,screens:[...s.uses]}});return o}}
})();
