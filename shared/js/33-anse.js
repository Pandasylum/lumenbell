/* ---------- LB.anse : l'anse commune des lanternes (Kevin, 27 déc. 2026 : « mal attaché (ça arrive souvent) ») ----------
   Une seule anse de fer pour toutes les lanternes portées : deux pattes rivées aux épaules du toit, un arc forgé qui passe au-dessus de la cheminée, et le creux d'en haut, là où le doigt, le croc ou l'anneau la prend.
   LB.anse(c,K,w,y0,y1,e,v) dans le repère de la lanterne : K la chaîne commune de l'endroit (LB.chaine.de), ±w la place des pattes, y0 leur hauteur, y1 le haut de l'anse (la prise), e l'épaisseur du fer, v sa clarté.
   Elle se dessine avant les doigts qui la tiennent. La lanterne tourne autour de (0,y1), jamais autour de son milieu : sinon l'anse glisse de la main. */
LB.anse=(c,K,w,y0,y1,e,v)=>{v=v||.5;const h=y0-y1,p=new Path2D(),q=new Path2D();
  p.moveTo(-w,y0);p.bezierCurveTo(-w*1.12,y0-h*.62,-w*.62,y1+h*.06,-w*.2,y1);p.quadraticCurveTo(0,y1-e*.35,w*.2,y1);p.bezierCurveTo(w*.62,y1+h*.06,w*1.12,y0-h*.62,w,y0);
  K.fer(c,p,e,v,0,1);for(const d of [-w,w]){q.moveTo(d,y0-e*.5);q.lineTo(d,y0+e*1.3)}K.fer(c,q,e*1.9,v*.9,0,1);
  c.fillStyle='rgba(244,240,232,.55)';for(const d of [-w,w]){c.beginPath();c.arc(d-e*.15,y0+e*.1,e*.38,0,7);c.fill()}};
/* LB.battant(c,K,x0,y0,x1,y1,k) : la tige du battant d'une cloche vue par-dessous. (x0,y0) le centre du fond, où la bélière est rivée ; (x1,y1) le milieu de la boule, que l'appelant peint ensuite ; k la taille.
   La tige part toujours du centre : c'est la boule qui va d'une lèvre à l'autre. */
LB.battant=(c,K,x0,y0,x1,y1,k)=>{const E=(rx,ry,dy,f)=>{c.fillStyle=f;c.beginPath();c.ellipse(x0,y0+dy*k,rx*k,ry*k,0,0,7);c.fill()},a=Math.atan2(y1-y0,x1-x0),X=x0+Math.cos(a)*5*k,Y=y0+Math.sin(a)*4*k,p=new Path2D(),q=new Path2D(),r=new Path2D();
  /* la platine au fond, ses quatre rivets */E(21,6.4,1.4,'rgba(4,3,10,.6)');E(19,5.6,0,'#2c2430');E(18,4.9,-.6,'#574650');E(12,3,-.4,'#2a222c');c.fillStyle='#a8918a';for(const [u,v] of [[-14.6,-.6],[14.6,-.6],[-8,-3.6],[8,-3.6]]){c.beginPath();c.ellipse(x0+u*k,y0+v*k,1.5*k,1.1*k,0,0,7);c.fill()}
  p.ellipse(x0,y0+1.4*k,6.2*k,4.6*k,0,0,7);K.ferP(c,p,2.8*k,.5,0,1);q.moveTo(X,Y);q.lineTo(x1,y1);K.ferP(c,q,6.6*k,.5,a,1);r.arc(X,Y,3.6*k,0,7);K.ferP(c,r,2.8*k,.62,0,1)};
