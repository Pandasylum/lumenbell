/* ================= F6 : la matière commune (LB.matiere, PR 688) aux tons de chaque sort =================
   Mêmes noms que l'ancien F6 lu dans les sources du Chapitre VI, pour que jeu1.js et effets.js n'aient rien à changer. Rien n'est dessiné ici : feu, langues, voiles, grains, explosion et poussière viennent de shared/js/29-matiere.js.
   /*C6*\/ : les pièces du Chapitre VI qui s'en servent (bandeC, choc6, filet), ajoutées par build.py. */
const F6=(()=>{const M=LB.matiere,{poly,cl,ez,lp,TAU}=K6,PI=Math.PI,H2=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};let TN='feu';
/* les tons, de l'ombre à la lumière : du verre noir de son corps au violet de son œil */
const R_={vent:['#140c28','#33205c','#5f409e','#8d67cb','#bca0ec','#e8dcff','#fdfaff'],obsidienne:['#0a0616','#1e123c','#3e2474','#6e46b2','#a67aea','#dec8ff','#fcf6ff'],encre:['#040209','#0a0616','#150c2a','#251645','#3d2670','#5c3f9c']},
 HA={vent:'180,140,250',obsidienne:'170,110,255'},VI_={vent:'#eadcff',obsidienne:'#d8c2ff'};
const rampe=tn=>tn==='feu'||tn==='or'||tn==='lum'?R_[TN]||'feu':R_[tn]||K6.R[tn],T=(tn,v,a)=>M.T(rampe(tn),v,a),
 ton=(n,f)=>{const o=TN;TN=n||'feu';try{return f()}finally{TN=o}},halo=(c,x,y,r,col,a)=>LB.da.glow(c,x,y,r,HA[TN]||col,HA[TN]?a*.55:a),vif=col=>VI_[TN]||col,sombre=col=>HA[TN]?'#101428':col;
const masse=(c,B,tn,v)=>M.masse(c,rampe(tn),B,v),grainsM=(c,tn,P,v,a)=>M.grains(c,rampe(tn),P,cl(v),a),nuage=(c,B,tn,v,a)=>M.nuage(c,rampe(tn),B,v,a);
/* une langue : le vent n'en a pas, il n'est pas du feu */
const langue=(c,x,y,a,l,s,t,tn)=>M.langue(c,x,y,a,l,s,t,rampe(tn||'feu'),1),flammeJ=(c,x,y,a,l,s,t)=>{if(TN!=='vent')langue(c,x,y,a,l,s,t)},foyer6=(c,x,y,w,h,t,s,l)=>{if(TN!=='vent')M.foyer(c,x,y,w,h,t,s,l,rampe('feu'))};
const boom=(c,p,u,R,sd,o)=>M.boom(c,p[0],p[1],u,R,{ton:rampe('feu'),nuit:TN==='feu'?'suie':R_.encre,seed:sd,...o});
/*C6*/
return{ton,halo,vif,sombre,T,H2,masse,nuage,langue,boom,grainsM,bandeC,flammeJ,foyer6,choc6,filet}})();
