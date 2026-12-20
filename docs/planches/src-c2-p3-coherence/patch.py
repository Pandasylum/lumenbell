# Accroches de la planche « P3 cohérence » : chaque retouche passe par P3C (apres.js) et seulement si P3C.fix (bouton Après).
# Forme I (42-p3-da.js, sceneTour) : P3C.f1 vrai pendant la scène ; forme II (45-p3-form2-da.js, scene) : P3C.f2 vrai pendant la scène.
# Les deux fichiers ont des fonctions jumelles (tentacule, sansFond) : on les accroche toutes deux (n=2), le drapeau de scène choisit.
# Aides du dessin passées à apres.js : un objet par fermeture (DA3 / DA4), pièces cuites une fois (piece()).
AIDES="{piece,pc,tr,riv,lg,chaine,mettre,PC,TX,G,TAU,FE,FE_F,RLIT,RLIT2,ARM_,rnd,berniques,coul,rot}"
# --- forme I ---
rep("function sceneTour(c,t,s){","let P3K1=null;const P3H1=()=>P3K1||(P3K1=P3C.bake("+AIDES+",1));\nfunction sceneTour(c,t,s){const P3on=P3C.fix,P3H=P3on?P3H1():null;P3C.f1=P3on;try{sceneTour0(c,t,s,P3H)}finally{P3C.f1=false}}\nfunction sceneTour0(c,t,s,P3H){")
rep("LQ=lampes(t,s,{epL:pose.epL,epR:pose.epR});\n  c.fillStyle='rgba(1,8,12,.6)';c.beginPath();c.ellipse(TX,G+6,210,11,0,0,TAU);c.fill();",
    "LQ=lampes(t,s,{epL:pose.epL,epR:pose.epR});\n  if(P3H)P3C.ombre(c,P3H);else{c.fillStyle='rgba(1,8,12,.6)';c.beginPath();c.ellipse(TX,G+6,210,11,0,0,TAU);c.fill();}")
# cloches d'épaule : la tentacule derrière la cloche, puis ses tours par-dessus
rep("if(q.z<-.08){joug(q);mettre(c,PC.epL,q)}","if(q.z<-.08){joug(q);if(P3H)P3C.epaule(c,P3H,q,0);mettre(c,PC.epL,q);if(P3H)P3C.epaule(c,P3H,q,1)}")
rep("if(q.z>.5)joug(q);mettre(c,i?PC.epR:PC.epL,q)}","if(q.z>.5)joug(q);if(P3H)P3C.epaule(c,P3H,q,0);mettre(c,i?PC.epR:PC.epL,q);if(P3H)P3C.epaule(c,P3H,q,1)}")
# pièces : assise de l'ancre juste après l'ancre (la jambe droite passe devant), lanterne pendue tenue
rep("mettre(c,PC[cal],q)}}","if(P3C.f1&&nom==='veilleuse')P3C.lanterne(c,P3K1,q,0);mettre(c,PC[cal],q);if(P3C.f1&&nom==='ancre')P3C.assise(c,P3K1,q);if(P3C.f1&&nom==='veilleuse')P3C.lanterne(c,P3K1,q,1)}}")
# ceinture des débris (après les pièces, avant les tentacules en chair qui ceinturent la tour)
rep("tourne(c,LQ.th);","tourne(c,LQ.th);if(P3H)P3C.ceinture(c,P3H);")
# --- forme II ---
rep("function eclatee(c,pose,med,t,tent){","let P3K2=null;const P3H2=()=>P3K2||(P3K2=P3C.bake("+AIDES+",2));\nfunction eclatee(c,pose,med,t,tent){const P3H=P3C.f2?P3H2():null;")
rep("const lien=n=>{const q=pose[n];if(tent<=0||SOUCHE.has(n))return;","const lien=n=>{const q=pose[n];if(tent<=0||SOUCHE.has(n))return;if(P3H&&P3C.sf)return P3C.lien(c,P3H,n,q,med,tent);")
rep("const une=n=>{","const une=n=>{une0(n);if(P3H)P3C.tient(c,P3H,n,pose[n],med,tent)};const une0=n=>{")
rep("derriere.filter(n=>SOUCHE.has(n)).forEach(une);","derriere.filter(n=>SOUCHE.has(n)).forEach(une);if(P3H)P3C.ceinture(c,P3H);")
rep("ST.last=pose;c.fillStyle='rgba(1,8,12,.55)';c.beginPath();c.ellipse(TX,G+6,230,11,0,0,TAU);c.fill();",
    "ST.last=pose;P3C.f2=P3C.fix;if(P3C.f2)P3C.ombre(c,P3H2());else{c.fillStyle='rgba(1,8,12,.55)';c.beginPath();c.ellipse(TX,G+6,230,11,0,0,TAU);c.fill();}")
rep("eclatee(c,pose,med,t,s.tent!=null?s.tent:.75)}","try{eclatee(c,pose,med,t,s.tent!=null?s.tent:.75)}finally{P3C.f2=false}}")
# la Sans-Fond (fonctions jumelles, seulement pendant la scène de la forme II) : tentacules mats et épais, gueule et dôme ramenés vers la rouille
rep("function tentacule(c,p0,p1,p2,p3,w,a,crocs){","function tentacule(c,p0,p1,p2,p3,w,a,crocs){if(P3C.f2&&P3C.sf)return P3C.tent(c,p0,p1,p2,p3,w*P3C.EP,a,crocs,1);",2)
rep("c.strokeStyle='rgba(190,252,236,.8)';c.lineWidth=Math.max(1,r*.025);c.stroke(dome);","if(P3C.f2&&P3C.sf)P3C.dome(c,r);else{c.strokeStyle='rgba(190,252,236,.8)';c.lineWidth=Math.max(1,r*.025);c.stroke(dome);}",2)
rep("c.fillStyle='#dffaf2';","c.fillStyle=P3C.f2&&P3C.sf?P3C.DENT:'#dffaf2';",2)
rep("c.strokeStyle='rgba(130,240,255,.8)';c.lineWidth=r*.03;","if(P3C.f2&&P3C.sf)P3C.levre(c,r,gy,rx,ry);c.strokeStyle=P3C.f2&&P3C.sf?'rgba(0,0,0,0)':'rgba(130,240,255,.8)';c.lineWidth=r*.03;",2)
rep("c.strokeStyle='rgba(170,250,255,.8)';c.lineWidth=r*.04;","if(P3C.f2&&P3C.sf){c.strokeStyle='#120a0c';c.lineWidth=r*.075;c.beginPath();c.ellipse(u*r*.98,v*r*.95,r*.13,r*.07,an,0,TAU);c.stroke()}c.strokeStyle=P3C.f2&&P3C.sf?'#a8684a':'rgba(170,250,255,.8)';c.lineWidth=r*.04;",2)
# le faisceau redessine la cloche qui tire : ses tours de tentacule aussi
rep("if(t>=B.ts-B.pre&&t<B.ts+B.D){mettre(c,B.side?PC.epR:PC.epL,LQ[B.side]);","if(t>=B.ts-B.pre&&t<B.ts+B.D){mettre(c,B.side?PC.epR:PC.epL,LQ[B.side]);if(P3C.fix&&P3K1)P3C.epaule(c,P3K1,LQ[B.side],1);")
