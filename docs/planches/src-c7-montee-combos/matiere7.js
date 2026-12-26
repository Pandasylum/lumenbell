/* ================= F6 : la matière commune (LB.matiere, shared/js/29-matiere.js) sous les noms des combos =================
   Rien n'est dessiné ici : chaque pièce appelle celle du jeu. Un sort choisit son ton (F6.ton), jamais sa façon de dessiner.
   TONS : six couleurs, du sombre au clair ; 'feu', 'rouille', 'pierre' et 'suie' sont déjà dans la matière commune. */
const F6=(()=>{const M=LB.matiere,{H:H2}=M,PI=Math.PI;
const TONS={eau:['#0a2832','#165462','#2f8f98','#5cb8ba','#9eded8','#fbfffd'],feuilles:['#141e0c','#2a421a','#547a2a','#86a442','#b8d06a','#fcffec'],fleurs:['#301f2a','#5e3c4e','#966676','#c4969e','#e6c6c8','#fffbf8'],
 encre:['#060a1e','#0c183e','#1a326e','#345ca4','#6ea0d6','#f8fdff'],pages:['#2c4264','#567aa2','#88acce','#b4d0e6','#d6e8f4','#ffffff'],cendre:['#120f17','#29232c','#453c46','#675b63','#978a8c','#d8cbc4'],moellon:['#33222e','#6b4c54','#a5817e','#d2b09e','#f0dabd','#fff8e8'],gravat:['#3a3140','#64535f','#8f7a80','#b8a3a2','#dccac4','#fffaf4'],
 vent:['#160e2a','#35215f','#6042a0','#8e6ccc','#bca0ec','#fdfaff'],obsidienne:['#0c0718','#1e123a','#3e2474','#6e46b2','#a67aea','#fcf6ff']},
 HA={eau:'150,232,224',rouille:'226,160,110',feuilles:'206,236,130',fleurs:'248,208,212',encre:'110,170,230',pages:'200,226,246',cendre:'226,208,186',gravat:'240,230,216',moellon:'246,224,190',vent:'180,140,250',obsidienne:'170,110,255'};
let TN='feu';
/* 'feu' dans une pièce veut dire : le ton du moment */
const R=n=>{if(n==='feu')n=TN;return TONS[n]||(M.R[n]?n:n==='fer'?'pierre':K6.R[n]||n)},feu=()=>TN==='feu',T=(n,v,a)=>M.T(R(n),v,a);
const ton=(n,f)=>{const o=TN;TN=n||'feu';try{return f()}finally{TN=o}},halo=(c,x,y,r,col,a)=>LB.da.glow(c,x,y,r,HA[TN]||col,HA[TN]?a*.55:a),vif=col=>feu()?col:M.T(R('feu'),.9,1),sombre=col=>feu()?col:'#101428';
const masse=(c,B,n,v,a)=>M.masse(c,R(n),B,v,a),grainsM=(c,n,P,v,a)=>M.grains(c,R(n),P,v,a);
/* une bande [x, y, nx, ny, -demi, demi] coule */const bandeC=(c,P,t,v,f,nf,n,large)=>M.flot(c,P.map(p=>[p[0],p[1],p[2],p[3],p[5]]),t,R(n||'feu'),v,f,nf,large);
/* seul le feu a des langues */const flammeJ=(c,x,y,a,l,s,t)=>{if(feu())M.langue(c,x,y,a,l,s,t,'feu',1)},foyer6=(c,x,y,w,h,t,s,l)=>{if(feu())M.foyer(c,x,y,w,h,t,s,l)};
/* une explosion de rayon r ; an : son sens */const boom=(c,p,u,r,sd,o)=>M.boom(c,p[0],p[1],u,r,{ton:R('feu'),nuit:feu()?'suie':R('feu'),dur:.9,seed:sd,...o});
/* un coup : le même qu'aux six autres chapitres (LB.contre.coup), aux éclats ec de ce qui frappe */const choc6=(c,p,u,k,n,sd,o)=>{o=o||{};M.boom(c,p[0],p[1],u,116*k,{ton:'or',bord:feu()?'feu':R('feu'),nuit:feu()?'rouille':R('feu'),an:o.an==null?null:o.an,dur:.54,seed:3+(sd||0),ec:o.ec&&R(o.ec),ne:o.ne||Math.round(12*k),sol:o.sol,sansF:k<.8})};
return{TONS,nom:()=>TN,ton,halo,vif,sombre,feu,R,T,H2,masse,grainsM,bandeC,flammeJ,foyer6,boom,choc6}})();
