# prises exactes dans le jeu : chacune ne change rien quand X2.on est faux
rep("max:170,tol:12","max:0,tol:12")   # planche en 16:9 : pas d'ailes
rep("const CDA=(()=>{","const X2={on:true,K:null,chaud:{},jig:{}};\nconst CDA=(()=>{")
# une pièce de l'Ancien : elle peut rougir et vibrer
rep("const put=(c,key,k)=>{const q=PIECES[key];im(c,bake(key,q[0],q[1],null,k))};","const put=(c,key,k)=>{const q=PIECES[key],s=bake(key,q[0],q[1],null,k);if(X2.on&&X2.piece&&X2.piece(c,key,s,im))return;im(c,s)};")
# la coque : son grand calque peut être remplacé par la coque ouverte
rep("function fond(c){const t=rt,st=etat();","function fond(c){X2.K=X2.K||{E,pan,mur,bande,plafond,courbes,VG,HA,G0,MI,XL,XR,BOIS,ton,LIS,PLAF,rn};const t=rt,st=etat();if(X2.on&&X2.coque&&X2.coque(c,()=>FD(c,t,st)))return;FD(c,t,st)}\n  function FD(c,t,st){")

rep("gt-S.roarT<.35){","gt-S.roarT<.35&&!X2.on){")
# le coup final de la Voix : son dessin peut être remplacé
rep("function coup(t){if(t>.7)return;const o=ORB()","function coup(t){if(X2.on&&X2.coup)return X2.coup(t,{ORB,face,hz});if(t>.7)return;const o=ORB()")
# la clarté du nuage : lue par la planche
rep("const rustClear=","let rustClear=")
# intro : l'épave se détache du Phare pour pouvoir tanguer
rep("if(o.epave){const bo=o.bois","if(o.epave&&!X2.nu){const bo=o.bois")
# outro, plan 3 : les tours vacillent davantage, la faille remplace les petites fissures
rep("const osc=(t,i)=>[T1,T2]","const osc=(t,i)=>(X2.on?2.5:1)*[T1,T2]")
rep("[[[452,566],[470,500]","(X2.on?(X2.faille(c,t,G,1),[]):[[[452,566],[470,500]")
rep("[820,462],[766,432]]].forEach((pts,i)=>","[820,462],[766,432]]]).forEach((pts,i)=>")
rep("roule(2,7,.7,'#4a3450','#d99a86');","roule(2,7,.7,'#4a3450','#d99a86');if(X2.on)X2.faille(c,t,G,0);")
rep("Q146 -96 134 -109Z'));c.globalAlpha=1;c.restore()}","Q146 -96 134 -109Z'));c.globalAlpha=1;c.restore();if(X2.seul){c.restore();return}}")
