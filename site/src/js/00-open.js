(()=>{
'use strict';
/* Bouton « Commencer » : son clic est lié dès le début du script, avant tout le reste (code commun compris : LB n'est lu qu'au clic). Il masque l'écran de démarrage et lève le voile quoi qu'il arrive ;
   la suite (son, tours : start, liée plus bas dans LB.hubStart) n'est lancée que si le script est allé jusque-là. Un script interrompu laisse donc un bouton utilisable. */
{const g=document.getElementById('gate'),b=document.getElementById('gateBtn');
  if(b)b.addEventListener('click',()=>{try{g.hidden=true}catch(e){}try{LB.lift()}catch(e){document.documentElement.classList.add('lb-go')}try{if(LB.hubStart)LB.hubStart()}catch(e){}})}
