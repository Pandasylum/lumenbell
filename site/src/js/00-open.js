(()=>{
'use strict';
/* Bouton « Commencer » : son clic est lié dès le début du script, avant tout le reste (code commun compris : LB n'est lu qu'au clic). Il masque l'écran de démarrage et lève le voile quoi qu'il arrive ;
   la suite (son, tours : start, liée plus bas dans LB.hubStart) n'est lancée que si le script est allé jusque-là. Un script interrompu laisse donc un bouton utilisable. */
{const g=document.getElementById('gate'),b=document.getElementById('gateBtn');
  if(b)b.addEventListener('click',()=>{try{g.hidden=true}catch(e){}try{LB.lift()}catch(e){document.documentElement.classList.add('lb-go')}try{if(LB.hubStart)LB.hubStart()}catch(e){}});
  /* tout premier lancement (ni langue ni partie enregistrée, reconnu par le script fpLang de body.html) : la langue, puis le hub. Le bouton choisi est plein, l'autre en contour */
  const L=document.getElementById('gateLang');const B=L?L.querySelectorAll('button'):[];if(b)for(const x of B){
    x.addEventListener('focus',()=>{for(const y of B)y.classList.toggle('ghost',y!==x)});
    x.addEventListener('click',()=>{try{localStorage.setItem('lb-lang',x.dataset.l)}catch(e){}try{LB.lang.set(x.dataset.l)}catch(e){}
      /* puis le Veilleur ou la Veilleuse (09-veilleur.js) ; pas prêt : le Hub s'ouvre */let v=false;try{v=LB.choixVeilleur(()=>b.click())}catch(e){}if(!v)b.click()})}}
