/* Demo : pas de carte du monde (le vrai fichier est site/src/js/08-carte.js, que le build de la demo ne lit pas ; HUB_CARTE y vaut false). */
LB.carte={MAX:2,precharge(){return Promise.resolve()},ouvre(){return{fermer(){}}},deja(){return[]}};
