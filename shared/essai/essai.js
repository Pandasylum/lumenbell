/* ---------- version d'essai (APK et .exe de Kevin) : ajouté après les morceaux communs par build/assemble.py, seulement avec LB_ESSAI=1. Jamais dans site/ ni dans le jeu publié ----------
   « Tout ouvert » : Oui, toutes les tours, phases et difficultés, et l'Épreuve ; Non, les verrous d'un joueur. Clé lb-essai, à part : la progression n'est ni lue autrement ni modifiée. */
LB.ESSAI=true;
LB.libre=()=>LB.store.get('lb-essai','1')==='1';
LB.SETTINGS_T.unshift({id:'essai',type:'toggle',label:['Everything unlocked','Tout ouvert'],get:()=>LB.libre(),set:v=>{LB.store.set('lb-essai',v?'1':'0');LB.phases.maj()}});
