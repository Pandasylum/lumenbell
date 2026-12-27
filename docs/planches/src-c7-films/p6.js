/* ---------- plan 5 : la nuit entière, la tour au milieu des nuages ; la caméra s'élève lentement, le nom du jeu paraît dans le ciel ---------- */
function plan5(c,t){const e=so(w(t,-2,7.5));cam({x:lp(-40,20,e),z:lp(-1180,-1330,e),h:lp(150,205,e),vx:480,vy:lp(404,436,e)});ciel(c,{lx:480,z:.77});
 {c.fillStyle=lg(c,0,0,0,330,[[0,'rgba(9,13,40,.93)'],[.62,'rgba(12,17,48,.74)'],[1,'rgba(14,20,56,0)']]);c.fillRect(X0,0,LA,330)}
 const L=[[0,()=>tour7(c,0,-14,0,t)]];for(const [n,x,z] of SIX)L.push([z-60,()=>tourN(c,n,x*1.25,-10,z-60,t,1)]);oiseaux(c,t,0,330,0,120,7,L);scene(c,t,L,{h:0,lx:480,Zm:-1000,ref:{x:0,z:-1250}});air(c,t);vign(c,.55);
 LB.title(c,t,.7,{col:LB.CH_COL[7],sub:(I7.en?'Chapter ':'Chapitre ')+'VII · The First Bell'})}
