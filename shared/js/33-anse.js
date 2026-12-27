/* ---------- LB.anse : l'anse commune des lanternes (Kevin, 27 déc. 2026 : « mal attaché (ça arrive souvent) ») ----------
   Une seule anse de fer pour toutes les lanternes portées : deux pattes rivées aux épaules du toit, un arc forgé qui passe au-dessus de la cheminée, et le creux d'en haut, là où le doigt, le croc ou l'anneau la prend.
   LB.anse(c,K,w,y0,y1,e,v) dans le repère de la lanterne : K la chaîne commune de l'endroit (LB.chaine.de), ±w la place des pattes, y0 leur hauteur, y1 le haut de l'anse (la prise), e l'épaisseur du fer, v sa clarté.
   Elle se dessine avant les doigts qui la tiennent. La lanterne tourne autour de (0,y1), jamais autour de son milieu : sinon l'anse glisse de la main. */
LB.anse=(c,K,w,y0,y1,e,v)=>{v=v||.5;const h=y0-y1,p=new Path2D(),q=new Path2D();
  p.moveTo(-w,y0);p.bezierCurveTo(-w*1.12,y0-h*.62,-w*.62,y1+h*.06,-w*.2,y1);p.quadraticCurveTo(0,y1-e*.35,w*.2,y1);p.bezierCurveTo(w*.62,y1+h*.06,w*1.12,y0-h*.62,w,y0);
  K.fer(c,p,e,v,0,1);for(const d of [-w,w]){q.moveTo(d,y0-e*.5);q.lineTo(d,y0+e*1.3)}K.fer(c,q,e*1.9,v*.9,0,1);
  c.fillStyle='rgba(244,240,232,.55)';for(const d of [-w,w]){c.beginPath();c.arc(d-e*.15,y0+e*.1,e*.38,0,7);c.fill()}};
