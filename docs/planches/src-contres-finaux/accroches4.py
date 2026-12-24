[
("const FOU=LB.foudre.make('255,232,170');", "const FOU=LB.foudre.make('255,232,170');CFK.lie({W_,sPt,chips,spray,V4});"),
('let z=1+.045*es(G.serre);', 'let z=(1+.045*es(G.serre))*(CFK.on?CFK.z(CFK.k,CFK.u):1);if(CFK.on&&!fixe)sh+=CFK.sec(CFK.k,CFK.u)*.5*Math.sin(T*71);'),
<<<<<<< HEAD
# les fissures du mur, des dalles et du verre (fissures4.js) : au codage, elles remplacent SO4.MUR, SO4.FISS, SO4.fend et P2D.fissures
('P2D.fond(c);SO4.fend(c,SO4.MUR,S01(T,G.tS,.4),2.8);G.fi.forEach((a,i)=>SO4.fend(c,SO4.FISS[i],S01(T,a,.35),i>2?3.4:2.8));', 'P2D.fond(c);if(CFK.on)CFK.P2.fond(c,T);if(CFK.on){FS4.fend(c,FS4.MUR,S01(T,G.tS+.35,.4));FS4.fend(c,FS4.CHOC,S01(T,G.tS+.78,.16),2.5);G.fi.forEach((a,i)=>FS4.fend(c,FS4.FISS[i],S01(T,a,.35)));if(CFK.k==="forge"&&CFK.u>=2.05){FS4.dalles(c,CFK.forge.vif(CFK.u));FS4.breche(c)}}else{SO4.fend(c,SO4.MUR,S01(T,G.tS,.4),2.8);G.fi.forEach((a,i)=>SO4.fend(c,SO4.FISS[i],S01(T,a,.35),i>2?3.4:2.8))}'),
('if(o.fend>0)for(let i=0;', 'if(o.fend>0&&!CFK.on)for(let i=0;'),
# les morceaux de vitre se couchent sur les dalles au lieu de rester debout
('c.translate(p.x,p.y);c.rotate(p.a);c.scale(1,p.sy);if(p.pose){', 'c.translate(p.x,p.y);if(CFK.on||FS4.couche){c.scale(1,p.sy);c.rotate(p.a)}else{c.rotate(p.a);c.scale(1,p.sy)}if(p.pose){'),
('c.drawImage(Q.image,RZ.x-f.cx', 'c.drawImage(CFK.on||FS4.couche?Q.image2:Q.image,RZ.x-f.cx'),
('c.drawImage(Q.debris,X0,340,WW,90)', 'c.drawImage(CFK.on?Q.debris2:Q.debris,X0,340,WW,90)'),
("  debris:()=>LB.cacheLayer(WW,90,", "  image2:()=>cadre(RZ.s,RZ.s,x=>{x.drawImage(Q.vitres,RZ.x,RZ.y,RZ.s,RZ.s);miroirs(x,'raise',1,0,0);x.drawImage(Q.reflet,RZ.x,RZ.y,RZ.s,RZ.s);FS4.verre(x,1)}),\n  debris2:()=>LB.cacheLayer(WW,90,c=>{c.translate(E,-340);FS4.couche=1;for(const L of SOL)eclat(c,L.f,L.p);FS4.couche=0},{k:kM()}),\n  debris:()=>LB.cacheLayer(WW,90,"),
=======
('P2D.fond(c);SO4.fend(c,SO4.MUR', 'P2D.fond(c);if(CFK.on)CFK.P2.fond(c,T);SO4.fend(c,SO4.MUR'),
>>>>>>> origin/main
('function vie(c,t){const a=.045*Math.sin(t*.85)+.015*Math.sin(t*2.1);P1D.banniere(c,184,96,t,1);P1D.banniere(c,756,96,t,4);', "function vie(c,t){const a=.045*Math.sin(t*.85)+.015*Math.sin(t*2.1);P1D.banniere(c,184,96,t,1);P1D.banniere(c,756,96,t,4);if(CFK.on&&(CFK.k==='lustre'||CFK.k==='forge'))return;"),
('if(G.bl>1)SE4.arrachee(c,T-G.tB);', 'if(CFK.on)CFK.P2.derriere(c,T);if(G.bl>1)SE4.arrachee(c,T-G.tB);'),
('if(bris>=0)SE4.FIN2.dessine(c,bris,T);', 'if(bris>=0){if(CFK.on)CFK.P2.corps(c,g=>SE4.FIN2.dessine(g,bris,T));else SE4.FIN2.dessine(c,bris,T)}'),
('else{SE4.drape(c,st,T,G.bl);SE4.armure(c,st,G.bl,true);', 'else{if(CFK.on)CFK.P2.corps(c,g=>{SE4.drape(g,st,T,G.bl);SE4.armure(g,st,G.bl,true)});else{SE4.drape(c,st,T,G.bl);SE4.armure(c,st,G.bl,true)}'),
("const tt=t-Tc,H=P2T.contre[k],p=k==='fin'?CU:hw;", "if(CFK.on){CFK.P2.devant(c,t-Tc,gt,L);return}const tt=t-Tc,H=P2T.contre[k],p=k==='fin'?CU:hw;"),
<<<<<<< HEAD
# ce que l'ultime laisse : la rosace édentée (brèche et dalles : juste au-dessus)
("const pierre=c=>c.drawImage(Q.trac,RZ.x-30,RZ.y-30,RZ.s+60,RZ.s+60);","const pierre=c=>CFK.on&&CFK.k==='forge'&&CFK.u>=2.05?FS4.rosace(c,Q,RZ):c.drawImage(Q.trac,RZ.x-30,RZ.y-30,RZ.s+60,RZ.s+60);"),
=======
>>>>>>> origin/main
]
