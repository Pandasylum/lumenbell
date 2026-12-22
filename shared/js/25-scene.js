/* ---------- LB.scene : les scènes de phase (entrée, fin, changement en cours de phase), une seule règle pour toute la série (Kevin, 22 déc. 2026) ----------
   La première fois, la scène se regarde en entier ; ensuite elle se passe (bouton « Passer », Entrée, Espace, Échap). En Épreuve rien ne se joue : les combats seuls.
   Jamais rejouée par « Réessayer ». Décision docs/decisions/2026-12-22-scenes-de-phase.md.
   LB.scene.joue(k, passe, trial) : au départ d'une scène, k = 'p<n>in' | 'p<n>out' | autre (drapeau lb-chN-cine-k), passe() la mène à sa fin. Rend false en Épreuve :
   au chapitre d'aller tout de suite à la suite. LB.scene.fin() à la fin naturelle ou passée : drapeau « vue », bouton caché. coupe() : abandon (menu, nouvelle partie), rien d'écrit.
   passe() / touche(e) : passent la scène en cours si elle est déjà vue. LB.scene.chute : en Épreuve, temps laissé à la chute du boss avant la suite. */
LB.SCENE_T={chute:2.6};
LB.scene=(()=>{
  let cur=null,bt=null;
  const cle=k=>LB.key('cine-'+k),vue=k=>LB.store.get(cle(k),'0')==='1';
  const bouton=()=>{if(!bt){bt=document.getElementById('skip');if(bt)bt.addEventListener('click',e=>{passe();e.currentTarget.blur()})}if(bt)bt.hidden=!(cur&&vue(cur.k))};
  function coupe(){cur=null;bouton()}
  function fin(){if(!cur)return;LB.store.set(cle(cur.k),'1');coupe()}
  function joue(k,passe,trial){cur=trial?null:{k,passe};bouton();return!trial}
  function passe(){if(!cur||!vue(cur.k))return false;const f=cur.passe;fin();f();return true}
  return{joue,fin,coupe,passe,vue,cle,get enCours(){return cur&&cur.k},
    touche(e){if(!cur||!LB.CINE_T.keys.includes(e.key))return false;e.preventDefault();passe();return true},chute:()=>LB.SCENE_T.chute};
})();
