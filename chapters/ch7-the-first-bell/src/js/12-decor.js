/* ---------- décor : cuit une fois dans des calques, recopié ensuite ----------
   BLOCS GRIS : à remplacer par la planche validée (référence des décors : docs/planches/c1-p1-da-plus.html). Une source froide, une seule lumière chaude (la lanterne).
   LB.ailes.layer : le dessin se prolonge de LB.ailes.X unités de chaque côté (paysage sur téléphone). LB.mem : les calques sont rendus hors de leurs écrans. */
const DECOR=(()=>{const {lg,rect,brush}=LB.da,{crete}=LB.vol,X=LB.ailes.X+20;
  const TON={1:['#1c2333','#3a4458'],2:['#1a2030','#363f54']/* la fin prêtée s'y joue encore */,3:['#171c2a','#323a4e']},ROC=['#141926','#1e2534','#2b3446','#3a4559','#57647c','#8b98b0'],LUNE=720;
  let C={};
  LB.mem.set('decor',{uses:['p1','p3','intro','outro'],free(){for(const k in C)LB.mem.zero(C[k]);C={}}});
  const calque=(k,y1,o,f)=>C[k]||(C[k]=LB.ailes.layer(W,y1,f,Object.assign({jet:true},o)));
  const loin=ph=>calque('loin'+ph,HY,{k:1},c=>{rect(c,-X,0,W+2*X,HY,lg(c,0,0,0,HY,[[0,TON[ph][0]],[1,TON[ph][1]]]));crete(c,-X,W+X,330,34,11+ph,ROC,LUNE,HY)});
  const sol=()=>calque('sol',H,{k:1.5,y0:HY-8},c=>{rect(c,-X,HY-6,W+2*X,H,lg(c,0,HY-6,0,H,[[0,'#3a4356'],[1,'#141822']]));brush(c,null,[-X,HY,W+2*X,H-HY],70,'rgba(150,165,190,.16)',5,0,90,3)});
  return{fond(c,ph){LB.mem.use('decor');c.drawImage(loin(ph),0,0,W,HY);const s=sol();c.drawImage(s,0,HY-8,W,H-HY+8)}}})();
