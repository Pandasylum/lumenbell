# Accroches de la planche « la Sans-Fond » : tout passe par SFN (apres.js) et seulement si SFN.fix (bouton Après).
# Le corps de la Sans-Fond, ses tentacules et sa gueule vivent dans DA4 (45-p3-form2-da.js, sa propre fermeture) ; les fonctions jumelles
# de la forme I (42-p3-da.js, DA3) ne sont pas touchées. Dans DA4, on réaffecte tentacule / chair / sansFond / gueule / ronde à une enveloppe
# qui choisit Avant (dessin du jeu) ou Après (SFN) : combat, naissance et mort suivent le même bouton.
rep("const CINTRE=()=>[430,-10];","const CINTRE=()=>[430,-10];\n{const O={tentacule,chair,sansFond,gueule,ronde};SFN.lie(()=>({MED,IM_,K,rondePos,bronze}));"
    "tentacule=(...a)=>SFN.fix?SFN.tentacule(...a):O.tentacule(...a);chair=(...a)=>SFN.fix?SFN.chair(...a):O.chair(...a);"
    "sansFond=(...a)=>SFN.fix?SFN.sansFond(...a):O.sansFond(...a);gueule=(...a)=>SFN.fix?SFN.gueule(...a):O.gueule(...a);ronde=(...a)=>SFN.fix?SFN.ronde(...a):O.ronde(...a);}")
# les liens vers les pièces de sa ronde : une tentacule à assise qui part du bord du manteau et s'enroule sur la pièce (tour arrière, pièce, tour avant)
rep("const lien=n=>{const q=pose[n];if(tent<=0||SOUCHE.has(n))return;","const lien=n=>{const q=pose[n];if(tent<=0||SOUCHE.has(n))return;if(SFN.fix)return SFN.lien(c,n,q,med,tent,t);")
rep("const une=n=>{","const une=n=>{une0(n);if(SFN.fix)SFN.tient(c,n)};const une0=n=>{")
# Anneaux : la prise avant sur l'anneau tenu, après l'anneau
rep("cerceau(c,q[0],q[1],or.r+spin,1,or)};","cerceau(c,q[0],q[1],or.r+spin,1,or);if(SFN.fix&&tient>.98)SFN.anneauPrise(c,q,or.r+spin,or)};")
# un sort choisi par le bandeau (SFN.force) au lieu du tirage ; rien d'autre ne change dans la logique
rep("comboOf(stage?p1:p0,comboSize(2,stage)).forEach(fn=>fn());","(SFN.force?[{ring:()=>ring(Q.ring[1]),moon,trap,cross:()=>cross(),sig:()=>cross(true),shard:burstOut,reform,storm}[SFN.force]]:comboOf(stage?p1:p0,comboSize(2,stage))).forEach(fn=>fn());")
# Cloche piège : la tentacule du sort (q.P, celle que suit le contre doré) prend la cloche en fondu, le lien de la ronde la lâche en fondu (une seule tentacule par cloche)
rep("o.x=lp(o.x,px,v);o.y=lp(o.y,py,v);","o.x=lp(o.x,px,v);o.y=lp(o.y,py,v);o.tenu=v;")
rep("if(v>.15)chair(c,q.P,17,.55);","if(SFN.fix)chair(c,q.P,17,.55,Math.min(1,v/.4));else if(v>.15)chair(c,q.P,17,.55);")
# Anneaux : le bras qui saisit l'anneau part du bord gauche du manteau (côté Veilleur), plus du milieu de la gueule
rep("function anneau(c,t,o){const I=[IMP.x,IMP.y],B=[MED.x-10,MED.y+14]","function anneau(c,t,o){const I=[IMP.x,IMP.y],B=SFN.fix?[MED.x-84,MED.y+22]:[MED.x-10,MED.y+14]")
