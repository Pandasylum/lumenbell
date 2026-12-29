/* ---------- version d'essai (APK et .exe de Kevin) : ajouté après les morceaux communs par build/assemble.py, seulement avec LB_ESSAI=1. Jamais dans site/ ni dans le jeu publié ----------
   « Tout ouvert » : Oui, toutes les tours, phases et difficultés, et l'Épreuve ; Non, les verrous d'un joueur. Clé lb-essai, à part : la progression n'est ni lue autrement ni modifiée. */
LB.ESSAI=true;
LB.BUILD='';   /* empreinte du commit, posée par build/assemble.py : le journal la garde avec chaque erreur */
LB.libre=()=>LB.store.get('lb-essai','1')==='1';
LB.SETTINGS_T.unshift({id:'essai',type:'toggle',label:['Everything unlocked','Tout ouvert'],get:()=>LB.libre(),set:v=>{LB.store.set('lb-essai',v?'1':'0');LB.phases.maj()}});
/* Journal d'erreurs (LB.journal, shared/js/04-journal.js), tout en bas des réglages (Kevin, 29 déc.) : « Voir » l'ouvre ; Copier, Vider, Fermer. */
LB.SETTINGS_T.push({id:'journal',type:'choice',get label(){const n=LB.journal.liste().length;return["Error log ("+n+")","Journal d'erreurs ("+n+")"]},opts:[['voir','View','Voir']],get:()=>'',set:()=>{
  const L=LB._,el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e},fond=el('div','hset'),boite=el('div','hsbox'),zone=el('textarea'),rang=el('div','hsopts');
  fond.id='lbJournal';fond.style.cssText='position:fixed;inset:0;z-index:99';fond.setAttribute('role','dialog');fond.setAttribute('aria-modal','true');
  const montre=()=>{zone.value=LB.journal.texte()||L('No errors.','Aucune erreur.')};
  zone.readOnly=true;zone.style.cssText='width:100%;height:46vh;background:#0006;color:inherit;border:1px solid currentColor;font:12px/1.35 monospace;padding:8px;box-sizing:border-box';
  rang.style.cssText='justify-content:center;margin-top:10px';
  const bouton=(t,f)=>{const b=el('button','',t);b.type='button';b.addEventListener('click',()=>f(b));rang.appendChild(b);return b};
  bouton(L('Copy','Copier'),b=>{const fait=()=>{b.textContent=L('Copied','Copié')},main=()=>{zone.select();if(document.execCommand('copy'))fait()};
    if(navigator.clipboard)navigator.clipboard.writeText(zone.value).then(fait,main);else main()});
  bouton(L('Clear','Vider'),()=>{LB.journal.vide();montre()});
  const x=bouton(L('Close','Fermer'),()=>fond.remove());
  fond.addEventListener('click',e=>{e.stopPropagation();if(e.target===fond)fond.remove()});
  montre();boite.append(el('h2','',L('Error log','Journal d\'erreurs')),zone,rang);fond.appendChild(boite);document.body.appendChild(fond);x.focus({preventScroll:true})}});
