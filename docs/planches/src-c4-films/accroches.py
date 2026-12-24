# points de branchement dans le jeu bâti ; les plans neufs vivent dans les fermetures FI et FO, à côté des plans d'aujourd'hui (FI.neuf, FO.neuf)
# la table sans ses feuilles ni sa flaque de lune : elles bougent
rep("const table3=()=>LB.cacheLayer(","const table3=nu=>LB.cacheLayer(")
rep("  c.save();c.globalAlpha=.2;for(let i=0;i<4;i++)poly(c,[[700+i*62,216]","  c.save();c.globalAlpha=nu?0:.2;for(let i=0;i<4;i++)poly(c,[[700+i*62,216]")
rep("  const enc=[.0,.2,.36,.5,.62];for(let k=0;k<5;k++)feuille4(","  const enc=[.0,.2,.36,.5,.62];for(let k=0;k<(nu?4:5);k++)feuille4(")
rep("  feuille4(c,610,360,.04,250,330,.99,'#86a6b8',40,10);","  if(!nu)feuille4(c,610,360,.04,250,330,.99,'#86a6b8',40,10);")
rep("piece('tab',table3,['i3']);","piece('tab',()=>table3(),['i3']);")
rep("return[i1,i2,i3,i4,i5]})();",lire('outils.js')+lire('perspective.js')+lire('intro.js')+"\nreturn Object.assign([i1,i2,i3,i4,i5],{neuf:N4})})();")
rep("return[o1,o2,o3,o4,o5]})();",lire('outils.js')+lire('outro.js')+"\nreturn Object.assign([o1,o2,o3,o4,o5],{neuf:N4})})();")
# tour IV et falaise plus fines pour les gros plans ; lanterne sans glace figée
rep("return{E,Q,piece,prepare,plan,kM,","return{fin4:0,tourFine:g=>{const m=LB.CINE_T.kCoarse;FIN4=1;try{return tourIV(g)}finally{FIN4=0}},falaiseFine:()=>{FIN4=1;try{return falaise5()}finally{FIN4=0}},fanal,E,Q,piece,prepare,plan,kM,")
rep("const kM=(m,z)=>Math.min(m,","let FIN4=0;const kM=(m,z)=>FIN4?2.2:Math.min(m,")
s=s.replace("const m=LB.CINE_T.kCoarse;FIN4=1","FIN4=1").replace("fin4:0,","")
# les paquets de neige de la planche des entrées
rep("c.save();c.translate(446,452);c.scale(1.6,1.6);","c.save();c.translate(nu?556:446,nu?243:452);c.scale(nu?1.25:1.6,nu?1.25:1.6);")
rep("function planTour(c,t,rime){const [tx,tby,ts]=CT4.i1.tw,q=Q;","function planTour(c,t,rime,F0,F1){const [tx,tby,ts]=CT4.i1.tw,q=F0?{t4:F0,t4g:F1,m1:Q.m1,m2:Q.m2,pit:Q.pit,fal:Q.fal}:Q;")
rep("{FIN4=1;try{return tourIV(g)}","{FIN4=1;try{return tourIV(g)}")
rep("fanal,E,Q,piece,prepare,plan,kM,","fanal,brume5,planTourFin:planTour,E,Q,piece,prepare,plan,kM,")
rep("const film=(nom,F,L,o)=>LB.cine.create(","const film=(nom,F,L,o)=>((window.__FILMS=window.__FILMS||{})[nom]=L,0)||LB.cine.create(")
# falaise redressée : la planche la pose elle-même ; le plan d'aujourd'hui garde la sienne
rep("const falaise4=()=>",lire('falaise.js')+"const falaise4=()=>")
rep("c.drawImage(q.fal,-E,314,440,250)}","if(F0!==0)c.drawImage(q.fal,-E,314,440,250);if(F0)brume5(c,t)}")
rep("pit:Q.pit,fal:Q.fal}","pit:Q.pit,fal:Q.falz}")
# feuillets tombés au sol de la salle : couchés dans la perspective du dallage, plus dressés comme des losanges
rep("feuille(c,x,y,(r()-.5)*2,.7+(y-BY)/120,.14+.34*cla(x,300)+.1*r(),r()<.5)}","c.save();c.translate(x,y);c.transform(1,0,(480-x)/(y-250)*-.42,.42,0,0);feuille(c,0,0,(r()-.5)*2,.9+(y-BY)/100,.14+.34*cla(x,300)+.1*r(),r()<.5);c.restore()}")
