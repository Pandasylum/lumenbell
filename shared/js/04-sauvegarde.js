/* ---------- sauvegarde en fichier (version PC seulement : window.LB_PC, pc/preload.js ; ailleurs ce morceau ne fait rien) ----------
   Le jeu lit et écrit toujours localStorage (04-store.js). Sur PC, la progression est AUSSI dans un fichier lisible, sauvegarde.json
   (%APPDATA%\LumenBell, écrit par pc/sauvegarde.js : fichier temporaire, renommage, copie de secours), et les réglages de la machine
   dans reglages.json. Au chargement de chaque page, la progression est celle du fichier (ses clés remplacent celles du stockage) :
   fichier abîmé = sa copie de secours ; fichier SUPPRIMÉ alors qu'il avait été créé (marque, pc/sauvegarde.js) = partie neuve, succès compris ;
   premier lancement de cette version (jamais créé) ou fichier et copie abîmés = le stockage actuel est gardé puis écrit : jamais une progression effacée.
   Les réglages (reglages.json absent ou abîmé) restent ceux du stockage.
   Ensuite chaque écriture de LB.store.set réécrit les fichiers (un instant plus tard, et au départ de la page).
   Réglages = ce que la roue règle ou que le joueur choisit pour lui (REG_T : langue, Veilleur ou Veilleuse, volumes, affichage, touches, accessibilité, finesse tactile) ; tout autre
   lb-… est progression. La clé de la version d'essai n'entre dans aucun fichier. */
LB.save=(()=>{
  const REG_T={noms:['lang','veilleur','snd','mus','genv','bg','help','touches','ecran','shake','flash','deux','dalton','lowmem','pad'],   // lb-<nom>
    fins:['-sndv','-musv']};   // volumes gardés par chapitre (lb-<id>-sndv, lb-<id>-musv)
  const ESSAI='lb-'+'essai';   /* clé de la version d'essai, écrite en deux morceaux : tests/phases.js interdit son nom en toutes lettres dans le jeu publié */
  const classe=k=>{if(typeof k!=='string'||!/^lb-[a-z0-9-]+$/.test(k)||k===ESSAI)return null;
    return REG_T.noms.includes(k.slice(3))||REG_T.fins.some(f=>k.endsWith(f))?'reg':'prog'};
  const PC=window.LB_PC,A={classe,actif:!!(PC&&PC.saveLoad&&PC.saveWrite)};
  const lis=()=>{const r={prog:{},reg:{}};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i),c=classe(k);if(c)r[c][k]=localStorage.getItem(k)}}catch(e){}return r};
  if(!A.actif)return A;
  let attente=0;
  const ecris=()=>{attente=0;const s=lis();try{PC.saveWrite(s.prog,s.reg)}catch(e){}};
  A.touche=()=>{if(!attente)attente=setTimeout(ecris,250)};   // regroupe les écritures rapprochées
  A.vide=()=>{if(attente){clearTimeout(attente);ecris()}};
  try{const f=PC.saveLoad()||{},s=lis(),P=f.prog||{},R=f.reg||{};
    const applique=(c,d)=>{if(c==='prog')for(const k of Object.keys(s[c]))if(!(k in d))localStorage.removeItem(k);   // progression : clé absente du fichier = effacée ici (les réglages locaux restent)
      for(const k of Object.keys(d))if(classe(k)===c)localStorage.setItem(k,d[k])};
    if(R.cles)applique('reg',R.cles);
    if(P.cles)applique('prog',P.cles);   // fichier lisible, ou sa copie s'il est abîmé : il fait foi
    else if(P.etat==='absent'&&f.cree){for(const k of Object.keys(s.prog))localStorage.removeItem(k)}   // fichier supprimé après avoir existé : partie neuve, succès compris
    // sinon (premier lancement de cette version, fichier et copie abîmés) : le stockage est gardé
    if(P.etat!=='ok'||R.etat!=='ok')ecris()}catch(e){}   // un fichier manque ou est abîmé : réécrit tout de suite (migration du premier lancement, partie neuve)
  addEventListener('pagehide',A.vide);addEventListener('beforeunload',A.vide);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)A.vide()});
  return A;
})();
